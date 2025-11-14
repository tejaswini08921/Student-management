const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

// Import database initialization
require('./database/database');

// Import routes
const studentRoutes = require('./routes/studentRoutes');
const gradeRoutes = require('./routes/gradeRoutes');
const subjectRoutes = require('./routes/subjectRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API Routes
app.use('/api/students', studentRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/reports', reportRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API documentation endpoint
app.get('/api/docs', (req, res) => {
  const docs = {
    title: 'Student Grade Management System API',
    version: '1.0.0',
    baseUrl: `http://localhost:${PORT}/api`,
    endpoints: {
      students: {
        addStudent: 'POST /students',
        getAllStudents: 'GET /students',
        getStudentById: 'GET /students/:id',
        updateStudent: 'PUT /students/:id',
        deleteStudent: 'DELETE /students/:id',
        searchByName: 'GET /students/search/name?name=John',
        getStudentsBySubject: 'GET /students/filter/subject?subject=Math',
        filterByGradeRange: 'GET /students/filter/grade-range?minGrade=70&maxGrade=100',
        sortByAverageGrade: 'GET /students/sort/average-grade?sortOrder=desc',
        advancedSearch: 'GET /students/search/advanced?name=John&minGrade=70&subject=Math'
      },
      grades: {
        addGrade: 'POST /grades',
        getStudentGrades: 'GET /grades/student/:studentId',
        getStudentAverageGrade: 'GET /grades/average/:studentId',
        getTopStudents: 'GET /grades?limit=5',
        getTopStudentsBySubject: 'GET /grades/top/subject?subject=Math&limit=5',
        getSubjectAverages: 'GET /grades/analytics/subject-averages',
        getStudentRank: 'GET /grades/rank/:studentId',
        deleteGrade: 'DELETE /grades/:gradeId'
      },
      subjects: {
        addSubject: 'POST /subjects',
        getAllSubjects: 'GET /subjects',
        getSubjectById: 'GET /subjects/:id',
        deleteSubject: 'DELETE /subjects/:id'
      },
      attendance: {
        markAttendance: 'POST /attendance',
        getStudentAttendance: 'GET /attendance/student/:studentId',
        getAttendancePercentage: 'GET /attendance/percentage/:studentId',
        getAttendanceSummary: 'GET /attendance/summary',
        deleteAttendance: 'DELETE /attendance/:attendanceId'
      },
      reports: {
        generateRankList: 'GET /reports/rank-list',
        generateTopStudentsReport: 'GET /reports/top-students?limit=5',
        generateSubjectAverageReport: 'GET /reports/subject-average',
        generateStudentPerformanceSummary: 'GET /reports/student-performance/:studentId',
        generateClassStatisticsReport: 'GET /reports/class-statistics',
        exportReportAsCSV: 'GET /reports/export/csv?reportType=rank_list'
      }
    }
  };
  res.json(docs);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found. Use GET /api/docs for documentation' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`
  ╔═════════════════════════════════════════════════════╗
  ║   Student Grade Management System Backend            ║
  ║   Server running on http://localhost:${PORT}              ║
  ║   API Documentation: http://localhost:${PORT}/api/docs   ║
  ╚═════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
