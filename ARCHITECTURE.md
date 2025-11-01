# System Architecture - Hackathon 2026

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USERS                                    │
│  (Participants, Team Leaders, Administrators)                    │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                              │
│  ┌────────────┐  ┌────────────┐  ┌─────────────┐              │
│  │   Pages    │  │ Components │  │   Services  │              │
│  │            │  │            │  │             │              │
│  │ • Home     │  │ • Layout   │  │ • API       │              │
│  │ • Login    │  │ • Forms    │  │ • Auth      │              │
│  │ • Dashboard│  │ • Modals   │  │ • Storage   │              │
│  │ • Admin    │  │            │  │             │              │
│  └────────────┘  └────────────┘  └─────────────┘              │
│                                                                  │
│  State Management: Context API                                  │
│  Routing: React Router v6                                       │
│  Styling: Tailwind CSS                                          │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ REST API (JSON)
                         │ JWT Authentication
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   BACKEND (Flask)                                │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    API Routes                               │ │
│  │  • /auth         - Authentication                          │ │
│  │  • /registration - Team Registration                       │ │
│  │  • /rounds       - Competition Rounds                      │ │
│  │  • /admin        - Admin Functions                         │ │
│  │  • /certificates - Certificate Management                  │ │
│  └────────────────────────────────────────────────────────────┘ │
│                           ▼                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │              Business Logic Layer                           │ │
│  │  • Authentication & Authorization                           │ │
│  │  • Team Management                                          │ │
│  │  • Question & Submission Handling                           │ │
│  │  • Result Calculation                                       │ │
│  │  • Certificate Generation                                   │ │
│  └────────────────────────────────────────────────────────────┘ │
│                           ▼                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                 Data Access Layer                           │ │
│  │                   (SQLAlchemy ORM)                          │ │
│  └────────────────────────────────────────────────────────────┘ │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                  DATABASE (SQLite/PostgreSQL)                    │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│  │  Users   │ │  Teams   │ │Questions │ │ Results  │          │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐          │
│  │TeamMemb. │ │Submissns │ │TestCases │ │ Certifs. │          │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

## Database Schema

```
┌─────────────────┐
│     USERS       │
├─────────────────┤
│ id (PK)         │
│ email           │◄──────────┐
│ password_hash   │           │
│ full_name       │           │
│ institution     │           │
│ degree          │           │
│ role            │           │
└─────────────────┘           │
        ▲                     │
        │                     │
        │                     │
┌───────┴─────────┐   ┌──────┴────────┐
│  TEAM_MEMBERS   │   │    TEAMS      │
├─────────────────┤   ├───────────────┤
│ id (PK)         │   │ id (PK)       │
│ team_id (FK)    │──►│ team_name     │
│ user_id (FK)    │   │ leader_id (FK)│
└─────────────────┘   │ reg_status    │
                      │ pay_status    │
                      │ round1_qual   │
                      │ round2_qual   │
                      └───────┬───────┘
                              │
                    ┌─────────┴────────┬─────────────────┐
                    │                  │                 │
            ┌───────▼────────┐ ┌──────▼──────┐  ┌──────▼──────┐
            │  SUBMISSIONS   │ │   RESULTS   │  │ CERTIFICATES│
            ├────────────────┤ ├─────────────┤  ├─────────────┤
            │ id (PK)        │ │ id (PK)     │  │ id (PK)     │
            │ team_id (FK)   │ │ team_id (FK)│  │ team_id (FK)│
            │ user_id (FK)   │ │ round_num   │  │ user_id (FK)│
            │ question_id(FK)│ │ total_score │  │ cert_type   │
            │ round_number   │ │ percentage  │  │ cert_number │
            │ code/answer    │ │ rank        │  │ file_path   │
            │ status         │ │ qualified   │  └─────────────┘
            │ score          │ └─────────────┘
            └────────┬───────┘
                     │
            ┌────────▼────────┐
            │   QUESTIONS     │
            ├─────────────────┤
            │ id (PK)         │
            │ round_number    │
            │ question_type   │
            │ title           │
            │ description     │
            │ options (MCQ)   │
            │ correct_option  │
            └────────┬────────┘
                     │
            ┌────────▼────────┐
            │   TEST_CASES    │
            ├─────────────────┤
            │ id (PK)         │
            │ question_id (FK)│
            │ input_data      │
            │ expected_output │
            │ is_sample       │
            └─────────────────┘
```

## Request Flow

### User Registration Flow

```
User → Frontend (Register) → API (/auth/register)
                              ↓
                        Validate Data
                              ↓
                        Hash Password
                              ↓
                        Create User in DB
                              ↓
                        Generate JWT Token
                              ↓
                        Return Token & User Data
                              ↓
Frontend ← Store Token ← API Response
```

### Team Registration Flow

```
User → Frontend (Team Form) → API (/registration/team)
                               ↓
                         Check User Auth (JWT)
                               ↓
                         Validate Team Data
                               ↓
                         Check Member Emails
                               ↓
                         Create Team in DB
                               ↓
                         Add Team Members
                               ↓
Frontend ← Team Created ← Return Team Data
```

### Question Submission Flow

```
User → Frontend (Answer) → API (/rounds/{n}/submit)
                            ↓
                      Validate Team Status
                            ↓
                      Check Round Access
                            ↓
                ┌───────────┴───────────┐
                │                       │
           MCQ Question          Coding Question
                │                       │
         Compare Answer          Execute Code
                │                       │
         Calculate Score         Run Test Cases
                │                       │
                └───────────┬───────────┘
                            ▼
                    Save Submission
                            ▼
                    Update Team Score
                            ▼
Frontend ← Result ← Return Submission Data
```

## Component Interaction

### Frontend Components

```
App.js (Router)
    ├── Layout
    │   ├── Header (Navigation)
    │   ├── Main Content
    │   └── Footer
    │
    ├── AuthContext (Global State)
    │   ├── user
    │   ├── team
    │   ├── login()
    │   ├── logout()
    │   └── register()
    │
    └── Pages
        ├── Public
        │   ├── Home
        │   ├── Login
        │   └── Register
        │
        ├── Protected (Requires Auth)
        │   ├── Dashboard
        │   ├── Team Registration
        │   ├── Round 1, 2, 3
        │   ├── Results
        │   └── Certificates
        │
        └── Admin (Requires Admin Role)
            ├── Dashboard
            ├── Teams
            ├── Questions
            ├── Submissions
            └── Certificates
```

### Backend Modules

```
run.py (Entry Point)
    ↓
app/__init__.py (Flask App Factory)
    ├── config.py (Configuration)
    ├── database.py (DB Setup)
    │
    ├── models.py (9 Models)
    │   ├── User
    │   ├── Team
    │   ├── TeamMember
    │   ├── Question
    │   ├── TestCase
    │   ├── Submission
    │   ├── Result
    │   └── Certificate
    │
    ├── routes/ (API Endpoints)
    │   ├── auth.py
    │   ├── registration.py
    │   ├── rounds.py
    │   ├── admin.py
    │   └── certificates.py
    │
    └── utils/ (Helpers)
        ├── decorators.py
        ├── code_executor.py
        └── certificate_generator.py
```

## Authentication Flow

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │ 1. Login (email, password)
       ▼
┌─────────────┐
│  Backend    │
│   /login    │
└──────┬──────┘
       │ 2. Validate credentials
       │ 3. Generate JWT
       ▼
┌─────────────┐
│   Client    │  4. Store token in localStorage
└──────┬──────┘
       │ 5. Subsequent requests include:
       │    Authorization: Bearer <token>
       ▼
┌─────────────┐
│  Backend    │  6. Verify JWT
│  Protected  │  7. Check user role
│  Endpoint   │  8. Process request
└──────┬──────┘
       │ 9. Return data
       ▼
┌─────────────┐
│   Client    │  10. Display data
└─────────────┘
```

## File Upload Flow (Payment Screenshot)

```
User (Browser)
    ↓ Select File
Frontend (React)
    ↓ FormData with file
API (/registration/payment)
    ↓ Multipart/form-data
Backend (Flask)
    ↓ Validate file
    ↓ Generate filename
    ↓ Save to /uploads/
    ↓ Store path in DB
Database
    ↓ payment_screenshot: "uploads/..."
    ↓ payment_status: "pending"
Admin Reviews
    ↓ Verify payment
    ↓ Update status: "verified"
Team can now participate
```

## Competition Flow

```
Registration Phase
    ↓
1. User creates account
    ↓
2. User creates team (max 3 members)
    ↓
3. Team pays registration fee (₹2,000)
    ↓
4. Upload payment proof
    ↓
5. Admin verifies payment
    ↓
    │
    ├──[Payment Rejected]──> Cannot participate
    │
    └──[Payment Verified]──> Can participate
                              ↓
Round 1 (Online)
    ↓
1. MCQ + Aptitude + Basic Coding
2. Auto-evaluation
3. Score calculation
    ↓
    │
    ├──[Score < 50% AND not in top 75%]──> Eliminated
    │
    └──[Qualified]──> Round 1 Qualified
                       ↓
Round 2 (Online)
    ↓
1. Advanced Coding + AI/ML
2. Code execution
3. Test case evaluation
    ↓
    │
    ├──[Not qualified]──> Participation Certificate
    │
    └──[Qualified]──> Round 2 Qualified
                       ↓
Round 3 (Offline at NIT Silchar)
    ↓
1. Final Hackathon
2. Real-time problem solving
    ↓
Final Ranking
    ↓
    ├── Rank 1 → ₹50,000 + Winner Certificate
    ├── Rank 2 → ₹40,000 + Winner Certificate
    ├── Rank 3 → ₹30,000 + Winner Certificate
    ├── Top 10% (≥80%) → Outstanding Certificate
    ├── Top 75% or 50%+ → Appreciation Certificate
    └── All Participants → Participation Certificate
```

## Security Layers

```
┌──────────────────────────────────────────┐
│         Application Security              │
├──────────────────────────────────────────┤
│ 1. HTTPS (Transport Layer)               │
│    └─ SSL/TLS Encryption                 │
├──────────────────────────────────────────┤
│ 2. Authentication Layer                   │
│    ├─ JWT Tokens                         │
│    ├─ Token Expiry (24h)                 │
│    └─ Refresh Token (30d)                │
├──────────────────────────────────────────┤
│ 3. Authorization Layer                    │
│    ├─ Role-based Access Control          │
│    ├─ Route Protection                   │
│    └─ Resource Ownership Check           │
├──────────────────────────────────────────┤
│ 4. Data Layer                            │
│    ├─ Password Hashing (bcrypt)          │
│    ├─ SQL Injection Prevention (ORM)     │
│    ├─ XSS Prevention (React escaping)    │
│    └─ CORS Configuration                 │
├──────────────────────────────────────────┤
│ 5. Input Validation                      │
│    ├─ Frontend Validation                │
│    ├─ Backend Validation                 │
│    └─ File Upload Validation             │
└──────────────────────────────────────────┘
```

This architecture provides a scalable, secure, and maintainable system for conducting national-level coding competitions.
