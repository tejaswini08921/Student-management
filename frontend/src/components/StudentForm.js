import React, { useState, useEffect } from 'react';
import { StudentService } from '../services/api';

export default function StudentForm({ student, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    roll_number: '',
    name: '',
    email: '',
    phone: '',
    date_of_birth: ''
  });

  useEffect(() => {
    if (student) {
      setFormData(student);
    }
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      roll_number: '',
      name: '',
      email: '',
      phone: '',
      date_of_birth: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="card bg-gradient-to-br from-white to-gray-50 shadow-lg rounded-lg px-8 pt-6 pb-8 mb-4">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-3xl">{student ? '✏️' : '➕'}</span>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          {student ? 'Update Student' : 'Add New Student'}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="input-group">
          <label className="block text-gray-700 text-sm font-bold mb-2 flex items-center gap-2">
            <span>🎓</span> Roll Number
          </label>
          <input
            type="text"
            name="roll_number"
            value={formData.roll_number}
            onChange={handleChange}
            disabled={student ? true : false}
            className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition ${student ? 'bg-gray-100 cursor-not-allowed' : 'hover:border-purple-400'}`}
            placeholder="e.g., STU001"
            required
          />
        </div>

        <div className="input-group">
          <label className="block text-gray-700 text-sm font-bold mb-2 flex items-center gap-2">
            <span>👤</span> Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
            placeholder="Enter student name"
            required
          />
        </div>

        <div className="input-group">
          <label className="block text-gray-700 text-sm font-bold mb-2 flex items-center gap-2">
            <span>📧</span> Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
            placeholder="student@example.com"
          />
        </div>

        <div className="input-group">
          <label className="block text-gray-700 text-sm font-bold mb-2 flex items-center gap-2">
            <span>📱</span> Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div className="col-span-1 md:col-span-2 input-group">
          <label className="block text-gray-700 text-sm font-bold mb-2 flex items-center gap-2">
            <span>🎂</span> Date of Birth
          </label>
          <input
            type="date"
            name="date_of_birth"
            value={formData.date_of_birth}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-8">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 transition transform hover:scale-105 active:scale-95"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 transition transform hover:scale-105 active:scale-95 shadow-lg"
        >
          {student ? '💾 Update Student' : '➕ Add Student'}
        </button>
      </div>
    </form>
  );
}
