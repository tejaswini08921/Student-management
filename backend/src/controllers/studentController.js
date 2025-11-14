const Student = require('../models/Student');
const { quickSort, mergeSort, filterStudents } = require('../utils/algorithms');

/**
 * Student Controller
 * Handles all student-related API requests
 */

// Add new student
exports.addStudent = (req, res) => {
  const { roll_number, name, email, phone, date_of_birth } = req.body;

  if (!roll_number || !name) {
    return res.status(400).json({ error: 'Roll number and name are required' });
  }

  Student.addStudent(req.body, (err, student) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Student added successfully', student });
  });
};

// Get all students
exports.getAllStudents = (req, res) => {
  Student.getAllStudents((err, students) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ totalStudents: students.length, students });
  });
};

// Get student by ID
exports.getStudentById = (req, res) => {
  const { id } = req.params;

  Student.getStudentById(id, (err, student) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(student);
  });
};

// Update student
exports.updateStudent = (req, res) => {
  const { id } = req.params;

  Student.updateStudent(id, req.body, (err, student) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Student updated successfully', student });
  });
};

// Delete student
exports.deleteStudent = (req, res) => {
  const { id } = req.params;

  Student.deleteStudent(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};

// Search students by name
exports.searchByName = (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: 'Search name is required' });
  }

  Student.searchByName(name, (err, students) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ results: students.length, students });
  });
};

// Get students by subject
exports.getStudentsBySubject = (req, res) => {
  const { subject } = req.query;

  if (!subject) {
    return res.status(400).json({ error: 'Subject is required' });
  }

  Student.getStudentsBySubject(subject, (err, students) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ subject, results: students.length, students });
  });
};

// Filter students by grade range
exports.filterByGradeRange = (req, res) => {
  const { minGrade = 0, maxGrade = 100 } = req.query;

  Student.filterByGradeRange(minGrade, maxGrade, (err, students) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ 
      minGrade, 
      maxGrade, 
      results: students.length, 
      students 
    });
  });
};

// Sort students by average grade
exports.sortByAverageGrade = (req, res) => {
  const { sortOrder = 'desc' } = req.query;

  Student.getAllStudents((err, students) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Calculate average grades if not already present
    const studentsWithAverage = students.map(student => ({
      ...student,
      average_grade: student.grades.length > 0 
        ? (student.grades.reduce((a, b) => a + b, 0) / student.grades.length).toFixed(2)
        : 0
    }));

    const sorted = mergeSort(studentsWithAverage, 'average_grade', sortOrder);
    res.json({ sortOrder, results: sorted.length, students: sorted });
  });
};

// Advanced search with multiple criteria
exports.advancedSearch = (req, res) => {
  const { name, minGrade, maxGrade, subject } = req.query;

  Student.getAllStudents((err, students) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const criteria = { name, minGrade, maxGrade, subject };
    const filtered = filterStudents(students, criteria);

    res.json({ 
      criteria, 
      results: filtered.length, 
      students: filtered 
    });
  });
};
