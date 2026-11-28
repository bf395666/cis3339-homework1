
<script setup>
import { ref } from 'vue'

const API = 'http://localhost:3000'

const courseId = ref('')
const courseName = ref('')
const courses = ref([])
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

async function loadCourses() {
  error.value = ''
  loading.value = true

  try {
    courses.value = await request('/courses')
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

async function addCourse() {
  message.value = ''
  error.value = ''
  loading.value = true

  try {
    await request('/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        courseId: courseId.value.trim(),
        courseName: courseName.value.trim(),
      }),
    })

    courseId.value = ''
    courseName.value = ''
    message.value = 'Course added successfully!'
    await loadCourses()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

async function deleteCourse(id) {
  if (!window.confirm('Are you sure you want to delete this course?')) {
    return
  }

  message.value = ''
  error.value = ''
  loading.value = true

  try {
    await request(`/courses/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })

    message.value = 'Course deleted successfully!'
    await loadCourses()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="courses-page">
    <h2>Course Management</h2>
    <p>Add, view, and delete courses.</p>

    <section class="panel">
      <h3>Add a Course</h3>

      <form @submit.prevent="addCourse">
        <label>Course ID</label>
        <input
          v-model="courseId"
          placeholder="Example: CIS 3339"
          required
        />

        <label>Course Name</label>
        <input
          v-model="courseName"
          placeholder="Example: Enterprise Applications Development"
          required
        />

        <button type="submit" :disabled="loading">
          Add Course
        </button>
      </form>
    </section>

    <p v-if="message" class="success">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>

    <section class="panel">
      <h3>All Courses</h3>

      <button :disabled="loading" @click="loadCourses">
        Refresh Course List
      </button>

      <p v-if="loading">Loading...</p>

      <table v-if="courses.length">
        <thead>
          <tr>
            <th>Course ID</th>
            <th>Course Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="course in courses" :key="course.courseId">
            <td>{{ course.courseId }}</td>
            <td>{{ course.courseName }}</td>
            <td>
              <button
                class="delete"
                @click="deleteCourse(course.courseId)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else-if="!loading">No courses loaded.</p>
    </section>
  </div>
</template>

<style scoped>
.courses-page {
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

input {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}

button {
  background: #1e3a5f;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 5px;
  cursor: pointer;
}

button:hover {
  background: #305780;
}

button:disabled {
  opacity: 0.6;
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
