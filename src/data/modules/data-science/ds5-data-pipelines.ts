import { Module } from '../../types';

export const dsModule5: Module = {
  id: 'ds-5',
  phase: 'ENTERPRISE',
  title: 'Data Pipelines & Production Workflows',
  icon: '🔄',
  difficulty: 'Advanced',
  estimatedTime: '8-10 hours',
  summary:
    'Move from one-off scripts to repeatable, scheduled data pipelines. Learn to build ETL workflows that extract, transform, and load data reliably.',
  deepExplanation: `When you write a one-off script to analyze data, it works great — once. But what happens when you need to run it every day on new data? What if it fails at 3 AM? What if the input file has a missing column? This is where data pipelines come in.

A **pipeline** is an automated sequence of steps that processes data from start to finish. The most common pattern is **ETL — Extract, Transform, Load**:

1. **Extract**: Pull data from one or more sources — CSV files, databases, APIs, web scraping. This is the "input" step.
2. **Transform**: Clean, filter, merge, aggregate, and reshape the data. Fix missing values, standardize formats, calculate new columns. This is where the real work happens.
3. **Load**: Write the results to a destination — an Excel report, a database table, a dashboard, or another file for downstream processes.

**Why Pipelines Matter**

A script that runs once is a prototype. A pipeline that runs reliably every day is production software. The difference comes down to:

- **Logging**: Print statements disappear when no one is watching. The logging module writes to files you can check later. When something fails at 3 AM, logs tell you exactly what happened.
- **Error handling**: Raw scripts crash on unexpected data. Pipelines use try/except to catch errors, log them, and either retry or alert you — without losing the work already done.
- **Configuration**: Hardcoded file paths break when you move to another machine. Use pathlib.Path for cross-platform paths and config files or environment variables for settings.
- **Scheduling**: On Windows, **Task Scheduler** runs your scripts automatically. You can set a pipeline to run every morning at 6 AM, every hour, or on a specific trigger.

**Windows Task Scheduler Setup:**
1. Open Task Scheduler (search in Start Menu)
2. Click "Create Basic Task"
3. Set a trigger (daily, weekly, etc.)
4. Action: "Start a program"
5. Program: C:\\Users\\YourName\\AppData\\Local\\Programs\\Python\\Python312\\python.exe
6. Arguments: C:\\Users\\YourName\\Projects\\pipeline.py
7. Start in: C:\\Users\\YourName\\Projects

**pathlib for Cross-Platform Paths**: Instead of hardcoding "C:\\\\Users\\\\..." or "/home/...", use pathlib.Path which adapts to the operating system. Path.home() / "Desktop" / "output.csv" works on both Windows and Mac.`,
  keyTakeaways: [
    'ETL pattern: Extract data from sources, Transform it, Load results to a destination',
    'Use the logging module instead of print() — logs persist to files for later debugging',
    'Wrap pipeline steps in try/except for graceful error handling and partial recovery',
    'pathlib.Path provides cross-platform file paths — Path.home() adapts to any OS',
    'Windows Task Scheduler automates script execution on a schedule',
    'Separate configuration (file paths, settings) from logic for maintainability',
  ],
  codeExample: {
    title: 'Complete ETL Pipeline with Logging and Error Handling',
    description:
      'A production-ready pipeline that reads CSV files from a folder, cleans and transforms the data, produces an Excel summary report, and logs every step. Designed to run on Windows via Task Scheduler.',
    code: `import pandas as pd
import logging
from pathlib import Path
from datetime import datetime

# --- CONFIGURATION ---
INPUT_DIR = Path.home() / "Desktop" / "pipeline_input"
OUTPUT_DIR = Path.home() / "Desktop" / "pipeline_output"
LOG_DIR = Path.home() / "Desktop" / "pipeline_logs"

# --- SETUP LOGGING ---
LOG_DIR.mkdir(exist_ok=True)
OUTPUT_DIR.mkdir(exist_ok=True)

log_file = LOG_DIR / f"pipeline_{datetime.now():%Y%m%d_%H%M%S}.log"
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.FileHandler(log_file),
        logging.StreamHandler(),  # Also print to console
    ],
)
logger = logging.getLogger(__name__)


def extract(input_dir: Path) -> pd.DataFrame:
    """Extract: Read all CSV files from the input directory."""
    csv_files = list(input_dir.glob("*.csv"))
    if not csv_files:
        raise FileNotFoundError(f"No CSV files found in {input_dir}")

    logger.info(f"Found {len(csv_files)} CSV files")
    frames = []
    for file in csv_files:
        try:
            df = pd.read_csv(file)
            logger.info(f"  Loaded {file.name}: {len(df)} rows, {len(df.columns)} cols")
            frames.append(df)
        except Exception as e:
            logger.warning(f"  Skipped {file.name}: {e}")

    if not frames:
        raise ValueError("No files could be loaded successfully")

    combined = pd.concat(frames, ignore_index=True)
    logger.info(f"Combined dataset: {len(combined)} total rows")
    return combined


def transform(df: pd.DataFrame) -> pd.DataFrame:
    """Transform: Clean data and compute summary statistics."""
    initial_rows = len(df)

    # Drop rows where all values are missing
    df = df.dropna(how="all")
    logger.info(f"  Dropped {initial_rows - len(df)} fully empty rows")

    # Standardize column names: lowercase, strip spaces, replace spaces
    df.columns = [col.strip().lower().replace(" ", "_") for col in df.columns]
    logger.info(f"  Columns: {list(df.columns)}")

    # Fill missing numeric values with column median
    numeric_cols = df.select_dtypes(include="number").columns
    for col in numeric_cols:
        missing = df[col].isna().sum()
        if missing > 0:
            median_val = df[col].median()
            df[col] = df[col].fillna(median_val)
            logger.info(f"  Filled {missing} missing values in '{col}' with median {median_val}")

    # Add a processing timestamp
    df["processed_at"] = datetime.now().isoformat()

    logger.info(f"  Transform complete: {len(df)} clean rows")
    return df


def load(df: pd.DataFrame, output_dir: Path) -> Path:
    """Load: Export results to an Excel file with multiple sheets."""
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    output_file = output_dir / f"report_{timestamp}.xlsx"

    with pd.ExcelWriter(output_file, engine="openpyxl") as writer:
        # Sheet 1: Full cleaned data
        df.to_excel(writer, sheet_name="Clean Data", index=False)

        # Sheet 2: Summary statistics
        summary = df.describe()
        summary.to_excel(writer, sheet_name="Summary Stats")

        # Sheet 3: Missing data report
        missing = df.isna().sum().to_frame("missing_count")
        missing["missing_pct"] = (missing["missing_count"] / len(df) * 100).round(2)
        missing.to_excel(writer, sheet_name="Data Quality")

    logger.info(f"  Report saved to {output_file}")
    return output_file


def run_pipeline():
    """Main pipeline orchestrator with error handling."""
    logger.info("=" * 60)
    logger.info("PIPELINE STARTED")
    logger.info("=" * 60)
    start_time = datetime.now()

    try:
        # Step 1: Extract
        logger.info("STEP 1: EXTRACT")
        raw_data = extract(INPUT_DIR)

        # Step 2: Transform
        logger.info("STEP 2: TRANSFORM")
        clean_data = transform(raw_data)

        # Step 3: Load
        logger.info("STEP 3: LOAD")
        output_file = load(clean_data, OUTPUT_DIR)

        elapsed = (datetime.now() - start_time).total_seconds()
        logger.info(f"PIPELINE COMPLETED in {elapsed:.1f} seconds")
        logger.info(f"Output: {output_file}")

    except FileNotFoundError as e:
        logger.error(f"PIPELINE FAILED — Missing files: {e}")
    except Exception as e:
        logger.error(f"PIPELINE FAILED — Unexpected error: {e}", exc_info=True)


if __name__ == "__main__":
    run_pipeline()`,
    output: `2026-03-05 09:00:01 [INFO] ============================================================
2026-03-05 09:00:01 [INFO] PIPELINE STARTED
2026-03-05 09:00:01 [INFO] ============================================================
2026-03-05 09:00:01 [INFO] STEP 1: EXTRACT
2026-03-05 09:00:01 [INFO] Found 3 CSV files
2026-03-05 09:00:01 [INFO]   Loaded january_sales.csv: 1500 rows, 6 cols
2026-03-05 09:00:01 [INFO]   Loaded february_sales.csv: 1350 rows, 6 cols
2026-03-05 09:00:01 [INFO]   Loaded march_sales.csv: 1420 rows, 6 cols
2026-03-05 09:00:01 [INFO] Combined dataset: 4270 total rows
2026-03-05 09:00:02 [INFO] STEP 2: TRANSFORM
2026-03-05 09:00:02 [INFO]   Dropped 12 fully empty rows
2026-03-05 09:00:02 [INFO]   Columns: ['date', 'product', 'region', 'quantity', 'price', 'revenue']
2026-03-05 09:00:02 [INFO]   Filled 8 missing values in 'quantity' with median 15.0
2026-03-05 09:00:02 [INFO]   Transform complete: 4258 clean rows
2026-03-05 09:00:02 [INFO] STEP 3: LOAD
2026-03-05 09:00:03 [INFO]   Report saved to C:\\Users\\YourName\\Desktop\\pipeline_output\\report_20260305_090001.xlsx
2026-03-05 09:00:03 [INFO] PIPELINE COMPLETED in 2.1 seconds
2026-03-05 09:00:03 [INFO] Output: C:\\Users\\YourName\\Desktop\\pipeline_output\\report_20260305_090001.xlsx`,
  },
  resources: [
    {
      type: 'docs',
      title: 'Python logging Module — Official Documentation',
      url: 'https://docs.python.org/3/howto/logging.html',
      platform: 'Python.org',
    },
    {
      type: 'docs',
      title: 'pathlib — Object-oriented Filesystem Paths',
      url: 'https://docs.python.org/3/library/pathlib.html',
      platform: 'Python.org',
    },
    {
      type: 'video',
      title: 'Building Data Pipelines in Python — Full Tutorial',
      url: 'https://www.youtube.com/watch?v=XfAhuBfnfMg',
      platform: 'YouTube',
      duration: '45 min',
    },
    {
      type: 'article',
      title: 'Real Python — Python Task Scheduling and Automation',
      url: 'https://realpython.com/python-sleep/',
      platform: 'Real Python',
    },
  ],
  exercises: [
    {
      prompt:
        'Write a script that reads all .csv files from a folder, combines them into one DataFrame, and saves the result. Use pathlib for all file paths and add basic logging.',
      solution: `import pandas as pd
import logging
from pathlib import Path

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
logger = logging.getLogger(__name__)

input_folder = Path.home() / "Desktop" / "csv_files"
output_file = Path.home() / "Desktop" / "combined_output.csv"

csv_files = list(input_folder.glob("*.csv"))
logger.info(f"Found {len(csv_files)} CSV files in {input_folder}")

frames = []
for f in csv_files:
    df = pd.read_csv(f)
    logger.info(f"Loaded {f.name}: {len(df)} rows")
    frames.append(df)

combined = pd.concat(frames, ignore_index=True)
combined.to_csv(output_file, index=False)
logger.info(f"Saved {len(combined)} rows to {output_file}")`,
      explanation:
        'pathlib.Path.home() returns the user\'s home directory (e.g., C:\\Users\\YourName on Windows). The / operator joins path segments — no need to worry about backslashes vs forward slashes. .glob("*.csv") finds all files matching the pattern. logging.basicConfig() sets up the logging system with a timestamp format. Using logger.info() instead of print() means these messages are written to the console AND can be redirected to a file.',
    },
    {
      prompt:
        'Add error handling to a data pipeline. The script should: (1) attempt to load a file, (2) if it fails, log the error and continue, (3) at the end, report how many files succeeded vs failed.',
      solution: `import pandas as pd
import logging
from pathlib import Path

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger(__name__)

input_folder = Path.home() / "Desktop" / "data_files"
files = list(input_folder.glob("*.csv"))

succeeded = []
failed = []

for f in files:
    try:
        df = pd.read_csv(f)
        if df.empty:
            raise ValueError("File is empty")
        logger.info(f"OK: {f.name} ({len(df)} rows)")
        succeeded.append((f.name, df))
    except Exception as e:
        logger.error(f"FAIL: {f.name} - {e}")
        failed.append((f.name, str(e)))

logger.info(f"\\nResults: {len(succeeded)} succeeded, {len(failed)} failed")
for name, error in failed:
    logger.warning(f"  Failed: {name} - {error}")

if succeeded:
    combined = pd.concat([df for _, df in succeeded], ignore_index=True)
    output = Path.home() / "Desktop" / "processed_output.csv"
    combined.to_csv(output, index=False)
    logger.info(f"Saved {len(combined)} rows to {output}")`,
      explanation:
        'The try/except block around pd.read_csv() catches any error — corrupt files, wrong encoding, missing files — without crashing the entire pipeline. By collecting results into succeeded/failed lists, we process everything we can and report failures at the end. This pattern is essential for production: if 1 out of 50 files is bad, you still want the other 49 processed. The summary at the end gives operators a quick health check.',
    },
    {
      prompt:
        'Create a pipeline that reads a CSV, adds computed columns (like a "category" based on a value threshold), exports to Excel with two sheets (raw data and summary), and logs the total execution time.',
      solution: `import pandas as pd
import logging
from pathlib import Path
from datetime import datetime

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    handlers=[
        logging.FileHandler(Path.home() / "Desktop" / "pipeline.log"),
        logging.StreamHandler(),
    ],
)
logger = logging.getLogger(__name__)

start = datetime.now()
logger.info("Pipeline started")

# Extract
input_path = Path.home() / "Desktop" / "sales.csv"
df = pd.read_csv(input_path)
logger.info(f"Loaded {len(df)} rows from {input_path.name}")

# Transform: add category column
df["category"] = df["revenue"].apply(
    lambda x: "High" if x > 1000 else ("Medium" if x > 500 else "Low")
)
logger.info(f"Categories: {df['category'].value_counts().to_dict()}")

# Create summary by category
summary = df.groupby("category").agg(
    count=("revenue", "size"),
    total_revenue=("revenue", "sum"),
    avg_revenue=("revenue", "mean"),
).round(2)

# Load: export to Excel with two sheets
output_path = Path.home() / "Desktop" / "sales_report.xlsx"
with pd.ExcelWriter(output_path, engine="openpyxl") as writer:
    df.to_excel(writer, sheet_name="Raw Data", index=False)
    summary.to_excel(writer, sheet_name="Summary")

elapsed = (datetime.now() - start).total_seconds()
logger.info(f"Pipeline completed in {elapsed:.1f}s — saved to {output_path}")`,
      explanation:
        'This pipeline demonstrates the full ETL pattern. The logging.FileHandler writes logs to a file on disk so you can review them later, while StreamHandler also prints to the console for immediate feedback. The .apply() with a lambda function creates a new column based on conditional logic — like an IF formula in Excel. pd.ExcelWriter with a context manager (the "with" block) creates a multi-sheet Excel file. Timing the pipeline with datetime helps you notice if performance degrades as data grows.',
    },
  ],
};
