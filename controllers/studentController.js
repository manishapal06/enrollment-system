const Student = require('../models/student');
const Enrollment = require('../models/enrollment');

// Create student
exports.createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Soft delete student and related enrollments
exports.deleteStudent = async (req, res) => {
  try {
    const studentId = req.params.id;
    await Student.findByIdAndUpdate(studentId, { isActive: false });
    await Enrollment.updateMany({ studentId }, { isActive: false });
    res.json({ message: "Student and related enrollments deactivated." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get student's active courses
exports.getStudentCourses = async (req, res) => {
  try {
    const studentId = req.params.id;
    const enrollments = await Enrollment.find({ studentId, isActive: true })
      .populate({
        path: 'courseId',
        match: { isActive: true }
      });

    const courses = enrollments.map(e => e.courseId).filter(Boolean);
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
