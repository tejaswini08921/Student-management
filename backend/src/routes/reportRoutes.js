const express = require('express');
const reportController = require('../controllers/reportController');

const router = express.Router();

// Report generation endpoints
router.get('/rank-list', reportController.generateRankList);
router.get('/top-students', reportController.generateTopStudentsReport);
router.get('/subject-average', reportController.generateSubjectAverageReport);
router.get('/student-performance/:studentId', reportController.generateStudentPerformanceSummary);
router.get('/class-statistics', reportController.generateClassStatisticsReport);

// Export endpoints
router.get('/export/csv', reportController.exportReportAsCSV);

module.exports = router;
