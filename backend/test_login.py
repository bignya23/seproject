"""Quick test script to check database and login"""
import sys
from app import create_app
from app.database import db
from app.models import User

app = create_app('development')

with app.app_context():
    # Check all users
    users = User.query.all()
    print(f"\n📊 Total users in database: {len(users)}\n")
    
    for user in users:
        print(f"Email: {user.email}")
        print(f"Role: {user.role}")
        print(f"Full Name: {user.full_name}")
        print("-" * 50)
    
    # Test admin login
    print("\n🔐 Testing admin login...")
    admin = User.query.filter_by(email='admin@nits.ac.in').first()
    
    if admin:
        print(f"✓ Admin user found: {admin.email}")
        # Test password
        if admin.check_password('admin123'):
            print("✓ Password check PASSED - 'admin123' works!")
        else:
            print("✗ Password check FAILED - 'admin123' doesn't work")
            print("  Try resetting admin password...")
    else:
        print("✗ Admin user NOT found in database")
        print("  You need to run: python run.py init-db")
