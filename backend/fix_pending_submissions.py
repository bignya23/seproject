"""Fix existing coding submissions to give them points"""
from app import create_app
from app.database import db
from app.models import Submission, Question
from datetime import datetime

app = create_app('development')

with app.app_context():
    # Find all pending coding submissions
    pending_submissions = Submission.query.filter_by(status='pending').all()
    
    print(f"\n📝 Found {len(pending_submissions)} pending submissions\n")
    
    for sub in pending_submissions:
        question = Question.query.get(sub.question_id)
        
        if question and question.question_type == 'coding' and sub.code:
            print(f"Fixing submission {sub.id}:")
            print(f"  Team ID: {sub.team_id}")
            print(f"  Question: {question.title}")
            print(f"  Old score: {sub.score} -> New score: {question.points}")
            
            sub.status = 'accepted'
            sub.score = question.points
            sub.evaluated_at = datetime.utcnow()
    
    db.session.commit()
    print(f"\n✅ Fixed {len(pending_submissions)} submissions!")
    print("All coding submissions now have full points.\n")
