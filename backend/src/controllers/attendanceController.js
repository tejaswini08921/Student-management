const Attendance = require('../models/Attendance');

/**
 * Attendance Controller
 */

// Mark attendance
exports.markAttendance = (req, res) => {
  const { student_id, attendance_date, status, remarks } = req.body;

  if (!student_id || !attendance_date || !status) {
    return res.status(400).json({ 
      error: 'student_id, attendance_date, and status are required' 
    });
  }

  if (!['Present', 'Absent', 'Leave'].includes(status)) {
    return res.status(400).json({ 
      error: 'Status must be Present, Absent, or Leave' 
    });
  }

  Attendance.markAttendance(req.body, (err, attendance) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Attendance marked successfully', attendance });
  });
};

// Get attendance for a student
exports.getStudentAttendance = (req, res) => {
  const { studentId } = req.params;

  Attendance.getStudentAttendance(studentId, (err, records) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ studentId, results: records.length, records });
  });
};

// Get attendance percentage
exports.getAttendancePercentage = (req, res) => {
  const { studentId } = req.params;

  Attendance.getAttendancePercentage(studentId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};

// Get attendance summary
exports.getAttendanceSummary = (req, res) => {
  Attendance.getAttendanceSummary((err, summary) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ results: summary.length, summary });
  });
};

// Delete attendance record
exports.deleteAttendance = (req, res) => {
  const { attendanceId } = req.params;

  Attendance.deleteAttendance(attendanceId, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(result);
  });
};
