const Subject = require('../models/Subject');

/**
 * Subject Controller
 */

// Add subject
exports.addSubject = (req, res) => {
  const { subject_name, subject_code } = req.body;

  if (!subject_name || !subject_code) {
    return res.status(400).json({ error: 'Subject name and code are required' });
  }

  Subject.addSubject(req.body, (err, subject) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Subject added successfully', subject });
  });
};

// Get all subjects
exports.getAllSubjects = (req, res) => {
  Subject.getAllSubjects((err, subjects) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ results: subjects.length, subjects });
  });
};

// Get subject by ID
exports.getSubjectById = (req, res) => {
  const { id } = req.params;

  Subject.getSubjectById(id, (err, subject) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    res.json(subject);
  });
};

// Delete subject
exports.deleteSubject = (req, res) => {
  const { id } = req.params;

  Subject.deleteSubject(id, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};
