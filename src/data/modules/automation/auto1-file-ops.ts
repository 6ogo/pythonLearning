import { Module } from '../../types';

export const autoModule1: Module = {
  id: "auto-1",
  phase: "INTERMEDIATE",
  title: "Working with Files & Data",
  icon: "📁",
  difficulty: "Intermediate",
  estimatedTime: "5-6 hours",
  summary:
    "Real-world Python means reading and writing files — CSVs, text, JSON, Excel. This is where Python starts replacing your manual workflows.",
  deepExplanation: `Every file on your computer is just a sequence of bytes. Python's \`open()\` function creates a connection to a file, like picking up a phone. The \`with\` statement is crucial — it guarantees the file gets closed properly, even if an error occurs. Think of it as a "hang up automatically" feature. Without it, files can get corrupted or locked.

The \`pathlib\` module makes file paths work on any OS. Instead of string manipulation like \`"C:\\\\Users\\\\Name\\\\file.txt"\`, you write \`Path.home() / "file.txt"\`. On Windows, this resolves to something like \`C:\\Users\\YourName\\file.txt\` automatically. You never have to worry about forward slashes vs. backslashes again.

JSON is the universal data exchange format — every API speaks it. CSV is the universal spreadsheet format. Mastering file I/O is what separates "I can write Python" from "Python is useful at my job."

When things go wrong — a file doesn't exist, you don't have permission, the data is malformed — Python raises exceptions. Wrapping file operations in \`try/except\` blocks prevents your scripts from crashing and lets you handle errors gracefully. For example, you can log a warning and skip a bad row instead of losing all your progress.`,
  keyTakeaways: [
    "Use with open() for safe file handling — it auto-closes files even if errors occur",
    "pathlib.Path builds cross-platform paths without manual backslash juggling",
    "The csv module reads and writes CSV files with proper quoting and escaping",
    "The json module handles API responses and config data with loads() and dumps()",
    "try/except blocks prevent crashes when files are missing or data is malformed"
  ],
  codeExample: {
    title: "Reading & Writing Text, JSON, and CSV on Windows",
    description:
      "Demonstrates safe file handling with the with statement, pathlib for Windows paths, and processing structured data from JSON and CSV files.",
    code: `from pathlib import Path
import json
import csv

# --- Text Files ---
# Build a Windows-friendly path using pathlib
data_dir = Path.home() / "Documents" / "PythonData"
data_dir.mkdir(exist_ok=True)  # Create folder if missing

# Write a text file safely with 'with'
report_path = data_dir / "daily_report.txt"
with open(report_path, "w", encoding="utf-8") as f:
    f.write("Sales Report - 2026-03-05\\n")
    f.write("=" * 30 + "\\n")
    f.write("Total Sales: $12,450\\n")
    f.write("Orders: 87\\n")

# Read it back
with open(report_path, "r", encoding="utf-8") as f:
    content = f.read()
print(content)

# --- JSON Files ---
config = {
    "database": "production",
    "max_retries": 3,
    "paths": {
        "input": "C:\\\\Users\\\\YourName\\\\Data\\\\input",
        "output": "C:\\\\Users\\\\YourName\\\\Data\\\\output"
    }
}

config_path = data_dir / "config.json"
with open(config_path, "w", encoding="utf-8") as f:
    json.dump(config, f, indent=2)

with open(config_path, "r", encoding="utf-8") as f:
    loaded = json.load(f)
print(f"Database: {loaded['database']}")

# --- CSV Files ---
sales_path = data_dir / "sales.csv"
rows = [
    ["Date", "Product", "Quantity", "Price"],
    ["2026-03-01", "Widget A", "50", "19.99"],
    ["2026-03-02", "Widget B", "30", "29.99"],
    ["2026-03-03", "Widget A", "45", "19.99"],
]

with open(sales_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(rows)

# Read CSV and calculate totals
with open(sales_path, "r", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    total = 0.0
    for row in reader:
        revenue = int(row["Quantity"]) * float(row["Price"])
        total += revenue
        print(f"{row['Date']}: {row['Product']} -> \${revenue:.2f}")
    print(f"\\nTotal Revenue: \${total:.2f}")

# --- Error Handling ---
try:
    with open(data_dir / "missing_file.csv", "r") as f:
        data = f.read()
except FileNotFoundError:
    print("\\nFile not found — skipping gracefully.")
except PermissionError:
    print("\\nNo permission to read this file.")`,
    output: `Sales Report - 2026-03-05
==============================
Total Sales: $12,450
Orders: 87

Database: production
2026-03-01: Widget A -> $999.50
2026-03-02: Widget B -> $899.70
2026-03-03: Widget A -> $899.55

Total Revenue: $2798.75

File not found — skipping gracefully.`
  },
  resources: [
    {
      type: "video",
      title: "Python File Objects - Reading and Writing to Files",
      url: "https://www.youtube.com/watch?v=Uh2ebFW8OYM",
      platform: "YouTube (Corey Schafer)",
      duration: "24 minutes"
    },
    {
      type: "article",
      title: "Working With JSON Data in Python",
      url: "https://realpython.com/python-json/",
      platform: "Real Python",
      duration: "30 minutes"
    },
    {
      type: "docs",
      title: "pathlib — Object-oriented filesystem paths",
      url: "https://docs.python.org/3/library/pathlib.html",
      platform: "Python Official Docs"
    },
    {
      type: "docs",
      title: "csv — CSV File Reading and Writing",
      url: "https://docs.python.org/3/library/csv.html",
      platform: "Python Official Docs"
    }
  ],
  exercises: [
    {
      prompt:
        "Write a script that reads a text file called \"notes.txt\" from your Documents folder, counts the number of lines and words, and prints a summary. Use pathlib for the path and handle the case where the file doesn't exist.",
      solution: `from pathlib import Path

notes_path = Path.home() / "Documents" / "notes.txt"

try:
    with open(notes_path, "r", encoding="utf-8") as f:
        lines = f.readlines()

    num_lines = len(lines)
    num_words = sum(len(line.split()) for line in lines)

    print(f"File: {notes_path}")
    print(f"Lines: {num_lines}")
    print(f"Words: {num_words}")
except FileNotFoundError:
    print(f"File not found: {notes_path}")
    print("Please create notes.txt in your Documents folder.")`,
      explanation:
        "pathlib.Path.home() resolves to C:\\Users\\YourName on Windows. We use readlines() to get a list of lines, then count words by splitting each line on whitespace. The try/except block gracefully handles the missing file case instead of crashing."
    },
    {
      prompt:
        "Create a script that reads a JSON file containing a list of employees (name, department, salary) and writes a CSV summary grouped by department with the total salary per department.",
      solution: `from pathlib import Path
import json
import csv
from collections import defaultdict

data_dir = Path.home() / "Documents" / "PythonData"

# Create sample JSON if needed
employees = [
    {"name": "Alice", "department": "Engineering", "salary": 95000},
    {"name": "Bob", "department": "Marketing", "salary": 72000},
    {"name": "Charlie", "department": "Engineering", "salary": 88000},
    {"name": "Diana", "department": "Marketing", "salary": 68000},
    {"name": "Eve", "department": "Sales", "salary": 77000}
]

json_path = data_dir / "employees.json"
data_dir.mkdir(exist_ok=True)
with open(json_path, "w", encoding="utf-8") as f:
    json.dump(employees, f, indent=2)

# Read JSON
with open(json_path, "r", encoding="utf-8") as f:
    staff = json.load(f)

# Group by department
dept_totals = defaultdict(float)
dept_counts = defaultdict(int)
for emp in staff:
    dept_totals[emp["department"]] += emp["salary"]
    dept_counts[emp["department"]] += 1

# Write CSV summary
csv_path = data_dir / "dept_summary.csv"
with open(csv_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["Department", "Headcount", "Total Salary"])
    for dept in sorted(dept_totals):
        writer.writerow([dept, dept_counts[dept], f"{dept_totals[dept]:.2f}"])

print(f"Summary written to {csv_path}")`,
      explanation:
        "defaultdict(float) auto-initializes missing keys to 0.0, avoiding KeyError. We iterate through employees once, accumulating totals by department. The CSV writer handles quoting and escaping automatically. This pattern — read JSON, transform, write CSV — is extremely common in data pipelines."
    },
    {
      prompt:
        "Write a script that scans a folder (e.g., C:\\Users\\YourName\\Downloads) and creates a JSON report listing every file with its name, size in KB, and extension. Sort the report by file size descending.",
      solution: `from pathlib import Path
import json

scan_dir = Path.home() / "Downloads"
files_info = []

for item in scan_dir.iterdir():
    if item.is_file():
        size_kb = item.stat().st_size / 1024
        files_info.append({
            "name": item.name,
            "extension": item.suffix.lower() or "(none)",
            "size_kb": round(size_kb, 2)
        })

# Sort by size descending
files_info.sort(key=lambda x: x["size_kb"], reverse=True)

report_path = Path.home() / "Documents" / "PythonData" / "download_report.json"
report_path.parent.mkdir(exist_ok=True)

with open(report_path, "w", encoding="utf-8") as f:
    json.dump(files_info, f, indent=2)

print(f"Found {len(files_info)} files")
print(f"Report saved to {report_path}")
if files_info:
    print(f"Largest: {files_info[0]['name']} ({files_info[0]['size_kb']} KB)")`,
      explanation:
        "pathlib's iterdir() lists directory contents, is_file() filters out folders, stat().st_size gets file size in bytes, and suffix extracts the extension. We build a list of dictionaries (a very natural data structure for JSON), sort it with a lambda key function, and dump it to a formatted JSON file."
    }
  ]
};
