const db = require('../database/database');

/**
 * Grade Model Class
 * Manages student grades, sorting, and ranking operations
 */
class Grade {
  /**
   * Add or update a grade for a student
   */
  static addGrade(gradeData, callback) {
    const { student_id, subject_id, grade, exam_date } = gradeData;

    const query = `
      INSERT INTO Grades (student_id, subject_id, grade, exam_date)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(student_id, subject_id) DO UPDATE SET
      grade = excluded.grade,
      exam_date = excluded.exam_date,
      updated_at = CURRENT_TIMESTAMP
    `;

    db.run(query, [student_id, subject_id, grade, exam_date], function (err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, ...gradeData });
      }
    });
  }

  /**
   * Get all grades for a student
   */
  static getStudentGrades(studentId, callback) {
    const query = `
      SELECT g.*, s.subject_name, st.name as student_name
      FROM Grades g
      JOIN Subjects s ON g.subject_id = s.id
      JOIN Students st ON g.student_id = st.id
      WHERE g.student_id = ?
      ORDER BY g.exam_date DESC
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
   * Get average grade for a student across all subjects
   */
  static getStudentAverageGrade(studentId, callback) {
    const query = `
      SELECT AVG(grade) as average_grade, COUNT(*) as total_subjects
      FROM Grades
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
   * Get top N students overall by average grade
   * Uses efficient sorting and limiting
   * Time Complexity: O(n log n) for sorting
   */
  static getTopStudents(limit = 5, callback) {
    const query = `
      SELECT s.id, s.name, s.roll_number,
             AVG(g.grade) as average_grade,
             GROUP_CONCAT(sub.subject_name) as subjects,
             GROUP_CONCAT(g.grade) as grades,
             COUNT(DISTINCT sub.id) as total_subjects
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
        const result = rows.map(row => ({
          ...row,
          subjects: row.subjects ? row.subjects.split(',') : [],
          grades: row.grades ? row.grades.split(',').map(g => parseFloat(g)) : []
        }));
        callback(null, result);
      }
    });
  }

  /**
   * Get top N students in a specific subject
   */
  static getTopStudentsBySubject(subjectName, limit = 5, callback) {
    const query = `
      SELECT s.id, s.name, s.roll_number, g.grade, sub.subject_name
      FROM Students s
      JOIN Grades g ON s.id = g.student_id
      JOIN Subjects sub ON g.subject_id = sub.id
      WHERE LOWER(sub.subject_name) = LOWER(?)
      ORDER BY g.grade DESC
      LIMIT ?
    `;

    db.all(query, [subjectName, limit], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }

  /**
   * Get average grade per subject across all students
   */
  static getSubjectAverages(callback) {
    const query = `
      SELECT sub.subject_name, 
             AVG(g.grade) as average_grade,
             MIN(g.grade) as min_grade,
             MAX(g.grade) as max_grade,
             COUNT(g.id) as total_grades
      FROM Subjects sub
      LEFT JOIN Grades g ON sub.id = g.subject_id
      GROUP BY sub.id, sub.subject_name
      ORDER BY average_grade DESC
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
   * Get rank of a specific student (1-based ranking)
   * Uses efficient ranking algorithm
   */
  static getStudentRank(studentId, callback) {
    const query = `
      WITH ranked_students AS (
        SELECT s.id, s.name,
               AVG(g.grade) as average_grade,
               ROW_NUMBER() OVER (ORDER BY AVG(g.grade) DESC) as rank
        FROM Students s
        JOIN Grades g ON s.id = g.student_id
        GROUP BY s.id
      )
      SELECT * FROM ranked_students WHERE id = ?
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
   * Delete a grade record
   */
  static deleteGrade(gradeId, callback) {
    const query = 'DELETE FROM Grades WHERE id = ?';

    db.run(query, [gradeId], function (err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { message: 'Grade deleted successfully' });
      }
    });
  }
}

module.exports = Grade;
