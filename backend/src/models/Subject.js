const db = require('../database/database');

/**
 * Subject Model Class
 */
class Subject {
  /**
   * Add a new subject
   */
  static addSubject(subjectData, callback) {
    const { subject_name, subject_code } = subjectData;

    const query = `
      INSERT INTO Subjects (subject_name, subject_code)
      VALUES (?, ?)
    `;

    db.run(query, [subject_name, subject_code], function (err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { id: this.lastID, ...subjectData });
      }
    });
  }

  /**
   * Get all subjects
   */
  static getAllSubjects(callback) {
    const query = `SELECT * FROM Subjects ORDER BY subject_name ASC`;

    db.all(query, [], (err, rows) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, rows);
      }
    });
  }

  /**
   * Get subject by ID
   */
  static getSubjectById(id, callback) {
    const query = `SELECT * FROM Subjects WHERE id = ?`;

    db.get(query, [id], (err, row) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, row);
      }
    });
  }

  /**
   * Delete subject
   */
  static deleteSubject(id, callback) {
    const query = 'DELETE FROM Subjects WHERE id = ?';

    db.run(query, [id], function (err) {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { message: 'Subject deleted successfully' });
      }
    });
  }
}

module.exports = Subject;
