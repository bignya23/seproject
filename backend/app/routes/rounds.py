from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import User, Team, TeamMember, Question, Submission, TestCase, Result
from app.database import db
from datetime import datetime
from sqlalchemy import func

bp = Blueprint('rounds', __name__)

@bp.route('/<int:round_number>/questions', methods=['GET'])
@jwt_required()
def get_round_questions(round_number):
    """Get questions for a specific round"""
    try:
        user_id = int(get_jwt_identity())
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Get user's team
        team = Team.query.filter_by(leader_id=user_id).first()
        if not team:
            team_member = TeamMember.query.filter_by(user_id=user_id).first()
            if team_member:
                team = team_member.team
        
        if not team:
            return jsonify({'error': 'You must be in a team to access questions'}), 403
        
        # BYPASS: Skip payment verification for development
        # if team.payment_status != 'verified':
        #     return jsonify({'error': 'Payment not verified. Please wait for admin approval.'}), 403
        
        # Check round qualification
        if round_number == 2 and not team.round1_qualified:
            return jsonify({'error': 'Team not qualified for Round 2'}), 403
        
        if round_number == 3 and not team.round2_qualified:
            return jsonify({'error': 'Team not qualified for Round 3'}), 403
        
        # Get questions
        questions = Question.query.filter_by(
            round_number=round_number,
            is_active=True
        ).all()
        
        return jsonify({
            'questions': [q.to_dict() for q in questions]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<int:round_number>/submit', methods=['POST'])
@jwt_required()
def submit_answer(round_number):
    """Submit answer for a question"""
    try:
        user_id = int(get_jwt_identity())
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Get user's team
        team = Team.query.filter_by(leader_id=user_id).first()
        if not team:
            team_member = TeamMember.query.filter_by(user_id=user_id).first()
            if team_member:
                team = team_member.team
        
        if not team:
            return jsonify({'error': 'You must be in a team to submit'}), 403
        
        data = request.get_json()
        print(f"[DEBUG] Submit data: {data}")
        
        question_id = data.get('question_id')
        
        if not question_id:
            return jsonify({'error': 'Question ID is required'}), 400
        
        question = Question.query.get(question_id)
        if not question or question.round_number != round_number:
            return jsonify({'error': 'Invalid question'}), 404
        
        # Check for existing submission
        existing_submission = Submission.query.filter_by(
            team_id=team.id,
            question_id=question_id
        ).first()
        
        # Create or update submission
        if existing_submission:
            submission = existing_submission
        else:
            submission = Submission(
                team_id=team.id,
                user_id=user_id,
                question_id=question_id,
                round_number=round_number
            )
        
        if question.question_type == 'mcq' or question.question_type == 'aptitude':
            # MCQ submission
            selected_option = data.get('selected_option')
            if not selected_option:
                return jsonify({'error': 'Selected option is required'}), 400
            
            submission.selected_option = selected_option
            
            # Auto-evaluate MCQ
            if selected_option == question.correct_option:
                submission.status = 'accepted'
                submission.score = question.points
            else:
                submission.status = 'wrong'
                submission.score = 0
            
            submission.evaluated_at = datetime.utcnow()
            
        elif question.question_type == 'coding':
            # Coding submission
            code = data.get('code')
            language = data.get('language')
            
            if not code or not language:
                return jsonify({'error': 'Code and language are required'}), 400
            
            submission.code = code
            submission.language = language
            # For now, give full points for code submission (manual evaluation can adjust later)
            submission.status = 'accepted'
            submission.score = question.points
            submission.evaluated_at = datetime.utcnow()
            
        if not existing_submission:
            db.session.add(submission)
        
        db.session.commit()
        
        # Return success message
        return jsonify({
            'message': 'Answer submitted successfully',
            'submission': submission.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@bp.route('/<int:round_number>/submissions', methods=['GET'])
@jwt_required()
def get_submissions(round_number):
    """Get all submissions for a round"""
    try:
        user_id = int(get_jwt_identity())
        user = User.query.get(user_id)
        
        # Get user's team
        team = Team.query.filter_by(leader_id=user_id).first()
        if not team:
            team_member = TeamMember.query.filter_by(user_id=user_id).first()
            if team_member:
                team = team_member.team
        
        if not team:
            return jsonify({'error': 'Team not found'}), 404
        
        submissions = Submission.query.filter_by(
            team_id=team.id,
            round_number=round_number
        ).all()
        
        return jsonify({
            'submissions': [s.to_dict() for s in submissions]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<int:round_number>/results', methods=['GET'])
@jwt_required()
def get_round_results(round_number):
    """Get results for a round"""
    try:
        user_id = int(get_jwt_identity())
        user = User.query.get(user_id)
        
        # Get user's team
        team = Team.query.filter_by(leader_id=user_id).first()
        if not team:
            team_member = TeamMember.query.filter_by(user_id=user_id).first()
            if team_member:
                team = team_member.team
        
        if not team:
            return jsonify({'error': 'Team not found'}), 404
        
        result = Result.query.filter_by(
            team_id=team.id,
            round_number=round_number
        ).first()
        
        if not result:
            return jsonify({'error': 'Results not yet published'}), 404
        
        return jsonify({
            'result': result.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<int:round_number>/leaderboard', methods=['GET'])
@jwt_required()
def get_leaderboard(round_number):
    """Get leaderboard for a round"""
    try:
        results = Result.query.filter_by(
            round_number=round_number
        ).order_by(Result.rank.asc()).limit(100).all()
        
        return jsonify({
            'leaderboard': [r.to_dict() for r in results]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
