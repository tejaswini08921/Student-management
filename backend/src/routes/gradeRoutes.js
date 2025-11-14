const express = require('express');
const gradeController = require('../controllers/gradeController');

const router = express.Router();

// Grade CRUD operations
router.post('/', gradeController.addGrade);
router.get('/student/:studentId', gradeController.getStudentGrades);
router.get('/average/:studentId', gradeController.getStudentAverageGrade);
router.get('/rank/:studentId', gradeController.getStudentRank);
router.delete('/:gradeId', gradeController.deleteGrade);

// Grade analytics
router.get('/', gradeController.getTopStudents);
router.get('/top/subject', gradeController.getTopStudentsBySubject);
router.get('/analytics/subject-averages', gradeController.getSubjectAverages);

module.exports = router;
