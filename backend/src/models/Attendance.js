const db = require('../database/database');

/**
 * Attendance Model Class
 */
class Attendance {
  /**
   * Mark attendance for a student
   */
  static markAttendance(attendanceData, callback) {
    const { student_id, attendance_date, status, remarks } = attendanceData;

    const query = `
      INSERT INTO Attendance (student_id, attendance_date, status, remarks)
      VALUES (?, ?, ?, ?)
    `;

    db.run(query, [student_id, attendance_date, status, remarks], function (err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, ...attendanceData });
      }
    });
  }

  /**
   * Get attendance for a student
   */
  static getStudentAttendance(studentId, callback) {
    const query = `
      SELECT a.*, s.name as student_name
      FROM Attendance a
      JOIN Students s ON a.student_id = s.id
      WHERE a.student_id = ?
      ORDER BY a.attendance_date DESC
    `;

    db.all(query, [studentId], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }

  /**
   * Get attendance percentage for a student
   */
  static getAttendancePercentage(studentId, callback) {
    const query = `
      SELECT 
        COUNT(*) as total_days,
        SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END) as present_days,
        SUM(CASE WHEN status = 'Absent' THEN 1 ELSE 0 END) as absent_days,
        SUM(CASE WHEN status = 'Leave' THEN 1 ELSE 0 END) as leave_days,
        ROUND((SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2) as attendance_percentage
      FROM Attendance
      WHERE student_id = ?
    `;

    db.get(query, [studentId], (err, row) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, row);
      }
    });
  }

  /**
   * Get overall attendance summary
   */
  static getAttendanceSummary(callback) {
    const query = `
      SELECT s.id, s.name, s.roll_number,
             COUNT(*) as total_days,
             SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) as present_days,
             ROUND((SUM(CASE WHEN a.status = 'Present' THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2) as attendance_percentage
      FROM Students s
      LEFT JOIN Attendance a ON s.id = a.student_id
      GROUP BY s.id
      ORDER BY attendance_percentage DESC
    `;

    db.all(query, [], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }

  /**
   * Delete attendance record
   */
  static deleteAttendance(attendanceId, callback) {
    const query = 'DELETE FROM Attendance WHERE id = ?';

    db.run(query, [attendanceId], function (err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { message: 'Attendance record deleted successfully' });
      }
    });
  }
}

module.exports = Attendance;
