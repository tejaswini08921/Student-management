# Installation & Setup Guide

## System Requirements

- **Node.js**: v14.0 or higher
- **npm**: v6.0 or higher
- **RAM**: Minimum 2GB
- **Disk Space**: 500MB
- **OS**: Windows, macOS, or Linux

## Step-by-Step Installation

### 1. Extract Project Files

Ensure the project is extracted to a location without spaces in the path:
```
C:\Users\Akshay Shetty\Desktop\STUDEN MANAGEMENT\
```

### 2. Backend Installation

#### 2.1 Navigate to Backend Directory
```bash
cd backend
```

#### 2.2 Install Dependencies
```bash
npm install
```

This will install:
- express (Web framework)
- sqlite3 (Database)
- cors (Cross-origin resource sharing)
- body-parser (Request parsing)
- nodemon (Development auto-reload)

#### 2.3 Create Data Directory
```bash
mkdir data
```

#### 2.4 Verify Backend Installation
```bash
npm start
```

Expected output:
```
╔═════════════════════════════════════════════════════╗
║   Student Grade Management System Backend            ║
║   Server running on http://localhost:5000            ║
║   API Documentation: http://localhost:5000/api/docs  ║
╚═════════════════════════════════════════════════════╝
```

### 3. Frontend Installation

#### 3.1 Open New Terminal and Navigate to Frontend
```bash
cd frontend
```

#### 3.2 Install Dependencies
```bash
npm install
```

This will install:
- react (UI framework)
- react-router-dom (Routing)
- axios (HTTP client)
- chart.js (Charts)
- tailwindcss (Styling)

#### 3.3 Start Development Server
```bash
npm start
```

The frontend will open automatically at `http://localhost:3000`

## Verification Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Frontend accessible at http://localhost:3000
- [ ] Can see API documentation at http://localhost:5000/api/docs
- [ ] Database file created at `backend/data/students.db`
- [ ] No error messages in console

## Database Initialization

The database is automatically initialized on first run. It creates:
- Students table
- Subjects table
- Grades table
- Attendance table

### Manual Database Reset

To reset the database:

1. Stop both backend and frontend servers
2. Delete the database file:
```bash
rm backend/data/students.db
```
3. Start backend server again (database will be recreated)

## Configuration

### Backend Configuration (.env)

File: `backend/.env`
```
PORT=5000
NODE_ENV=development
DATABASE_PATH=./data/students.db
```

### Frontend Configuration (.env)

File: `frontend/.env`
```
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

## Troubleshooting

### Issue: Port 5000 Already in Use

**Solution 1**: Change backend port in `.env`
```
PORT=5001
```
Then update frontend `.env`:
```
REACT_APP_API_BASE_URL=http://localhost:5001/api
```

**Solution 2**: Kill process using port 5000
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue: npm ERR! gyp ERR!

**Cause**: Missing build tools for sqlite3

**Solution**:
```bash
# Windows - Install Visual C++ Build Tools
npm install --global windows-build-tools

# macOS
brew install python3

# Linux
sudo apt-get install python3 build-essential
```

### Issue: Database File Not Found

**Solution**: Manually create data directory
```bash
cd backend
mkdir data
npm start
```

### Issue: CORS Error

**Solution**: Ensure backend `.env` has correct PORT and frontend `.env` has matching API_BASE_URL

### Issue: Blank Frontend Page

**Cause**: Frontend cannot connect to backend

**Solution**:
1. Verify backend is running: `http://localhost:5000/api/health`
2. Check browser console for errors (F12)
3. Verify API URL in `frontend/.env`

## First Time Setup Script

Create `setup.sh` (macOS/Linux) or `setup.bat` (Windows) for automated setup:

### setup.sh (macOS/Linux)
```bash
#!/bin/bash

echo "Setting up Student Grade Management System..."

# Backend setup
cd backend
npm install
mkdir -p data
echo "Backend setup complete!"

# Frontend setup
cd ../frontend
npm install
echo "Frontend setup complete!"

echo "✓ Setup complete! Run 'npm start' in both terminal windows"
```

### setup.bat (Windows)
```batch
@echo off
echo Setting up Student Grade Management System...

cd backend
call npm install
if not exist data mkdir data
echo Backend setup complete!

cd ..\frontend
call npm install
echo Frontend setup complete!

echo Setup complete! Run 'npm start' in both terminal windows
```

## Running the Application

### Terminal 1: Start Backend
```bash
cd backend
npm start
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm start
```

## Development Mode

Both backend and frontend run in development mode with:
- **Backend**: Auto-reload on file changes (via nodemon)
- **Frontend**: Hot reload for instant UI updates

## Production Build

### Backend
Backend runs as-is in production. To optimize:
```bash
npm install --production
```

### Frontend
Create optimized production build:
```bash
npm run build
```

This creates a `build/` folder ready for deployment.

## Next Steps

1. Start the application
2. Navigate to http://localhost:3000
3. Add subjects from the Subjects page
4. Add students
5. Add grades for students
6. View reports and analytics

## Support & Help

- Check `README.md` for detailed documentation
- Review API docs at http://localhost:5000/api/docs
- Check browser console (F12) for error messages
- Review backend logs in terminal

---

**Installation complete! Enjoy using the Student Grade Management System!**
