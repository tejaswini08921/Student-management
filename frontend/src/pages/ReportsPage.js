import React, { useState, useEffect } from 'react';
import { ReportService } from '../services/api';
import {
  GradeDistributionChart,
  SubjectAverageChart,
  TopStudentsChart,
  ClassStatisticsChart
} from '../components/Charts';

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState('top-students');
  const [topStudents, setTopStudents] = useState([]);
  const [rankList, setRankList] = useState([]);
  const [subjectAverages, setSubjectAverages] = useState([]);
  const [classStats, setClassStats] = useState(null);
  const [gradeDistribution, setGradeDistribution] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    setLoading(true);
    setError('');

    Promise.all([
      ReportService.generateTopStudentsReport(5),
      ReportService.generateRankList(),
      ReportService.generateSubjectAverageReport(),
      ReportService.generateClassStatisticsReport()
    ])
      .then(([topRes, rankRes, subjectRes, classRes]) => {
        setTopStudents(topRes.data.topStudents);
        setRankList(rankRes.data.students);
        setSubjectAverages(subjectRes.data.subjects);
        setClassStats(classRes.data.overallStats);
        setGradeDistribution(classRes.data.gradeDistribution);
      })
      .catch(err => {
        setError('Failed to load reports');
        console.error(err);
      })
      .finally(() => setLoading(false));
  };

  const handleExportCSV = (reportType) => {
    ReportService.exportReportAsCSV(reportType)
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${reportType}_report.csv`);
        document.body.appendChild(link);
        link.click();
        link.parentElement.removeChild(link);
      })
      .catch(err => {
        setError('Failed to export report');
      });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-10">
        <span className="text-5xl">📊</span>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Reports & Analytics
        </h1>
      </div>

      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-4 shadow-lg">
          ❌ {error}
        </div>
      )}

      <div className="mb-8 flex gap-2 flex-wrap">
        {[
          { id: 'top-students', icon: '⭐', label: 'Top Students' },
          { id: 'rank-list', icon: '🏆', label: 'Rank List' },
          { id: 'subject-average', icon: '📚', label: 'Subject Average' },
          { id: 'class-statistics', icon: '📈', label: 'Class Stats' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-lg font-bold transition transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-300'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-16">
          <div className="inline-block">
            <div className="spinner" style={{width: '50px', height: '50px'}}></div>
            <p className="mt-4 text-lg text-gray-600 font-semibold">Loading reports...</p>
          </div>
        </div>
      ) : (
        <>
          {activeTab === 'top-students' && (
            <div>
              <div className="mb-6">
                <button
                  onClick={() => handleExportCSV('top_students')}
                  className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 transition transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2"
                >
                  <span>📥</span> Export as CSV
                </button>
              </div>
              <TopStudentsChart students={topStudents} />
              <div className="bg-white shadow-xl rounded-lg p-8 mt-8">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-3xl">⭐</span>
                  <h3 className="text-2xl font-bold">Top 5 Students</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      <tr>
                        <th className="px-6 py-3 text-left font-bold">🥇 Rank</th>
                        <th className="px-6 py-3 text-left font-bold">👤 Name</th>
                        <th className="px-6 py-3 text-left font-bold">🎓 Roll</th>
                        <th className="px-6 py-3 text-center font-bold">📊 Avg Grade</th>
                        <th className="px-6 py-3 text-center font-bold">📚 Subjects</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topStudents.map((student, index) => (
                        <tr key={student.id} className={`transition hover:bg-purple-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                          <td className="px-6 py-3 font-bold text-purple-600">{student.rank}</td>
                          <td className="px-6 py-3 font-semibold">{student.name}</td>
                          <td className="px-6 py-3">{student.roll_number}</td>
                          <td className="px-6 py-3 text-center"><span className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-3 py-1 rounded-full font-bold">{student.average_grade.toFixed(2)}</span></td>
                          <td className="px-6 py-3 text-center"><span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold">{student.total_subjects}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rank-list' && (
            <div>
              <div className="mb-6">
                <button
                  onClick={() => handleExportCSV('rank_list')}
                  className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 transition transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2"
                >
                  <span>📥</span> Export as CSV
                </button>
              </div>
              <div className="bg-white shadow-xl rounded-lg p-8">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-3xl">🏆</span>
                  <h3 className="text-2xl font-bold">Complete Rank List</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      <tr>
                        <th className="px-6 py-3 text-left font-bold">🥇 Rank</th>
                        <th className="px-6 py-3 text-left font-bold">👤 Name</th>
                        <th className="px-6 py-3 text-left font-bold">🎓 Roll</th>
                        <th className="px-6 py-3 text-center font-bold">📊 Avg Grade</th>
                        <th className="px-6 py-3 text-center font-bold">📚 Subjects</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rankList.map((student, index) => (
                        <tr key={student.id} className={`transition hover:bg-purple-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                          <td className="px-6 py-3 font-bold text-purple-600">{student.rank}</td>
                          <td className="px-6 py-3 font-semibold">{student.name}</td>
                          <td className="px-6 py-3">{student.roll_number}</td>
                          <td className="px-6 py-3 text-center"><span className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-3 py-1 rounded-full font-bold">{student.average_grade.toFixed(2)}</span></td>
                          <td className="px-6 py-3 text-center"><span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold">{student.total_subjects}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'subject-average' && (
            <div>
              <div className="mb-6">
                <button
                  onClick={() => handleExportCSV('subject_average')}
                  className="px-6 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 transition transform hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2"
                >
                  <span>📥</span> Export as CSV
                </button>
              </div>
              <SubjectAverageChart subjects={subjectAverages} />
              <div className="bg-white shadow-xl rounded-lg p-8 mt-8">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-3xl">📚</span>
                  <h3 className="text-2xl font-bold">Subject-wise Statistics</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                      <tr>
                        <th className="px-6 py-3 text-left font-bold">📚 Subject</th>
                        <th className="px-6 py-3 text-center font-bold">🔖 Code</th>
                        <th className="px-6 py-3 text-center font-bold">📊 Avg</th>
                        <th className="px-6 py-3 text-center font-bold">📉 Min</th>
                        <th className="px-6 py-3 text-center font-bold">📈 Max</th>
                        <th className="px-6 py-3 text-center font-bold">👥 Count</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subjectAverages.map((subject, index) => (
                        <tr key={subject.id} className={`transition hover:bg-purple-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                          <td className="px-6 py-3 font-semibold">{subject.subject_name}</td>
                          <td className="px-6 py-3 text-center"><span className="bg-purple-100 text-purple-800 px-2 py-1 rounded font-bold">{subject.subject_code}</span></td>
                          <td className="px-6 py-3 text-center"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-bold">{(subject.average_grade || 0).toFixed(2)}</span></td>
                          <td className="px-6 py-3 text-center">{subject.min_grade}</td>
                          <td className="px-6 py-3 text-center">{subject.max_grade}</td>
                          <td className="px-6 py-3 text-center"><span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-bold">{subject.total_grades}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'class-statistics' && (
            <div>
              <ClassStatisticsChart stats={classStats} />
              <GradeDistributionChart data={gradeDistribution} />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 mt-8">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-6 shadow-lg">
                  <p className="text-sm opacity-90 flex items-center gap-2"><span>👥</span> Total Students</p>
                  <p className="text-4xl font-bold mt-2">{classStats?.totalStudents}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-6 shadow-lg">
                  <p className="text-sm opacity-90 flex items-center gap-2"><span>📊</span> Class Average</p>
                  <p className="text-4xl font-bold mt-2">{classStats?.classAverage}</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-lg p-6 shadow-lg">
                  <p className="text-sm opacity-90 flex items-center gap-2"><span>📈</span> Highest Grade</p>
                  <p className="text-4xl font-bold mt-2">{classStats?.classMax}</p>
                </div>
                <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-lg p-6 shadow-lg">
                  <p className="text-sm opacity-90 flex items-center gap-2"><span>📉</span> Lowest Grade</p>
                  <p className="text-4xl font-bold mt-2">{classStats?.classMin}</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
