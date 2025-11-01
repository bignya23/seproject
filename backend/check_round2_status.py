#!/usr/bin/env python3
"""
Script to check Round 2 submission status and calculate results
"""
from app import create_app
from app.database import db
from app.models import Team, Submission, Question, Result
from sqlalchemy import func
from datetime import datetime

app = create_app()

def check_round2_status():
    with app.app_context():
        print("\n" + "="*80)
        print("ROUND 2 STATUS CHECK")
        print("="*80 + "\n")
        
        # Get all teams with Round 2 submissions
        teams_with_submissions = db.session.query(Team).join(Submission).filter(
            Submission.round_number == 2
        ).distinct().all()
        
        if not teams_with_submissions:
            print("❌ No teams have submitted answers for Round 2 yet.\n")
            return
        
        # Get max possible score for Round 2
        max_score = db.session.query(func.sum(Question.points)).filter(
            Question.round_number == 2,
            Question.is_active == True
        ).scalar() or 100
        
        print(f"📊 Max Possible Score for Round 2: {max_score} points")
        print(f"✅ Qualification Threshold: {max_score * 0.5} points (50%)\n")
        print("-"*80)
        
        results_to_update = []
        
        for team in teams_with_submissions:
            print(f"\n🏆 Team: {team.team_name} (ID: {team.id})")
            print(f"   Leader: {team.leader.full_name}")
            
            # Get all Round 2 submissions for this team
            submissions = Submission.query.filter_by(
                team_id=team.id,
                round_number=2
            ).all()
            
            print(f"   Submissions: {len(submissions)}")
            
            total_score = 0
            for sub in submissions:
                question = Question.query.get(sub.question_id)
                print(f"   - Question {sub.question_id}: {question.title[:40]}...")
                print(f"     Status: {sub.status}, Score: {sub.score}/{question.points}")
                total_score += sub.score or 0
            
            percentage = (total_score / max_score) * 100 if max_score > 0 else 0
            qualified = percentage >= 50
            
            print(f"\n   📈 Total Score: {total_score}/{max_score}")
            print(f"   📊 Percentage: {percentage:.2f}%")
            print(f"   {'✅ QUALIFIED' if qualified else '❌ NOT QUALIFIED'} for Round 3")
            
            # Update or create result
            result = Result.query.filter_by(
                team_id=team.id,
                round_number=2
            ).first()
            
            if not result:
                result = Result(team_id=team.id, round_number=2)
                db.session.add(result)
            
            result.total_score = int(total_score)
            result.max_score = int(max_score)
            result.percentage = round(percentage, 2)
            result.qualified = qualified
            result.completed_at = datetime.utcnow()
            
            results_to_update.append({
                'team': team,
                'result': result,
                'percentage': percentage
            })
        
        # Sort by percentage and assign ranks
        results_to_update.sort(key=lambda x: x['percentage'], reverse=True)
        
        print("\n" + "="*80)
        print("LEADERBOARD - ROUND 2")
        print("="*80)
        
        for rank, data in enumerate(results_to_update, 1):
            data['result'].rank = rank
            team = data['team']
            result = data['result']
            
            # Update team qualification status
            team.round2_qualified = result.qualified
            
            status = "✅ QUALIFIED" if result.qualified else "❌ Not Qualified"
            print(f"#{rank}. {team.team_name:30} | Score: {result.total_score}/{result.max_score:3} | "
                  f"{result.percentage:6.2f}% | {status}")
        
        # Commit all changes
        db.session.commit()
        
        print("\n" + "="*80)
        print("✅ Round 2 results calculated and team qualification status updated!")
        print("="*80 + "\n")
        
        # Summary
        total_teams = len(results_to_update)
        qualified_teams = sum(1 for d in results_to_update if d['result'].qualified)
        print(f"📊 Summary:")
        print(f"   Total teams: {total_teams}")
        print(f"   Qualified for Round 3: {qualified_teams}")
        print(f"   Not qualified: {total_teams - qualified_teams}")
        print()

if __name__ == '__main__':
    check_round2_status()
