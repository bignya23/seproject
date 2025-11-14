from flask import Blueprint, request, jsonify, send_file
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import User, Team, Certificate, Result
from app.database import db
from app.utils.certificate_generator import generate_certificate
from datetime import datetime
import os

bp = Blueprint('certificates', __name__)

@bp.route('', methods=['GET'])
@bp.route('/', methods=['GET'])
@jwt_required()
def get_my_certificates():
    """Get user's certificates"""
    try:
        user_id = int(get_jwt_identity())
        
        certificates = Certificate.query.filter_by(user_id=user_id).all()
        
        return jsonify({
            'certificates': [cert.to_dict() for cert in certificates]
        }), 200
        
    except ValueError as e:
        return jsonify({'error': 'Invalid user ID format'}), 400
    except Exception as e:
        print(f"Error fetching certificates: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'Failed to fetch certificates: {str(e)}'}), 500

@bp.route('/<int:certificate_id>/download', methods=['GET'])
@jwt_required()
def download_certificate(certificate_id):
    """Download certificate"""
    try:
        user_id = int(get_jwt_identity())
        print(f"Download request - User ID: {user_id}, Certificate ID: {certificate_id}")
        
        certificate = Certificate.query.get(certificate_id)
        if not certificate:
            print(f"Certificate {certificate_id} not found")
            return jsonify({'error': 'Certificate not found'}), 404
        
        print(f"Certificate found: {certificate.certificate_number}")
        
        # Check if user owns this certificate or is admin
        user = User.query.get(user_id)
        if certificate.user_id != user_id and user.role != 'admin':
            print(f"Unauthorized access attempt - User {user_id} trying to access certificate for user {certificate.user_id}")
            return jsonify({'error': 'Unauthorized'}), 403
        
        print(f"Certificate file path: {certificate.file_path}")
        
        if not certificate.file_path:
            print(f"Certificate {certificate_id} has no file path")
            return jsonify({'error': 'Certificate file path not set'}), 404
        
        # Get absolute path - the certificate path is relative to backend root
        if os.path.isabs(certificate.file_path):
            file_path = certificate.file_path
        else:
            # Get the backend root directory (two levels up from this file)
            # This file is in: backend/app/routes/certificates.py
            # Backend root is: backend/
            current_dir = os.path.dirname(os.path.abspath(__file__))  # backend/app/routes
            app_dir = os.path.dirname(current_dir)  # backend/app
            backend_root = os.path.dirname(app_dir)  # backend
            file_path = os.path.join(backend_root, certificate.file_path)
        
        print(f"Resolved file path: {file_path}")
            
        if not os.path.exists(file_path):
            print(f"Certificate file does not exist: {file_path}")
            return jsonify({'error': f'Certificate file not found at: {file_path}'}), 404
        
        print(f"Sending file: {file_path}")
        return send_file(
            file_path,
            as_attachment=True,
            mimetype='application/pdf'
        )
        
    except ValueError as e:
        print(f"ValueError in download_certificate: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': 'Invalid request format'}), 400
    except Exception as e:
        print(f"Error in download_certificate: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@bp.route('/generate', methods=['POST'])
@jwt_required()
def admin_generate_certificates():
    """Generate certificates (Admin only)"""
    try:
        user_id = int(get_jwt_identity())
        user = User.query.get(user_id)
        
        if user.role != 'admin':
            return jsonify({'error': 'Admin access required'}), 403
        
        data = request.get_json()
        certificate_type = data.get('certificate_type')  # participation, appreciation, outstanding, winner
        team_ids = data.get('team_ids', [])
        
        if not certificate_type:
            return jsonify({'error': 'Certificate type is required'}), 400
        
        generated_count = 0
        
        # If no team_ids provided, generate based on criteria
        if not team_ids:
            if certificate_type == 'participation':
                teams = Team.query.filter_by(payment_status='verified').all()
            elif certificate_type == 'appreciation':
                # Teams with 50%+ or top 75%
                results = Result.query.filter(Result.percentage >= 50).all()
                teams = [result.team for result in results]
            elif certificate_type == 'outstanding':
                # Teams with 80%+
                results = Result.query.filter(Result.percentage >= 80).all()
                teams = [result.team for result in results]
            elif certificate_type == 'winner':
                # Top 3 teams
                results = Result.query.filter_by(round_number=3).order_by(Result.rank.asc()).limit(3).all()
                teams = [result.team for result in results]
            else:
                return jsonify({'error': 'Invalid certificate type'}), 400
        else:
            teams = Team.query.filter(Team.id.in_(team_ids)).all()
        
        # Generate certificates for each team member
        for team in teams:
            # Team leader
            cert_number = f"HACK2026-{certificate_type.upper()}-{team.id}-{team.leader_id}"
            
            # Check if certificate already exists
            existing = Certificate.query.filter_by(certificate_number=cert_number).first()
            if not existing:
                cert_path = generate_certificate(
                    team.leader.full_name,
                    team.team_name,
                    certificate_type,
                    cert_number
                )
                
                certificate = Certificate(
                    team_id=team.id,
                    user_id=team.leader_id,
                    certificate_type=certificate_type,
                    certificate_number=cert_number,
                    file_path=cert_path
                )
                db.session.add(certificate)
                generated_count += 1
            
            # Team members
            for member in team.members:
                cert_number = f"HACK2026-{certificate_type.upper()}-{team.id}-{member.user_id}"
                
                existing = Certificate.query.filter_by(certificate_number=cert_number).first()
                if not existing:
                    cert_path = generate_certificate(
                        member.user.full_name,
                        team.team_name,
                        certificate_type,
                        cert_number
                    )
                    
                    certificate = Certificate(
                        team_id=team.id,
                        user_id=member.user_id,
                        certificate_type=certificate_type,
                        certificate_number=cert_number,
                        file_path=cert_path
                    )
                    db.session.add(certificate)
                    generated_count += 1
        
        db.session.commit()
        
        return jsonify({
            'message': f'{generated_count} certificates generated successfully',
            'certificate_type': certificate_type
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

def auto_generate_certificate(team_id, round_number):
    """Automatically generate certificate for qualified team"""
    try:
        team = Team.query.get(team_id)
        if not team:
            return
        
        # Determine certificate type based on round
        if round_number == 1:
            certificate_type = 'participation'
        elif round_number == 2:
            certificate_type = 'appreciation'
        else:
            certificate_type = 'outstanding'
        
        # Generate for leader
        cert_number = f"HACK2026-R{round_number}-{certificate_type.upper()}-{team.id}-{team.leader_id}"
        existing = Certificate.query.filter_by(certificate_number=cert_number).first()
        
        if not existing:
            cert_path = generate_certificate(
                team.leader.full_name,
                team.team_name,
                certificate_type,
                cert_number,
                round_number=round_number
            )
            
            certificate = Certificate(
                team_id=team.id,
                user_id=team.leader_id,
                certificate_type=certificate_type,
                certificate_number=cert_number,
                file_path=cert_path
            )
            db.session.add(certificate)
        
        # Generate for members
        for member in team.members:
            cert_number = f"HACK2026-R{round_number}-{certificate_type.upper()}-{team.id}-{member.user_id}"
            existing = Certificate.query.filter_by(certificate_number=cert_number).first()
            
            if not existing:
                cert_path = generate_certificate(
                    member.user.full_name,
                    team.team_name,
                    certificate_type,
                    cert_number,
                    round_number=round_number
                )
                
                certificate = Certificate(
                    team_id=team.id,
                    user_id=member.user_id,
                    certificate_type=certificate_type,
                    certificate_number=cert_number,
                    file_path=cert_path
                )
                db.session.add(certificate)
        
        db.session.commit()
        print(f"Auto-generated certificates for team {team.team_name} - Round {round_number}")
        
    except Exception as e:
        db.session.rollback()
        print(f"Error in auto_generate_certificate: {str(e)}")
