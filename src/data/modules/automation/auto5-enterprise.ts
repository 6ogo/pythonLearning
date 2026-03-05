import { Module } from '../../types';

export const autoModule5: Module = {
  id: "auto-5",
  phase: "ENTERPRISE",
  title: "Enterprise Automation Workflows",
  icon: "🏢",
  difficulty: "Advanced",
  estimatedTime: "10-15 hours",
  summary:
    "The capstone — combining everything into production automation. Schedule scripts, chain pipelines, generate reports, send alerts. Python as your enterprise superpower.",
  deepExplanation: `Enterprise automation is about reliability, not cleverness. A script that runs once on your laptop is a toy. A script that runs every day at 6 AM, handles errors gracefully, logs what it does, and sends an alert if something breaks — that's infrastructure.

**ETL Pipelines (Extract, Transform, Load):**
The most common enterprise pattern. Extract data from a source (database, API, Excel files), Transform it (clean, filter, aggregate, join), and Load it somewhere useful (another database, a report, a dashboard). Every data team runs ETL pipelines.

**Logging vs. Print:**
\`print()\` is for debugging. \`logging\` is for production. The logging module writes timestamped, leveled messages (DEBUG, INFO, WARNING, ERROR, CRITICAL) to both the console and log files. When a pipeline fails at 3 AM, log files are the only way to diagnose what happened. Always use logging in production scripts.

**Error handling strategy:**
- Wrap each pipeline stage in try/except.
- Log the error with full traceback (\`logging.exception()\`).
- Send an alert (email, Slack webhook) on failure.
- Use \`finally\` blocks for cleanup (close connections, delete temp files).
- Consider retry logic for transient failures (network timeouts, locked files).

**Scheduling on Windows with Task Scheduler:**
1. Open Task Scheduler (search "Task Scheduler" in the Start menu).
2. Click "Create Basic Task" in the right panel.
3. Name it (e.g., "Daily ETL Pipeline") and set the trigger (Daily, 6:00 AM).
4. Action: "Start a Program"
   - Program/script: \`py\`
   - Add arguments: \`C:\\Users\\YourName\\Scripts\\etl_pipeline.py\`
   - Start in: \`C:\\Users\\YourName\\Scripts\`
5. Check "Open the Properties dialog" before finishing to set:
   - "Run whether user is logged on or not"
   - "Run with highest privileges" (if accessing network drives)

**Production checklist:**
- All credentials in environment variables, never in code.
- Comprehensive logging to a file with rotation.
- Error notifications (email or webhook).
- Idempotent operations (safe to re-run if interrupted).
- A README or docstring explaining what the script does and how to configure it.`,
  keyTakeaways: [
    "Use the logging module instead of print() for production scripts",
    "ETL (Extract, Transform, Load) is the core enterprise automation pattern",
    "Wrap each pipeline stage in try/except with logging.exception() for diagnostics",
    "Schedule recurring scripts with Windows Task Scheduler instead of running manually",
    "Store credentials in environment variables and never commit them to version control"
  ],
  codeExample: {
    title: "Complete ETL Pipeline with Logging, Error Handling, and Scheduling",
    description:
      "A production-ready ETL pipeline that extracts data from a CSV, transforms it with pandas, loads it into an Excel report, logs every step, and sends an email alert on failure. Includes Windows Task Scheduler setup instructions.",
    code: `"""
Enterprise ETL Pipeline - Daily Sales Report Generator

Schedule with Windows Task Scheduler:
  Program: py
  Arguments: C:\\Users\\YourName\\Scripts\\etl_pipeline.py
  Start in: C:\\Users\\YourName\\Scripts
  Trigger: Daily at 6:00 AM

Environment variables required (set in System Properties > Environment Variables):
  EMAIL_ADDRESS=your_email@gmail.com
  EMAIL_PASSWORD=your_app_password
"""

import logging
import os
import sys
import smtplib
from datetime import datetime
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.base import MIMEBase
from email import encoders
from pathlib import Path

import pandas as pd
from openpyxl import load_workbook
from openpyxl.styles import Font, PatternFill

# === Configuration ===
BASE_DIR = Path.home() / "Documents" / "PythonData"
INPUT_DIR = BASE_DIR / "input"
OUTPUT_DIR = BASE_DIR / "output"
LOG_DIR = BASE_DIR / "logs"
TODAY = datetime.now().strftime("%Y-%m-%d")

# Create directories
for d in [INPUT_DIR, OUTPUT_DIR, LOG_DIR]:
    d.mkdir(parents=True, exist_ok=True)

# === Logging Setup ===
log_file = LOG_DIR / f"etl_{TODAY}.log"
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.FileHandler(log_file, encoding="utf-8"),
        logging.StreamHandler(sys.stdout)
    ]
)
logger = logging.getLogger(__name__)

# === Alert Function ===
def send_alert(subject: str, body: str, attachment_path: Path = None):
    """Send an email alert (success or failure notification)."""
    sender = os.environ.get("EMAIL_ADDRESS")
    password = os.environ.get("EMAIL_PASSWORD")
    if not sender or not password:
        logger.warning("Email credentials not set — skipping alert.")
        return

    msg = MIMEMultipart()
    msg["Subject"] = subject
    msg["From"] = sender
    msg["To"] = sender

    msg.attach(MIMEText(body, "html"))

    if attachment_path and attachment_path.exists():
        with open(attachment_path, "rb") as f:
            part = MIMEBase("application", "octet-stream")
            part.set_payload(f.read())
        encoders.encode_base64(part)
        part.add_header("Content-Disposition",
                        f"attachment; filename={attachment_path.name}")
        msg.attach(part)

    try:
        with smtplib.SMTP("smtp.gmail.com", 587) as server:
            server.starttls()
            server.login(sender, password)
            server.send_message(msg)
        logger.info(f"Alert sent: {subject}")
    except Exception as e:
        logger.error(f"Failed to send alert: {e}")


# === ETL Pipeline Stages ===
def extract() -> pd.DataFrame:
    """Extract: Read raw data from CSV files in the input directory."""
    logger.info("EXTRACT: Reading input files...")

    csv_files = list(INPUT_DIR.glob("*.csv"))
    if not csv_files:
        # Create sample data for demonstration
        logger.info("No input files found — creating sample data.")
        sample = pd.DataFrame({
            "date": [TODAY] * 6,
            "region": ["North", "South", "East", "West", "North", "South"],
            "product": ["Widget A", "Widget B", "Widget A", "Widget C",
                        "Widget B", "Widget A"],
            "units": [120, 85, 200, 45, 150, 95],
            "unit_price": [19.99, 29.99, 19.99, 49.99, 29.99, 19.99]
        })
        sample_path = INPUT_DIR / f"sales_{TODAY}.csv"
        sample.to_csv(sample_path, index=False)
        csv_files = [sample_path]

    frames = []
    for f in csv_files:
        df = pd.read_csv(f)
        frames.append(df)
        logger.info(f"  Read {f.name}: {len(df)} rows")

    combined = pd.concat(frames, ignore_index=True)
    logger.info(f"EXTRACT complete: {len(combined)} total rows from {len(csv_files)} files")
    return combined


def transform(df: pd.DataFrame) -> dict:
    """Transform: Clean data and generate summaries."""
    logger.info("TRANSFORM: Processing data...")

    # Calculate revenue
    df["revenue"] = df["units"] * df["unit_price"]

    # Summary by region
    by_region = df.groupby("region").agg(
        total_units=("units", "sum"),
        total_revenue=("revenue", "sum"),
        order_count=("revenue", "count"),
        avg_order=("revenue", "mean")
    ).round(2).reset_index()

    # Summary by product
    by_product = df.groupby("product").agg(
        total_units=("units", "sum"),
        total_revenue=("revenue", "sum")
    ).round(2).reset_index().sort_values("total_revenue", ascending=False)

    # Grand totals
    totals = {
        "total_revenue": df["revenue"].sum(),
        "total_units": df["units"].sum(),
        "total_orders": len(df),
        "avg_order_value": df["revenue"].mean()
    }

    logger.info(f"  Revenue: \${totals['total_revenue']:,.2f}")
    logger.info(f"  Orders: {totals['total_orders']}")
    logger.info("TRANSFORM complete")

    return {
        "raw": df,
        "by_region": by_region,
        "by_product": by_product,
        "totals": totals
    }


def load(data: dict) -> Path:
    """Load: Write formatted Excel report."""
    logger.info("LOAD: Writing Excel report...")

    report_path = OUTPUT_DIR / f"daily_report_{TODAY}.xlsx"

    with pd.ExcelWriter(report_path, engine="openpyxl") as writer:
        data["raw"].to_excel(writer, sheet_name="Raw Data", index=False)
        data["by_region"].to_excel(writer, sheet_name="By Region", index=False)
        data["by_product"].to_excel(writer, sheet_name="By Product", index=False)

    # Apply formatting
    wb = load_workbook(report_path)
    header_font = Font(bold=True, color="FFFFFF")
    header_fill = PatternFill(start_color="2F5496", end_color="2F5496",
                              fill_type="solid")

    for sheet_name in wb.sheetnames:
        ws = wb[sheet_name]
        for cell in ws[1]:
            cell.font = header_font
            cell.fill = header_fill
        for col in ws.columns:
            max_len = max(len(str(c.value or "")) for c in col)
            ws.column_dimensions[col[0].column_letter].width = max_len + 4

    wb.save(report_path)
    logger.info(f"LOAD complete: {report_path}")
    return report_path


# === Main Pipeline ===
def run_pipeline():
    """Execute the full ETL pipeline with error handling."""
    start_time = datetime.now()
    logger.info("=" * 60)
    logger.info(f"ETL PIPELINE STARTED - {TODAY}")
    logger.info("=" * 60)

    try:
        # Extract
        raw_data = extract()

        # Transform
        results = transform(raw_data)

        # Load
        report_path = load(results)

        # Success
        duration = datetime.now() - start_time
        logger.info(f"Pipeline completed in {duration}")

        totals = results["totals"]
        send_alert(
            subject=f"[SUCCESS] Daily Report - {TODAY}",
            body=f"""
            <h2>Daily ETL Pipeline Completed</h2>
            <p><b>Duration:</b> {duration}</p>
            <p><b>Revenue:</b> \${totals['total_revenue']:,.2f}</p>
            <p><b>Orders:</b> {totals['total_orders']}</p>
            <p><b>Report:</b> {report_path}</p>
            """,
            attachment_path=report_path
        )

    except Exception as e:
        duration = datetime.now() - start_time
        logger.exception(f"Pipeline FAILED after {duration}")

        send_alert(
            subject=f"[FAILED] Daily Report - {TODAY}",
            body=f"""
            <h2 style="color:red;">ETL Pipeline Failed</h2>
            <p><b>Error:</b> {type(e).__name__}: {e}</p>
            <p><b>Duration:</b> {duration}</p>
            <p>Check the log file: {log_file}</p>
            """,
            attachment_path=log_file
        )
        sys.exit(1)


if __name__ == "__main__":
    run_pipeline()`,
    output: `2026-03-05 06:00:01 [INFO] ============================================================
2026-03-05 06:00:01 [INFO] ETL PIPELINE STARTED - 2026-03-05
2026-03-05 06:00:01 [INFO] ============================================================
2026-03-05 06:00:01 [INFO] EXTRACT: Reading input files...
2026-03-05 06:00:01 [INFO] No input files found — creating sample data.
2026-03-05 06:00:01 [INFO]   Read sales_2026-03-05.csv: 6 rows
2026-03-05 06:00:01 [INFO] EXTRACT complete: 6 total rows from 1 files
2026-03-05 06:00:01 [INFO] TRANSFORM: Processing data...
2026-03-05 06:00:01 [INFO]   Revenue: $12,246.30
2026-03-05 06:00:01 [INFO]   Orders: 6
2026-03-05 06:00:01 [INFO] TRANSFORM complete
2026-03-05 06:00:02 [INFO] LOAD: Writing Excel report...
2026-03-05 06:00:02 [INFO] LOAD complete: C:\\Users\\YourName\\Documents\\PythonData\\output\\daily_report_2026-03-05.xlsx
2026-03-05 06:00:02 [INFO] Pipeline completed in 0:00:01.234567
2026-03-05 06:00:03 [INFO] Alert sent: [SUCCESS] Daily Report - 2026-03-05

# Windows Task Scheduler setup:
# 1. Open Task Scheduler > Create Basic Task
# 2. Name: "Daily ETL Pipeline"
# 3. Trigger: Daily, 6:00 AM
# 4. Action: Start a Program
#    Program/script: py
#    Add arguments: C:\\Users\\YourName\\Scripts\\etl_pipeline.py
#    Start in: C:\\Users\\YourName\\Scripts
# 5. Properties > "Run whether user is logged on or not"`
  },
  resources: [
    {
      type: "video",
      title: "Python Logging Tutorial - How to Use Logging Effectively",
      url: "https://www.youtube.com/watch?v=-ARI4Cz-awo",
      platform: "YouTube (Corey Schafer)",
      duration: "30 minutes"
    },
    {
      type: "article",
      title: "A Guide to Python ETL Pipelines",
      url: "https://realpython.com/python-data-engineer/",
      platform: "Real Python",
      duration: "45 minutes"
    },
    {
      type: "docs",
      title: "logging — Logging facility for Python",
      url: "https://docs.python.org/3/library/logging.html",
      platform: "Python Official Docs"
    },
    {
      type: "article",
      title: "Using Windows Task Scheduler to Automate Python Scripts",
      url: "https://www.jcchouinard.com/python-automation-with-task-scheduler/",
      platform: "JC Chouinard Blog",
      duration: "15 minutes"
    }
  ],
  exercises: [
    {
      prompt:
        "Build a pipeline that reads all CSV files from an input folder, merges them into one DataFrame, removes duplicate rows, logs stats (rows before/after dedup, columns, null counts), and saves the cleaned result. Add error handling for malformed CSV files that skips bad files and continues.",
      solution: `import logging
import sys
import pandas as pd
from pathlib import Path
from datetime import datetime

LOG_DIR = Path.home() / "Documents" / "PythonData" / "logs"
LOG_DIR.mkdir(parents=True, exist_ok=True)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.FileHandler(LOG_DIR / f"merge_{datetime.now():%Y-%m-%d}.log"),
        logging.StreamHandler(sys.stdout)
    ]
)
logger = logging.getLogger(__name__)

def merge_and_clean(input_dir: Path, output_path: Path):
    """Merge CSVs, deduplicate, and save cleaned result."""
    csv_files = list(input_dir.glob("*.csv"))
    logger.info(f"Found {len(csv_files)} CSV files in {input_dir}")

    frames = []
    skipped = []
    for f in csv_files:
        try:
            df = pd.read_csv(f)
            frames.append(df)
            logger.info(f"  OK: {f.name} ({len(df)} rows, {len(df.columns)} cols)")
        except Exception as e:
            logger.warning(f"  SKIP: {f.name} — {e}")
            skipped.append(f.name)

    if not frames:
        logger.error("No valid CSV files found. Aborting.")
        return

    combined = pd.concat(frames, ignore_index=True)
    rows_before = len(combined)

    # Deduplicate
    combined.drop_duplicates(inplace=True)
    rows_after = len(combined)
    dupes_removed = rows_before - rows_after

    # Log stats
    logger.info(f"Rows before dedup: {rows_before}")
    logger.info(f"Rows after dedup:  {rows_after}")
    logger.info(f"Duplicates removed: {dupes_removed}")
    logger.info(f"Columns: {list(combined.columns)}")
    logger.info(f"Null counts:\\n{combined.isnull().sum().to_string()}")

    if skipped:
        logger.warning(f"Skipped files: {skipped}")

    # Save
    output_path.parent.mkdir(parents=True, exist_ok=True)
    combined.to_csv(output_path, index=False)
    logger.info(f"Cleaned data saved to {output_path}")

# Run
input_dir = Path.home() / "Documents" / "PythonData" / "input"
output_path = Path.home() / "Documents" / "PythonData" / "output" / "merged_clean.csv"
merge_and_clean(input_dir, output_path)`,
      explanation:
        "This demonstrates defensive programming for data pipelines. The try/except inside the loop lets us skip malformed files without losing valid data — a critical pattern when processing files from external sources. We log everything: what was read, what was skipped, dedup stats, and null counts. The drop_duplicates() call removes exact row matches. In production, you might deduplicate on specific key columns instead (e.g., drop_duplicates(subset=['order_id']))."
    },
    {
      prompt:
        "Create a retry decorator that retries a function up to N times with exponential backoff. Use it to wrap an API call function. Log each attempt and the final outcome. This is a common pattern for handling transient network failures.",
      solution: `import logging
import time
import functools
import requests
import sys

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[logging.StreamHandler(sys.stdout)]
)
logger = logging.getLogger(__name__)

def retry(max_attempts: int = 3, base_delay: float = 1.0,
          exceptions: tuple = (Exception,)):
    """Decorator: retry with exponential backoff on failure."""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    logger.info(f"Attempt {attempt}/{max_attempts}: {func.__name__}")
                    result = func(*args, **kwargs)
                    logger.info(f"  Success on attempt {attempt}")
                    return result
                except exceptions as e:
                    if attempt == max_attempts:
                        logger.error(f"  All {max_attempts} attempts failed: {e}")
                        raise
                    delay = base_delay * (2 ** (attempt - 1))
                    logger.warning(f"  Failed: {e}. Retrying in {delay}s...")
                    time.sleep(delay)
        return wrapper
    return decorator

@retry(max_attempts=3, base_delay=2.0, exceptions=(requests.RequestException,))
def fetch_data(url: str) -> dict:
    """Fetch JSON data from an API with automatic retry."""
    response = requests.get(url, timeout=10)
    response.raise_for_status()
    return response.json()

# Usage
try:
    data = fetch_data("https://jsonplaceholder.typicode.com/posts/1")
    print(f"Got: {data['title']}")
except requests.RequestException:
    print("All retries exhausted — giving up.")`,
      explanation:
        "The retry decorator uses exponential backoff: wait 2s, then 4s, then 8s between attempts. This is critical for production systems because transient failures (network blips, server overload) often resolve within seconds. The decorator is generic — you can apply it to any function with @retry(). functools.wraps preserves the original function's name and docstring. The exceptions parameter lets you specify which errors trigger a retry vs. which should fail immediately."
    },
    {
      prompt:
        "Build a complete pipeline orchestrator that runs multiple pipeline stages in sequence. Each stage is a function. The orchestrator should: time each stage, log stage transitions, catch and report which stage failed, save a run summary (JSON) with stage timings, and exit with code 1 on failure. Structure it so adding new stages is just adding a function to a list.",
      solution: `import logging
import json
import sys
import time
from datetime import datetime
from pathlib import Path
from typing import Callable

LOG_DIR = Path.home() / "Documents" / "PythonData" / "logs"
LOG_DIR.mkdir(parents=True, exist_ok=True)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.FileHandler(LOG_DIR / f"orchestrator_{datetime.now():%Y-%m-%d}.log"),
        logging.StreamHandler(sys.stdout)
    ]
)
logger = logging.getLogger(__name__)

def run_pipeline(stages: list[tuple[str, Callable]], run_name: str = "pipeline"):
    """Execute pipeline stages in sequence with timing and error handling."""
    run_id = datetime.now().strftime("%Y%m%d_%H%M%S")
    summary = {
        "run_id": run_id,
        "run_name": run_name,
        "started_at": datetime.now().isoformat(),
        "stages": [],
        "status": "RUNNING"
    }

    logger.info(f"{'=' * 60}")
    logger.info(f"PIPELINE: {run_name} (run_id: {run_id})")
    logger.info(f"Stages: {[name for name, _ in stages]}")
    logger.info(f"{'=' * 60}")

    pipeline_start = time.time()

    for i, (stage_name, stage_fn) in enumerate(stages, 1):
        stage_info = {"name": stage_name, "index": i, "status": "RUNNING"}
        logger.info(f"\\n--- Stage {i}/{len(stages)}: {stage_name} ---")
        stage_start = time.time()

        try:
            stage_fn()
            elapsed = round(time.time() - stage_start, 2)
            stage_info.update({"status": "SUCCESS", "duration_sec": elapsed})
            logger.info(f"Stage {stage_name} completed in {elapsed}s")
        except Exception as e:
            elapsed = round(time.time() - stage_start, 2)
            stage_info.update({
                "status": "FAILED",
                "duration_sec": elapsed,
                "error": f"{type(e).__name__}: {e}"
            })
            logger.exception(f"Stage {stage_name} FAILED after {elapsed}s")
            summary["stages"].append(stage_info)
            summary["status"] = f"FAILED at stage: {stage_name}"
            summary["finished_at"] = datetime.now().isoformat()
            summary["total_duration_sec"] = round(time.time() - pipeline_start, 2)
            _save_summary(summary, run_id)
            sys.exit(1)

        summary["stages"].append(stage_info)

    summary["status"] = "SUCCESS"
    summary["finished_at"] = datetime.now().isoformat()
    summary["total_duration_sec"] = round(time.time() - pipeline_start, 2)
    logger.info(f"\\nPipeline completed in {summary['total_duration_sec']}s")
    _save_summary(summary, run_id)

def _save_summary(summary: dict, run_id: str):
    """Save run summary to JSON."""
    summary_path = LOG_DIR / f"run_{run_id}.json"
    with open(summary_path, "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2)
    logger.info(f"Run summary: {summary_path}")

# === Define Your Stages ===
def stage_extract():
    logger.info("Reading CSV files from input directory...")
    time.sleep(0.5)  # Simulate work
    logger.info("Extracted 1,200 rows from 3 files")

def stage_validate():
    logger.info("Checking for nulls and invalid data...")
    time.sleep(0.3)
    logger.info("Validation passed: 0 nulls, 0 invalid rows")

def stage_transform():
    logger.info("Aggregating by region and product...")
    time.sleep(0.4)
    logger.info("Generated 4 summary tables")

def stage_load():
    logger.info("Writing Excel report...")
    time.sleep(0.3)
    logger.info("Report saved to output directory")

def stage_notify():
    logger.info("Sending completion email...")
    time.sleep(0.2)
    logger.info("Notification sent")

# === Run ===
if __name__ == "__main__":
    # Adding a new stage = just add a tuple to this list
    pipeline_stages = [
        ("Extract", stage_extract),
        ("Validate", stage_validate),
        ("Transform", stage_transform),
        ("Load", stage_load),
        ("Notify", stage_notify),
    ]
    run_pipeline(pipeline_stages, run_name="Daily Sales ETL")`,
      explanation:
        "This orchestrator pattern decouples pipeline logic from execution infrastructure. Each stage is a plain function — easy to test individually. The orchestrator handles timing, logging, error reporting, and summary generation. Adding a new stage is literally adding one line to the stages list. The JSON summary file gives you a machine-readable audit trail of every run. In production, you could extend this to support parallel stages, conditional stages, or integration with monitoring dashboards. The sys.exit(1) on failure is important — Task Scheduler (and CI/CD systems) use exit codes to detect failures."
    }
  ]
};
