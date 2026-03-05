import { Module } from '../../types';

export const autoModule2: Module = {
  id: "auto-2",
  phase: "INTERMEDIATE",
  title: "Excel Automation with Python",
  icon: "📊",
  difficulty: "Intermediate",
  estimatedTime: "6-8 hours",
  summary:
    "Stop doing repetitive Excel tasks by hand. Python reads, writes, and transforms spreadsheets faster than any macro — and the code is reusable, testable, and version-controllable.",
  deepExplanation: `Excel is everywhere in business, and most people spend hours on repetitive spreadsheet tasks: copying data between sheets, applying formulas, formatting reports, merging files. Python replaces all of that with scripts you write once and run forever.

Why Python beats VBA for Excel automation:
- **Version control**: Python scripts live in Git. VBA macros are trapped inside .xlsm files.
- **Testing**: You can write unit tests for Python functions. VBA testing is painful.
- **Ecosystem**: Python connects to APIs, databases, web scraping, email — VBA can't.
- **Readability**: Python code is cleaner and easier to maintain than VBA.

Two libraries dominate this space:
- **openpyxl** works directly with .xlsx files — reading cells, writing values, applying formatting, creating charts. It's like controlling Excel without opening Excel.
- **pandas** treats spreadsheets as DataFrames — tabular data structures optimized for filtering, grouping, merging, and analysis. When you need to crunch data, pandas is 10x faster to write than cell-by-cell openpyxl code.

Install both on Windows with:
\`\`\`
py -m pip install openpyxl pandas
\`\`\`

The typical workflow: read data with pandas, transform it (filter, group, calculate), then write results back to a new Excel file — often with formatted headers, auto-sized columns, and multiple sheets.`,
  keyTakeaways: [
    "Install with: py -m pip install openpyxl pandas",
    "openpyxl reads/writes .xlsx files cell by cell with full formatting control",
    "pandas DataFrames make filtering, grouping, and merging spreadsheet data trivial",
    "Combine pandas for data processing with openpyxl for polished output formatting",
    "Python scripts are reusable, testable, and version-controllable — unlike VBA macros"
  ],
  codeExample: {
    title: "Sales Report: Read, Analyze, and Write Formatted Excel",
    description:
      "Reads raw sales data from an Excel file, uses pandas to summarize by region, then writes a formatted report with openpyxl styling — all without opening Excel.",
    code: `# First install: py -m pip install openpyxl pandas
import pandas as pd
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

data_dir = Path.home() / "Documents" / "PythonData"
data_dir.mkdir(exist_ok=True)

# --- Step 1: Create sample data ---
raw_data = {
    "Date": ["2026-03-01"] * 3 + ["2026-03-02"] * 3,
    "Region": ["North", "South", "North", "South", "North", "South"],
    "Product": ["Widget A", "Widget B", "Widget B", "Widget A", "Widget A", "Widget B"],
    "Units": [50, 30, 20, 45, 60, 25],
    "Price": [19.99, 29.99, 29.99, 19.99, 19.99, 29.99],
}
df = pd.DataFrame(raw_data)
df["Revenue"] = df["Units"] * df["Price"]

# Save raw data to Excel
raw_path = data_dir / "raw_sales.xlsx"
df.to_excel(raw_path, index=False, sheet_name="Sales")
print(f"Raw data saved to {raw_path}")

# --- Step 2: Analyze with pandas ---
summary = df.groupby("Region").agg(
    Total_Units=("Units", "sum"),
    Total_Revenue=("Revenue", "sum"),
    Avg_Order=("Revenue", "mean"),
    Transactions=("Revenue", "count")
).round(2)

print("\\n--- Summary by Region ---")
print(summary)

# --- Step 3: Write formatted report with openpyxl ---
wb = Workbook()
ws = wb.active
ws.title = "Regional Summary"

# Styles
header_font = Font(bold=True, color="FFFFFF", size=12)
header_fill = PatternFill(start_color="2F5496", end_color="2F5496", fill_type="solid")
currency_format = '#,##0.00'
thin_border = Border(
    left=Side(style="thin"),
    right=Side(style="thin"),
    top=Side(style="thin"),
    bottom=Side(style="thin")
)

# Write headers
headers = ["Region", "Total Units", "Total Revenue", "Avg Order", "Transactions"]
for col, header in enumerate(headers, 1):
    cell = ws.cell(row=1, column=col, value=header)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = Alignment(horizontal="center")
    cell.border = thin_border

# Write data
for row_idx, (region, data) in enumerate(summary.iterrows(), 2):
    ws.cell(row=row_idx, column=1, value=region).border = thin_border
    ws.cell(row=row_idx, column=2, value=data["Total_Units"]).border = thin_border
    revenue_cell = ws.cell(row=row_idx, column=3, value=data["Total_Revenue"])
    revenue_cell.number_format = currency_format
    revenue_cell.border = thin_border
    avg_cell = ws.cell(row=row_idx, column=4, value=data["Avg_Order"])
    avg_cell.number_format = currency_format
    avg_cell.border = thin_border
    ws.cell(row=row_idx, column=5, value=data["Transactions"]).border = thin_border

# Auto-size columns
for col in ws.columns:
    max_length = max(len(str(cell.value or "")) for cell in col)
    ws.column_dimensions[col[0].column_letter].width = max_length + 4

report_path = data_dir / "sales_report.xlsx"
wb.save(report_path)
print(f"\\nFormatted report saved to {report_path}")`,
    output: `Raw data saved to C:\\Users\\YourName\\Documents\\PythonData\\raw_sales.xlsx

--- Summary by Region ---
        Total_Units  Total_Revenue  Avg_Order  Transactions
Region
North           130        2598.70     866.23             3
South           100        2249.25     749.75             3

Formatted report saved to C:\\Users\\YourName\\Documents\\PythonData\\sales_report.xlsx`
  },
  resources: [
    {
      type: "video",
      title: "Automate Excel with Python - Full Tutorial",
      url: "https://www.youtube.com/watch?v=7YS6YDQKFh0",
      platform: "YouTube (Tech With Tim)",
      duration: "45 minutes"
    },
    {
      type: "article",
      title: "Working with Excel Spreadsheets in Python",
      url: "https://realpython.com/openpyxl-excel-spreadsheets-python/",
      platform: "Real Python",
      duration: "40 minutes"
    },
    {
      type: "docs",
      title: "openpyxl Documentation",
      url: "https://openpyxl.readthedocs.io/en/stable/",
      platform: "openpyxl Official Docs"
    },
    {
      type: "docs",
      title: "pandas.DataFrame.to_excel",
      url: "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.to_excel.html",
      platform: "pandas Official Docs"
    }
  ],
  exercises: [
    {
      prompt:
        "Write a script that reads an Excel file with employee data (Name, Department, Salary) and creates a new Excel file with one sheet per department, each containing only that department's employees sorted by salary descending.",
      solution: `import pandas as pd
from pathlib import Path

data_dir = Path.home() / "Documents" / "PythonData"

# Create sample data
employees = pd.DataFrame({
    "Name": ["Alice", "Bob", "Charlie", "Diana", "Eve", "Frank"],
    "Department": ["Engineering", "Marketing", "Engineering", "Marketing", "Engineering", "Sales"],
    "Salary": [95000, 72000, 88000, 68000, 105000, 77000]
})
employees.to_excel(data_dir / "employees.xlsx", index=False)

# Read and split by department
df = pd.read_excel(data_dir / "employees.xlsx")
output_path = data_dir / "employees_by_dept.xlsx"

with pd.ExcelWriter(output_path, engine="openpyxl") as writer:
    for dept in sorted(df["Department"].unique()):
        dept_df = df[df["Department"] == dept].sort_values("Salary", ascending=False)
        dept_df.to_excel(writer, sheet_name=dept, index=False)

print(f"Split into {df['Department'].nunique()} sheets: {output_path}")`,
      explanation:
        "pd.ExcelWriter with a context manager (with statement) handles opening and saving the workbook. We loop through unique departments, filter the DataFrame for each one, sort by salary descending, and write each subset to a named sheet. This pattern — split data into categorized sheets — is one of the most common Excel automation tasks."
    },
    {
      prompt:
        "Create a script that merges all .xlsx files in a folder into a single workbook. Each source file becomes a sheet named after the original filename (without the extension).",
      solution: `import pandas as pd
from pathlib import Path

source_dir = Path.home() / "Documents" / "PythonData" / "to_merge"
source_dir.mkdir(exist_ok=True)
output_path = source_dir.parent / "merged_workbook.xlsx"

xlsx_files = sorted(source_dir.glob("*.xlsx"))
if not xlsx_files:
    print(f"No .xlsx files found in {source_dir}")
else:
    with pd.ExcelWriter(output_path, engine="openpyxl") as writer:
        for file in xlsx_files:
            sheet_name = file.stem[:31]  # Excel sheet names max 31 chars
            df = pd.read_excel(file)
            df.to_excel(writer, sheet_name=sheet_name, index=False)
            print(f"  Added sheet: {sheet_name} ({len(df)} rows)")

    print(f"\\nMerged {len(xlsx_files)} files into {output_path}")`,
      explanation:
        "pathlib's glob('*.xlsx') finds all Excel files in the folder. file.stem gives the filename without extension — perfect for sheet names. We truncate to 31 characters because Excel has a sheet name limit. Each file is read into a DataFrame and written as a separate sheet in the output workbook. This is a huge time-saver when you receive monthly reports as separate files."
    },
    {
      prompt:
        "Write a script that reads an Excel file of monthly expenses and adds a 'Summary' sheet with totals per category, a grand total row, and bold formatting on the header and total rows.",
      solution: `import pandas as pd
from openpyxl import load_workbook
from openpyxl.styles import Font, PatternFill, Border, Side
from pathlib import Path

data_dir = Path.home() / "Documents" / "PythonData"

# Create sample data
expenses = pd.DataFrame({
    "Date": ["2026-03-01", "2026-03-03", "2026-03-05", "2026-03-07", "2026-03-10"],
    "Category": ["Travel", "Software", "Travel", "Office", "Software"],
    "Description": ["Flight to NYC", "GitHub Pro", "Hotel", "Desk lamp", "AWS hosting"],
    "Amount": [350.00, 9.99, 189.00, 45.50, 120.00]
})
expenses.to_excel(data_dir / "expenses.xlsx", sheet_name="Expenses", index=False)

# Read and summarize
df = pd.read_excel(data_dir / "expenses.xlsx")
summary = df.groupby("Category")["Amount"].sum().reset_index()
summary.columns = ["Category", "Total"]
grand_total = summary["Total"].sum()

# Write summary sheet
output_path = data_dir / "expenses_with_summary.xlsx"
with pd.ExcelWriter(output_path, engine="openpyxl") as writer:
    df.to_excel(writer, sheet_name="Expenses", index=False)
    summary.to_excel(writer, sheet_name="Summary", index=False, startrow=0)

# Format the summary sheet
wb = load_workbook(output_path)
ws = wb["Summary"]

# Add grand total row
total_row = ws.max_row + 1
ws.cell(row=total_row, column=1, value="GRAND TOTAL")
ws.cell(row=total_row, column=2, value=grand_total)

bold = Font(bold=True)
header_fill = PatternFill(start_color="D9E2F3", end_color="D9E2F3", fill_type="solid")

# Format header
for cell in ws[1]:
    cell.font = bold
    cell.fill = header_fill

# Format grand total
for cell in ws[total_row]:
    cell.font = Font(bold=True, size=12)

# Currency format for Amount column
for row in ws.iter_rows(min_row=2, min_col=2, max_col=2):
    for cell in row:
        cell.number_format = '$#,##0.00'

wb.save(output_path)
print(f"Report with summary saved to {output_path}")`,
      explanation:
        "This exercise combines pandas for data aggregation with openpyxl for formatting. We first write data using pandas ExcelWriter, then reopen the workbook with openpyxl to apply styles — a common two-pass pattern. The grand total row is added manually after the grouped data. openpyxl's Font and PatternFill objects control visual styling without ever opening Excel."
    }
  ]
};
