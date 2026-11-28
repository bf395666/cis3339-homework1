
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

const app = express();

app.use(cors());
app.use(express.json());

// STUDENT MANAGEMENT

app.post('/find-student', async (req, res) => {
    try {
        const { name } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                error: 'Student name is required'
            });
        }

        const student = await Student.findOne({ name });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        res.json(student);
    } catch (error) {
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

app.post('/add-student', async (req, res) => {
    try {
        const { name, id, phone, zip } = req.body;

        if (!name || !id || !phone || !zip) {
            return res.status(400).json({
                error: 'All fields are required'
            });
        }

        const existing = await Student.findOne({ id });

        if (existing) {
            return res.status(409).json({
                error: 'Student ID already exists'
            });
        }

        const student = await Student.create({
            name, id, phone, zip
        });

        res.status(201).json({
            message: 'Student added successfully',
            student
        });
    } catch (error) {
        res.status(500).json({
            error: 'Could not add student'
        });
    }
});

app.post('/delete-student', async (req, res) => {
    try {
        const { name } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                error: 'Student name is required'
            });
        }

        const student = await Student.findOneAndDelete({ name });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found'
            });
        }

        await Enrollment.deleteMany({
            studentName: student.name
        }).collation({ locale: 'en', strength: 2 });

        res.json({
            message: 'Student deleted successfully',
            student
        });
    } catch (error) {
        res.status(500).json({
            error: 'Could not delete student'
        });
    }
});

// COURSE MANAGEMENT

app.get('/courses', async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (error) {
        res.status(500).json({
            error: 'Could not load courses'
        });
    }
});

app.post('/courses', async (req, res) => {
    try {
        const { courseId, courseName } = req.body;

        if (
            typeof courseId !== 'string' ||
            typeof courseName !== 'string' ||
            !courseId.trim() ||
            !courseName.trim()
        ) {
            return res.status(400).json({
                error: 'Course ID and Course Name are required'
            });
        }

        const existing = await Course.findOne({
            courseId: courseId.trim()
        }).collation({ locale: 'en', strength: 2 });

        if (existing) {
            return res.status(409).json({
                error: 'A course with this ID already exists'
            });
        }

        const course = await Course.create({
            courseId: courseId.trim(),
            courseName: courseName.trim()
        });

        res.status(201).json({
            message: 'Course added successfully',
            course
        });
    } catch (error) {
        res.status(500).json({
            error: 'Could not add course'
        });
    }
});

app.delete('/courses/:courseId', async (req, res) => {
    try {
        const course = await Course.findOneAndDelete({
            courseId: req.params.courseId
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course not found'
            });
        }

        await Enrollment.deleteMany({
            courseId: course.courseId
        });

        res.json({
            message: 'Course deleted successfully',
            course
        });
    } catch (error) {
        res.status(500).json({
            error: 'Could not delete course'
        });
    }
});

// ENROLLMENT MANAGEMENT

app.get('/enrollments', async (req, res) => {
    try {
        const enrollments = await Enrollment.find();
        res.json(enrollments);
    } catch (error) {
        res.status(500).json({
            error: 'Could not load enrollments'
        });
    }
});

app.post('/enrollments', async (req, res) => {
    try {
        const { studentName, courseId } = req.body;

        if (
            typeof studentName !== 'string' ||
            typeof courseId !== 'string' ||
            !studentName.trim() ||
            !courseId.trim()
        ) {
            return res.status(400).json({
                error: 'Student name and course are required'
            });
        }

        const student = await Student.findOne({
            name: studentName.trim()
        }).collation({ locale: 'en', strength: 2 });

        if (!student) {
            return res.status(404).json({
                error: 'Student does not exist'
            });
        }

        const course = await Course.findOne({
            courseId: courseId.trim()
        });

        if (!course) {
            return res.status(404).json({
                error: 'Course does not exist'
            });
        }

        const duplicate = await Enrollment.findOne({
            studentName: student.name,
            courseId: course.courseId
        }).collation({ locale: 'en', strength: 2 });

        if (duplicate) {
            return res.status(409).json({
                error: 'Student is already enrolled in this course'
            });
        }

        const enrollment = await Enrollment.create({
            id: new mongoose.Types.ObjectId().toString(),
            studentName: student.name,
            courseId: course.courseId
        });

        res.status(201).json({
            message: 'Student enrolled successfully',
            enrollment
        });
    } catch (error) {
        res.status(500).json({
            error: 'Could not enroll student'
        });
    }
});

app.delete('/enrollments/:id', async (req, res) => {
    try {
        const enrollment = await Enrollment.findOneAndDelete({
            id: req.params.id
        });

        if (!enrollment) {
            return res.status(404).json({
                error: 'Enrollment not found'
            });
        }

        res.json({
            message: 'Enrollment removed successfully'
        });
    } catch (error) {
        res.status(500).json({
            error: 'Could not remove enrollment'
        });
    }
});

// START SERVER

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log('MongoDB connected successfully!');

        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    });
