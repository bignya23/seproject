# Quick Reference Guide - Hackathon 2026

## 🚀 Quick Start Commands

### Start Backend

```bash
cd backend
source venv/bin/activate
python run.py
```

### Start Frontend

```bash
cd frontend
npm start
```

### Initialize Database

```bash
cd backend
python run.py init-db
```

### Seed Sample Data

```bash
cd backend
python run.py seed-data
```

## 🔑 Default Credentials

### Admin Account

- **Email**: admin@nits.ac.in
- **Password**: admin123
- **⚠️ CHANGE IMMEDIATELY!**

## 📍 Important URLs

### Development

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API Base: http://localhost:5000/api
- Admin Panel: http://localhost:3000/admin

### API Health Check

```bash
curl http://localhost:5000/api/health
```

## 🗂️ File Locations

### Backend

```
backend/
├── run.py                    # Start here
├── app/models.py             # Database models
├── app/routes/               # API endpoints
│   ├── auth.py              # Login/Register
│   ├── registration.py      # Team registration
│   ├── rounds.py            # Competition rounds
│   ├── admin.py             # Admin functions
│   └── certificates.py      # Certificate generation
└── app/utils/               # Utilities
    ├── code_executor.py     # Code execution
    └── certificate_generator.py
```

### Frontend

```
frontend/
├── src/
│   ├── App.js               # Main app & routing
│   ├── pages/               # All pages
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   └── admin/           # Admin pages
│   ├── services/api.js      # API calls
│   └── context/AuthContext.js  # Authentication
```

## 🔧 Common Tasks

### Add a New Admin

```python
# In Python shell
from app import create_app
from app.database import db
from app.models import User

app = create_app()
with app.app_context():
    admin = User(
        email='newemail@nits.ac.in',
        full_name='New Admin',
        institution='NIT Silchar',
        degree='Admin',
        role='admin'
    )
    admin.set_password('password123')
    db.session.add(admin)
    db.session.commit()
```

### Reset Database

```bash
cd backend
rm hackathon.db
python run.py init-db
python run.py seed-data
```

### View Database

```bash
cd backend
sqlite3 hackathon.db
.tables
SELECT * FROM users;
.exit
```

### Check Backend Logs

Backend logs will appear in the terminal where you ran `python run.py`

### Clear Frontend Cache

```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## 📊 Database Tables

### Main Tables

- `users` - User accounts (participants & admins)
- `teams` - Team registrations
- `team_members` - Team member relationships
- `questions` - Competition questions
- `test_cases` - Test cases for coding problems
- `submissions` - Answer submissions
- `results` - Round results
- `certificates` - Generated certificates

## 🎯 User Workflows

### Participant Flow

1. Register account → `/register`
2. Create team → `/team-registration`
3. Upload payment → Dashboard
4. Wait for verification → Admin verifies
5. Start Round 1 → `/round1`
6. Check results → `/results`
7. Proceed to Round 2 (if qualified) → `/round2`
8. Download certificate → `/certificates`

### Admin Flow

1. Login → `/login` (admin@nits.ac.in)
2. View dashboard → `/admin`
3. Manage teams → `/admin/teams`
4. Verify payments → Click team → Verify
5. Add questions → `/admin/questions`
6. Calculate results → Admin Dashboard → Calculate
7. Generate certificates → `/admin/certificates`

## 🐛 Troubleshooting

### Backend won't start

```bash
# Check if virtual environment is activated
which python  # Should show venv path

# Reinstall dependencies
pip install -r requirements.txt

# Check port availability
lsof -ti:5000 | xargs kill -9
```

### Frontend won't start

```bash
# Clear and reinstall
rm -rf node_modules
npm install

# Check Node version
node --version  # Should be 16+
```

### Database errors

```bash
# Reset database
cd backend
rm hackathon.db
python run.py init-db
```

### API connection errors

- Ensure backend is running on port 5000
- Check `.env` file in frontend has correct API URL
- Check browser console for CORS errors

## 📝 Testing APIs

### Using cURL

**Register User**:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "full_name": "Test User",
    "institution": "Test College",
    "degree": "UG"
  }'
```

**Login**:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@nits.ac.in",
    "password": "admin123"
  }'
```

**Get Questions (with token)**:

```bash
curl -X GET http://localhost:5000/api/rounds/1/questions \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Using Postman

1. Import collection from API documentation
2. Set base URL: `http://localhost:5000/api`
3. Add Authorization header with Bearer token

## 🎨 Customization

### Change Colors

Edit `frontend/tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: { 500: '#YOUR_COLOR' },
      secondary: { 500: '#YOUR_COLOR' }
    }
  }
}
```

### Change Competition Dates

Edit `backend/app/config.py`:

```python
REGISTRATION_DEADLINE = '2025-12-30'
ROUND1_DATE = '2026-01-13'
ROUND2_DATE = '2026-02-03'
ROUND3_DATE = '2026-02-24'
```

### Change Bank Details

Edit `backend/app/config.py`:

```python
BANK_ACCOUNT = {
    'account_number': 'YOUR_ACCOUNT',
    'account_holder': 'YOUR_NAME',
    'ifsc': 'YOUR_IFSC',
    # ...
}
```

## 📦 Deployment

### Quick Deploy to Heroku (Backend)

```bash
cd backend
heroku create hackathon2026-backend
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
heroku run python run.py init-db
```

### Quick Deploy to Vercel (Frontend)

```bash
cd frontend
npm run build
vercel --prod
```

## 📞 Getting Help

1. Check this guide
2. Check SETUP.md
3. Check DEVELOPMENT.md
4. Check main README.md
5. Review code comments
6. Email: hackathon2026@nits.ac.in

## ✅ Pre-Submission Checklist

- [ ] Both backend and frontend run without errors
- [ ] Can register a new user
- [ ] Can create a team
- [ ] Admin can verify payments
- [ ] Can view questions
- [ ] Can submit answers
- [ ] Results are calculated correctly
- [ ] All documentation files are present
- [ ] README.md is complete
- [ ] Team member names are added

## 🎓 For Submission

Include these files/folders:

```
seproject/
├── backend/          (Complete backend code)
├── frontend/         (Complete frontend code)
├── README.md         (Main documentation)
├── SETUP.md          (Setup instructions)
├── DEVELOPMENT.md    (Development guide)
└── QUICKREF.md       (This file)
```

**Do NOT include**:

- `node_modules/`
- `venv/`
- `.env` files (include `.env.example` instead)
- `*.db` files
- `__pycache__/`

## 📊 Project Statistics

- **Backend**: Python Flask with SQLAlchemy
- **Frontend**: React 18 with Tailwind CSS
- **Database**: SQLite (dev) / PostgreSQL (prod)
- **Authentication**: JWT
- **API Type**: RESTful
- **Lines of Code**: 3000+
- **Files**: 50+

---

**Last Updated**: November 2025
**Course**: CS 304 - Software Engineering
**Institution**: NIT Silchar
