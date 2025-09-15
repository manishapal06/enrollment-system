const Course = require('../models/course');
const Enrollment = require('../models/enrollment');

// Create course
exports.createCourse = async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Soft delete course and related enrollments
exports.deleteCourse = async (req, res) => {
  try {
    const courseId = req.params.id;
    await Course.findByIdAndUpdate(courseId, { isActive: false });
    await Enrollment.updateMany({ courseId }, { isActive: false });
    res.json({ message: "Course and related enrollments deactivated." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get course's active students
exports.getCourseStudents = async (req, res) => {
  try {
    const courseId = req.params.id;
    const enrollments = await Enrollment.find({ courseId, isActive: true })
      .populate({
        path: 'studentId',
        match: { isActive: true }
      });

    const students = enrollments.map(e => e.studentId).filter(Boolean);
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
