const express = require('express');
const studentController = require('../controllers/studentController');

const router = express.Router();

// CRUD operations
router.post('/', studentController.addStudent);
router.get('/', studentController.getAllStudents);
router.get('/:id', studentController.getStudentById);
router.put('/:id', studentController.updateStudent);
router.delete('/:id', studentController.deleteStudent);

// Search and filter operations
router.get('/search/name', studentController.searchByName);
router.get('/filter/subject', studentController.getStudentsBySubject);
router.get('/filter/grade-range', studentController.filterByGradeRange);
router.get('/sort/average-grade', studentController.sortByAverageGrade);
router.get('/search/advanced', studentController.advancedSearch);

module.exports = router;
