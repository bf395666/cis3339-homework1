
require('dotenv').config();

const mongoose = require('mongoose');
const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

const students = require('./students.json');
const courses = require('./courses.json');
const enrollments = require('./enrollments.json');

async function migrate() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('MongoDB connected!');

        for (const student of students) {
            await Student.updateOne(
                { id: student.id },
                { $set: student },
                { upsert: true, runValidators: true }
            );
        }

        for (const course of courses) {
            await Course.updateOne(
                { courseId: course.courseId },
                { $set: course },
                { upsert: true, runValidators: true }
            );
        }

        for (const enrollment of enrollments) {
            await Enrollment.updateOne(
                { id: enrollment.id },
                { $set: enrollment },
                { upsert: true, runValidators: true }
            );
        }

        console.log('Students:', await Student.countDocuments());
        console.log('Courses:', await Course.countDocuments());
        console.log('Enrollments:', await Enrollment.countDocuments());

        console.log('Migration completed successfully!');
    } catch (error) {
        console.error('Migration failed:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

migrate();
