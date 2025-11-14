# Quick Start Guide

## 5-Minute Quick Start

### Prerequisites
- Node.js installed ([Download here](https://nodejs.org))
- Git (optional)

### Step 1: Navigate to Project
```bash
cd "STUDEN MANAGEMENT"
```

### Step 2: Install Backend (Terminal 1)
```bash
cd backend
npm install
npm start
```

Wait for: `Server running on http://localhost:5000`

### Step 3: Install Frontend (Terminal 2)
```bash
cd frontend
npm install
npm start
```

Wait for: Browser opens at `http://localhost:3000`

### Step 4: Start Using!
1. Add subjects first
2. Add students
3. Add grades to students
4. View reports and charts

---

## Key Features to Try

### 1. Add a Subject
- Go to Subjects (if available) or use API
- Add "Mathematics" with code "MAT101"

### 2. Add a Student
- Click "Add New Student"
- Fill in details
- Click "Add Student"

### 3. Add Grades
- Search for the student
- Add grades for each subject

### 4. View Reports
- Click "Reports & Analytics"
- See charts and rankings
- Export as CSV

### 5. Search & Filter
- Use the search filters to find students
- Filter by grade range, subject, or name
- Sort by highest/lowest grades

---

## API Quick Access

| Feature | URL |
|---------|-----|
| All Students | http://localhost:5000/api/students |
| Top 5 Students | http://localhost:5000/api/grades?limit=5 |
| Rank List | http://localhost:5000/api/reports/rank-list |
| Class Stats | http://localhost:5000/api/reports/class-statistics |
| API Docs | http://localhost:5000/api/docs |

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Open DevTools | F12 |
| Search | Ctrl+F |
| Refresh | Ctrl+R |
| New Tab | Ctrl+T |

---

## Sample Data for Testing

### Students
```
Roll Number: STU001, Name: Aarav Kumar
Roll Number: STU002, Name: Bhavna Singh
Roll Number: STU003, Name: Chitra Patel
```

### Subjects
```
Mathematics (MAT101)
English (ENG101)
Science (SCI101)
History (HIS101)
Geography (GEO101)
```

### Grades
```
STU001 - Mathematics: 92
STU001 - English: 88
STU002 - Mathematics: 85
STU002 - Science: 90
```

---

## Troubleshooting

**Port already in use?**
```bash
# Change port in backend/.env
PORT=5001
```

**Can't connect to backend?**
- Check if backend is running on port 5000
- Check frontend/.env has correct API URL

**Database issues?**
```bash
# Reset database
rm backend/data/students.db
npm start  # Backend recreates on start
```

---

## File Structure Overview

```
STUDEN MANAGEMENT/
├── backend/              # Node.js Express API
│   ├── src/
│   │   ├── models/       # Database models
│   │   ├── routes/       # API routes
│   │   ├── controllers/  # Business logic
│   │   └── utils/        # Algorithms & utilities
│   ├── package.json
│   └── data/             # SQLite database
├── frontend/             # React UI
│   ├── src/
│   │   ├── pages/        # Main pages
│   │   ├── components/   # UI components
│   │   └── services/     # API calls
│   └── package.json
├── README.md             # Full documentation
├── INSTALLATION.md       # Setup guide
└── API_DOCUMENTATION.md  # API reference
```

---

## Next Steps

1. ✅ Started both servers
2. ✅ Opened http://localhost:3000
3. Add subjects
4. Add students  
5. Add grades
6. Generate reports
7. Try searching and filtering
8. Download CSV reports

---

## Need Help?

- **Setup Issues**: See `INSTALLATION.md`
- **API Questions**: See `API_DOCUMENTATION.md`
- **Feature Guide**: See `README.md`
- **Browser Console**: Press F12 for errors

---

## Keyboard Shortcuts for Terminal

### Windows (PowerShell)
- Stop server: `Ctrl+C`
- Clear screen: `clear`
- New terminal: `Ctrl+Shift+N` in VS Code

### macOS/Linux
- Stop server: `Ctrl+C`
- Clear screen: `clear`
- New terminal: `Cmd+T` in Terminal

---

## Performance Tips

1. **Clear Browser Cache**: Ctrl+Shift+Delete
2. **Use Chrome DevTools**: F12 → Performance tab
3. **Check Network Tab**: F12 → Network for slow requests
4. **Restart if Slow**: Stop and restart servers

---

## Windows Users Note

- Use PowerShell or Command Prompt
- No changes needed to commands
- Ensure Node.js is in PATH
- May need Admin for npm install

---

## macOS Users Note

- Use Terminal
- May need Xcode Command Line Tools
- Install if needed: `xcode-select --install`

---

## Linux Users Note

- Use Bash or Zsh
- Ensure Node.js is installed
- May need `sudo` for npm install

---

**Ready to get started? Open two terminals and follow Step 1-3 above!**

Questions? Check the documentation files or API docs at http://localhost:5000/api/docs
