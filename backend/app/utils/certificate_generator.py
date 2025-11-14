from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import Paragraph
from datetime import datetime
import os

def generate_certificate(participant_name, team_name, certificate_type, certificate_number, round_number=None):
    """Generate a certificate PDF"""
    
    # Create certificates directory if it doesn't exist
    cert_dir = 'certificates'
    os.makedirs(cert_dir, exist_ok=True)
    
    filename = f"{cert_dir}/{certificate_number}.pdf"
    
    # Create PDF in landscape mode
    c = canvas.Canvas(filename, pagesize=landscape(A4))
    width, height = landscape(A4)
    
    # Set colors and fonts
    c.setStrokeColor(colors.HexColor('#1a237e'))  # Dark blue
    c.setFillColor(colors.HexColor('#1a237e'))
    
    # Draw border
    c.setLineWidth(3)
    c.rect(30, 30, width - 60, height - 60, stroke=1, fill=0)
    c.setLineWidth(1)
    c.rect(40, 40, width - 80, height - 80, stroke=1, fill=0)
    
    # Title
    c.setFont("Helvetica-Bold", 36)
    c.setFillColor(colors.HexColor('#1a237e'))
    c.drawCentredString(width / 2, height - 100, "CERTIFICATE")
    
    # Certificate type
    c.setFont("Helvetica", 18)
    if certificate_type == 'participation':
        cert_text = "of Participation"
    elif certificate_type == 'appreciation':
        cert_text = "of Appreciation"
    elif certificate_type == 'outstanding':
        cert_text = "of Outstanding Performance"
    elif certificate_type == 'winner':
        cert_text = "of Achievement"
    else:
        cert_text = ""
    
    c.drawCentredString(width / 2, height - 130, cert_text)
    
    # Decorative line
    c.setStrokeColor(colors.HexColor('#ff6f00'))  # Orange
    c.setLineWidth(2)
    c.line(width / 2 - 100, height - 145, width / 2 + 100, height - 145)
    
    # "This is to certify that"
    c.setFont("Helvetica", 14)
    c.setFillColor(colors.black)
    c.drawCentredString(width / 2, height - 180, "This is to certify that")
    
    # Participant name
    c.setFont("Helvetica-Bold", 28)
    c.setFillColor(colors.HexColor('#1a237e'))
    c.drawCentredString(width / 2, height - 220, participant_name)
    
    # Team name
    c.setFont("Helvetica-Oblique", 16)
    c.setFillColor(colors.black)
    c.drawCentredString(width / 2, height - 250, f"Team: {team_name}")
    
    # Achievement description
    c.setFont("Helvetica", 13)
    
    if certificate_type == 'participation':
        if round_number:
            description = f"has successfully completed Round {round_number} of the National-Level Coding Competition"
        else:
            description = "has participated in the National-Level Coding Competition"
    elif certificate_type == 'appreciation':
        if round_number:
            description = f"has demonstrated exceptional skills and qualified Round {round_number} in the"
        else:
            description = "has demonstrated exceptional skills and secured 50%+ marks in the"
    elif certificate_type == 'outstanding':
        if round_number:
            description = f"has demonstrated outstanding performance and secured 80%+ marks in Round {round_number} of the"
        else:
            description = "has demonstrated outstanding performance and secured 80%+ marks in the"
    elif certificate_type == 'winner':
        description = "has successfully completed and emerged as a winner in the"
    else:
        description = "has participated in the"
    
    c.drawCentredString(width / 2, height - 280, description)
    
    # Event name
    c.setFont("Helvetica-Bold", 16)
    c.setFillColor(colors.HexColor('#1a237e'))
    c.drawCentredString(width / 2, height - 305, "Hackathon 2026")
    
    # Organized by
    c.setFont("Helvetica", 13)
    c.setFillColor(colors.black)
    c.drawCentredString(width / 2, height - 330, "Organized by")
    
    c.setFont("Helvetica-Bold", 14)
    c.drawCentredString(width / 2, height - 350, "Department of Computer Science & Engineering")
    c.drawCentredString(width / 2, height - 368, "National Institute of Technology, Silchar")
    
    # Date and Certificate Number
    c.setFont("Helvetica", 10)
    current_date = datetime.now().strftime("%B %d, %Y")
    c.drawString(80, 80, f"Date: {current_date}")
    c.drawString(80, 65, f"Certificate No: {certificate_number}")
    
    # Signature
    c.setFont("Helvetica-Bold", 12)
    c.drawCentredString(width - 150, 110, "Authorized Signatory")
    c.line(width - 220, 100, width - 80, 100)
    c.setFont("Helvetica", 10)
    c.drawCentredString(width - 150, 85, "Faculty Coordinator")
    c.drawCentredString(width - 150, 70, "NIT Silchar")
    
    # Save PDF
    c.save()
    
    return filename

def generate_winner_certificate(participant_name, team_name, rank, prize_amount, certificate_number):
    """Generate a special winner certificate"""
    
    cert_dir = 'certificates'
    os.makedirs(cert_dir, exist_ok=True)
    
    filename = f"{cert_dir}/{certificate_number}.pdf"
    
    c = canvas.Canvas(filename, pagesize=landscape(A4))
    width, height = landscape(A4)
    
    # Similar structure but with rank and prize information
    c.setStrokeColor(colors.HexColor('#FFD700'))  # Gold
    c.setFillColor(colors.HexColor('#FFD700'))
    
    # Draw border
    c.setLineWidth(4)
    c.rect(30, 30, width - 60, height - 60, stroke=1, fill=0)
    
    c.setStrokeColor(colors.HexColor('#1a237e'))
    c.setLineWidth(2)
    c.rect(40, 40, width - 80, height - 80, stroke=1, fill=0)
    
    # Title
    c.setFont("Helvetica-Bold", 40)
    c.setFillColor(colors.HexColor('#FFD700'))
    c.drawCentredString(width / 2, height - 90, "WINNER")
    
    # Rank
    rank_text = ["FIRST", "SECOND", "THIRD"][rank - 1] if rank <= 3 else f"{rank}TH"
    c.setFont("Helvetica-Bold", 24)
    c.setFillColor(colors.HexColor('#1a237e'))
    c.drawCentredString(width / 2, height - 125, f"{rank_text} PRIZE")
    
    # Rest similar to regular certificate...
    c.setFont("Helvetica", 14)
    c.setFillColor(colors.black)
    c.drawCentredString(width / 2, height - 165, "This is to certify that")
    
    c.setFont("Helvetica-Bold", 28)
    c.setFillColor(colors.HexColor('#1a237e'))
    c.drawCentredString(width / 2, height - 205, participant_name)
    
    c.setFont("Helvetica-Oblique", 16)
    c.setFillColor(colors.black)
    c.drawCentredString(width / 2, height - 235, f"Team: {team_name}")
    
    c.setFont("Helvetica", 13)
    c.drawCentredString(width / 2, height - 265, f"has been awarded the {rank_text} Prize")
    c.drawCentredString(width / 2, height - 285, f"with a cash prize of ₹{prize_amount:,}")
    
    c.setFont("Helvetica-Bold", 14)
    c.drawCentredString(width / 2, height - 310, "in Hackathon 2026")
    
    c.setFont("Helvetica", 13)
    c.drawCentredString(width / 2, height - 340, "Organized by")
    c.setFont("Helvetica-Bold", 14)
    c.drawCentredString(width / 2, height - 360, "National Institute of Technology, Silchar")
    
    # Date and Certificate Number
    c.setFont("Helvetica", 10)
    current_date = datetime.now().strftime("%B %d, %Y")
    c.drawString(80, 80, f"Date: {current_date}")
    c.drawString(80, 65, f"Certificate No: {certificate_number}")
    
    # Signature
    c.setFont("Helvetica-Bold", 12)
    c.drawCentredString(width - 150, 110, "Authorized Signatory")
    c.line(width - 220, 100, width - 80, 100)
    
    c.save()
    
    return filename
