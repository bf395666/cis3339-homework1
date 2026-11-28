
<template>
  <div class="home">
    <h2>Welcome to the Student Management System</h2>
    <p>
      Manage students, courses, and enrollments
      all in one place.
    </p>

    <div class="cards">
      <RouterLink to="/students" class="card">
        <h3>Students</h3>
        <p>Add, search, and manage student records.</p>
      </RouterLink>

      <RouterLink to="/courses" class="card">
        <h3>Courses</h3>
        <p>View and manage available courses.</p>
      </RouterLink>

      <RouterLink to="/enrollments" class="card">
        <h3>Enrollments</h3>
        <p>Manage student course enrollments.</p>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.home {
  text-align: center;
}

h2 {
  color: #1e3a5f;
}

.cards {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 30px;
}

.card {
  background: white;
  padding: 25px;
  width: 220px;
  border-radius: 10px;
  text-decoration: none;
  color: #333;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
}
</style>
