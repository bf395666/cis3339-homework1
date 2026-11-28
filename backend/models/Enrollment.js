const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
    id: { type: String, required: true },
    studentName: { type: String, required: true },
    courseId: { type: String, required: true }
});

module.exports = mongoose.model('Enrollment', enrollmentSchema);