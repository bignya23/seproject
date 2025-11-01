from functools import wraps
from flask_jwt_extended import get_jwt_identity
from flask import jsonify
from app.models import User

def admin_required(fn):
    """Decorator to check if user is admin"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        if not user or user.role != 'admin':
            return jsonify({'error': 'Admin access required'}), 403
        return fn(*args, **kwargs)
    return wrapper

def team_leader_required(fn):
    """Decorator to check if user is a team leader"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user_id = get_jwt_identity()
        from app.models import Team
        team = Team.query.filter_by(leader_id=user_id).first()
        if not team:
            return jsonify({'error': 'Team leader access required'}), 403
        return fn(*args, **kwargs)
    return wrapper
