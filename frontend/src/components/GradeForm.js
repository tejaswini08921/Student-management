import React, { useState } from 'react';
import { GradeService } from '../services/api';

export default function GradeForm({ studentId, subjects, onGradeAdded }) {
  const [formData, setFormData] = useState({
    student_id: studentId,
    subject_id: '',
    grade: '',
    exam_date: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.subject_id || !formData.grade) {
      setError('Please fill all fields');
      return;
    }

    const grade = parseFloat(formData.grade);
    if (grade < 0 || grade > 100) {
      setError('Grade must be between 0 and 100');
      return;
    }

    GradeService.addGrade(formData)
      .then(response => {
        setSuccess('Grade added successfully!');
        setFormData({
          student_id: studentId,
          subject_id: '',
          grade: '',
          exam_date: ''
        });
        if (onGradeAdded) {
          onGradeAdded(response.data);
        }
      })
      .catch(err => {
        setError(err.response?.data?.error || 'Failed to add grade');
      });
  };

  return (
    <form onSubmit={handleSubmit} className="card bg-gradient-to-br from-white to-gray-50 shadow-lg rounded-lg p-8 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">📝</span>
        <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Add/Update Grade
        </h3>
      </div>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-4 flex justify-between items-center">
          <span>❌ {error}</span>
        </div>
      )}
      {success && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg mb-4 flex justify-between items-center">
          <span>✅ {success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="input-group">
          <label className="block text-sm font-bold mb-2 flex items-center gap-2">
            <span>📚</span> Subject
          </label>
          <select
            name="subject_id"
            value={formData.subject_id}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
            required
          >
            <option value="">Select Subject</option>
            {subjects.map(subject => (
              <option key={subject.id} value={subject.id}>
                {subject.subject_name}
              </option>
            ))}
          </select>
        </div>

        <div className="input-group">
          <label className="block text-sm font-bold mb-2 flex items-center gap-2">
            <span>📊</span> Grade (0-100)
          </label>
          <input
            type="number"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            min="0"
            max="100"
            step="0.5"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
            placeholder="85.5"
            required
          />
        </div>

        <div className="input-group">
          <label className="block text-sm font-bold mb-2 flex items-center gap-2">
            <span>📅</span> Exam Date
          </label>
          <input
            type="date"
            name="exam_date"
            value={formData.exam_date}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 transition transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2"
          >
            <span>➕</span> Add Grade
          </button>
        </div>
      </div>
    </form>
  );
}
