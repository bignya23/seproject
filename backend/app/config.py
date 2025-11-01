import os
from datetime import timedelta

class Config:
    """Base configuration"""
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key-change-in-production'
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or 'sqlite:///hackathon.db'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # JWT Configuration
    JWT_SECRET_KEY = os.environ.get('JWT_SECRET_KEY') or 'jwt-secret-key-change-in-production'
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(days=30)
    
    # CORS Configuration
    CORS_ORIGINS = os.environ.get('CORS_ORIGINS', 'http://localhost:3000').split(',')
    
    # Upload Configuration
    UPLOAD_FOLDER = 'uploads'
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024  # 16MB max file size
    
    # Competition Configuration
    REGISTRATION_DEADLINE = '2025-12-30'
    REGISTRATION_FEE = 2000
    TEAM_MAX_SIZE = 3
    
    # Round Configuration
    ROUND1_DATE = '2026-01-13'  # Second week of January
    ROUND2_DATE = '2026-02-03'  # First week of February
    ROUND3_DATE = '2026-02-24'  # Last week of February
    
    # Qualification Criteria
    ROUND1_PASS_PERCENTAGE = 50  # Minimum 50% to qualify
    ROUND1_PASS_TOP_PERCENT = 75  # Or be in top 75%
    
    # Bank Details
    BANK_ACCOUNT = {
        'account_number': 'XXX',
        'account_holder': 'YYYY',
        'bank': 'SBI',
        'branch': 'NIT Silchar',
        'ifsc': 'SBIN0007061',
        'micr': '788002004'
    }

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    TESTING = False

class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    TESTING = False

class TestingConfig(Config):
    """Testing configuration"""
    TESTING = True
    SQLALCHEMY_DATABASE_URI = 'sqlite:///test_hackathon.db'

config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}
