const express = require('express');
const subjectController = require('../controllers/subjectController');

const router = express.Router();

// Subject CRUD operations
router.post('/', subjectController.addSubject);
router.get('/', subjectController.getAllSubjects);
router.get('/:id', subjectController.getSubjectById);
router.delete('/:id', subjectController.deleteSubject);

module.exports = router;
