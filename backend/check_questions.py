"""Check questions in database"""
from app import create_app
from app.database import db
from app.models import Question

app = create_app('development')

with app.app_context():
    questions = Question.query.all()
    print(f"\n📊 Total questions in database: {len(questions)}\n")
    
    if len(questions) == 0:
        print("❌ No questions found!")
        print("Run: python run.py seed-data")
    else:
        for q in questions:
            print(f"Round {q.round_number} | {q.question_type.upper()} | {q.title}")
            print(f"  Active: {q.is_active}")
            print(f"  Points: {q.points}")
            print("-" * 60)
