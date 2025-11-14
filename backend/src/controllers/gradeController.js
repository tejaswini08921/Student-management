const Grade = require('../models/Grade');

/**
 * Grade Controller
 * Handles all grade-related API requests
 */

// Add or update grade
exports.addGrade = (req, res) => {
  const { student_id, subject_id, grade, exam_date } = req.body;

  if (!student_id || !subject_id || grade === undefined) {
    return res.status(400).json({ 
      error: 'student_id, subject_id, and grade are required' 
    });
  }

  if (grade < 0 || grade > 100) {
    return res.status(400).json({ error: 'Grade must be between 0 and 100' });
  }

  Grade.addGrade(req.body, (err, gradeData) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Grade added/updated successfully', grade: gradeData });
  });
};

// Get all grades for a student
exports.getStudentGrades = (req, res) => {
  const { studentId } = req.params;

  Grade.getStudentGrades(studentId, (err, grades) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ studentId, results: grades.length, grades });
  });
};

// Get average grade for a student
exports.getStudentAverageGrade = (req, res) => {
  const { studentId } = req.params;

  Grade.getStudentAverageGrade(studentId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};

// Get top students
exports.getTopStudents = (req, res) => {
  const { limit = 5 } = req.query;

  Grade.getTopStudents(parseInt(limit), (err, students) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ limit: parseInt(limit), results: students.length, students });
  });
};

// Get top students in a subject
exports.getTopStudentsBySubject = (req, res) => {
  const { subject } = req.query;
  const { limit = 5 } = req.query;

  if (!subject) {
    return res.status(400).json({ error: 'Subject is required' });
  }

  Grade.getTopStudentsBySubject(subject, parseInt(limit), (err, students) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ subject, limit: parseInt(limit), results: students.length, students });
  });
};

// Get subject averages
exports.getSubjectAverages = (req, res) => {
  Grade.getSubjectAverages((err, subjects) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ results: subjects.length, subjects });
  });
};

// Get student rank
exports.getStudentRank = (req, res) => {
  const { studentId } = req.params;

  Grade.getStudentRank(studentId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!result) {
      return res.status(404).json({ error: 'Student rank not found' });
    }
    res.json(result);
  });
};

// Delete grade
exports.deleteGrade = (req, res) => {
  const { gradeId } = req.params;

  Grade.deleteGrade(gradeId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};
