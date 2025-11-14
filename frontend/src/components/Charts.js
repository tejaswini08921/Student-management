import React from 'react';
import { Bar, Pie, Line, Doughnut } from 'react-chartjs-2';
import Chart from 'chart.js/auto';

// GradeDistributionChart - Shows distribution of grades across students
export function GradeDistributionChart({ data }) {
  const chartData = {
    labels: data.map(d => d.grade_band),
    datasets: [
      {
        label: 'Number of Students',
        data: data.map(d => d.count),
        backgroundColor: [
          '#10b981', // A - Green
          '#3b82f6', // B - Blue
          '#f59e0b', // C - Amber
          '#ef4444', // D - Red
          '#6b7280'  // F - Gray
        ],
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  return (
    <div className="bg-white shadow-md rounded p-6 mb-6">
      <h3 className="text-lg font-bold mb-4">Grade Distribution</h3>
      <div className="relative h-64">
        <Pie data={chartData} options={{ maintainAspectRatio: false }} />
      </div>
    </div>
  );
}

// SubjectAverageChart - Shows average grade per subject
export function SubjectAverageChart({ subjects }) {
  const chartData = {
    labels: subjects.map(s => s.subject_name),
    datasets: [
      {
        label: 'Average Grade',
        data: subjects.map(s => s.average_grade),
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        borderColor: 'rgb(54, 162, 235)',
        borderWidth: 2,
        fill: true
      }
    ]
  };

  return (
    <div className="bg-white shadow-md rounded p-6 mb-6">
      <h3 className="text-lg font-bold mb-4">Subject-wise Average Grades</h3>
      <div className="relative h-64">
        <Bar 
          data={chartData} 
          options={{ 
            indexAxis: 'y',
            maintainAspectRatio: false,
            scales: { x: { beginAtZero: true, max: 100 } }
          }} 
        />
      </div>
    </div>
  );
}

// TopStudentsChart - Shows top performing students
export function TopStudentsChart({ students }) {
  const chartData = {
    labels: students.map(s => s.name),
    datasets: [
      {
        label: 'Average Grade',
        data: students.map(s => s.average_grade),
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
        borderColor: 'rgb(75, 192, 192)',
        borderWidth: 2
      }
    ]
  };

  return (
    <div className="bg-white shadow-md rounded p-6 mb-6">
      <h3 className="text-lg font-bold mb-4">Top Performing Students</h3>
      <div className="relative h-64">
        <Bar data={chartData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }} />
      </div>
    </div>
  );
}

// AttendanceChart - Shows attendance trends
export function AttendanceChart({ attendanceData }) {
  const chartData = {
    labels: ['Present', 'Absent', 'Leave'],
    datasets: [
      {
        label: 'Attendance',
        data: [
          attendanceData.present_days || 0,
          attendanceData.absent_days || 0,
          attendanceData.leave_days || 0
        ],
        backgroundColor: [
          '#10b981', // Present - Green
          '#ef4444', // Absent - Red
          '#f59e0b'  // Leave - Amber
        ],
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  return (
    <div className="bg-white shadow-md rounded p-6 mb-6">
      <h3 className="text-lg font-bold mb-4">Attendance Summary</h3>
      <div className="relative h-64">
        <Doughnut data={chartData} options={{ maintainAspectRatio: false }} />
      </div>
    </div>
  );
}

// ClassStatisticsChart - Shows class-wide statistics
export function ClassStatisticsChart({ stats }) {
  const chartData = {
    labels: ['Average', 'Min', 'Max'],
    datasets: [
      {
        label: 'Grade Statistics',
        data: [stats.classAverage, stats.classMin, stats.classMax],
        borderColor: ['rgb(75, 192, 192)', 'rgb(255, 99, 132)', 'rgb(54, 162, 235)'],
        backgroundColor: [
          'rgba(75, 192, 192, 0.5)',
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)'
        ],
        borderWidth: 2,
        tension: 0.1
      }
    ]
  };

  return (
    <div className="bg-white shadow-md rounded p-6 mb-6">
      <h3 className="text-lg font-bold mb-4">Class Statistics</h3>
      <div className="relative h-64">
        <Line data={chartData} options={{ maintainAspectRatio: false }} />
      </div>
    </div>
  );
}

export default {
  GradeDistributionChart,
  SubjectAverageChart,
  TopStudentsChart,
  AttendanceChart,
  ClassStatisticsChart
};
