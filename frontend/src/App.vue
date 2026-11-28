
<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app">
    <header>
      <h1>Student Management System</h1>
      <p>CIS 3339 - Homework Assignment 1</p>
    </header>

    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/students">Students</RouterLink>
      <RouterLink to="/courses">Courses</RouterLink>
      <RouterLink to="/enrollments">Enrollments</RouterLink>
    </nav>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  background: #f4f6f9;
  font-family: Arial, sans-serif;
}

#app {
  display: block;
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
}

header {
  background: #1e3a5f;
  color: white;
  text-align: center;
  padding: 30px 20px;
}

header h1 {
  color: white;
  margin: 0 0 10px;
}

header p {
  margin: 0;
}

nav {
  background: #283e56;
  padding: 16px;
  text-align: center;
}

nav a {
  color: white;
  text-decoration: none;
  margin: 0 15px;
  font-weight: bold;
}

nav a:hover,
nav a.router-link-active {
  color: #65c7ff;
}

main {
  width: 100%;
  padding: 30px 20px;
}
</style>
