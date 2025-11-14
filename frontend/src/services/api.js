import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Student API Service
 */
export const StudentService = {
  // Add student
  addStudent: (studentData) => apiClient.post('/students', studentData),
  
  // Get all students
  getAllStudents: () => apiClient.get('/students'),
  
  // Get student by ID
  getStudentById: (id) => apiClient.get(`/students/${id}`),
  
  // Update student
  updateStudent: (id, studentData) => apiClient.put(`/students/${id}`, studentData),
  
  // Delete student
  deleteStudent: (id) => apiClient.delete(`/students/${id}`),
  
  // Search by name
  searchByName: (name) => apiClient.get('/students/search/name', { params: { name } }),
  
  // Filter by subject
  getStudentsBySubject: (subject) => apiClient.get('/students/filter/subject', { params: { subject } }),
  
  // Filter by grade range
  filterByGradeRange: (minGrade, maxGrade) => 
    apiClient.get('/students/filter/grade-range', { params: { minGrade, maxGrade } }),
  
  // Sort by average grade
  sortByAverageGrade: (sortOrder = 'desc') => 
    apiClient.get('/students/sort/average-grade', { params: { sortOrder } }),
  
  // Advanced search
  advancedSearch: (criteria) => 
    apiClient.get('/students/search/advanced', { params: criteria })
};

/**
 * Grade API Service
 */
export const GradeService = {
  // Add grade
  addGrade: (gradeData) => apiClient.post('/grades', gradeData),
  
  // Get student grades
  getStudentGrades: (studentId) => apiClient.get(`/grades/student/${studentId}`),
  
  // Get average grade
  getStudentAverageGrade: (studentId) => apiClient.get(`/grades/average/${studentId}`),
  
  // Get top students
  getTopStudents: (limit = 5) => apiClient.get('/grades', { params: { limit } }),
  
  // Get top students by subject
  getTopStudentsBySubject: (subject, limit = 5) => 
    apiClient.get('/grades/top/subject', { params: { subject, limit } }),
  
  // Get subject averages
  getSubjectAverages: () => apiClient.get('/grades/analytics/subject-averages'),
  
  // Get student rank
  getStudentRank: (studentId) => apiClient.get(`/grades/rank/${studentId}`),
  
  // Delete grade
  deleteGrade: (gradeId) => apiClient.delete(`/grades/${gradeId}`)
};

/**
 * Subject API Service
 */
export const SubjectService = {
  // Add subject
  addSubject: (subjectData) => apiClient.post('/subjects', subjectData),
  
  // Get all subjects
  getAllSubjects: () => apiClient.get('/subjects'),
  
  // Get subject by ID
  getSubjectById: (id) => apiClient.get(`/subjects/${id}`),
  
  // Delete subject
  deleteSubject: (id) => apiClient.delete(`/subjects/${id}`)
};

/**
 * Attendance API Service
 */
export const AttendanceService = {
  // Mark attendance
  markAttendance: (attendanceData) => apiClient.post('/attendance', attendanceData),
  
  // Get student attendance
  getStudentAttendance: (studentId) => apiClient.get(`/attendance/student/${studentId}`),
  
  // Get attendance percentage
  getAttendancePercentage: (studentId) => apiClient.get(`/attendance/percentage/${studentId}`),
  
  // Get attendance summary
  getAttendanceSummary: () => apiClient.get('/attendance/summary'),
  
  // Delete attendance
  deleteAttendance: (attendanceId) => apiClient.delete(`/attendance/${attendanceId}`)
};

/**
 * Report API Service
 */
export const ReportService = {
  // Generate rank list
  generateRankList: () => apiClient.get('/reports/rank-list'),
  
  // Generate top students report
  generateTopStudentsReport: (limit = 5) => 
    apiClient.get('/reports/top-students', { params: { limit } }),
  
  // Generate subject average report
  generateSubjectAverageReport: () => apiClient.get('/reports/subject-average'),
  
  // Generate student performance summary
  generateStudentPerformanceSummary: (studentId) => 
    apiClient.get(`/reports/student-performance/${studentId}`),
  
  // Generate class statistics
  generateClassStatisticsReport: () => apiClient.get('/reports/class-statistics'),
  
  // Export as CSV
  exportReportAsCSV: (reportType = 'rank_list') => 
    apiClient.get('/reports/export/csv', { 
      params: { reportType },
      responseType: 'blob'
    })
};

export default apiClient;
