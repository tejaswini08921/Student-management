const ReportGenerator = require('../utils/reportGenerator');

/**
 * Report Controller
 * Handles report generation requests
 */

// Generate rank list
exports.generateRankList = (req, res) => {
  ReportGenerator.generateRankList((err, report) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(report);
  });
};

// Generate top students report
exports.generateTopStudentsReport = (req, res) => {
  const { limit = 5 } = req.query;

  ReportGenerator.generateTopStudentsReport(parseInt(limit), (err, report) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(report);
  });
};

// Generate subject average report
exports.generateSubjectAverageReport = (req, res) => {
  ReportGenerator.generateSubjectAverageReport((err, report) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(report);
  });
};

// Generate student performance summary
exports.generateStudentPerformanceSummary = (req, res) => {
  const { studentId } = req.params;

  ReportGenerator.generateStudentPerformanceSummary(studentId, (err, report) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(report);
  });
};

// Generate class statistics
exports.generateClassStatisticsReport = (req, res) => {
  ReportGenerator.generateClassStatisticsReport((err, report) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(report);
  });
};

// Export report as CSV
exports.exportReportAsCSV = (req, res) => {
  const { reportType = 'rank_list' } = req.query;

  if (reportType === 'rank_list') {
    ReportGenerator.generateRankList((err, report) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      const csv = ReportGenerator.exportReportAsCSV(report, 'rank_list');
      res.header('Content-Type', 'text/csv');
      res.header('Content-Disposition', 'attachment; filename="rank_list.csv"');
      res.send(csv);
    });
  } else if (reportType === 'top_students') {
    ReportGenerator.generateTopStudentsReport(5, (err, report) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      const csv = ReportGenerator.exportReportAsCSV(report, 'top_students');
      res.header('Content-Type', 'text/csv');
      res.header('Content-Disposition', 'attachment; filename="top_students.csv"');
      res.send(csv);
    });
  } else if (reportType === 'subject_average') {
    ReportGenerator.generateSubjectAverageReport((err, report) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      const csv = ReportGenerator.exportReportAsCSV(report, 'subject_average');
      res.header('Content-Type', 'text/csv');
      res.header('Content-Disposition', 'attachment; filename="subject_average.csv"');
      res.send(csv);
    });
  }
};
