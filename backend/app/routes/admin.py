from flask import Blueprint, request, jsonify, send_file
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import User, Team, TeamMember, Question, Submission, Result, TestCase
from app.database import db
from datetime import datetime
from sqlalchemy import func

bp = Blueprint('admin', __name__)

def admin_required():
    """Decorator to check if user is admin"""
    def wrapper(fn):
        @jwt_required()
        def decorator(*args, **kwargs):
            user_id = int(get_jwt_identity())
            user = User.query.get(user_id)
            if not user or user.role != 'admin':
                return jsonify({'error': 'Admin access required'}), 403
            return fn(*args, **kwargs)
        decorator.__name__ = fn.__name__
        return decorator
    return wrapper

@bp.route('/dashboard', methods=['GET'])
@admin_required()
def get_dashboard():
    """Get admin dashboard statistics"""
    try:
        total_users = User.query.filter_by(role='participant').count()
        total_teams = Team.query.count()
        pending_payments = Team.query.filter_by(payment_status='pending').count()
        verified_teams = Team.query.filter_by(payment_status='verified').count()
        
        round1_qualified = Team.query.filter_by(round1_qualified=True).count()
        round2_qualified = Team.query.filter_by(round2_qualified=True).count()
        
        return jsonify({
            'total_users': total_users,
            'total_teams': total_teams,
            'pending_payments': pending_payments,
            'verified_teams': verified_teams,
            'round1_qualified': round1_qualified,
            'round2_qualified': round2_qualified
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/teams', methods=['GET'])
@admin_required()
def get_all_teams():
    """Get all teams"""
    try:
        teams = Team.query.all()
        return jsonify({
            'teams': [team.to_dict() for team in teams]
        }), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/teams/<int:team_id>/verify-payment', methods=['PUT'])
@admin_required()
def verify_payment(team_id):
    """Verify team payment"""
    try:
        team = Team.query.get(team_id)
        if not team:
            return jsonify({'error': 'Team not found'}), 404
        
        data = request.get_json()
        status = data.get('status')  # verified or rejected
        
        if status not in ['verified', 'rejected']:
            return jsonify({'error': 'Invalid status'}), 400
        
        team.payment_status = status
        if status == 'verified':
            team.registration_status = 'approved'
        
        db.session.commit()
        
        return jsonify({
            'message': f'Payment {status}',
            'team': team.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@bp.route('/questions', methods=['GET'])
@admin_required()
def get_all_questions():
    """Get all questions"""
    try:
        round_number = request.args.get('round', type=int)
        query = Question.query
        
        if round_number:
            query = query.filter_by(round_number=round_number)
        
        questions = query.all()
        return jsonify({
            'questions': [q.to_dict(include_answer=True) for q in questions]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/questions', methods=['POST'])
@admin_required()
def create_question():
    """Create a new question"""
    try:
        data = request.get_json()
        
        required_fields = ['round_number', 'question_type', 'title', 'description', 'points']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400
        
        question = Question(
            round_number=data['round_number'],
            question_type=data['question_type'],
            title=data['title'],
            description=data['description'],
            difficulty=data.get('difficulty', 'medium'),
            points=data['points'],
            time_limit=data.get('time_limit')
        )
        
        # MCQ specific fields
        if data['question_type'] in ['mcq', 'aptitude']:
            question.option_a = data.get('option_a')
            question.option_b = data.get('option_b')
            question.option_c = data.get('option_c')
            question.option_d = data.get('option_d')
            question.correct_option = data.get('correct_option')
        
        # Coding specific fields
        elif data['question_type'] == 'coding':
            question.input_format = data.get('input_format')
            question.output_format = data.get('output_format')
            question.constraints = data.get('constraints')
            question.sample_input = data.get('sample_input')
            question.sample_output = data.get('sample_output')
        
        db.session.add(question)
        db.session.flush()
        
        # Add test cases for coding problems
        if data['question_type'] == 'coding' and 'test_cases' in data:
            for tc_data in data['test_cases']:
                test_case = TestCase(
                    question_id=question.id,
                    input_data=tc_data['input_data'],
                    expected_output=tc_data['expected_output'],
                    is_sample=tc_data.get('is_sample', False),
                    points=tc_data.get('points', 10)
                )
                db.session.add(test_case)
        
        db.session.commit()
        
        return jsonify({
            'message': 'Question created successfully',
            'question': question.to_dict(include_answer=True)
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@bp.route('/questions/<int:question_id>', methods=['PUT'])
@admin_required()
def update_question(question_id):
    """Update a question"""
    try:
        question = Question.query.get(question_id)
        if not question:
            return jsonify({'error': 'Question not found'}), 404
        
        data = request.get_json()
        
        # Update fields
        for field in ['title', 'description', 'difficulty', 'points', 'time_limit']:
            if field in data:
                setattr(question, field, data[field])
        
        if question.question_type in ['mcq', 'aptitude']:
            for field in ['option_a', 'option_b', 'option_c', 'option_d', 'correct_option']:
                if field in data:
                    setattr(question, field, data[field])
        
        elif question.question_type == 'coding':
            for field in ['input_format', 'output_format', 'constraints', 'sample_input', 'sample_output']:
                if field in data:
                    setattr(question, field, data[field])
        
        db.session.commit()
        
        return jsonify({
            'message': 'Question updated successfully',
            'question': question.to_dict(include_answer=True)
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@bp.route('/questions/<int:question_id>', methods=['DELETE'])
@admin_required()
def delete_question(question_id):
    """Delete a question"""
    try:
        question = Question.query.get(question_id)
        if not question:
            return jsonify({'error': 'Question not found'}), 404
        
        db.session.delete(question)
        db.session.commit()
        
        return jsonify({'message': 'Question deleted successfully'}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@bp.route('/submissions', methods=['GET'])
@admin_required()
def get_all_submissions():
    """Get all submissions"""
    try:
        round_number = request.args.get('round', type=int)
        team_id = request.args.get('team_id', type=int)
        
        query = Submission.query
        
        if round_number:
            query = query.filter_by(round_number=round_number)
        if team_id:
            query = query.filter_by(team_id=team_id)
        
        submissions = query.all()
        
        return jsonify({
            'submissions': [s.to_dict() for s in submissions]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/results/calculate/<int:round_number>', methods=['POST'])
@admin_required()
def calculate_results(round_number):
    """Calculate results for a round"""
    try:
        # Get all teams with submissions in this round
        teams = Team.query.join(Submission).filter(
            Submission.round_number == round_number
        ).distinct().all()
        
        results_data = []
        
        for team in teams:
            # Calculate total score
            total_score = db.session.query(func.sum(Submission.score)).filter(
                Submission.team_id == team.id,
                Submission.round_number == round_number
            ).scalar() or 0
            
            # Get max possible score
            max_score = db.session.query(func.sum(Question.points)).filter(
                Question.round_number == round_number,
                Question.is_active == True
            ).scalar() or 1
            
            percentage = (total_score / max_score) * 100 if max_score > 0 else 0
            
            # Check qualification
            qualified = percentage >= 50  # 50% threshold
            
            # Update or create result
            result = Result.query.filter_by(
                team_id=team.id,
                round_number=round_number
            ).first()
            
            if not result:
                result = Result(team_id=team.id, round_number=round_number)
                db.session.add(result)
            
            result.total_score = int(total_score)
            result.max_score = int(max_score)
            result.percentage = round(percentage, 2)
            result.qualified = qualified
            result.completed_at = datetime.utcnow()
            
            results_data.append({
                'team_id': team.id,
                'percentage': percentage
            })
        
        # Sort by percentage and assign ranks
        results_data.sort(key=lambda x: x['percentage'], reverse=True)
        
        for rank, data in enumerate(results_data, 1):
            result = Result.query.filter_by(
                team_id=data['team_id'],
                round_number=round_number
            ).first()
            result.rank = rank
            
            # Update team qualification status
            team = Team.query.get(data['team_id'])
            if round_number == 1:
                team.round1_qualified = result.qualified
            elif round_number == 2:
                team.round2_qualified = result.qualified
        
        db.session.commit()
        
        return jsonify({
            'message': f'Results calculated for Round {round_number}',
            'teams_evaluated': len(results_data)
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@bp.route('/results/<int:round_number>', methods=['GET'])
@admin_required()
def get_round_results_admin(round_number):
    """Get all results for a round"""
    try:
        results = Result.query.filter_by(
            round_number=round_number
        ).order_by(Result.rank.asc()).all()
        
        return jsonify({
            'results': [r.to_dict() for r in results]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/teams/<int:team_id>/approve-round/<int:round_number>', methods=['PUT'])
@admin_required()
def approve_team_for_round(team_id, round_number):
    """Approve team to proceed to next round"""
    try:
        team = Team.query.get(team_id)
        if not team:
            return jsonify({'error': 'Team not found'}), 404
        
        # Check if team has completed the round
        result = Result.query.filter_by(
            team_id=team_id,
            round_number=round_number
        ).first()
        
        if not result or not result.completed_at:
            return jsonify({'error': f'Team has not completed Round {round_number}'}), 400
        
        # Approve team for next round
        if round_number == 1:
            team.round1_qualified = True
            # Generate certificate for Round 1
            from app.routes.certificates import auto_generate_certificate
            auto_generate_certificate(team_id, round_number)
            message = f'Team approved for Round 2'
        elif round_number == 2:
            team.round2_qualified = True
            # Generate certificate for Round 2
            from app.routes.certificates import auto_generate_certificate
            auto_generate_certificate(team_id, round_number)
            message = f'Team approved for Round 3 (Offline Hackathon)'
        else:
            return jsonify({'error': 'Invalid round number'}), 400
        
        db.session.commit()
        
        return jsonify({
            'message': message,
            'team': team.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@bp.route('/teams/<int:team_id>/reject-round/<int:round_number>', methods=['PUT'])
@admin_required()
def reject_team_for_round(team_id, round_number):
    """Reject team from proceeding to next round"""
    try:
        team = Team.query.get(team_id)
        if not team:
            return jsonify({'error': 'Team not found'}), 404
        
        # Reject team for next round
        if round_number == 1:
            team.round1_qualified = False
            message = f'Team rejected for Round 2'
        elif round_number == 2:
            team.round2_qualified = False
            message = f'Team rejected for Round 3'
        else:
            return jsonify({'error': 'Invalid round number'}), 400
        
        db.session.commit()
        
        return jsonify({
            'message': message,
            'team': team.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500
