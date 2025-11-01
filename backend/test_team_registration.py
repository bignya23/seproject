"""Debug script to test team registration"""
import requests
import json

# Configuration
BASE_URL = "http://localhost:7001/api"

# First, login to get token
print("1. Logging in as admin...")
login_response = requests.post(f"{BASE_URL}/auth/login", json={
    "email": "admin@nits.ac.in",
    "password": "admin123"
})

if login_response.status_code != 200:
    print(f"❌ Login failed: {login_response.status_code}")
    print(login_response.json())
    exit(1)

token = login_response.json()['access_token']
print(f"✓ Login successful! Token: {token[:20]}...")

# Try to create a team
print("\n2. Creating a team...")
headers = {
    "Authorization": f"Bearer {token}",
    "Content-Type": "application/json"
}

team_data = {
    "team_name": "Test Team",
    "member_emails": []
}

print(f"Request data: {json.dumps(team_data, indent=2)}")

team_response = requests.post(
    f"{BASE_URL}/registration/team",
    headers=headers,
    json=team_data
)

print(f"\nStatus Code: {team_response.status_code}")
print(f"Response: {json.dumps(team_response.json(), indent=2)}")

if team_response.status_code == 422:
    print("\n⚠️ 422 Error - Unprocessable Entity")
    print("This usually means validation failed or required data is missing")
elif team_response.status_code == 201:
    print("\n✓ Team created successfully!")
