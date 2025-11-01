"""Check Round 1 submissions and qualify teams"""
from app import create_app
from app.database import db
from app.models import Team, Submission, Question, Result
from sqlalchemy import func

app = create_app('development')

with app.app_context():
    print("\n" + "="*70)
    print("ROUND 1 SUBMISSION STATUS")
    print("="*70 + "\n")
    
    teams = Team.query.all()
    
    for team in teams:
        print(f"Team: {team.team_name} (ID: {team.id})")
        print(f"Leader: {team.leader.email if team.leader else 'N/A'}")
        
        # Get all Round 1 submissions
        submissions = Submission.query.filter_by(
            team_id=team.id,
            round_number=1
        ).all()
        
        if not submissions:
            print("  ⚠️  No submissions yet")
            print()
            continue
        
        total_score = 0
        print(f"  Submissions: {len(submissions)}")
        
        for sub in submissions:
            question = Question.query.get(sub.question_id)
            print(f"    - Q{sub.question_id}: {question.title}")
            print(f"      Answer: {sub.selected_option or sub.code[:50] + '...' if sub.code else 'N/A'}")
            print(f"      Score: {sub.score}/{question.points}")
            print(f"      Status: {sub.status}")
            total_score += sub.score or 0
        
        # Calculate max possible score
        max_score = db.session.query(func.sum(Question.points)).filter(
            Question.round_number == 1,
            Question.is_active == True
        ).scalar() or 40
        
        percentage = (total_score / max_score * 100) if max_score > 0 else 0
        qualified = percentage >= 50
        
        print(f"\n  📊 SCORE: {total_score}/{max_score} ({percentage:.1f}%)")
        print(f"  🎯 Status: {'✅ QUALIFIED' if qualified else '❌ NOT QUALIFIED'}")
        print(f"  🔓 Round 1 Qualified Flag: {team.round1_qualified}")
        
        # Update team qualification if needed
        if qualified and not team.round1_qualified:
            team.round1_qualified = True
            db.session.commit()
            print(f"  ✨ Team automatically qualified for Round 2!")
        
        print("\n" + "-"*70 + "\n")
    
    print("\n" + "="*70)
    print("SUMMARY")
    print("="*70)
    print(f"Total Teams: {len(teams)}")
    print(f"Teams Qualified for Round 2: {Team.query.filter_by(round1_qualified=True).count()}")
    print()
