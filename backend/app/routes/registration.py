from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import User, Team, TeamMember
from app.database import db
from werkzeug.utils import secure_filename
import os
from flask import current_app

bp = Blueprint('registration', __name__)

@bp.route('/team', methods=['POST'])
@jwt_required()
def register_team():
    """Register a new team"""
    try:
        user_id = int(get_jwt_identity())
        print(f"[DEBUG] User ID from token: {user_id}")
        
        user = User.query.get(user_id)
        print(f"[DEBUG] User found: {user.email if user else 'None'}")
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Check if user is already in a team
        existing_team = Team.query.filter_by(leader_id=user_id).first()
        if existing_team:
            return jsonify({'error': 'You are already a team leader'}), 400
        
        existing_member = TeamMember.query.filter_by(user_id=user_id).first()
        if existing_member:
            return jsonify({'error': 'You are already in a team'}), 400
        
        data = request.get_json()
        print(f"[DEBUG] Request data: {data}")
        
        # Validate team name
        if not data.get('team_name'):
            return jsonify({'error': 'Team name is required'}), 400
        
        # Check if team name already exists
        if Team.query.filter_by(team_name=data['team_name']).first():
            return jsonify({'error': 'Team name already taken'}), 400
        
        # Validate member emails
        member_emails = data.get('member_emails', [])
        if len(member_emails) > current_app.config['TEAM_MAX_SIZE'] - 1:
            return jsonify({'error': f'Maximum {current_app.config["TEAM_MAX_SIZE"]} members allowed (including leader)'}), 400
        
        # Create team
        team = Team(
            team_name=data['team_name'],
            leader_id=user_id,
            registration_status='pending',
            payment_status='pending'
        )
        
        db.session.add(team)
        db.session.flush()  # Get team ID
        
        # Add team members
        for email in member_emails:
            member_user = User.query.filter_by(email=email).first()
            if not member_user:
                db.session.rollback()
                return jsonify({'error': f'User with email {email} not found'}), 404
            
            # Check if member is already in another team
            if TeamMember.query.filter_by(user_id=member_user.id).first():
                db.session.rollback()
                return jsonify({'error': f'{email} is already in another team'}), 400
            
            if Team.query.filter_by(leader_id=member_user.id).first():
                db.session.rollback()
                return jsonify({'error': f'{email} is already a team leader'}), 400
            
            team_member = TeamMember(
                team_id=team.id,
                user_id=member_user.id
            )
            db.session.add(team_member)
        
        db.session.commit()
        
        print(f"[DEBUG] Team created successfully: {team.team_name}")
        
        return jsonify({
            'message': 'Team registered successfully',
            'team': team.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        print(f"[ERROR] Team registration failed: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@bp.route('/payment', methods=['PUT'])
@jwt_required()
def update_payment():
    """Update payment details"""
    try:
        user_id = int(get_jwt_identity())
        
        # Get user's team
        team = Team.query.filter_by(leader_id=user_id).first()
        if not team:
            return jsonify({'error': 'Team not found. Only team leader can update payment.'}), 404
        
        data = request.form
        transaction_id = data.get('transaction_id')
        
        if not transaction_id:
            return jsonify({'error': 'Transaction ID is required'}), 400
        
        # Handle file upload
        if 'payment_screenshot' not in request.files:
            return jsonify({'error': 'Payment screenshot is required'}), 400
        
        file = request.files['payment_screenshot']
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if file:
            filename = secure_filename(f"payment_{team.id}_{transaction_id}_{file.filename}")
            filepath = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            
            team.transaction_id = transaction_id
            team.payment_screenshot = filepath
            team.payment_status = 'pending'  # Admin will verify
            
            db.session.commit()
            
            return jsonify({
                'message': 'Payment details submitted successfully. Awaiting verification.',
                'team': team.to_dict()
            }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@bp.route('/status', methods=['GET'])
@jwt_required()
def get_registration_status():
    """Get registration and payment status"""
    try:
        user_id = int(get_jwt_identity())
        user = User.query.get(user_id)
        
        # Check if user is a leader
        team = Team.query.filter_by(leader_id=user_id).first()
        if not team:
            # Check if user is a member
            team_member = TeamMember.query.filter_by(user_id=user_id).first()
            if team_member:
                team = team_member.team
        
        if not team:
            return jsonify({'error': 'No team found'}), 404
        
        return jsonify({
            'team': team.to_dict(),
            'bank_details': current_app.config['BANK_ACCOUNT']
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/config', methods=['GET'])
def get_config():
    """Get registration configuration"""
    return jsonify({
        'registration_deadline': current_app.config['REGISTRATION_DEADLINE'],
        'registration_fee': current_app.config['REGISTRATION_FEE'],
        'team_max_size': current_app.config['TEAM_MAX_SIZE'],
        'bank_details': current_app.config['BANK_ACCOUNT'],
        'round1_date': current_app.config['ROUND1_DATE'],
        'round2_date': current_app.config['ROUND2_DATE'],
        'round3_date': current_app.config['ROUND3_DATE']
    }), 200
