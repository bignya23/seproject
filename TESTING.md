# Testing Guide - Hackathon 2026

## Manual Testing Checklist

### 1. Backend Testing

#### Setup Test

```bash
cd backend
source venv/bin/activate
python run.py
```

✅ Expected: Server starts on port 5000 without errors

#### Health Check

```bash
curl http://localhost:5000/api/health
```

✅ Expected: `{"status": "healthy"}`

#### Database Initialization

```bash
python run.py init-db
```

✅ Expected: Database created with admin user

### 2. Authentication Tests

#### Test 1: User Registration

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "full_name": "Test User",
    "phone": "1234567890",
    "institution": "Test College",
    "degree": "UG"
  }'
```

✅ Expected: 201 status, user object, access_token

#### Test 2: User Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@nits.ac.in",
    "password": "admin123"
  }'
```

✅ Expected: 200 status, user object, tokens

#### Test 3: Invalid Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "wrong@example.com",
    "password": "wrongpass"
  }'
```

✅ Expected: 401 status, error message

#### Test 4: Get Current User

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

✅ Expected: 200 status, user and team data

### 3. Team Registration Tests

#### Test 5: Create Team

```bash
curl -X POST http://localhost:5000/api/registration/team \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "team_name": "Test Team Alpha",
    "member_emails": ["member1@example.com"]
  }'
```

✅ Expected: 201 status, team created

#### Test 6: Duplicate Team Name

```bash
curl -X POST http://localhost:5000/api/registration/team \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "team_name": "Test Team Alpha",
    "member_emails": []
  }'
```

✅ Expected: 400 status, error about duplicate name

#### Test 7: Get Registration Config

```bash
curl http://localhost:5000/api/registration/config
```

✅ Expected: Registration deadline, fees, bank details

### 4. Question Management Tests

#### Test 8: Create MCQ Question (Admin)

```bash
curl -X POST http://localhost:5000/api/admin/questions \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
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
  }'
```

✅ Expected: 201 status, question created

#### Test 9: Create Coding Question (Admin)

```bash
curl -X POST http://localhost:5000/api/admin/questions \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "round_number": 2,
    "question_type": "coding",
    "title": "Two Sum",
    "description": "Find two numbers that add up to target",
    "difficulty": "easy",
    "points": 20,
    "time_limit": 2,
    "input_format": "Array and target",
    "output_format": "Two indices",
    "sample_input": "[2,7,11,15], 9",
    "sample_output": "[0,1]",
    "test_cases": [
      {
        "input_data": "4 9\n2 7 11 15",
        "expected_output": "0 1",
        "is_sample": true,
        "points": 10
      }
    ]
  }'
```

✅ Expected: 201 status, question with test cases

#### Test 10: Get Questions (Participant)

```bash
curl -X GET http://localhost:5000/api/rounds/1/questions \
  -H "Authorization: Bearer USER_TOKEN"
```

✅ Expected: 200 status, array of questions (no answers)

### 5. Submission Tests

#### Test 11: Submit MCQ Answer

```bash
curl -X POST http://localhost:5000/api/rounds/1/submit \
  -H "Authorization: Bearer USER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "question_id": 1,
    "selected_option": "a"
  }'
```

✅ Expected: 201 status, submission with score

#### Test 12: Submit Coding Answer

```bash
curl -X POST http://localhost:5000/api/rounds/2/submit \
  -H "Authorization: Bearer USER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "question_id": 2,
    "code": "def solution():\n    return [0,1]",
    "language": "python"
  }'
```

✅ Expected: 202 status, pending evaluation

### 6. Admin Tests

#### Test 13: Get Dashboard Stats (Admin)

```bash
curl -X GET http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

✅ Expected: Statistics about teams, users, qualifications

#### Test 14: Verify Payment (Admin)

```bash
curl -X PUT http://localhost:5000/api/admin/teams/1/verify-payment \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status": "verified"}'
```

✅ Expected: 200 status, team payment verified

#### Test 15: Calculate Results (Admin)

```bash
curl -X POST http://localhost:5000/api/admin/results/calculate/1 \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

✅ Expected: 200 status, results calculated

### 7. Frontend Testing

#### Test 16: Home Page

1. Open http://localhost:3000
2. Check if page loads
3. Verify all sections display
4. Click navigation links

✅ Expected: Clean, responsive homepage

#### Test 17: Registration Flow

1. Click "Register"
2. Fill form with valid data
3. Submit
4. Check redirection to team registration

✅ Expected: Successful registration, token stored

#### Test 18: Login Flow

1. Click "Login"
2. Enter: admin@nits.ac.in / admin123
3. Submit
4. Check redirection to admin dashboard

✅ Expected: Successful login, admin panel accessible

#### Test 19: Team Creation

1. Login as participant
2. Go to "Team Registration"
3. Fill team name
4. Add member emails
5. Submit

✅ Expected: Team created, shown on dashboard

#### Test 20: Admin Panel

1. Login as admin
2. Navigate to /admin
3. Check dashboard statistics
4. Go to Teams section
5. Verify a payment

✅ Expected: All admin features accessible

## Integration Testing Scenarios

### Scenario 1: Complete Participant Journey

**Steps:**

1. Register new user account
2. Login with credentials
3. Create a team
4. Upload payment screenshot (manual)
5. Wait for admin verification
6. Access Round 1 questions
7. Submit answers
8. Check results
9. View/download certificate

**Expected Outcome:** User can complete entire competition flow

### Scenario 2: Admin Workflow

**Steps:**

1. Login as admin
2. View pending teams
3. Verify payments
4. Add new questions
5. Monitor submissions
6. Calculate results
7. Generate certificates

**Expected Outcome:** Admin can manage entire competition

### Scenario 3: Multi-User Scenario

**Setup:**

- Create 3 user accounts
- Form a team with all 3
- Each submits answers

**Test:**

- Check if all submissions are recorded
- Verify team score calculation
- Check individual vs team scores

## Performance Testing

### Load Test: Registration Endpoint

```bash
# Install Apache Bench
brew install httpd  # macOS

# Test 100 requests, 10 concurrent
ab -n 100 -c 10 -p register.json -T application/json \
   http://localhost:5000/api/auth/register
```

**Expected:** < 200ms response time

### Load Test: Questions Endpoint

```bash
ab -n 1000 -c 50 -H "Authorization: Bearer TOKEN" \
   http://localhost:5000/api/rounds/1/questions
```

**Expected:** < 100ms response time

## Security Testing

### Test 1: Unauthorized Access

```bash
curl -X GET http://localhost:5000/api/admin/dashboard
```

✅ Expected: 401 Unauthorized

### Test 2: SQL Injection

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@nits.ac.in",
    "password": "' OR '1'='1"
  }'
```

✅ Expected: 401 Invalid credentials (SQL injection prevented)

### Test 3: XSS Prevention

Create user with name: `<script>alert('XSS')</script>`

✅ Expected: Script tags escaped in display

### Test 4: Token Expiry

```bash
# Use an old token
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer OLD_EXPIRED_TOKEN"
```

✅ Expected: 401 Token expired

## Automated Testing

### Backend Unit Tests

Create `backend/tests/test_auth.py`:

```python
import pytest
from app import create_app
from app.database import db
from app.models import User

@pytest.fixture
def client():
    app = create_app('testing')
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
            yield client
            db.drop_all()

def test_register_success(client):
    """Test successful user registration"""
    response = client.post('/api/auth/register', json={
        'email': 'test@example.com',
        'password': 'password123',
        'full_name': 'Test User',
        'institution': 'Test College',
        'degree': 'UG'
    })
    assert response.status_code == 201
    assert 'access_token' in response.json

def test_register_duplicate_email(client):
    """Test registration with duplicate email"""
    # Register first user
    client.post('/api/auth/register', json={
        'email': 'test@example.com',
        'password': 'password123',
        'full_name': 'Test User',
        'institution': 'Test College',
        'degree': 'UG'
    })

    # Try to register again
    response = client.post('/api/auth/register', json={
        'email': 'test@example.com',
        'password': 'password456',
        'full_name': 'Another User',
        'institution': 'Another College',
        'degree': 'PG'
    })
    assert response.status_code == 400
    assert 'already registered' in response.json['error']

def test_login_success(client):
    """Test successful login"""
    # Register user
    client.post('/api/auth/register', json={
        'email': 'test@example.com',
        'password': 'password123',
        'full_name': 'Test User',
        'institution': 'Test College',
        'degree': 'UG'
    })

    # Login
    response = client.post('/api/auth/login', json={
        'email': 'test@example.com',
        'password': 'password123'
    })
    assert response.status_code == 200
    assert 'access_token' in response.json

def test_login_invalid_credentials(client):
    """Test login with invalid credentials"""
    response = client.post('/api/auth/login', json={
        'email': 'wrong@example.com',
        'password': 'wrongpass'
    })
    assert response.status_code == 401
```

Run tests:

```bash
cd backend
pytest tests/ -v
```

### Frontend Component Tests

Create `frontend/src/pages/Login.test.js`:

```javascript
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Login from "./Login";
import { AuthProvider } from "../context/AuthContext";

const MockedLogin = () => (
  <BrowserRouter>
    <AuthProvider>
      <Login />
    </AuthProvider>
  </BrowserRouter>
);

test("renders login form", () => {
  render(<MockedLogin />);
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
});

test("shows error on invalid credentials", async () => {
  render(<MockedLogin />);

  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { value: "wrong@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: "wrongpass" },
  });

  fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

  await waitFor(() => {
    expect(screen.getByText(/invalid email or password/i)).toBeInTheDocument();
  });
});
```

Run tests:

```bash
cd frontend
npm test
```

## Bug Report Template

When reporting bugs, include:

```
**Bug Title:** [Short description]

**Environment:**
- OS: [macOS/Windows/Linux]
- Browser: [Chrome/Firefox/Safari]
- Node Version: [16.x]
- Python Version: [3.x]

**Steps to Reproduce:**
1. Go to '...'
2. Click on '...'
3. Enter '...'
4. See error

**Expected Behavior:**
[What should happen]

**Actual Behavior:**
[What actually happens]

**Screenshots:**
[If applicable]

**Error Messages:**
[Console logs, error messages]

**Additional Context:**
[Any other relevant information]
```

## Test Coverage Goals

- **Backend**: > 80% code coverage
- **Frontend**: > 70% code coverage
- **Critical Paths**: 100% coverage
  - Authentication
  - Payment verification
  - Submission evaluation
  - Result calculation

## Continuous Integration

### GitHub Actions Example (`.github/workflows/test.yml`):

```yaml
name: Tests

on: [push, pull_request]

jobs:
  backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-python@v2
        with:
          python-version: "3.9"
      - run: |
          cd backend
          pip install -r requirements.txt
          pytest tests/

  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "16"
      - run: |
          cd frontend
          npm install
          npm test
```

## Test Data

### Sample Users

```json
{
  "participants": [
    { "email": "participant1@test.com", "password": "pass123" },
    { "email": "participant2@test.com", "password": "pass123" },
    { "email": "participant3@test.com", "password": "pass123" }
  ],
  "admin": { "email": "admin@nits.ac.in", "password": "admin123" }
}
```

### Sample Teams

```json
{
  "teams": [
    {
      "name": "Team Alpha",
      "leader": "participant1@test.com",
      "members": ["participant2@test.com"]
    },
    {
      "name": "Team Beta",
      "leader": "participant3@test.com",
      "members": []
    }
  ]
}
```

## Test Automation Script

Create `test_all.sh`:

```bash
#!/bin/bash

echo "🧪 Running all tests..."

echo "\n📦 Testing Backend..."
cd backend
source venv/bin/activate
pytest tests/ -v --cov=app

echo "\n🎨 Testing Frontend..."
cd ../frontend
npm test -- --coverage

echo "\n✅ All tests completed!"
```

Run:

```bash
chmod +x test_all.sh
./test_all.sh
```

---

**Testing Status: Ready**
Use this guide to ensure all features work correctly before submission!
