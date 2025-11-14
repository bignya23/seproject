from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash
from app.database import db

class User(db.Model):
    """User model for authentication"""
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(15))
    institution = db.Column(db.String(200))
    degree = db.Column(db.String(50))  # UG, PG, PhD
    role = db.Column(db.String(20), default='participant')  # participant, admin
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    team = db.relationship('Team', backref='leader', lazy=True, foreign_keys='Team.leader_id')
    team_members = db.relationship('TeamMember', backref='user', lazy=True)
    submissions = db.relationship('Submission', backref='user', lazy=True)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'full_name': self.full_name,
            'phone': self.phone,
            'institution': self.institution,
            'degree': self.degree,
            'role': self.role,
            'created_at': self.created_at.isoformat()
        }

class Team(db.Model):
    """Team model for competition"""
    __tablename__ = 'teams'
    
    id = db.Column(db.Integer, primary_key=True)
    team_name = db.Column(db.String(100), unique=True, nullable=False)
    leader_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    registration_status = db.Column(db.String(20), default='pending')  # pending, approved, rejected
    payment_status = db.Column(db.String(20), default='pending')  # pending, verified, rejected
    transaction_id = db.Column(db.String(100))
    payment_screenshot = db.Column(db.String(255))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Competition status
    round1_qualified = db.Column(db.Boolean, default=False)
    round2_qualified = db.Column(db.Boolean, default=False)
    final_rank = db.Column(db.Integer)
    
    # Relationships
    members = db.relationship('TeamMember', backref='team', lazy=True, cascade='all, delete-orphan')
    submissions = db.relationship('Submission', backref='team', lazy=True)
    certificates = db.relationship('Certificate', backref='team', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'team_name': self.team_name,
            'leader': self.leader.to_dict() if self.leader else None,
            'members': [member.to_dict() for member in self.members],
            'registration_status': self.registration_status,
            'payment_status': self.payment_status,
            'round1_qualified': self.round1_qualified,
            'round2_qualified': self.round2_qualified,
            'final_rank': self.final_rank,
            'created_at': self.created_at.isoformat()
        }

class TeamMember(db.Model):
    """Team members (excluding leader)"""
    __tablename__ = 'team_members'
    
    id = db.Column(db.Integer, primary_key=True)
    team_id = db.Column(db.Integer, db.ForeignKey('teams.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    joined_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'user': self.user.to_dict() if self.user else None,
            'joined_at': self.joined_at.isoformat()
        }

class Question(db.Model):
    """Questions for MCQ and Coding rounds"""
    __tablename__ = 'questions'
    
    id = db.Column(db.Integer, primary_key=True)
    round_number = db.Column(db.Integer, nullable=False)  # 1, 2, or 3
    question_type = db.Column(db.String(20), nullable=False)  # mcq, coding, aptitude
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    difficulty = db.Column(db.String(20))  # easy, medium, hard
    points = db.Column(db.Integer, default=10)
    time_limit = db.Column(db.Integer)  # in seconds, for coding problems
    
    # For MCQ
    option_a = db.Column(db.String(500))
    option_b = db.Column(db.String(500))
    option_c = db.Column(db.String(500))
    option_d = db.Column(db.String(500))
    correct_option = db.Column(db.String(1))  # a, b, c, or d
    
    # For Coding
    input_format = db.Column(db.Text)
    output_format = db.Column(db.Text)
    constraints = db.Column(db.Text)
    sample_input = db.Column(db.Text)
    sample_output = db.Column(db.Text)
    
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    is_active = db.Column(db.Boolean, default=True)
    
    # Relationships
    test_cases = db.relationship('TestCase', backref='question', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self, include_answer=False):
        data = {
            'id': self.id,
            'round_number': self.round_number,
            'question_type': self.question_type,
            'title': self.title,
            'description': self.description,
            'difficulty': self.difficulty,
            'points': self.points,
            'time_limit': self.time_limit,
            'created_at': self.created_at.isoformat()
        }
        
        if self.question_type == 'mcq':
            data.update({
                'option_a': self.option_a,
                'option_b': self.option_b,
                'option_c': self.option_c,
                'option_d': self.option_d,
            })
            if include_answer:
                data['correct_option'] = self.correct_option
        
        elif self.question_type == 'coding':
            data.update({
                'input_format': self.input_format,
                'output_format': self.output_format,
                'constraints': self.constraints,
                'sample_input': self.sample_input,
                'sample_output': self.sample_output,
            })
        
        return data

class TestCase(db.Model):
    """Test cases for coding problems"""
    __tablename__ = 'test_cases'
    
    id = db.Column(db.Integer, primary_key=True)
    question_id = db.Column(db.Integer, db.ForeignKey('questions.id'), nullable=False)
    input_data = db.Column(db.Text, nullable=False)
    expected_output = db.Column(db.Text, nullable=False)
    is_sample = db.Column(db.Boolean, default=False)  # Sample test cases visible to participants
    points = db.Column(db.Integer, default=10)
    
    def to_dict(self, include_output=False):
        data = {
            'id': self.id,
            'input_data': self.input_data,
            'is_sample': self.is_sample,
            'points': self.points
        }
        if include_output:
            data['expected_output'] = self.expected_output
        return data

class Submission(db.Model):
    """Submissions for all rounds"""
    __tablename__ = 'submissions'
    
    id = db.Column(db.Integer, primary_key=True)
    team_id = db.Column(db.Integer, db.ForeignKey('teams.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    question_id = db.Column(db.Integer, db.ForeignKey('questions.id'), nullable=False)
    round_number = db.Column(db.Integer, nullable=False)
    
    # For MCQ
    selected_option = db.Column(db.String(1))
    
    # For Coding
    code = db.Column(db.Text)
    language = db.Column(db.String(20))  # python, java, cpp, etc.
    
    # Evaluation
    status = db.Column(db.String(20), default='pending')  # pending, accepted, wrong, error
    score = db.Column(db.Integer, default=0)
    execution_time = db.Column(db.Float)  # in seconds
    memory_used = db.Column(db.Integer)  # in KB
    error_message = db.Column(db.Text)
    test_cases_passed = db.Column(db.Integer, default=0)
    total_test_cases = db.Column(db.Integer, default=0)
    
    submitted_at = db.Column(db.DateTime, default=datetime.utcnow)
    evaluated_at = db.Column(db.DateTime)
    
    question = db.relationship('Question', backref='submissions')
    
    def to_dict(self):
        return {
            'id': self.id,
            'team_id': self.team_id,
            'user_id': self.user_id,
            'question_id': self.question_id,
            'round_number': self.round_number,
            'selected_option': self.selected_option,
            'language': self.language,
            'status': self.status,
            'score': self.score,
            'execution_time': self.execution_time,
            'test_cases_passed': self.test_cases_passed,
            'total_test_cases': self.total_test_cases,
            'submitted_at': self.submitted_at.isoformat(),
            'evaluated_at': self.evaluated_at.isoformat() if self.evaluated_at else None
        }

class Result(db.Model):
    """Round-wise results"""
    __tablename__ = 'results'
    
    id = db.Column(db.Integer, primary_key=True)
    team_id = db.Column(db.Integer, db.ForeignKey('teams.id'), nullable=False)
    round_number = db.Column(db.Integer, nullable=False)
    total_score = db.Column(db.Integer, default=0)
    max_score = db.Column(db.Integer, default=0)
    percentage = db.Column(db.Float, default=0.0)
    rank = db.Column(db.Integer)
    qualified = db.Column(db.Boolean, default=False)
    completed_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    team = db.relationship('Team', backref='results')
    
    def to_dict(self):
        return {
            'id': self.id,
            'team_id': self.team_id,
            'team_name': self.team.team_name if self.team else None,
            'round_number': self.round_number,
            'total_score': self.total_score,
            'max_score': self.max_score,
            'percentage': self.percentage,
            'rank': self.rank,
            'qualified': self.qualified,
            'completed_at': self.completed_at.isoformat()
        }

class Certificate(db.Model):
    """Certificates for participants"""
    __tablename__ = 'certificates'
    
    id = db.Column(db.Integer, primary_key=True)
    team_id = db.Column(db.Integer, db.ForeignKey('teams.id'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    certificate_type = db.Column(db.String(50), nullable=False)  # participation, appreciation, outstanding, winner
    certificate_number = db.Column(db.String(50), unique=True, nullable=False)
    file_path = db.Column(db.String(255))
    generated_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    user = db.relationship('User', backref='certificates')
    
    def to_dict(self):
        return {
            'id': self.id,
            'certificate_type': self.certificate_type,
            'certificate_number': self.certificate_number,
            'file_path': self.file_path,
            'generated_at': self.generated_at.isoformat() if self.generated_at else None
        }
