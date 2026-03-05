import { Module } from '../../types';

export const autoModule4: Module = {
  id: "auto-4",
  phase: "ADVANCED",
  title: "Email Automation & Notifications",
  icon: "📧",
  difficulty: "Advanced",
  estimatedTime: "4-6 hours",
  summary:
    "Automate sending emails, reports, and alerts with Python. From simple notifications to formatted HTML reports with attachments.",
  deepExplanation: `Email uses SMTP (Simple Mail Transfer Protocol) to send messages. Think of SMTP as the postal service of the internet — your script drops off a letter (the email) at the post office (the SMTP server), which delivers it to the recipient's mailbox.

Python's \`smtplib\` module connects to an SMTP server and sends messages. The \`email.mime\` modules build properly formatted emails — plain text, HTML, attachments, CC/BCC, and more. Together, they give you full control over automated email.

**Gmail setup (most common):**
1. Enable 2-Factor Authentication on your Google account.
2. Go to https://myaccount.google.com/apppasswords
3. Generate an App Password (a 16-character code).
4. Use this App Password in your script — never your real password.

**Security best practices:**
- NEVER hardcode passwords in your scripts. Use environment variables:
  \`\`\`
  set EMAIL_PASSWORD=your_app_password_here    (Command Prompt)
  $env:EMAIL_PASSWORD="your_app_password_here"  (PowerShell)
  \`\`\`
- Read the password with \`os.environ["EMAIL_PASSWORD"]\` in Python.
- Add your script files to \`.gitignore\` if they contain any credentials.

For production systems, consider dedicated email services like SendGrid, Mailgun, or Amazon SES. They offer simpler APIs, better deliverability, tracking, and don't require managing SMTP connections. But for personal automation — daily report emails, error alerts, notification scripts — smtplib is perfect.

**Scheduling emails on Windows:**
Use Task Scheduler to run your email script at set times. Open Task Scheduler, create a Basic Task, set the trigger (daily, weekly, etc.), and set the action to run \`py C:\\Users\\YourName\\Scripts\\send_report.py\`.`,
  keyTakeaways: [
    "smtplib connects to SMTP servers to send emails programmatically",
    "email.mime modules build formatted messages with HTML, attachments, and headers",
    "Use Gmail App Passwords — never hardcode your real password",
    "Store credentials in environment variables, not in source code",
    "Schedule email scripts with Windows Task Scheduler for recurring reports"
  ],
  codeExample: {
    title: "Send Plain Text and HTML Emails with Attachments",
    description:
      "Demonstrates sending a simple notification email, then a formatted HTML report with a CSV file attachment — all using Python's built-in email and smtplib modules.",
    code: `import smtplib
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.base import MIMEBase
from email import encoders
from pathlib import Path
from datetime import datetime

# --- Configuration ---
# Set these environment variables in Command Prompt before running:
#   set EMAIL_ADDRESS=your_email@gmail.com
#   set EMAIL_PASSWORD=your_app_password_here
#
# Or in PowerShell:
#   $env:EMAIL_ADDRESS="your_email@gmail.com"
#   $env:EMAIL_PASSWORD="your_app_password_here"

SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 587
SENDER = os.environ.get("EMAIL_ADDRESS", "your_email@gmail.com")
PASSWORD = os.environ.get("EMAIL_PASSWORD", "your_app_password")
RECIPIENT = "recipient@example.com"

# === Part 1: Simple Plain Text Email ===
def send_plain_email(to_addr: str, subject: str, body: str):
    """Send a simple text email."""
    msg = MIMEText(body, "plain")
    msg["Subject"] = subject
    msg["From"] = SENDER
    msg["To"] = to_addr

    with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
        server.starttls()  # Encrypt the connection
        server.login(SENDER, PASSWORD)
        server.send_message(msg)
    print(f"Sent plain email to {to_addr}")

# === Part 2: HTML Email with Attachment ===
def send_html_report(to_addr: str, subject: str, html_body: str,
                     attachment_path: Path = None):
    """Send an HTML email, optionally with a file attachment."""
    msg = MIMEMultipart("mixed")
    msg["Subject"] = subject
    msg["From"] = SENDER
    msg["To"] = to_addr

    # Attach HTML body
    html_part = MIMEText(html_body, "html")
    msg.attach(html_part)

    # Attach file if provided
    if attachment_path and attachment_path.exists():
        with open(attachment_path, "rb") as f:
            part = MIMEBase("application", "octet-stream")
            part.set_payload(f.read())
        encoders.encode_base64(part)
        part.add_header(
            "Content-Disposition",
            f"attachment; filename={attachment_path.name}"
        )
        msg.attach(part)
        print(f"Attached: {attachment_path.name}")

    with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
        server.starttls()
        server.login(SENDER, PASSWORD)
        server.send_message(msg)
    print(f"Sent HTML report to {to_addr}")

# === Part 3: Generate and Send a Daily Report ===
def send_daily_report():
    """Build an HTML report and email it with a data attachment."""
    today = datetime.now().strftime("%Y-%m-%d")

    # Sample data (in real life, read from database/Excel/API)
    metrics = {
        "Total Sales": "$12,450",
        "Orders": "87",
        "New Customers": "12",
        "Avg Order Value": "$143.10"
    }

    # Build HTML email body
    rows_html = ""
    for metric, value in metrics.items():
        rows_html += f"<tr><td style='padding:8px;border:1px solid #ddd;'>{metric}</td>"
        rows_html += f"<td style='padding:8px;border:1px solid #ddd;font-weight:bold;'>{value}</td></tr>"

    html_body = f"""
    <html>
    <body style="font-family: Arial, sans-serif;">
        <h2 style="color: #2F5496;">Daily Sales Report - {today}</h2>
        <table style="border-collapse: collapse; width: 400px;">
            <tr style="background-color: #2F5496; color: white;">
                <th style="padding: 10px; text-align: left;">Metric</th>
                <th style="padding: 10px; text-align: left;">Value</th>
            </tr>
            {rows_html}
        </table>
        <p style="color: #666; margin-top: 20px;">
            This is an automated report generated by Python.<br>
            See attached CSV for full details.
        </p>
    </body>
    </html>
    """

    # Create a sample CSV attachment
    csv_path = Path.home() / "Documents" / "PythonData" / "daily_data.csv"
    csv_path.parent.mkdir(exist_ok=True)
    with open(csv_path, "w", encoding="utf-8") as f:
        f.write("Metric,Value\\n")
        for metric, value in metrics.items():
            f.write(f"{metric},{value}\\n")

    send_html_report(
        to_addr=RECIPIENT,
        subject=f"Daily Sales Report - {today}",
        html_body=html_body,
        attachment_path=csv_path
    )

# === Run ===
if __name__ == "__main__":
    # Example 1: Quick notification
    send_plain_email(
        RECIPIENT,
        "Script Completed",
        "Your data pipeline finished successfully at "
        + datetime.now().strftime("%H:%M:%S")
    )

    # Example 2: Full HTML report with attachment
    send_daily_report()

    print("\\nAll emails sent successfully!")`,
    output: `Sent plain email to recipient@example.com
Attached: daily_data.csv
Sent HTML report to recipient@example.com

All emails sent successfully!

# To schedule this on Windows, open Task Scheduler:
# 1. Create Basic Task > "Daily Sales Report"
# 2. Trigger: Daily at 8:00 AM
# 3. Action: Start a Program
#    Program: py
#    Arguments: C:\\Users\\YourName\\Scripts\\send_report.py
# 4. Finish — the script runs automatically every morning`
  },
  resources: [
    {
      type: "video",
      title: "Send Emails with Python - smtplib Tutorial",
      url: "https://www.youtube.com/watch?v=JRCJ6RtE3xU",
      platform: "YouTube (Corey Schafer)",
      duration: "20 minutes"
    },
    {
      type: "article",
      title: "Sending Emails With Python",
      url: "https://realpython.com/python-send-email/",
      platform: "Real Python",
      duration: "35 minutes"
    },
    {
      type: "docs",
      title: "smtplib — SMTP Protocol Client",
      url: "https://docs.python.org/3/library/smtplib.html",
      platform: "Python Official Docs"
    },
    {
      type: "article",
      title: "Google App Passwords Setup Guide",
      url: "https://support.google.com/accounts/answer/185833",
      platform: "Google Support"
    }
  ],
  exercises: [
    {
      prompt:
        "Write a function that sends an email notification when a long-running script finishes. It should include the script name, start time, end time, duration, and whether it succeeded or failed (pass success as a boolean parameter).",
      solution: `import smtplib
import os
from email.mime.text import MIMEText
from datetime import datetime, timedelta

def notify_completion(script_name: str, start_time: datetime,
                      end_time: datetime, success: bool):
    """Send an email notification when a script finishes."""
    duration = end_time - start_time
    status = "SUCCESS" if success else "FAILED"
    status_color = "#28a745" if success else "#dc3545"

    html = f"""
    <html><body style="font-family: Arial, sans-serif;">
    <h2>Script {status}: {script_name}</h2>
    <div style="background:{status_color};color:white;padding:10px;
                border-radius:5px;display:inline-block;margin:10px 0;">
        {status}
    </div>
    <table style="margin-top:10px;">
        <tr><td><b>Script:</b></td><td>{script_name}</td></tr>
        <tr><td><b>Started:</b></td><td>{start_time.strftime('%Y-%m-%d %H:%M:%S')}</td></tr>
        <tr><td><b>Finished:</b></td><td>{end_time.strftime('%Y-%m-%d %H:%M:%S')}</td></tr>
        <tr><td><b>Duration:</b></td><td>{duration}</td></tr>
    </table>
    </body></html>
    """

    msg = MIMEText(html, "html")
    msg["Subject"] = f"[{status}] {script_name} completed"
    msg["From"] = os.environ.get("EMAIL_ADDRESS")
    msg["To"] = os.environ.get("EMAIL_ADDRESS")  # Send to yourself

    with smtplib.SMTP("smtp.gmail.com", 587) as server:
        server.starttls()
        server.login(msg["From"], os.environ.get("EMAIL_PASSWORD"))
        server.send_message(msg)

# Usage:
start = datetime.now()
# ... your long-running script here ...
end = datetime.now()
notify_completion("daily_etl_pipeline.py", start, end, success=True)`,
      explanation:
        "This is a reusable notification pattern. You call notify_completion() at the end of any script — wrap your main logic in try/except to pass success=True or success=False. The HTML email uses inline CSS for color-coded status banners. In production, you would call this from a try/except block where the except clause sends success=False with the error message included."
    },
    {
      prompt:
        "Create a script that reads a CSV file of contacts (name, email) and sends each person a personalized email. Include a 2-second delay between sends to avoid rate limiting. Add a dry-run mode that prints emails instead of sending them.",
      solution: `import smtplib
import os
import csv
import time
from email.mime.text import MIMEText
from pathlib import Path

def send_bulk_emails(csv_path: Path, subject: str, template: str,
                     dry_run: bool = True):
    """Send personalized emails to contacts from a CSV file."""
    with open(csv_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        contacts = list(reader)

    print(f"{'DRY RUN — ' if dry_run else ''}Sending to {len(contacts)} contacts\\n")

    sender = os.environ.get("EMAIL_ADDRESS", "your_email@gmail.com")
    password = os.environ.get("EMAIL_PASSWORD", "")

    server = None
    if not dry_run:
        server = smtplib.SMTP("smtp.gmail.com", 587)
        server.starttls()
        server.login(sender, password)

    try:
        for i, contact in enumerate(contacts, 1):
            name = contact["name"]
            email = contact["email"]
            body = template.format(name=name)

            if dry_run:
                print(f"  [{i}] TO: {email}")
                print(f"      SUBJECT: {subject}")
                print(f"      BODY: {body[:80]}...")
                print()
            else:
                msg = MIMEText(body, "plain")
                msg["Subject"] = subject
                msg["From"] = sender
                msg["To"] = email
                server.send_message(msg)
                print(f"  [{i}] Sent to {name} <{email}>")
                time.sleep(2)  # Rate limit: 2 seconds between sends
    finally:
        if server:
            server.quit()

    print(f"\\n{'Would send' if dry_run else 'Sent'} {len(contacts)} emails.")

# Create sample contacts CSV
data_dir = Path.home() / "Documents" / "PythonData"
data_dir.mkdir(exist_ok=True)
csv_path = data_dir / "contacts.csv"
with open(csv_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["name", "email"])
    writer.writerow(["Alice", "alice@example.com"])
    writer.writerow(["Bob", "bob@example.com"])

# Test with dry run first!
send_bulk_emails(
    csv_path=csv_path,
    subject="Monthly Team Update",
    template="Hi {name},\\n\\nHere is the monthly update...\\n\\nBest regards",
    dry_run=True  # Change to False to actually send
)`,
      explanation:
        "The dry_run parameter is essential for testing bulk email scripts — you never want to accidentally spam people. The template.format(name=name) call replaces {name} with each contact's actual name. We open the SMTP connection once and reuse it for all emails (more efficient than connecting per email). The try/finally block ensures the SMTP connection is properly closed even if an error occurs mid-send. The 2-second delay prevents Gmail from flagging your account for suspicious activity."
    },
    {
      prompt:
        "Write a script that monitors a folder for new files and sends an email alert whenever a new file appears. Check every 30 seconds. Include the filename, size, and timestamp in the email.",
      solution: `import smtplib
import os
import time
from email.mime.text import MIMEText
from pathlib import Path
from datetime import datetime

WATCH_DIR = Path.home() / "Documents" / "PythonData" / "inbox"
WATCH_DIR.mkdir(exist_ok=True)
CHECK_INTERVAL = 30  # seconds

def send_alert(filename: str, size_kb: float, timestamp: str):
    """Send an email alert about a new file."""
    sender = os.environ.get("EMAIL_ADDRESS", "your_email@gmail.com")
    password = os.environ.get("EMAIL_PASSWORD", "")

    body = (
        f"New file detected in {WATCH_DIR}\\n\\n"
        f"  Filename:  {filename}\\n"
        f"  Size:      {size_kb:.1f} KB\\n"
        f"  Detected:  {timestamp}\\n\\n"
        f"This is an automated alert from your Python file monitor."
    )

    msg = MIMEText(body, "plain")
    msg["Subject"] = f"New File Alert: {filename}"
    msg["From"] = sender
    msg["To"] = sender  # Alert yourself

    try:
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(sender, password)
            server.send_message(msg)
        print(f"  Alert sent for: {filename}")
    except Exception as e:
        print(f"  Email failed: {e}")

def monitor_folder():
    """Watch a folder and alert on new files."""
    known_files = set(p.name for p in WATCH_DIR.iterdir() if p.is_file())
    print(f"Monitoring: {WATCH_DIR}")
    print(f"Known files: {len(known_files)}")
    print(f"Checking every {CHECK_INTERVAL} seconds... (Ctrl+C to stop)\\n")

    try:
        while True:
            current_files = set(p.name for p in WATCH_DIR.iterdir() if p.is_file())
            new_files = current_files - known_files

            for filename in new_files:
                file_path = WATCH_DIR / filename
                size_kb = file_path.stat().st_size / 1024
                timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                print(f"  New file: {filename} ({size_kb:.1f} KB)")
                send_alert(filename, size_kb, timestamp)

            known_files = current_files
            time.sleep(CHECK_INTERVAL)
    except KeyboardInterrupt:
        print("\\nMonitoring stopped.")

if __name__ == "__main__":
    monitor_folder()`,
      explanation:
        "This script uses a polling approach: it snapshots the folder contents, waits, then checks again. New files are found by comparing sets (current_files - known_files). This is simpler than file system watchers like watchdog and works reliably on Windows. In production, you would run this as a background service or schedule it via Task Scheduler. The KeyboardInterrupt handler lets you stop cleanly with Ctrl+C."
    }
  ]
};
