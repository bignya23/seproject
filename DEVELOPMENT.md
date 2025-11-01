# Development & Extension Guide

This guide provides detailed information for extending and customizing the Hackathon 2026 platform.

## Architecture Overview

### Backend Architecture (Flask)

```
Request → Flask Router → Authentication Middleware → Route Handler → Database → Response
```

**Key Components:**

- **Models** (`app/models.py`): SQLAlchemy ORM models
- **Routes** (`app/routes/`): API endpoints organized by functionality
- **Utils** (`app/utils/`): Helper functions and utilities
- **Database** (`app/database.py`): Database initialization

### Frontend Architecture (React)

```
User → React Router → Protected Route → Component → API Service → Backend
```

**Key Components:**

- **Context** (`src/context/`): Global state management
- **Services** (`src/services/`): API communication
- **Pages** (`src/pages/`): Main page components
- **Components** (`src/components/`): Reusable UI components

## Database Schema Details

### Users Table

- Stores participant and admin accounts
- Password hashed using bcrypt
- Role field determines access level

### Teams Table

- Links to team leader (User)
- Tracks registration and payment status
- Stores qualification status for each round

### Questions Table

- Supports multiple question types (MCQ, Coding)
- Stores all question data including options and test cases
- Active/inactive flag for question management

### Submissions Table

- Records all participant submissions
- Includes evaluation results
- Links to team, user, and question

### Results Table

- Aggregated scores per round per team
- Includes rank and qualification status
- Used for generating leaderboards

## Adding New Features

### 1. Adding a New API Endpoint

**Backend** (`backend/app/routes/`):

```python
# In appropriate route file, e.g., rounds.py
@bp.route('/custom-endpoint', methods=['POST'])
@jwt_required()
def custom_endpoint():
    user_id = get_jwt_identity()
    data = request.get_json()

    # Your logic here

    return jsonify({'message': 'Success'}), 200
```

**Frontend** (`frontend/src/services/api.js`):

```javascript
export const customAPI = {
  customEndpoint: (data) => api.post("/rounds/custom-endpoint", data),
};
```

### 2. Adding a New Database Model

**Backend** (`backend/app/models.py`):

```python
class NewModel(db.Model):
    __tablename__ = 'new_model'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'created_at': self.created_at.isoformat()
        }
```

After adding model, initialize database:

```bash
python run.py init-db
```

### 3. Adding a New Page

**Frontend** (`frontend/src/pages/NewPage.js`):

```javascript
import React from "react";

const NewPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">New Page</h1>
      {/* Your content */}
    </div>
  );
};

export default NewPage;
```

**Add route** (`frontend/src/App.js`):

```javascript
<Route
  path="/new-page"
  element={
    <ProtectedRoute>
      <Layout>
        <NewPage />
      </Layout>
    </ProtectedRoute>
  }
/>
```

## Common Development Tasks

### Adding MCQ Questions via API

```python
import requests

question_data = {
    "round_number": 1,
    "question_type": "mcq",
    "title": "What is Python?",
    "description": "Select the correct answer",
    "difficulty": "easy",
    "points": 10,
    "option_a": "Programming Language",
    "option_b": "Snake",
    "option_c": "Framework",
    "option_d": "Database",
    "correct_option": "a"
}

response = requests.post(
    'http://localhost:5000/api/admin/questions',
    json=question_data,
    headers={'Authorization': f'Bearer {admin_token}'}
)
```

### Adding Coding Questions

```python
question_data = {
    "round_number": 2,
    "question_type": "coding",
    "title": "Reverse a String",
    "description": "Write a function to reverse a string",
    "difficulty": "easy",
    "points": 20,
    "time_limit": 2,
    "input_format": "A single line string",
    "output_format": "Reversed string",
    "sample_input": "hello",
    "sample_output": "olleh",
    "test_cases": [
        {
            "input_data": "hello",
            "expected_output": "olleh",
            "is_sample": True,
            "points": 10
        },
        {
            "input_data": "world",
            "expected_output": "dlrow",
            "is_sample": False,
            "points": 10
        }
    ]
}
```

### Implementing Code Execution

The platform includes a basic code executor in `backend/app/utils/code_executor.py`. For production:

**Option 1: Judge0 API**

```python
import requests

def execute_with_judge0(code, language, input_data):
    response = requests.post(
        'https://api.judge0.com/submissions',
        json={
            'source_code': code,
            'language_id': language_id,
            'stdin': input_data
        }
    )
    return response.json()
```

**Option 2: Docker Containers**

```python
import docker

def execute_in_docker(code, language):
    client = docker.from_env()
    container = client.containers.run(
        f'{language}:latest',
        command=f'python -c "{code}"',
        detach=True
    )
    return container.logs()
```

### Email Notifications

Add to `backend/app/utils/email.py`:

```python
from flask_mail import Mail, Message

def send_registration_email(user_email, team_name):
    msg = Message(
        'Team Registration Successful',
        sender='noreply@hackathon2026.com',
        recipients=[user_email]
    )
    msg.body = f'Your team {team_name} has been registered!'
    mail.send(msg)
```

### Adding Timer to Tests

**Frontend** (`src/components/Timer.js`):

```javascript
import React, { useState, useEffect } from "react";

const Timer = ({ duration, onTimeout }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeout]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="text-2xl font-bold">
      {minutes}:{seconds.toString().padStart(2, "0")}
    </div>
  );
};
```

## Testing

### Backend Unit Tests

Create tests in `backend/tests/`:

```python
import pytest
from app import create_app
from app.database import db

@pytest.fixture
def client():
    app = create_app('testing')
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
            yield client
            db.drop_all()

def test_register_user(client):
    response = client.post('/api/auth/register', json={
        'email': 'test@example.com',
        'password': 'password123',
        'full_name': 'Test User',
        'institution': 'Test College',
        'degree': 'UG'
    })
    assert response.status_code == 201
```

Run tests:

```bash
cd backend
pytest tests/
```

### Frontend Component Tests

Create tests alongside components:

```javascript
import { render, screen } from "@testing-library/react";
import Home from "./Home";

test("renders home page", () => {
  render(<Home />);
  const heading = screen.getByText(/Hackathon 2026/i);
  expect(heading).toBeInTheDocument();
});
```

Run tests:

```bash
cd frontend
npm test
```

## Performance Optimization

### Backend Optimization

1. **Database Indexing**:

```python
# In models.py
class User(db.Model):
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
```

2. **Query Optimization**:

```python
# Use eager loading
teams = Team.query.options(
    db.joinedload(Team.leader),
    db.joinedload(Team.members)
).all()
```

3. **Caching**:

```python
from flask_caching import Cache

cache = Cache(config={'CACHE_TYPE': 'simple'})

@cache.cached(timeout=300)
def get_leaderboard():
    return Result.query.order_by(Result.rank).all()
```

### Frontend Optimization

1. **Code Splitting**:

```javascript
const AdminDashboard = React.lazy(() => import("./pages/admin/AdminDashboard"));
```

2. **Memoization**:

```javascript
const MemoizedComponent = React.memo(({ data }) => {
  // Component logic
});
```

3. **Debouncing**:

```javascript
const debouncedSearch = useCallback(
  debounce((value) => {
    // Search logic
  }, 300),
  []
);
```

## Security Best Practices

### Backend Security

1. **Input Validation**:

```python
from marshmallow import Schema, fields, validate

class QuestionSchema(Schema):
    title = fields.Str(required=True, validate=validate.Length(min=1, max=200))
    points = fields.Int(required=True, validate=validate.Range(min=1, max=100))
```

2. **SQL Injection Prevention**:

```python
# Use ORM - SQLAlchemy prevents SQL injection
User.query.filter_by(email=email).first()  # Safe

# Avoid raw SQL
db.session.execute(f"SELECT * FROM users WHERE email='{email}'")  # Unsafe
```

3. **Rate Limiting**:

```python
from flask_limiter import Limiter

limiter = Limiter(app, key_func=lambda: request.remote_addr)

@bp.route('/api/login')
@limiter.limit("5 per minute")
def login():
    pass
```

### Frontend Security

1. **XSS Prevention**:

```javascript
// React automatically escapes content
<div>{userInput}</div>  // Safe

// Avoid dangerouslySetInnerHTML
<div dangerouslySetInnerHTML={{__html: userInput}} />  // Unsafe
```

2. **CSRF Protection**:

```javascript
// Include CSRF token in requests
axios.defaults.headers.common["X-CSRF-Token"] = csrfToken;
```

## Deployment Checklist

### Pre-Deployment

- [ ] Change all default passwords
- [ ] Set strong JWT secrets
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Set up database backups
- [ ] Configure logging
- [ ] Enable error monitoring (e.g., Sentry)
- [ ] Test all features thoroughly
- [ ] Review security settings
- [ ] Optimize database queries

### Environment Variables (Production)

**Backend**:

```env
FLASK_ENV=production
SECRET_KEY=<strong-random-key>
JWT_SECRET_KEY=<strong-random-key>
DATABASE_URL=<production-database-url>
CORS_ORIGINS=https://yourdomain.com
```

**Frontend**:

```env
REACT_APP_API_URL=https://api.yourdomain.com/api
```

## Monitoring & Logging

### Backend Logging

```python
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@bp.route('/api/endpoint')
def endpoint():
    logger.info(f'Endpoint accessed by user {user_id}')
    # Logic
```

### Error Tracking

```python
import sentry_sdk

sentry_sdk.init(dsn="your-sentry-dsn")
```

## Contributing Guidelines

1. Create feature branch: `git checkout -b feature/new-feature`
2. Make changes and test thoroughly
3. Commit with clear messages: `git commit -m "Add: new feature description"`
4. Push to branch: `git push origin feature/new-feature`
5. Create pull request with description

## Additional Resources

- Flask Documentation: https://flask.palletsprojects.com/
- React Documentation: https://react.dev/
- SQLAlchemy: https://www.sqlalchemy.org/
- Tailwind CSS: https://tailwindcss.com/
- JWT: https://jwt.io/

## Support & Maintenance

For long-term maintenance:

- Regular security updates
- Database backups (daily)
- Monitor server resources
- Review and optimize slow queries
- Update dependencies regularly
- Keep documentation updated

---

**Happy Coding! 🚀**
