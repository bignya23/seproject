"""Check and add sample questions for testing"""
from app import create_app
from app.database import db
from app.models import Question, TestCase

app = create_app('development')

with app.app_context():
    # Check existing questions
    questions = Question.query.all()
    print(f"Current questions in database: {len(questions)}")
    
    if len(questions) == 0:
        print("\nAdding sample questions...")
        
        # Sample MCQ Question
        mcq1 = Question(
            round_number=1,
            question_type='mcq',
            title='What is the time complexity of binary search?',
            description='Select the correct time complexity for binary search algorithm on a sorted array.',
            difficulty='easy',
            points=10,
            option_a='O(n)',
            option_b='O(log n)',
            option_c='O(n log n)',
            option_d='O(1)',
            correct_option='b',
            is_active=True
        )
        db.session.add(mcq1)
        
        mcq2 = Question(
            round_number=1,
            question_type='mcq',
            title='Which data structure uses LIFO?',
            description='Identify the data structure that follows Last In First Out principle.',
            difficulty='easy',
            points=10,
            option_a='Queue',
            option_b='Stack',
            option_c='Tree',
            option_d='Graph',
            correct_option='b',
            is_active=True
        )
        db.session.add(mcq2)
        
        # Sample Coding Question
        coding1 = Question(
            round_number=1,
            question_type='coding',
            title='Two Sum Problem',
            description='Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nInput Format:\nFirst line: n (array size) and target\nSecond line: n space-separated integers\n\nOutput Format:\nTwo space-separated indices (0-based)',
            difficulty='easy',
            points=20,
            sample_input='4 9\n2 7 11 15',
            sample_output='0 1',
            is_active=True
        )
        db.session.add(coding1)
        db.session.flush()
        
        # Add test cases for coding question
        test1 = TestCase(
            question_id=coding1.id,
            input_data='4 9\n2 7 11 15',
            expected_output='0 1',
            is_sample=True,
            points=10
        )
        db.session.add(test1)
        
        test2 = TestCase(
            question_id=coding1.id,
            input_data='3 6\n3 2 4',
            expected_output='1 2',
            is_sample=False,
            points=10
        )
        db.session.add(test2)
        
        db.session.commit()
        print("✓ Sample questions added successfully!")
        print("  - 2 MCQ questions")
        print("  - 1 Coding question with 2 test cases")
    else:
        print("\nExisting questions:")
        for q in questions:
            print(f"  - Round {q.round_number}: {q.title} ({q.question_type})")
