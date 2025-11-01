# Hackathon 2026 - National-Level Coding Competition Platform

## 🎯 Project Overview

A comprehensive web platform for conducting the National-Level Coding Competition (Hackathon 2026) organized by NIT Silchar. The platform supports three rounds of competition with online and offline modes, team registration, payment processing, MCQ tests, coding challenges, and certificate generation.

## 🏆 About the Event

**Organized by:** NIT Silchar (NIRF Engineering Rank 40, Overall Rank 92 in 2024)

**Objective:** Provide a national platform for students, researchers, and tech-enthusiasts to showcase their coding and problem-solving skills in AI/ML and emerging technologies.

### Competition Structure

- **Round 1 (Online):** MCQs, aptitude, and basic coding questions - January 2026
- **Round 2 (Online):** AI/ML application and coding problems - February 2026 (First week)
- **Round 3 (Offline):** Final hackathon at NIT Silchar - February 2026 (Last week)

### Prizes

- 🥇 1st Prize: ₹50,000 + Certificate
- 🥈 2nd Prize: ₹40,000 + Certificate
- 🥉 3rd Prize: ₹30,000 + Certificate

## 🛠️ Technology Stack

### Backend

- **Framework:** Python Flask
- **Database:** SQLite (development) / PostgreSQL (production)
- **Authentication:** JWT (JSON Web Tokens)
- **ORM:** SQLAlchemy
- **API:** RESTful API

### Frontend

- **Framework:** React 18
- **Routing:** React Router v6
- **State Management:** React Context API / Redux
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Code Editor:** Monaco Editor (VS Code editor)
- **UI Components:** Material-UI / shadcn/ui

## 📁 Project Structure

```
seproject/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── models.py
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   ├── registration.py
│   │   │   ├── rounds.py
│   │   │   ├── admin.py
│   │   │   └── certificates.py
│   │   ├── utils/
│   │   │   ├── __init__.py
│   │   │   ├── decorators.py
│   │   │   ├── code_executor.py
│   │   │   └── certificate_generator.py
│   │   └── database.py
│   ├── migrations/
│   ├── tests/
│   ├── requirements.txt
│   └── run.py
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── registration/
│   │   │   ├── rounds/
│   │   │   ├── admin/
│   │   │   └── certificates/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🚀 Features

### For Participants

1. **Team Registration**

   - Team of up to 3 members (UG/PG/PhD students)
   - Registration fee: ₹2,000 per team
   - Payment verification system

2. **Round 1: Online Screening**

   - MCQs on coding concepts
   - Aptitude questions
   - Basic coding problems
   - Timed test interface
   - Auto-evaluation
   - Qualification: 50% marks or top 75%

3. **Round 2: Online Coding Challenge**

   - AI/ML application problems
   - Advanced coding challenges
   - Integrated code editor
   - Test case validation
   - Real-time submission

4. **Round 3: Offline Hackathon**

   - Final round at NIT Silchar campus
   - Real-time problem-solving
   - Result submission interface

5. **Certificates**
   - Participation Certificate: All participants
   - Appreciation Certificate: 50%+ marks or top 75%
   - Outstanding Performance: Top 10% (≥80% marks)
   - Winner Certificates: Top 3 teams

### For Administrators

1. **Dashboard**

   - Participant statistics
   - Round-wise performance analytics
   - Registration management

2. **Question Management**

   - Add/Edit/Delete questions
   - Test case management
   - Difficulty levels

3. **Evaluation System**

   - Auto-evaluation for MCQs
   - Code execution and testing
   - Manual review interface

4. **Certificate Generation**

   - Automated certificate creation
   - Customizable templates
   - Bulk generation

5. **Payment Verification**
   - Transaction tracking
   - Approval/rejection system

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **pip** (Python package manager)
- **Git**

## 🔧 Installation & Setup

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Create virtual environment:

```bash
python -m venv venv
source venv/bin/activate  # On macOS/Linux
# venv\Scripts\activate   # On Windows
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Set up environment variables:

```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Initialize database:

```bash
python run.py init-db
```

6. Run backend server:

```bash
python run.py
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment:

```bash
cp .env.example .env
# Edit .env with backend API URL
```

4. Run development server:

```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 🔐 Default Admin Credentials

```
Email: admin@nits.ac.in
Password: admin123
```

**⚠️ Change these credentials immediately after first login!**

## 📊 Database Schema

### Key Tables

- **users:** Participant/admin accounts
- **teams:** Team information
- **registrations:** Registration details with payment info
- **questions:** MCQ and coding problems
- **submissions:** Participant submissions
- **test_cases:** Test cases for coding problems
- **certificates:** Generated certificates
- **results:** Round-wise results

## 🧪 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new account
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Registration

- `POST /api/registration/team` - Register team
- `PUT /api/registration/payment` - Update payment details
- `GET /api/registration/status` - Check registration status

### Rounds

- `GET /api/rounds/1/questions` - Get Round 1 questions
- `POST /api/rounds/1/submit` - Submit Round 1 answers
- `GET /api/rounds/2/problems` - Get Round 2 problems
- `POST /api/rounds/2/submit` - Submit Round 2 code
- `POST /api/rounds/3/submit` - Submit Round 3 solution

### Admin

- `GET /api/admin/dashboard` - Dashboard statistics
- `POST /api/admin/questions` - Add question
- `PUT /api/admin/questions/:id` - Update question
- `DELETE /api/admin/questions/:id` - Delete question
- `GET /api/admin/submissions` - View submissions
- `POST /api/admin/evaluate` - Evaluate submission

### Certificates

- `GET /api/certificates/:id` - Download certificate
- `POST /api/admin/certificates/generate` - Generate certificates

## 🎨 Frontend Routes

- `/` - Home page
- `/about` - About NIT Silchar & Event
- `/register` - Team registration
- `/login` - Login page
- `/dashboard` - Participant dashboard
- `/round1` - Round 1 test interface
- `/round2` - Round 2 coding interface
- `/round3` - Round 3 submission
- `/results` - View results
- `/certificates` - Download certificates
- `/admin` - Admin dashboard
- `/admin/questions` - Question management
- `/admin/submissions` - Submission management
- `/admin/certificates` - Certificate management

## 🧪 Testing

### Backend Tests

```bash
cd backend
pytest tests/
```

### Frontend Tests

```bash
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment (Example: Heroku)

```bash
cd backend
heroku create hackathon2026-backend
git push heroku main
heroku run python run.py init-db
```

### Frontend Deployment (Example: Vercel)

```bash
cd frontend
npm run build
vercel --prod
```

## 🔒 Security Features

- JWT-based authentication
- Password hashing (bcrypt)
- CORS protection
- SQL injection prevention (SQLAlchemy ORM)
- XSS protection
- Rate limiting on API endpoints
- Secure payment verification

## 🤝 Team Members

This project is developed by:

- Team Leader: [Name]
- Member 2: [Name]
- Member 3: [Name]
- Member 4: [Name]
- Member 5: [Name]

**Course:** CS 304 - Software Engineering
**Institution:** NIT Silchar
**Academic Year:** 2025-2026

## 📞 Contact Information

For queries regarding the competition:

- **Email:** hackathon2026@nits.ac.in
- **Coordinators:** CR, Sec A & B, B.Tech (CSE), 3rd year, NIT Silchar

## 📅 Important Dates

- **Registration Deadline:** 30th December 2025
- **Round 1:** January 2026 (Second Week)
- **Round 2:** February 2026 (First Week)
- **Round 3:** February 2026 (Last Week)

## 📄 License

This project is developed as part of CS 304 Software Engineering course assignment.

## 🙏 Acknowledgments

- NIT Silchar
- Department of Computer Science & Engineering
- Faculty coordinators
- All participants and contributors

---

**Note:** This is an educational project developed for CS 304 Assignment. For production use, additional security measures and testing are recommended.
