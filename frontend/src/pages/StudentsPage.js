import React, { useState, useEffect } from 'react';
import { StudentService, SubjectService } from '../services/api';
import StudentForm from '../components/StudentForm';
import StudentList from '../components/StudentList';
import SearchFilters from '../components/SearchFilters';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadStudents();
    loadSubjects();
  }, []);

  const loadStudents = () => {
    setLoading(true);
    StudentService.getAllStudents()
      .then(response => {
        setStudents(response.data.students);
        setError('');
      })
      .catch(err => {
        setError('Failed to load students');
        console.error(err);
      })
      .finally(() => setLoading(false));
  };

  const loadSubjects = () => {
    SubjectService.getAllSubjects()
      .then(response => {
        setSubjects(response.data.subjects);
      })
      .catch(err => {
        console.error('Failed to load subjects:', err);
      });
  };

  const handleAddStudent = (formData) => {
    if (selectedStudent) {
      StudentService.updateStudent(selectedStudent.id, formData)
        .then(response => {
          setSuccess('Student updated successfully!');
          loadStudents();
          setShowForm(false);
          setSelectedStudent(null);
        })
        .catch(err => {
          setError(err.response?.data?.error || 'Failed to update student');
        });
    } else {
      StudentService.addStudent(formData)
        .then(response => {
          setSuccess('Student added successfully!');
          loadStudents();
          setShowForm(false);
        })
        .catch(err => {
          setError(err.response?.data?.error || 'Failed to add student');
        });
    }
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setShowForm(true);
  };

  const handleDeleteStudent = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      StudentService.deleteStudent(id)
        .then(response => {
          setSuccess('Student deleted successfully!');
          loadStudents();
        })
        .catch(err => {
          setError(err.response?.data?.error || 'Failed to delete student');
        });
    }
  };

  const handleSearch = (criteria) => {
    setLoading(true);
    StudentService.advancedSearch(criteria)
      .then(response => {
        setStudents(response.data.students);
        setError('');
      })
      .catch(err => {
        setError('Search failed');
      })
      .finally(() => setLoading(false));
  };

  const handleSort = (sortOrder) => {
    StudentService.sortByAverageGrade(sortOrder)
      .then(response => {
        setStudents(response.data.students);
      })
      .catch(err => {
        setError('Sort failed');
      });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-3">
          <span className="text-5xl">👥</span>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Student Management
          </h1>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-4 flex justify-between items-center shadow-lg">
          <span>❌ {error}</span>
          <button onClick={() => setError('')} className="cursor-pointer hover:opacity-75 text-xl">✕</button>
        </div>
      )}

      {success && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg mb-4 flex justify-between items-center shadow-lg">
          <span>✅ {success}</span>
          <button onClick={() => setSuccess('')} className="cursor-pointer hover:opacity-75 text-xl">✕</button>
        </div>
      )}

      <SearchFilters onSearch={handleSearch} onSort={handleSort} subjects={subjects} />

      <div className="mb-8">
        <button
          onClick={() => {
            setShowForm(!showForm);
            setSelectedStudent(null);
          }}
          className={`px-8 py-4 rounded-lg font-bold text-white transition transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2 ${
            showForm 
              ? 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600' 
              : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
          }`}
        >
          <span>{showForm ? '🔒' : '➕'}</span>
          {showForm ? 'Hide Form' : 'Add New Student'}
        </button>
      </div>

      {showForm && (
        <StudentForm
          student={selectedStudent}
          onSubmit={handleAddStudent}
          onCancel={() => {
            setShowForm(false);
            setSelectedStudent(null);
          }}
        />
      )}

      {loading ? (
        <div className="text-center py-16">
          <div className="inline-block">
            <div className="spinner" style={{width: '50px', height: '50px'}}></div>
            <p className="mt-4 text-lg text-gray-600 font-semibold">Loading students...</p>
          </div>
        </div>
      ) : (
        <StudentList
          students={students}
          onEdit={handleEditStudent}
          onDelete={handleDeleteStudent}
        />
      )}
    </div>
  );
}
