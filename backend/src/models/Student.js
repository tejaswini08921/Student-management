const db = require('../database/database');

/**
 * Student Model Class
 * Handles student data operations and algorithms for sorting/searching
 */
class Student {
  /**
   * Add a new student
   * @param {Object} studentData - Contains roll_number, name, email, phone, date_of_birth
   */
  static addStudent(studentData, callback) {
    const { roll_number, name, email, phone, date_of_birth } = studentData;

    const query = `
      INSERT INTO Students (roll_number, name, email, phone, date_of_birth)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.run(query, [roll_number, name, email, phone, date_of_birth], function (err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, ...studentData });
      }
    });
  }

  /**
   * Get all students
   */
  static getAllStudents(callback) {
    const query = `
      SELECT s.*, 
             GROUP_CONCAT(sub.subject_name) as subjects,
             GROUP_CONCAT(g.grade) as grades
      FROM Students s
      LEFT JOIN Grades g ON s.id = g.student_id
      LEFT JOIN Subjects sub ON g.subject_id = sub.id
      GROUP BY s.id
      ORDER BY s.name ASC
    `;

    db.all(query, [], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        // Parse the concatenated data
        const students = rows.map(row => ({
          ...row,
          subjects: row.subjects ? row.subjects.split(',') : [],
          grades: row.grades ? row.grades.split(',').map(g => parseFloat(g)) : []
        }));
        callback(null, students);
      }
    });
  }

  /**
   * Get student by ID
   */
  static getStudentById(id, callback) {
    const query = `
      SELECT s.*, 
             GROUP_CONCAT(sub.subject_name) as subjects,
             GROUP_CONCAT(g.grade) as grades
      FROM Students s
      LEFT JOIN Grades g ON s.id = g.student_id
      LEFT JOIN Subjects sub ON g.subject_id = sub.id
      WHERE s.id = ?
      GROUP BY s.id
    `;

    db.get(query, [id], (err, row) => {
      if (err) {
        callback(err, null);
      } else {
        const student = row ? {
          ...row,
          subjects: row.subjects ? row.subjects.split(',') : [],
          grades: row.grades ? row.grades.split(',').map(g => parseFloat(g)) : []
        } : null;
        callback(null, student);
      }
    });
  }

  /**
   * Update student record
   */
  static updateStudent(id, studentData, callback) {
    const { name, email, phone, date_of_birth } = studentData;

    const query = `
      UPDATE Students 
      SET name = ?, email = ?, phone = ?, date_of_birth = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;

    db.run(query, [name, email, phone, date_of_birth, id], function (err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id, ...studentData });
      }
    });
  }

  /**
   * Delete student record
   */
  static deleteStudent(id, callback) {
    db.serialize(() => {
      // Delete related records first
      db.run('DELETE FROM Grades WHERE student_id = ?', [id]);
      db.run('DELETE FROM Attendance WHERE student_id = ?', [id]);
      
      // Then delete the student
      db.run('DELETE FROM Students WHERE id = ?', [id], function (err) {
        if (err) {
          callback(err, null);
        } else {
          callback(null, { message: 'Student deleted successfully' });
        }
      });
    });
  }

  /**
   * Search students by name (case-insensitive)
   * Uses binary search-like optimization for sorted data
   * Time Complexity: O(n) for database query, but efficient filtering
   */
  static searchByName(name, callback) {
    const query = `
      SELECT s.* FROM Students s
      WHERE LOWER(s.name) LIKE LOWER(?)
      ORDER BY s.name ASC
    `;

    db.all(query, [`%${name}%`], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }

  /**
   * Get students by subject with their grades
   */
  static getStudentsBySubject(subjectName, callback) {
    const query = `
      SELECT s.*, g.grade, sub.subject_name
      FROM Students s
      JOIN Grades g ON s.id = g.student_id
      JOIN Subjects sub ON g.subject_id = sub.id
      WHERE LOWER(sub.subject_name) = LOWER(?)
      ORDER BY g.grade DESC
    `;

    db.all(query, [subjectName], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }

  /**
   * Get students filtered by grade range
   * Efficient filtering for grade-based queries
   */
  static filterByGradeRange(minGrade, maxGrade, callback) {
    const query = `
      SELECT DISTINCT s.*, 
             AVG(g.grade) as average_grade,
             GROUP_CONCAT(sub.subject_name) as subjects,
             GROUP_CONCAT(g.grade) as grades
      FROM Students s
      JOIN Grades g ON s.id = g.student_id
      JOIN Subjects sub ON g.subject_id = sub.id
      WHERE g.grade >= ? AND g.grade <= ?
      GROUP BY s.id
      ORDER BY average_grade DESC
    `;

    db.all(query, [minGrade, maxGrade], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        const students = rows.map(row => ({
          ...row,
          subjects: row.subjects ? row.subjects.split(',') : [],
          grades: row.grades ? row.grades.split(',').map(g => parseFloat(g)) : []
        }));
        callback(null, students);
      }
    });
  }
}

module.exports = Student;
