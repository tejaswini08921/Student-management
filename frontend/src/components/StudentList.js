import React from 'react';

export default function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="card bg-white shadow-xl rounded-lg overflow-hidden">
      <div className="p-8">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-3xl">👥</span>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Students List
          </h2>
          <span className="ml-auto bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full font-bold">
            {students.length} Students
          </span>
        </div>
        
        {students.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <p className="text-xl text-gray-500 font-semibold">No students found.</p>
            <p className="text-gray-400 mt-2">Add your first student to get started!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left font-bold">🎓 Roll</th>
                  <th className="px-6 py-4 text-left font-bold">👤 Name</th>
                  <th className="px-6 py-4 text-left font-bold">📧 Email</th>
                  <th className="px-6 py-4 text-left font-bold">📱 Phone</th>
                  <th className="px-6 py-4 text-center font-bold">⭐ Avg Grade</th>
                  <th className="px-6 py-4 text-center font-bold">⚙️ Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <tr 
                    key={student.id} 
                    className={`transition hover:bg-purple-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                  >
                    <td className="px-6 py-4 font-semibold text-purple-600">{student.roll_number}</td>
                    <td className="px-6 py-4 font-semibold text-gray-800">{student.name}</td>
                    <td className="px-6 py-4 text-gray-600">{student.email || '—'}</td>
                    <td className="px-6 py-4 text-gray-600">{student.phone || '—'}</td>
                    <td className="px-6 py-4 text-center">
                      {student.grades && student.grades.length > 0 ? (
                        <span className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-3 py-1 rounded-full font-bold text-xs">
                          {(student.grades.reduce((a, b) => a + b, 0) / student.grades.length).toFixed(2)}
                        </span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => onEdit(student)}
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-2 px-4 rounded-lg mr-2 transition transform hover:scale-105 active:scale-95 inline-block"
                        title="Edit student"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
                            onDelete(student.id);
                          }
                        }}
                        className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-2 px-4 rounded-lg transition transform hover:scale-105 active:scale-95 inline-block"
                        title="Delete student"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
