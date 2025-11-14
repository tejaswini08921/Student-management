const db = require('../database/database');
const { calculateStatistics } = require('./algorithms');

/**
 * Report Generation Utility
 * Generates various reports for analysis and insights
 */
class ReportGenerator {
  /**
   * Generate rank list of all students
   */
  static generateRankList(callback) {
    const query = `
      SELECT s.id, s.name, s.roll_number,
             AVG(g.grade) as average_grade,
             COUNT(DISTINCT g.subject_id) as total_subjects,
             ROW_NUMBER() OVER (ORDER BY AVG(g.grade) DESC) as rank
      FROM Students s
      JOIN Grades g ON s.id = g.student_id
      GROUP BY s.id
      ORDER BY rank ASC
    `;

    db.all(query, [], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        const report = {
          title: 'Student Rank List',
          generatedAt: new Date().toISOString(),
          totalStudents: rows.length,
          students: rows
        };
        callback(null, report);
      }
    });
  }

  /**
   * Generate top 5 students report
   */
  static generateTopStudentsReport(limit = 5, callback) {
    const query = `
      SELECT s.id, s.name, s.roll_number,
             AVG(g.grade) as average_grade,
             GROUP_CONCAT(DISTINCT sub.subject_name) as subjects,
             COUNT(DISTINCT g.subject_id) as total_subjects,
             ROW_NUMBER() OVER (ORDER BY AVG(g.grade) DESC) as rank
      FROM Students s
      JOIN Grades g ON s.id = g.student_id
      JOIN Subjects sub ON g.subject_id = sub.id
      GROUP BY s.id
      ORDER BY average_grade DESC
      LIMIT ?
    `;

    db.all(query, [limit], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        const report = {
          title: `Top ${limit} Students Report`,
          generatedAt: new Date().toISOString(),
          topStudents: rows.map(row => ({
            ...row,
            subjects: row.subjects ? row.subjects.split(',') : []
          }))
        };
        callback(null, report);
      }
    });
  }

  /**
   * Generate subject-wise average report
   */
  static generateSubjectAverageReport(callback) {
    const query = `
      SELECT sub.id, sub.subject_name, sub.subject_code,
             AVG(g.grade) as average_grade,
             MIN(g.grade) as min_grade,
             MAX(g.grade) as max_grade,
             COUNT(g.id) as total_grades,
             ROUND(STDDEV(g.grade), 2) as std_deviation
      FROM Subjects sub
      LEFT JOIN Grades g ON sub.id = g.subject_id
      GROUP BY sub.id, sub.subject_name, sub.subject_code
      ORDER BY average_grade DESC
    `;

    db.all(query, [], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        const report = {
          title: 'Subject-wise Average Report',
          generatedAt: new Date().toISOString(),
          subjects: rows
        };
        callback(null, report);
      }
    });
  }

  /**
   * Generate student performance summary
   */
  static generateStudentPerformanceSummary(studentId, callback) {
    const query = `
      SELECT s.*, 
             AVG(g.grade) as average_grade,
             MIN(g.grade) as min_grade,
             MAX(g.grade) as max_grade,
             COUNT(g.id) as total_subjects
      FROM Students s
      LEFT JOIN Grades g ON s.id = g.student_id
      WHERE s.id = ?
      GROUP BY s.id
    `;

    db.get(query, [studentId], (err, student) => {
      if (err) {
        callback(err, null);
        return;
      }

      // Get detailed grades
      const gradesQuery = `
        SELECT sub.subject_name, g.grade, g.exam_date
        FROM Grades g
        JOIN Subjects sub ON g.subject_id = sub.id
        WHERE g.student_id = ?
        ORDER BY g.exam_date DESC
      `;

      db.all(gradesQuery, [studentId], (err, grades) => {
        if (err) {
          callback(err, null);
          return;
        }

        // Get attendance info
        const attendanceQuery = `
          SELECT 
            COUNT(*) as total_days,
            SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END) as present_days,
            ROUND((SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END) * 100.0 / COUNT(*)), 2) as attendance_percentage
          FROM Attendance
          WHERE student_id = ?
        `;

        db.get(attendanceQuery, [studentId], (err, attendance) => {
          if (err) {
            callback(err, null);
            return;
          }

          const report = {
            title: `Performance Summary for ${student.name}`,
            generatedAt: new Date().toISOString(),
            studentInfo: {
              id: student.id,
              name: student.name,
              rollNumber: student.roll_number,
              email: student.email,
              phone: student.phone
            },
            academicPerformance: {
              averageGrade: student.average_grade,
              minGrade: student.min_grade,
              maxGrade: student.max_grade,
              totalSubjects: student.total_subjects,
              grades: grades
            },
            attendance: attendance || { total_days: 0, present_days: 0, attendance_percentage: 0 }
          };

          callback(null, report);
        });
      });
    });
  }

  /**
   * Generate class statistics report
   */
  static generateClassStatisticsReport(callback) {
    const query = `
      SELECT AVG(g.grade) as class_average,
             MIN(g.grade) as class_min,
             MAX(g.grade) as class_max,
             COUNT(DISTINCT g.student_id) as total_students,
             COUNT(DISTINCT g.subject_id) as total_subjects
      FROM Grades g
    `;

    db.get(query, [], (err, stats) => {
      if (err) {
        callback(err, null);
        return;
      }

      // Get grade distribution
      const distributionQuery = `
        SELECT 
          CASE 
            WHEN grade >= 90 THEN 'A (90-100)'
            WHEN grade >= 80 THEN 'B (80-89)'
            WHEN grade >= 70 THEN 'C (70-79)'
            WHEN grade >= 60 THEN 'D (60-69)'
            ELSE 'F (Below 60)'
          END as grade_band,
          COUNT(*) as count,
          ROUND((COUNT(*) * 100.0 / (SELECT COUNT(*) FROM Grades)), 2) as percentage
        FROM Grades
        GROUP BY grade_band
        ORDER BY grade_band DESC
      `;

      db.all(distributionQuery, [], (err, distribution) => {
        if (err) {
          callback(err, null);
          return;
        }

        const report = {
          title: 'Class Statistics Report',
          generatedAt: new Date().toISOString(),
          overallStats: {
            classAverage: parseFloat(stats.class_average || 0).toFixed(2),
            classMin: stats.class_min,
            classMax: stats.class_max,
            totalStudents: stats.total_students,
            totalSubjects: stats.total_subjects
          },
          gradeDistribution: distribution
        };

        callback(null, report);
      });
    });
  }

  /**
   * Export report to JSON format
   */
  static exportReportAsJSON(report) {
    return JSON.stringify(report, null, 2);
  }

  /**
   * Export report to CSV format
   */
  static exportReportAsCSV(report, type = 'rank_list') {
    let csv = '';

    if (type === 'rank_list') {
      csv = 'Rank,Name,Roll Number,Average Grade,Total Subjects\n';
      report.students.forEach(student => {
        csv += `${student.rank},${student.name},${student.roll_number},${student.average_grade},${student.total_subjects}\n`;
      });
    } else if (type === 'top_students') {
      csv = 'Rank,Name,Roll Number,Average Grade,Total Subjects,Subjects\n';
      report.topStudents.forEach(student => {
        csv += `${student.rank},${student.name},${student.roll_number},${student.average_grade},${student.total_subjects},"${student.subjects.join(', ')}"\n`;
      });
    } else if (type === 'subject_average') {
      csv = 'Subject Name,Code,Average Grade,Min Grade,Max Grade,Total Grades\n';
      report.subjects.forEach(subject => {
        csv += `${subject.subject_name},${subject.subject_code},${subject.average_grade},${subject.min_grade},${subject.max_grade},${subject.total_grades}\n`;
      });
    }

    return csv;
  }
}

module.exports = ReportGenerator;
