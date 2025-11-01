from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from app.config import config
from app.database import db, init_db
import os

def create_app(config_name='default'):
    """Application factory"""
    app = Flask(__name__)
    
    # Load configuration
    app.config.from_object(config[config_name])
    
    # Initialize extensions
    CORS(app, resources={r"/api/*": {"origins": app.config['CORS_ORIGINS']}})
    JWTManager(app)
    init_db(app)
    
    # Create upload folder
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    
    # Register blueprints
    from app.routes import auth, registration, rounds, admin, certificates
    
    app.register_blueprint(auth.bp, url_prefix='/api/auth')
    app.register_blueprint(registration.bp, url_prefix='/api/registration')
    app.register_blueprint(rounds.bp, url_prefix='/api/rounds')
    app.register_blueprint(admin.bp, url_prefix='/api/admin')
    app.register_blueprint(certificates.bp, url_prefix='/api/certificates')
    
    @app.route('/')
    def index():
        return {'message': 'Hackathon 2026 API', 'status': 'running'}
    
    @app.route('/api/health')
    def health():
        return {'status': 'healthy'}
    
    return app
