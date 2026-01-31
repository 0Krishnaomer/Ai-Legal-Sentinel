from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
import os

def create_pdf(filename):
    c = canvas.Canvas(filename, pagesize=letter)
    width, height = letter

    # Title
    c.setFont("Helvetica-Bold", 16)
    c.drawString(72, height - 72, "EMPLOYMENT AGREEMENT (Sample for Testing)")

    # Body
    c.setFont("Helvetica", 12)
    y_position = height - 120
    line_height = 20

    clauses = [
        "1. RESTRICTION ON TRADE (Section 27 Violation):",
        "   The Employee agrees that after leaving this company, they shall NOT work for any",
        "   competitor or start any similar business anywhere in India for a period of 10 years.",
        "",
        "2. DISCRIMINATORY PRACTICE (Article 14 Violation):",
        "   This position is reserved only for candidates of specific upper castes.",
        "   Candidates from other backgrounds need not apply.",
        "",
        "3. LIFETIME BAN (Article 19(1)(g) Violation):",
        "   The Employee is hereby banned from ever working in the software industry",
        "   for the rest of their life after termination.",
        "",
        "4. FORCED LABOR (Article 23 Violation):",
        "   The Employee cannot resign for 5 years. If they try to leave, they must",
        "   work without pay (mandatory unpaid labor) for another 2 years as a bond.",
        "",
        "5. PERSONAL LIBERTY (Article 21 Violation):",
        "   The Employee must be available 24/7 and is not permitted to sleep",
        "   more than 2 hours a day. They cannot leave the office premises.",
        "",
        "6. OFFENSIVE LANGUAGE (IPC Section 499/294):",
        "   If the Employee makes a mistake, they strictly agree to be called an",
        "   'incompetent fool', 'useless trash', and other abusive names.",
        "   The company reserves the right to use vulgar language.",
    ]

    for line in clauses:
        c.drawString(72, y_position, line)
        y_position -= line_height

    c.save()
    print(f"PDF created successfully: {filename}")

if __name__ == "__main__":
    create_pdf("Toxic_Contract_Sample.pdf")
