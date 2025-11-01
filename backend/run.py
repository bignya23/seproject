import os
import sys
from app import create_app
from app.database import db
from app.models import User

# Get configuration from environment
config_name = os.getenv('FLASK_ENV', 'development')
app = create_app(config_name)

def init_db():
    """Initialize the database and create an admin user"""
    # Create all tables
    db.create_all()
    
    # Check if admin exists
    admin = User.query.filter_by(email='admin@nits.ac.in').first()
    
    if not admin:
        # Create admin user
        admin = User(
            email='admin@nits.ac.in',
            full_name='Admin User',
            institution='NIT Silchar',
            degree='Admin',
            role='admin'
        )
        admin.set_password('admin123')
        
        db.session.add(admin)
        db.session.commit()
        
        print("✓ Database initialized successfully!")
        print("✓ Admin user created:")
        print("  Email: admin@nits.ac.in")
        print("  Password: admin123")
        print("  ⚠️  CHANGE THIS PASSWORD IMMEDIATELY!")
    else:
        print("✓ Database already initialized")
        print("✓ Admin user already exists")

def seed_data():
    """Seed database with sample data"""
    from app.models import Question, TestCase
    
    # Sample Round 1 MCQ Questions
    questions_data = [
            {
                'round_number': 1,
                'question_type': 'mcq',
                'title': 'What is the time complexity of binary search?',
                'description': 'Select the correct time complexity for binary search algorithm on a sorted array.',
                'difficulty': 'easy',
                'points': 10,
                'option_a': 'O(n)',
                'option_b': 'O(log n)',
                'option_c': 'O(n log n)',
                'option_d': 'O(1)',
                'correct_option': 'b'
            },
            {
                'round_number': 1,
                'question_type': 'mcq',
                'title': 'Which data structure uses LIFO?',
                'description': 'Identify the data structure that follows Last In First Out principle.',
                'difficulty': 'easy',
                'points': 10,
                'option_a': 'Queue',
                'option_b': 'Stack',
                'option_c': 'Tree',
                'option_d': 'Graph',
                'correct_option': 'b'
            },
            {
                'round_number': 1,
                'question_type': 'coding',
                'title': 'Two Sum Problem',
                'description': 'Given an array of integers and a target value, return indices of two numbers that add up to the target.',
                'difficulty': 'easy',
                'points': 20,
                'time_limit': 2,
                'input_format': 'First line: n (array length) and target\nSecond line: n space-separated integers',
                'output_format': 'Two space-separated indices (0-indexed)',
                'constraints': '2 <= n <= 10^4\n-10^9 <= nums[i] <= 10^9',
                'sample_input': '4 9\n2 7 11 15',
                'sample_output': '0 1'
            },
            {
                'round_number': 2,
                'question_type': 'coding',
                'title': 'Sentiment Analysis',
                'description': 'Implement a basic sentiment classifier that determines if a text is positive or negative.',
                'difficulty': 'medium',
                'points': 50,
                'time_limit': 5,
                'input_format': 'A single line of text',
                'output_format': 'Either "positive" or "negative"',
                'constraints': 'Text length <= 1000 characters',
                'sample_input': 'This product is amazing and I love it!',
                'sample_output': 'positive'
        }
    ]
    
    for q_data in questions_data:
        # Check if question exists
        existing = Question.query.filter_by(
            round_number=q_data['round_number'],
            title=q_data['title']
        ).first()
        
        if not existing:
            question = Question(**q_data)
            db.session.add(question)
            db.session.flush()
            
            # Add test cases for coding problems
            if q_data['question_type'] == 'coding' and q_data['title'] == 'Two Sum Problem':
                test_cases = [
                    TestCase(
                        question_id=question.id,
                        input_data='4 9\n2 7 11 15',
                        expected_output='0 1',
                        is_sample=True,
                        points=10
                    ),
                    TestCase(
                        question_id=question.id,
                        input_data='3 6\n3 2 4',
                        expected_output='1 2',
                        is_sample=False,
                        points=10
                    )
                ]
                for tc in test_cases:
                    db.session.add(tc)
    
    db.session.commit()
    print("✓ Sample data seeded successfully!")

if __name__ == '__main__':
    # Check for command line arguments
    if len(sys.argv) > 1:
        command = sys.argv[1]
        if command == 'init-db':
            with app.app_context():
                init_db()
        elif command == 'seed-data':
            with app.app_context():
                seed_data()
        else:
            print(f"Unknown command: {command}")
            print("Available commands: init-db, seed-data")
    else:
        # Run the application
        port = int(os.environ.get('PORT', 7001))
        app.run(host='0.0.0.0', port=port, debug=(config_name == 'development'))
