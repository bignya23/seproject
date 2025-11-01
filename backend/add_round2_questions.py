"""Add Round 2 questions"""
from app import create_app
from app.database import db
from app.models import Question, TestCase

app = create_app('development')

with app.app_context():
    # Check existing Round 2 questions
    existing = Question.query.filter_by(round_number=2).count()
    
    if existing > 0:
        print(f"Round 2 already has {existing} questions. Skipping...")
    else:
        print("Adding Round 2 questions...")
        
        # Round 2 - Coding Challenge Questions
        questions = [
            {
                'round_number': 2,
                'question_type': 'coding',
                'title': 'Reverse a Linked List',
                'description': '''Given the head of a singly linked list, reverse the list and return the reversed list.

Input Format:
First line: n (number of nodes)
Second line: n space-separated integers (node values)

Output Format:
n space-separated integers (reversed list values)''',
                'difficulty': 'medium',
                'points': 30,
                'sample_input': '5\n1 2 3 4 5',
                'sample_output': '5 4 3 2 1',
                'is_active': True,
                'test_cases': [
                    {'input_data': '5\n1 2 3 4 5', 'expected_output': '5 4 3 2 1', 'is_sample': True, 'points': 15},
                    {'input_data': '3\n10 20 30', 'expected_output': '30 20 10', 'is_sample': False, 'points': 15}
                ]
            },
            {
                'round_number': 2,
                'question_type': 'coding',
                'title': 'Longest Palindromic Substring',
                'description': '''Given a string s, return the longest palindromic substring in s.

Input Format:
A single string s (1 <= length <= 1000)

Output Format:
The longest palindromic substring''',
                'difficulty': 'medium',
                'points': 40,
                'sample_input': 'babad',
                'sample_output': 'bab',
                'is_active': True,
                'test_cases': [
                    {'input_data': 'babad', 'expected_output': 'bab', 'is_sample': True, 'points': 20},
                    {'input_data': 'cbbd', 'expected_output': 'bb', 'is_sample': False, 'points': 20}
                ]
            },
            {
                'round_number': 2,
                'question_type': 'coding',
                'title': 'Binary Tree Level Order Traversal',
                'description': '''Given the root of a binary tree, return the level order traversal of its nodes' values.

Input Format:
First line: n (number of nodes)
Second line: n space-separated integers (node values, -1 for null)

Output Format:
Level order traversal, each level on a new line, space-separated''',
                'difficulty': 'medium',
                'points': 30,
                'sample_input': '7\n3 9 20 -1 -1 15 7',
                'sample_output': '3\n9 20\n15 7',
                'is_active': True,
                'test_cases': [
                    {'input_data': '7\n3 9 20 -1 -1 15 7', 'expected_output': '3\n9 20\n15 7', 'is_sample': True, 'points': 15},
                    {'input_data': '3\n1 2 3', 'expected_output': '1\n2 3', 'is_sample': False, 'points': 15}
                ]
            }
        ]
        
        for q_data in questions:
            test_cases = q_data.pop('test_cases')
            question = Question(**q_data)
            db.session.add(question)
            db.session.flush()
            
            for tc_data in test_cases:
                test_case = TestCase(
                    question_id=question.id,
                    **tc_data
                )
                db.session.add(test_case)
        
        db.session.commit()
        print("✓ Round 2 questions added successfully!")
        print("  - 3 Coding questions")
        print("  - Total points: 100")
        print("  - Passing score: 50 points (50%)")
