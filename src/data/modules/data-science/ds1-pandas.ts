import { Module } from '../../types';

export const dsModule1: Module = {
  id: 'ds-1',
  phase: 'INTERMEDIATE',
  title: 'Pandas — The Data Analysis Powerhouse',
  icon: '🐼',
  difficulty: 'Intermediate',
  estimatedTime: '8-10 hours',
  summary:
    'Pandas is Python\'s premier library for working with structured data. If you\'ve ever used Excel or Google Sheets, think of pandas as a programmable spreadsheet that can handle millions of rows, automate repetitive tasks, and integrate into your Python scripts seamlessly.',
  deepExplanation: `A DataFrame is the core concept in pandas — think of it as a spreadsheet that lives in your computer's memory. It has rows and columns, just like Excel. Each column has a name (like a header in Excel), and each row has an index (like a row number). You can filter rows, add columns, sort data, and compute statistics — all with short, readable Python code.

So why not just use Excel? Three big reasons:

1. **Row limits**: Excel maxes out at about 1,048,576 rows. Real-world datasets regularly exceed this. Pandas can handle millions of rows limited only by your RAM.

2. **Automation**: In Excel, you click through menus and drag formulas. With pandas, you write a script once and run it anytime — on new data, on a schedule, without human intervention.

3. **Reproducibility and version control**: An Excel file is a black box. A Python script is plain text you can track with Git, review in pull requests, and share with teammates who can see exactly what transformations you applied.

The typical pandas workflow follows a pattern:

**Read** → Load data from CSV, Excel, JSON, SQL, or APIs using pd.read_csv(), pd.read_excel(), etc.
**Filter** → Select the rows and columns you care about using boolean indexing or .query().
**Group** → Aggregate data by categories using .groupby() — like pivot tables in Excel.
**Export** → Save results back to CSV, Excel, or feed them into visualizations.

On Windows, install pandas by opening Command Prompt and running:
  py -m pip install pandas openpyxl

The openpyxl package lets pandas read and write modern Excel files (.xlsx).`,
  keyTakeaways: [
    'A DataFrame is a table (rows & columns) in memory — like a programmable spreadsheet',
    'pd.read_csv() and pd.read_excel() load data; .to_csv() and .to_excel() export it',
    'Boolean indexing filters rows: df[df["age"] > 30]',
    '.groupby() is the pandas equivalent of Excel pivot tables',
    'Install on Windows: py -m pip install pandas openpyxl',
    '.describe() gives instant summary statistics for every numeric column',
  ],
  codeExample: {
    title: 'Read, Filter, Group, Export — The Core Workflow',
    description:
      'This example demonstrates the complete pandas workflow: loading a CSV, filtering rows, grouping data, and exporting results to Excel. Run this on Windows after installing pandas.',
    code: `import pandas as pd

# STEP 1: READ — Load data from a CSV file
# Imagine sales_data.csv on your Desktop:
#   product,region,revenue
#   Widget,North,1200
#   Gadget,South,800
#   Widget,South,1500
#   Gadget,North,950
#   Widget,North,1100

df = pd.read_csv(r"C:\\Users\\YourName\\Desktop\\sales_data.csv")
print("=== Raw Data ===")
print(df)
print(f"\\nShape: {df.shape[0]} rows x {df.shape[1]} columns")

# STEP 2: FILTER — Keep only rows where revenue > 900
high_revenue = df[df["revenue"] > 900]
print("\\n=== High Revenue Sales (>900) ===")
print(high_revenue)

# STEP 3: GROUP — Total revenue by product
summary = df.groupby("product")["revenue"].agg(["sum", "mean", "count"])
print("\\n=== Revenue by Product ===")
print(summary)

# STEP 4: EXPORT — Save summary to Excel
output_path = r"C:\\Users\\YourName\\Desktop\\sales_summary.xlsx"
summary.to_excel(output_path)
print(f"\\nSummary saved to {output_path}")`,
    output: `=== Raw Data ===
   product region  revenue
0   Widget  North     1200
1   Gadget  South      800
2   Widget  South     1500
3   Gadget  North      950
4   Widget  North     1100

Shape: 5 rows x 3 columns

=== High Revenue Sales (>900) ===
   product region  revenue
0   Widget  North     1200
2   Widget  South     1500
3   Gadget  North      950
4   Widget  North     1100

=== Revenue by Product ===
          sum    mean  count
product
Gadget   1750   875.0      2
Widget   3800  1266.7      3

Summary saved to C:\\Users\\YourName\\Desktop\\sales_summary.xlsx`,
  },
  resources: [
    {
      type: 'docs',
      title: 'Pandas Official Getting Started Tutorials',
      url: 'https://pandas.pydata.org/docs/getting_started/intro_tutorials/',
      platform: 'pandas.pydata.org',
    },
    {
      type: 'video',
      title: 'Pandas for Data Science in 1 Hour',
      url: 'https://www.youtube.com/watch?v=vmEHCJofslg',
      platform: 'YouTube',
      duration: '1 hour',
    },
    {
      type: 'interactive',
      title: 'Kaggle — Pandas Micro-Course',
      url: 'https://www.kaggle.com/learn/pandas',
      platform: 'Kaggle',
      duration: '4 hours',
    },
    {
      type: 'article',
      title: 'Real Python — Pandas DataFrames 101',
      url: 'https://realpython.com/pandas-dataframe/',
      platform: 'Real Python',
    },
  ],
  exercises: [
    {
      prompt:
        'Create a DataFrame from a dictionary with columns "name", "age", and "city" (at least 4 rows). Filter it to show only people older than 25, then sort by age descending.',
      solution: `import pandas as pd

data = {
    "name": ["Alice", "Bob", "Charlie", "Diana"],
    "age": [30, 22, 35, 28],
    "city": ["Seattle", "Portland", "Denver", "Austin"]
}
df = pd.DataFrame(data)

older = df[df["age"] > 25]
result = older.sort_values("age", ascending=False)
print(result)`,
      explanation:
        'pd.DataFrame() can accept a dictionary where keys become column names and values (lists) become the column data. Boolean indexing with df[df["age"] > 25] creates a True/False mask for each row and keeps only True rows. sort_values() reorders rows by a column — ascending=False puts the largest values first.',
    },
    {
      prompt:
        'Read a CSV file, use .describe() to get summary statistics, then use .groupby() to find the average value per category.',
      solution: `import pandas as pd

# Read the CSV (adjust path to your file)
df = pd.read_csv(r"C:\\Users\\YourName\\Desktop\\data.csv")

# Summary statistics for all numeric columns
print(df.describe())

# Average of a numeric column grouped by a category column
grouped = df.groupby("category")["value"].mean()
print(grouped)`,
      explanation:
        '.describe() computes count, mean, standard deviation, min, max, and quartiles (25%, 50%, 75%) for every numeric column — it\'s the fastest way to understand your data. .groupby("category") splits the DataFrame into groups, then .mean() computes the average within each group. This is exactly what a pivot table does in Excel, but in one line of code.',
    },
    {
      prompt:
        'Load an Excel file with multiple sheets, combine two sheets into one DataFrame, and export the combined result as a new CSV.',
      solution: `import pandas as pd

# Read two sheets from the same Excel file
path = r"C:\\Users\\YourName\\Desktop\\report.xlsx"
df_q1 = pd.read_excel(path, sheet_name="Q1")
df_q2 = pd.read_excel(path, sheet_name="Q2")

# Combine (stack rows on top of each other)
combined = pd.concat([df_q1, df_q2], ignore_index=True)
print(f"Q1: {len(df_q1)} rows, Q2: {len(df_q2)} rows")
print(f"Combined: {len(combined)} rows")

# Export
combined.to_csv(r"C:\\Users\\YourName\\Desktop\\combined.csv", index=False)
print("Saved combined.csv")`,
      explanation:
        'pd.read_excel() with the sheet_name parameter lets you pick which sheet to load. pd.concat() stacks DataFrames vertically (row-wise) by default. ignore_index=True resets the row numbers so they go 0, 1, 2, ... instead of duplicating indices from each sheet. to_csv() with index=False prevents pandas from writing the row numbers as an extra column — usually you don\'t want those in the output file.',
    },
  ],
};
