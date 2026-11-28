
<script setup>
import { ref, onMounted } from 'vue'

const API = 'http://localhost:3000'

const studentName = ref('')
const courseId = ref('')
const courses = ref([])
const enrollments = ref([])
const message = ref('')
const error = ref('')
const loading = ref(false)

async function request(endpoint, options = {}) {
  const response = await fetch(`${API}${endpoint}`, options)
  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.error || 'Request failed')
  }

  return result
}

async function loadData() {
  error.value = ''
  loading.value = true

  try {
    const [courseData, enrollmentData] = await Promise.all([
      request('/courses'),
      request('/enrollments'),
    ])

    courses.value = courseData
    enrollments.value = enrollmentData
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

async function enrollStudent() {
  message.value = ''
  error.value = ''
  loading.value = true

  try {
    await request('/enrollments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentName: studentName.value.trim(),
        courseId: courseId.value,
      }),
    })

    message.value = 'Student enrolled successfully!'
    studentName.value = ''
    courseId.value = ''
    await loadData()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

async function removeEnrollment(id) {
  if (!window.confirm('Remove this enrollment?')) return

  message.value = ''
  error.value = ''
  loading.value = true

  try {
    await request(`/enrollments/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })

    message.value = 'Enrollment removed successfully!'
    await loadData()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

onMounted(loadData)
</script>

<template>
  <div class="enrollments-page">
    <h2>Enrollment Management</h2>
    <p>Assign students to courses and manage enrollments.</p>

    <section class="panel">
      <h3>Enroll a Student</h3>

      <form @submit.prevent="enrollStudent">
        <label>Student Name</label>
        <input
          v-model="studentName"
          placeholder="Enter an existing student's full name"
          required
        />

        <label>Select Course</label>
        <select v-model="courseId" required>
          <option disabled value="">Choose a course</option>
          <option
            v-for="course in courses"
            :key="course.courseId"
            :value="course.courseId"
          >
            {{ course.courseId }} - {{ course.courseName }}
          </option>
        </select>

        <button type="submit" :disabled="loading">
          Enroll Student
        </button>
      </form>
    </section>

    <p v-if="message" class="success">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>

    <section class="panel">
      <h3>Current Enrollments</h3>

      <button :disabled="loading" @click="loadData">
        Refresh Enrollments
      </button>

      <p v-if="loading">Loading...</p>

      <table v-if="enrollments.length">
        <thead>
          <tr>
            <th>Student</th>
            <th>Course ID</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="enrollment in enrollments"
            :key="enrollment.id"
          >
            <td>{{ enrollment.studentName }}</td>
            <td>{{ enrollment.courseId }}</td>
            <td>
              <button
                class="delete"
                :disabled="loading"
                @click="removeEnrollment(enrollment.id)"
              >
                Remove
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else-if="!loading">No enrollments found.</p>
    </section>
  </div>
</template>

<style scoped>
.enrollments-page {
  max-width: 850px;
  margin: auto;
  color: #243447;
}

.panel {
  background: white;
  padding: 25px;
  margin-top: 25px;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
}

form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

label {
  font-weight: bold;
}

input, select {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}

button {
  padding: 12px;
  background: #1e3a5f;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background: #305780;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.delete {
  background: #c0392b;
}

.success {
  color: green;
  font-weight: bold;
}

.error {
  color: red;
  font-weight: bold;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

th, td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}
</style>
