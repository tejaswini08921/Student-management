const express = require('express');
const attendanceController = require('../controllers/attendanceController');

const router = express.Router();

// Attendance operations
router.post('/', attendanceController.markAttendance);
router.get('/student/:studentId', attendanceController.getStudentAttendance);
router.get('/percentage/:studentId', attendanceController.getAttendancePercentage);
router.get('/summary', attendanceController.getAttendanceSummary);
router.delete('/:attendanceId', attendanceController.deleteAttendance);

module.exports = router;
