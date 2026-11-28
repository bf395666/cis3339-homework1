
<script setup>
import { ref } from 'vue'

const API = 'http://localhost:3000'

const searchName = ref('')
const name = ref('')
const studentId = ref('')
const phone = ref('')
const zip = ref('')

const student = ref(null)
const message = ref('')
const error = ref('')
const loading = ref(false)

async function sendRequest(endpoint, data) {
  const response = await fetch(`${API}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.error || 'Request failed')
  }

  return result
}

async function searchStudent() {
  message.value = ''
  error.value = ''
  student.value = null
  loading.value = true

  try {
    student.value = await sendRequest('/find-student', {
      name: searchName.value.trim(),
    })
    message.value = 'Student found!'
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

async function addStudent() {
  message.value = ''
  error.value = ''
  loading.value = true

  try {
    const result = await sendRequest('/add-student', {
      name: name.value.trim(),
      id: studentId.value.trim(),
      phone: phone.value.trim(),
      zip: zip.value.trim(),
    })

    message.value = result.message
    student.value = result.student

    name.value = ''
    studentId.value = ''
    phone.value = ''
    zip.value = ''
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

async function deleteStudent() {
  if (!student.value) return

  const confirmed = window.confirm(
    `Delete ${student.value.name}?`,
  )

  if (!confirmed) return

  message.value = ''
  error.value = ''
  loading.value = true

  try {
    const result = await sendRequest('/delete-student', {
      name: student.value.name,
    })

    message.value = result.message
    student.value = null
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="students-page">
    <h2>Student Management</h2>
    <p>Add, search, and delete student records.</p>

    <section class="panel">
      <h3>Search for a Student</h3>

      <form @submit.prevent="searchStudent">
        <label>Student Name</label>
        <input
          v-model="searchName"
          type="text"
          placeholder="Enter student name"
          required
        />

        <button :disabled="loading" type="submit">
          Search Student
        </button>
      </form>
    </section>

    <section class="panel">
      <h3>Add a Student</h3>

      <form @submit.prevent="addStudent">
        <label>Full Name</label>
        <input v-model="name" type="text" required />

        <label>Student ID</label>
        <input v-model="studentId" type="text" required />

        <label>Phone Number</label>
        <input v-model="phone" type="tel" required />

        <label>ZIP Code</label>
        <input v-model="zip" type="text" required />

        <button :disabled="loading" type="submit">
          Add Student
        </button>
      </form>
    </section>

    <p v-if="loading">Processing request...</p>
    <p v-if="message" class="success">{{ message }}</p>
    <p v-if="error" class="error">{{ error }}</p>

    <section class="panel">
      <h3>Student Result</h3>

      <table v-if="student">
        <thead>
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Phone</th>
            <th>ZIP</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{{ student.name }}</td>
            <td>{{ student.id }}</td>
            <td>{{ student.phone }}</td>
            <td>{{ student.zip }}</td>
            <td>
              <button
                class="delete"
                :disabled="loading"
                @click="deleteStudent"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <p v-else>No student selected.</p>
    </section>
  </div>
</template>

<style scoped>
.students-page {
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
}

th, td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: left;
}
</style>
