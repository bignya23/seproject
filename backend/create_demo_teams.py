"""
Script to create demo teams for testing the admin panel
"""
from app import create_app, db
from app.models import User, Team, TeamMember

app = create_app()

def create_demo_teams():
    print("Creating demo teams...")
    
    # Demo team data
    demo_teams = [
        {
            "team_name": "Code Warriors",
            "leader": {
                "full_name": "Alice Johnson",
                "email": "alice@demo.com",
                "phone": "9876543210",
                "institution": "NIT Silchar",
                "degree": "B.Tech CSE"
            },
            "members": [
                {"full_name": "Bob Smith", "email": "bob@demo.com", "phone": "9876543211"},
                {"full_name": "Charlie Brown", "email": "charlie@demo.com", "phone": "9876543212"}
            ],
            "payment_status": "verified"
        },
        {
            "team_name": "Tech Ninjas",
            "leader": {
                "full_name": "David Lee",
                "email": "david@demo.com",
                "phone": "9876543213",
                "institution": "IIT Delhi",
                "degree": "B.Tech IT"
            },
            "members": [
                {"full_name": "Emma Watson", "email": "emma@demo.com", "phone": "9876543214"},
                {"full_name": "Frank Miller", "email": "frank@demo.com", "phone": "9876543215"},
                {"full_name": "Grace Lee", "email": "grace@demo.com", "phone": "9876543216"}
            ],
            "payment_status": "verified"
        },
        {
            "team_name": "Bug Busters",
            "leader": {
                "full_name": "Henry Ford",
                "email": "henry@demo.com",
                "phone": "9876543217",
                "institution": "BITS Pilani",
                "degree": "B.Tech EE"
            },
            "members": [
                {"full_name": "Ivy Chen", "email": "ivy@demo.com", "phone": "9876543218"}
            ],
            "payment_status": "pending"
        },
        {
            "team_name": "Data Dynamos",
            "leader": {
                "full_name": "Jack Wilson",
                "email": "jack@demo.com",
                "phone": "9876543219",
                "institution": "NIT Trichy",
                "degree": "B.Tech CSE"
            },
            "members": [
                {"full_name": "Kelly Green", "email": "kelly@demo.com", "phone": "9876543220"},
                {"full_name": "Liam Brown", "email": "liam@demo.com", "phone": "9876543221"}
            ],
            "payment_status": "verified"
        },
        {
            "team_name": "Algo Experts",
            "leader": {
                "full_name": "Mia Davis",
                "email": "mia@demo.com",
                "phone": "9876543222",
                "institution": "IIT Bombay",
                "degree": "M.Tech CSE"
            },
            "members": [
                {"full_name": "Noah Taylor", "email": "noah@demo.com", "phone": "9876543223"},
                {"full_name": "Olivia Moore", "email": "olivia@demo.com", "phone": "9876543224"},
                {"full_name": "Peter Parker", "email": "peter@demo.com", "phone": "9876543225"}
            ],
            "payment_status": "rejected"
        },
        {
            "team_name": "Python Pros",
            "leader": {
                "full_name": "Quinn Adams",
                "email": "quinn@demo.com",
                "phone": "9876543226",
                "institution": "NIT Warangal",
                "degree": "B.Tech CSE"
            },
            "members": [
                {"full_name": "Ryan White", "email": "ryan@demo.com", "phone": "9876543227"}
            ],
            "payment_status": "verified"
        },
        {
            "team_name": "Cloud Chasers",
            "leader": {
                "full_name": "Sarah Connor",
                "email": "sarah@demo.com",
                "phone": "9876543228",
                "institution": "VIT Vellore",
                "degree": "B.Tech IT"
            },
            "members": [
                {"full_name": "Tom Hardy", "email": "tom@demo.com", "phone": "9876543229"},
                {"full_name": "Uma Thurman", "email": "uma@demo.com", "phone": "9876543230"}
            ],
            "payment_status": "pending"
        },
        {
            "team_name": "AI Avengers",
            "leader": {
                "full_name": "Victor Hugo",
                "email": "victor@demo.com",
                "phone": "9876543231",
                "institution": "IIT Kanpur",
                "degree": "B.Tech CSE"
            },
            "members": [
                {"full_name": "Wendy Marvel", "email": "wendy@demo.com", "phone": "9876543232"},
                {"full_name": "Xavier Woods", "email": "xavier@demo.com", "phone": "9876543233"},
                {"full_name": "Yara Shahidi", "email": "yara@demo.com", "phone": "9876543234"}
            ],
            "payment_status": "verified"
        }
    ]
    
    created_teams = []
    password = "demo123"  # Default password for all demo users
    
    for team_data in demo_teams:
        # Check if team already exists
        existing_team = Team.query.filter_by(team_name=team_data["team_name"]).first()
        if existing_team:
            print(f"Team '{team_data['team_name']}' already exists, skipping...")
            continue
        
        # Check if leader email already exists
        existing_user = User.query.filter_by(email=team_data["leader"]["email"]).first()
        if existing_user:
            print(f"User '{team_data['leader']['email']}' already exists, skipping team...")
            continue
        
        # Create leader user
        leader_user = User(
            full_name=team_data["leader"]["full_name"],
            email=team_data["leader"]["email"],
            phone=team_data["leader"]["phone"],
            institution=team_data["leader"]["institution"],
            degree=team_data["leader"]["degree"],
            role='participant'
        )
        leader_user.set_password(password)
        db.session.add(leader_user)
        db.session.flush()  # Get the user ID
        
        # Create team
        team = Team(
            team_name=team_data["team_name"],
            leader_id=leader_user.id,
            payment_status=team_data["payment_status"],
            registration_status='approved' if team_data["payment_status"] == "verified" else 'pending'
        )
        db.session.add(team)
        db.session.flush()  # Get the team ID
        
        # Create member users and team members
        for member_data in team_data["members"]:
            # Check if member email already exists
            existing_member = User.query.filter_by(email=member_data["email"]).first()
            if existing_member:
                print(f"  Member '{member_data['email']}' already exists, skipping...")
                continue
            
            member_user = User(
                full_name=member_data["full_name"],
                email=member_data["email"],
                phone=member_data["phone"],
                institution=team_data["leader"]["institution"],  # Use leader's institution
                degree=team_data["leader"]["degree"],  # Use leader's degree
                role='participant'
            )
            member_user.set_password(password)
            db.session.add(member_user)
            db.session.flush()
            
            team_member = TeamMember(
                team_id=team.id,
                user_id=member_user.id
            )
            db.session.add(team_member)
        
        created_teams.append(team_data["team_name"])
        print(f"✓ Created team: {team_data['team_name']} (Leader: {team_data['leader']['full_name']})")
    
    db.session.commit()
    
    print(f"\n{'='*60}")
    print(f"Successfully created {len(created_teams)} demo teams!")
    print(f"{'='*60}")
    print("\nDemo Login Credentials:")
    print("  Email: alice@demo.com (or any other demo email)")
    print("  Password: demo123")
    print("\nTeams created:")
    for team_name in created_teams:
        print(f"  - {team_name}")
    print(f"\n{'='*60}")

if __name__ == "__main__":
    with app.app_context():
        try:
            create_demo_teams()
        except Exception as e:
            print(f"\nError creating demo teams: {str(e)}")
            import traceback
            traceback.print_exc()
            db.session.rollback()
