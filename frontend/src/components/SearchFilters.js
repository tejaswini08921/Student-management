import React, { useState } from 'react';

export default function SearchFilters({ onSearch, onSort, subjects = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [gradeRange, setGradeRange] = useState({ min: 0, max: 100 });
  const [sortOrder, setSortOrder] = useState('desc');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({
      name: searchTerm,
      subject: selectedSubject,
      minGrade: gradeRange.min,
      maxGrade: gradeRange.max
    });
  };

  const handleSort = (e) => {
    const order = e.target.value;
    setSortOrder(order);
    onSort(order);
  };

  return (
    <div className="card bg-gradient-to-br from-white to-gray-50 shadow-xl rounded-lg p-8 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-3xl">🔍</span>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Search & Filter Students
        </h2>
      </div>

      <form onSubmit={handleSearch} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Name Search */}
          <div className="input-group">
            <label className="block text-sm font-bold mb-2 flex items-center gap-2">
              <span>👤</span> Student Name
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
            />
          </div>

          {/* Subject Filter */}
          <div className="input-group">
            <label className="block text-sm font-bold mb-2 flex items-center gap-2">
              <span>📚</span> Subject
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
            >
              <option value="">All Subjects</option>
              {subjects.map(subject => (
                <option key={subject.id} value={subject.subject_name}>
                  {subject.subject_name}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Order */}
          <div className="input-group">
            <label className="block text-sm font-bold mb-2 flex items-center gap-2">
              <span>↕️</span> Sort Order
            </label>
            <select
              value={sortOrder}
              onChange={handleSort}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
            >
              <option value="desc">⬆️ Highest Grade First</option>
              <option value="asc">⬇️ Lowest Grade First</option>
            </select>
          </div>

          {/* Min Grade */}
          <div className="input-group">
            <label className="block text-sm font-bold mb-2 flex items-center gap-2">
              <span>📊</span> Min Grade
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={gradeRange.min}
              onChange={(e) => setGradeRange({ ...gradeRange, min: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
              placeholder="0"
            />
          </div>

          {/* Max Grade */}
          <div className="input-group">
            <label className="block text-sm font-bold mb-2 flex items-center gap-2">
              <span>📈</span> Max Grade
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={gradeRange.max}
              onChange={(e) => setGradeRange({ ...gradeRange, max: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition hover:border-purple-400"
              placeholder="100"
            />
          </div>
        </div>

        <div className="flex gap-4 flex-wrap">
          <button
            type="submit"
            className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 transition transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2"
          >
            <span>🔍</span> Search
          </button>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setSelectedSubject('');
              setGradeRange({ min: 0, max: 100 });
              onSearch({ name: '', subject: '', minGrade: 0, maxGrade: 100 });
            }}
            className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 transition transform hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>↻</span> Reset
          </button>
        </div>
      </form>
    </div>
  );
}
