const Enrollment = require('../models/enrollment');
const Student = require('../models/student');
const Course = require('../models/course');

// Enroll student in course
exports.enrollStudent = async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    const student = await Student.findById(studentId);
    const course = await Course.findById(courseId);

    if (!student || !course || !student.isActive || !course.isActive) {
      return res.status(400).json({ error: "Student or Course is inactive or doesn't exist." });
    }

    const enrollment = new Enrollment({ studentId, courseId });
    await enrollment.save();

    res.status(201).json(enrollment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
