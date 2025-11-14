# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Currently, no authentication is required. Future versions will include JWT-based authentication.

## Response Format

All API responses are in JSON format:

### Success Response
```json
{
  "data": {...},
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "error": "Error message description"
}
```

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Successful request |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid parameters |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal error |

---

## Students API

### Add Student
```
POST /api/students
Content-Type: application/json

{
  "roll_number": "STU001",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91-9876543210",
  "date_of_birth": "2005-01-15"
}
```

**Response (201)**:
```json
{
  "message": "Student added successfully",
  "student": {
    "id": 1,
    "roll_number": "STU001",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91-9876543210",
    "date_of_birth": "2005-01-15"
  }
}
```

### Get All Students
```
GET /api/students
```

**Response (200)**:
```json
{
  "totalStudents": 5,
  "students": [
    {
      "id": 1,
      "roll_number": "STU001",
      "name": "John Doe",
      "subjects": ["Math", "Science"],
      "grades": [85, 90]
    }
  ]
}
```

### Get Student by ID
```
GET /api/students/:id

Example: GET /api/students/1
```

### Update Student
```
PUT /api/students/:id
Content-Type: application/json

{
  "name": "John Smith",
  "email": "john.smith@example.com"
}
```

### Delete Student
```
DELETE /api/students/:id

Example: DELETE /api/students/1
```

### Search by Name
```
GET /api/students/search/name?name=John

Query Parameters:
- name (required): Search term
```

**Response (200)**:
```json
{
  "results": 2,
  "students": [
    {
      "id": 1,
      "name": "John Doe",
      "roll_number": "STU001"
    }
  ]
}
```

### Filter by Subject
```
GET /api/students/filter/subject?subject=Math

Query Parameters:
- subject (required): Subject name
```

### Filter by Grade Range
```
GET /api/students/filter/grade-range?minGrade=70&maxGrade=95

Query Parameters:
- minGrade (optional): Minimum grade (default: 0)
- maxGrade (optional): Maximum grade (default: 100)
```

### Sort by Average Grade
```
GET /api/students/sort/average-grade?sortOrder=desc

Query Parameters:
- sortOrder (optional): 'asc' or 'desc' (default: 'desc')
```

### Advanced Search
```
GET /api/students/search/advanced?name=John&minGrade=70&maxGrade=95&subject=Math

Query Parameters:
- name (optional): Student name
- minGrade (optional): Minimum grade
- maxGrade (optional): Maximum grade
- subject (optional): Subject name
```

---

## Grades API

### Add/Update Grade
```
POST /api/grades
Content-Type: application/json

{
  "student_id": 1,
  "subject_id": 1,
  "grade": 85.5,
  "exam_date": "2024-01-10"
}
```

**Validation**:
- Grade must be between 0 and 100
- student_id and subject_id must exist

### Get Student Grades
```
GET /api/grades/student/:studentId

Example: GET /api/grades/student/1
```

**Response (200)**:
```json
{
  "studentId": 1,
  "results": 3,
  "grades": [
    {
      "id": 1,
      "subject_name": "Math",
      "grade": 85.5,
      "exam_date": "2024-01-10"
    }
  ]
}
```

### Get Average Grade
```
GET /api/grades/average/:studentId

Example: GET /api/grades/average/1
```

**Response (200)**:
```json
{
  "average_grade": 87.5,
  "total_subjects": 3
}
```

### Get Top Students
```
GET /api/grades?limit=5

Query Parameters:
- limit (optional): Number of top students (default: 5)
```

**Response (200)**:
```json
{
  "limit": 5,
  "results": 5,
  "students": [
    {
      "id": 1,
      "name": "John Doe",
      "roll_number": "STU001",
      "average_grade": 92.5,
      "total_subjects": 4
    }
  ]
}
```

### Get Top Students by Subject
```
GET /api/grades/top/subject?subject=Math&limit=5

Query Parameters:
- subject (required): Subject name
- limit (optional): Number of top students (default: 5)
```

### Get Subject Averages
```
GET /api/grades/analytics/subject-averages
```

**Response (200)**:
```json
{
  "results": 4,
  "subjects": [
    {
      "subject_name": "Math",
      "subject_code": "MAT101",
      "average_grade": 78.5,
      "min_grade": 60,
      "max_grade": 98,
      "total_grades": 15
    }
  ]
}
```

### Get Student Rank
```
GET /api/grades/rank/:studentId

Example: GET /api/grades/rank/1
```

**Response (200)**:
```json
{
  "id": 1,
  "name": "John Doe",
  "average_grade": 92.5,
  "rank": 1
}
```

### Delete Grade
```
DELETE /api/grades/:gradeId

Example: DELETE /api/grades/5
```

---

## Subjects API

### Add Subject
```
POST /api/subjects
Content-Type: application/json

{
  "subject_name": "Mathematics",
  "subject_code": "MAT101"
}
```

### Get All Subjects
```
GET /api/subjects
```

**Response (200)**:
```json
{
  "results": 5,
  "subjects": [
    {
      "id": 1,
      "subject_name": "Mathematics",
      "subject_code": "MAT101",
      "created_at": "2024-01-01T10:00:00Z"
    }
  ]
}
```

### Get Subject by ID
```
GET /api/subjects/:id
```

### Delete Subject
```
DELETE /api/subjects/:id
```

---

## Attendance API

### Mark Attendance
```
POST /api/attendance
Content-Type: application/json

{
  "student_id": 1,
  "attendance_date": "2024-01-10",
  "status": "Present",
  "remarks": "Good attendance"
}
```

**Status Values**: "Present", "Absent", "Leave"

### Get Student Attendance
```
GET /api/attendance/student/:studentId

Example: GET /api/attendance/student/1
```

### Get Attendance Percentage
```
GET /api/attendance/percentage/:studentId

Example: GET /api/attendance/percentage/1
```

**Response (200)**:
```json
{
  "total_days": 30,
  "present_days": 28,
  "absent_days": 1,
  "leave_days": 1,
  "attendance_percentage": 93.33
}
```

### Get Attendance Summary
```
GET /api/attendance/summary
```

**Response (200)**:
```json
{
  "results": 5,
  "summary": [
    {
      "id": 1,
      "name": "John Doe",
      "roll_number": "STU001",
      "total_days": 30,
      "present_days": 28,
      "attendance_percentage": 93.33
    }
  ]
}
```

### Delete Attendance Record
```
DELETE /api/attendance/:attendanceId
```

---

## Reports API

### Generate Rank List
```
GET /api/reports/rank-list
```

**Response (200)**:
```json
{
  "title": "Student Rank List",
  "generatedAt": "2024-01-15T10:30:00Z",
  "totalStudents": 15,
  "students": [
    {
      "rank": 1,
      "name": "John Doe",
      "roll_number": "STU001",
      "average_grade": 95.5,
      "total_subjects": 5
    }
  ]
}
```

### Generate Top Students Report
```
GET /api/reports/top-students?limit=5

Query Parameters:
- limit (optional): Number of top students (default: 5)
```

### Generate Subject Average Report
```
GET /api/reports/subject-average
```

**Response (200)**:
```json
{
  "title": "Subject-wise Average Report",
  "generatedAt": "2024-01-15T10:30:00Z",
  "subjects": [
    {
      "subject_name": "Mathematics",
      "subject_code": "MAT101",
      "average_grade": 78.5,
      "min_grade": 60,
      "max_grade": 98
    }
  ]
}
```

### Generate Student Performance Summary
```
GET /api/reports/student-performance/:studentId

Example: GET /api/reports/student-performance/1
```

**Response (200)**:
```json
{
  "title": "Performance Summary for John Doe",
  "studentInfo": {
    "id": 1,
    "name": "John Doe",
    "rollNumber": "STU001"
  },
  "academicPerformance": {
    "averageGrade": 87.5,
    "minGrade": 75,
    "maxGrade": 98,
    "totalSubjects": 5,
    "grades": [...]
  },
  "attendance": {
    "total_days": 30,
    "present_days": 28,
    "attendance_percentage": 93.33
  }
}
```

### Generate Class Statistics
```
GET /api/reports/class-statistics
```

**Response (200)**:
```json
{
  "title": "Class Statistics Report",
  "overallStats": {
    "classAverage": 78.5,
    "classMin": 45,
    "classMax": 98,
    "totalStudents": 15,
    "totalSubjects": 5
  },
  "gradeDistribution": [
    {
      "grade_band": "A (90-100)",
      "count": 3,
      "percentage": 20.0
    }
  ]
}
```

### Export Report as CSV
```
GET /api/reports/export/csv?reportType=rank_list

Query Parameters:
- reportType (optional): 'rank_list', 'top_students', 'subject_average'

Returns: CSV file download
```

---

## System Endpoints

### Health Check
```
GET /api/health
```

**Response (200)**:
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-15T10:30:00Z",
  "uptime": 3600.5
}
```

### API Documentation
```
GET /api/docs
```

Returns complete API documentation in JSON format.

---

## Error Handling

### Common Error Responses

**Invalid Student ID**:
```json
{
  "error": "Student not found"
}
```

**Invalid Grade**:
```json
{
  "error": "Grade must be between 0 and 100"
}
```

**Missing Required Fields**:
```json
{
  "error": "student_id, subject_id, and grade are required"
}
```

**Database Error**:
```json
{
  "error": "UNIQUE constraint failed: Students.roll_number"
}
```

---

## Rate Limiting

No rate limiting is currently implemented. This can be added in future versions.

## Authentication

Future versions will implement:
- JWT token-based authentication
- Role-based access control
- Password hashing

---

## Code Examples

### JavaScript/Fetch API

```javascript
// Get all students
const response = await fetch('http://localhost:5000/api/students');
const data = await response.json();
console.log(data.students);

// Add a new student
const studentData = {
  roll_number: "STU002",
  name: "Jane Smith",
  email: "jane@example.com"
};

const response = await fetch('http://localhost:5000/api/students', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(studentData)
});
const result = await response.json();
```

### Python

```python
import requests

# Get all students
response = requests.get('http://localhost:5000/api/students')
students = response.json()['students']
print(students)

# Add a new grade
grade_data = {
    "student_id": 1,
    "subject_id": 1,
    "grade": 87.5,
    "exam_date": "2024-01-10"
}
response = requests.post('http://localhost:5000/api/grades', json=grade_data)
print(response.json())
```

### cURL

```bash
# Get all students
curl -X GET http://localhost:5000/api/students

# Add a student
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "roll_number": "STU003",
    "name": "Bob Wilson",
    "email": "bob@example.com"
  }'

# Get top students
curl -X GET "http://localhost:5000/api/grades?limit=10"
```

---

**Last Updated**: January 2024
**Version**: 1.0.0
