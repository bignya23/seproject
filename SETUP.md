# Setup Instructions for Hackathon 2026 Platform

## Quick Start Guide

### Prerequisites

- Python 3.8 or higher
- Node.js 16 or higher
- Git

### Backend Setup

1. **Navigate to backend directory:**

   ```bash
   cd backend
   ```

2. **Create and activate virtual environment:**

   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On macOS/Linux
   ```

3. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

4. **Create .env file:**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` if needed for custom configuration.

5. **Initialize database:**

   ```bash
   python run.py init-db
   ```

   This will create the database and an admin user:

   - Email: `admin@nits.ac.in`
   - Password: `admin123`

   **⚠️ CHANGE THIS PASSWORD IMMEDIATELY!**

6. **(Optional) Seed sample data:**

   ```bash
   python run.py seed-data
   ```

7. **Run the backend server:**
   ```bash
   python run.py
   ```
   Backend will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create .env file:**

   ```bash
   cp .env.example .env
   ```

   The default configuration should work:

   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Run the development server:**
   ```bash
   npm start
   ```
   Frontend will open at `http://localhost:3000`

## Testing the Application

### 1. Access the Application

Open your browser and go to `http://localhost:3000`

### 2. Admin Login

- Click "Login"
- Email: `admin@nits.ac.in`
- Password: `admin123`
- You'll be redirected to the admin dashboard at `/admin`

### 3. Create Participant Account

- Logout from admin
- Click "Register"
- Fill in your details
- After registration, you'll be able to create a team

### 4. Team Registration

- After creating an account, go to "Team Registration"
- Create a team with team name and optional member emails
- Complete payment upload (screenshot and transaction ID)

### 5. Admin Approval

- Login as admin
- Go to "Teams" section
- Verify the payment to enable team participation

### 6. Taking the Test

- Login as participant
- Go to Dashboard
- Start Round 1 (after payment verification)

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Registration

- `POST /api/registration/team` - Register team
- `PUT /api/registration/payment` - Upload payment
- `GET /api/registration/status` - Check status

### Rounds

- `GET /api/rounds/{round_number}/questions` - Get questions
- `POST /api/rounds/{round_number}/submit` - Submit answer
- `GET /api/rounds/{round_number}/results` - Get results

### Admin

- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/teams` - All teams
- `PUT /api/admin/teams/{id}/verify-payment` - Verify payment
- `POST /api/admin/questions` - Create question
- `POST /api/admin/results/calculate/{round}` - Calculate results

## Project Structure

```
seproject/
├── backend/                  # Python Flask Backend
│   ├── app/
│   │   ├── __init__.py      # Flask app factory
│   │   ├── config.py        # Configuration
│   │   ├── models.py        # Database models
│   │   ├── database.py      # Database initialization
│   │   ├── routes/          # API routes
│   │   │   ├── auth.py      # Authentication
│   │   │   ├── registration.py
│   │   │   ├── rounds.py    # Competition rounds
│   │   │   ├── admin.py     # Admin panel
│   │   │   └── certificates.py
│   │   └── utils/           # Utilities
│   │       ├── decorators.py
│   │       ├── certificate_generator.py
│   │       └── code_executor.py
│   ├── requirements.txt
│   ├── run.py              # Entry point
│   └── .env.example
│
├── frontend/                # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── common/     # Reusable components
│   │   ├── pages/          # Page components
│   │   │   ├── admin/      # Admin pages
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.js      # API service
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md               # Main documentation
```

## Development Tips

### Backend Development

- The backend uses SQLite in development (file: `hackathon.db`)
- Models are in `app/models.py`
- To add new routes, create them in `app/routes/` and register in `app/__init__.py`
- Run tests: `pytest tests/`

### Frontend Development

- Uses React 18 with React Router v6
- Tailwind CSS for styling
- API calls are handled through `services/api.js`
- Protected routes require authentication

### Adding Questions

1. Login as admin
2. Go to Admin Dashboard → Questions
3. Click "Add Question"
4. Fill in details based on question type (MCQ or Coding)
5. For coding problems, add test cases

### Managing Teams

1. Login as admin
2. Go to Admin Dashboard → Teams
3. View all registered teams
4. Verify payments by clicking on team and updating status

### Calculating Results

1. Login as admin
2. Go to Admin Dashboard
3. After participants complete a round, click "Calculate Results"
4. System will automatically:
   - Calculate scores
   - Assign ranks
   - Determine qualification status

## Troubleshooting

### Backend Issues

**Database errors:**

```bash
# Reset database
rm hackathon.db
python run.py init-db
```

**Import errors:**

```bash
# Make sure virtual environment is activated
source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

**Port already in use:**

```bash
# Change port in run.py or kill the process using port 5000
lsof -ti:5000 | xargs kill -9
```

### Frontend Issues

**Dependencies issues:**

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**API connection errors:**

- Check if backend is running on port 5000
- Verify REACT_APP_API_URL in `.env`

**Tailwind CSS not working:**

```bash
npm install -D tailwindcss postcss autoprefixer
```

## Production Deployment

### Backend (Example: Heroku)

1. Create Heroku app
2. Add PostgreSQL addon
3. Set environment variables
4. Deploy: `git push heroku main`

### Frontend (Example: Vercel)

1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically on push

## Security Notes

1. **Change default admin password immediately**
2. Use strong JWT secret keys in production
3. Enable HTTPS in production
4. Implement rate limiting for API endpoints
5. Validate all user inputs
6. Use environment variables for sensitive data

## Features to Extend

### Priority Enhancements

1. **Code Editor Integration**: Add Monaco Editor for Round 2
2. **Real-time Code Execution**: Implement secure code execution
3. **Email Notifications**: Send emails for registration, results
4. **Payment Gateway**: Integrate actual payment gateway
5. **Timer**: Add countdown timer for timed tests
6. **Leaderboard**: Real-time leaderboard display

### Additional Features

1. Discussion forum for participants
2. Team chat functionality
3. Mobile responsive improvements
4. Data analytics dashboard
5. Export results to CSV/PDF
6. Multi-language support

## Support

For issues or questions:

- Check this documentation
- Review the main README.md
- Contact: hackathon2026@nits.ac.in

## Contributors

CS 304 Software Engineering Project Team:

- [Your Team Members]

**Institution:** NIT Silchar
**Course:** CS 304 - Software Engineering
**Academic Year:** 2025-2026
