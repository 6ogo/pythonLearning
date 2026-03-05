import { Module } from '../../types';

export const dsModule2: Module = {
  id: 'ds-2',
  phase: 'INTERMEDIATE',
  title: 'Data Visualization with Matplotlib & Seaborn',
  icon: '📈',
  difficulty: 'Intermediate',
  estimatedTime: '6-8 hours',
  summary:
    'Turn numbers into stories. Charts and graphs make patterns visible that are invisible in raw data. Matplotlib is Python\'s foundational plotting library; Seaborn makes beautiful statistical plots with less code.',
  deepExplanation: `Why visualize? A table of 10,000 numbers tells you nothing at a glance, but a line chart instantly reveals trends, outliers, and patterns. Visualization is how humans make sense of data — our brains process images far faster than rows of numbers.

**Matplotlib** is the grandfather of Python plotting. It was created in 2003 to make Python a viable alternative to MATLAB for scientific plotting. It is verbose — you often write many lines to get one chart looking right — but it is infinitely customizable. If you can imagine a chart, Matplotlib can draw it.

**Seaborn** sits on top of Matplotlib and provides beautiful defaults for statistical charts. Where Matplotlib requires you to compute bins for a histogram, Seaborn does it automatically. Where Matplotlib needs manual color palettes, Seaborn picks aesthetically pleasing ones. Seaborn is opinionated so you write less code, but Matplotlib is always there underneath when you need fine control.

The key mental model: **Figure -> Axes -> Plot**.

- A **Figure** is the canvas — the entire image or window. Think of it as a blank piece of paper.
- **Axes** are individual charts within that figure. One figure can have multiple axes arranged in a grid (subplots). Despite the confusing name, "Axes" means a single chart area, not the x/y axis lines.
- A **Plot** is the actual data drawn on an Axes — a line, bars, scatter points, etc.

When you call plt.subplots(2, 2), you get one Figure with 4 Axes arranged in a 2x2 grid. Each Axes is independent — it has its own title, labels, and data.

On Windows, install both libraries by opening Command Prompt and running:
  py -m pip install matplotlib seaborn

For saving plots in scripts (no GUI window), use plt.savefig() instead of plt.show(). This is especially important for automated pipelines and servers.`,
  keyTakeaways: [
    'matplotlib.pyplot (imported as plt) handles basic charts: line, bar, scatter, histogram',
    'seaborn (imported as sns) creates statistical plots with beautiful defaults and less code',
    'plt.subplots() creates multi-chart layouts — Figure is the canvas, Axes are individual charts',
    'Always label your axes with plt.xlabel()/plt.ylabel() and add titles with plt.title()',
    'Use plt.savefig("chart.png", dpi=150, bbox_inches="tight") to save publication-quality images',
    'Install on Windows: py -m pip install matplotlib seaborn',
  ],
  codeExample: {
    title: 'Bar Chart, Line Chart, and Seaborn Heatmap',
    description:
      'This example creates three visualizations: a bar chart showing sales by product, a line chart showing monthly trends, and a seaborn correlation heatmap. Each is saved to a PNG file.',
    code: `import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd

# --- BAR CHART ---
products = ["Widget", "Gadget", "Doohickey", "Thingamajig"]
revenue = [45000, 32000, 28000, 51000]

fig, ax = plt.subplots(figsize=(8, 5))
bars = ax.bar(products, revenue, color=["#2196F3", "#4CAF50", "#FF9800", "#9C27B0"])
ax.set_title("Revenue by Product", fontsize=16, fontweight="bold")
ax.set_xlabel("Product")
ax.set_ylabel("Revenue ($)")
# Add value labels on top of each bar
for bar, val in zip(bars, revenue):
    ax.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 500,
            f"\${val:,}", ha="center", fontsize=10)
fig.savefig(r"C:\\Users\\YourName\\Desktop\\bar_chart.png", dpi=150, bbox_inches="tight")
plt.close(fig)

# --- LINE CHART ---
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
sales_2024 = [120, 135, 150, 145, 170, 190]
sales_2025 = [130, 145, 160, 175, 185, 210]

fig, ax = plt.subplots(figsize=(8, 5))
ax.plot(months, sales_2024, marker="o", label="2024", linewidth=2)
ax.plot(months, sales_2025, marker="s", label="2025", linewidth=2)
ax.set_title("Monthly Sales Comparison", fontsize=16, fontweight="bold")
ax.set_xlabel("Month")
ax.set_ylabel("Units Sold")
ax.legend()
ax.grid(True, alpha=0.3)
fig.savefig(r"C:\\Users\\YourName\\Desktop\\line_chart.png", dpi=150, bbox_inches="tight")
plt.close(fig)

# --- SEABORN HEATMAP ---
data = {
    "Math": [90, 80, 70, 85, 95],
    "Science": [85, 75, 80, 90, 88],
    "English": [78, 92, 85, 70, 82],
    "History": [88, 70, 90, 75, 79],
}
df = pd.DataFrame(data, index=["Alice", "Bob", "Charlie", "Diana", "Eve"])
correlation = df.T.corr()  # Correlation between students

fig, ax = plt.subplots(figsize=(7, 6))
sns.heatmap(correlation, annot=True, fmt=".2f", cmap="coolwarm",
            center=0, ax=ax, square=True)
ax.set_title("Student Score Correlations", fontsize=14, fontweight="bold")
fig.savefig(r"C:\\Users\\YourName\\Desktop\\heatmap.png", dpi=150, bbox_inches="tight")
plt.close(fig)

print("All three charts saved to Desktop!")`,
    output: `All three charts saved to Desktop!

Files created:
  C:\\Users\\YourName\\Desktop\\bar_chart.png
  C:\\Users\\YourName\\Desktop\\line_chart.png
  C:\\Users\\YourName\\Desktop\\heatmap.png`,
  },
  resources: [
    {
      type: 'docs',
      title: 'Matplotlib Official Tutorials',
      url: 'https://matplotlib.org/stable/tutorials/index.html',
      platform: 'matplotlib.org',
    },
    {
      type: 'docs',
      title: 'Seaborn Example Gallery',
      url: 'https://seaborn.pydata.org/examples/index.html',
      platform: 'seaborn.pydata.org',
    },
    {
      type: 'video',
      title: 'Matplotlib Tutorial — Full Course for Beginners',
      url: 'https://www.youtube.com/watch?v=UO98lJQ3QGI',
      platform: 'YouTube',
      duration: '1.5 hours',
    },
    {
      type: 'course',
      title: 'Kaggle — Data Visualization Micro-Course',
      url: 'https://www.kaggle.com/learn/data-visualization',
      platform: 'Kaggle',
      duration: '4 hours',
    },
  ],
  exercises: [
    {
      prompt:
        'Create a bar chart showing the population of 5 countries. Include axis labels, a title, and save it as a PNG file.',
      solution: `import matplotlib.pyplot as plt

countries = ["USA", "India", "Brazil", "Germany", "Japan"]
population = [331, 1408, 214, 84, 125]  # millions

fig, ax = plt.subplots(figsize=(8, 5))
ax.bar(countries, population, color="steelblue")
ax.set_title("Population by Country (millions)", fontsize=14)
ax.set_xlabel("Country")
ax.set_ylabel("Population (millions)")
fig.savefig(r"C:\\Users\\YourName\\Desktop\\population.png", dpi=150, bbox_inches="tight")
plt.close(fig)
print("Chart saved!")`,
      explanation:
        'plt.subplots() returns a Figure and an Axes object. We call ax.bar() to draw bars on that Axes. figsize=(8, 5) sets the image size in inches. savefig() writes the chart to disk — dpi=150 controls resolution (higher = sharper but bigger file), and bbox_inches="tight" trims whitespace around the chart. Always call plt.close(fig) after saving to free memory, especially in loops.',
    },
    {
      prompt:
        'Create a figure with 2 subplots side by side: a line chart on the left and a scatter plot on the right. Save as one image.',
      solution: `import matplotlib.pyplot as plt

# Create figure with 1 row, 2 columns of subplots
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))

# Left: Line chart
x = [1, 2, 3, 4, 5]
y = [2, 4, 6, 8, 10]
ax1.plot(x, y, marker="o", color="blue", linewidth=2)
ax1.set_title("Line Chart")
ax1.set_xlabel("X Values")
ax1.set_ylabel("Y Values")

# Right: Scatter plot
import random
random.seed(42)
scatter_x = [random.uniform(0, 10) for _ in range(30)]
scatter_y = [random.uniform(0, 10) for _ in range(30)]
ax2.scatter(scatter_x, scatter_y, color="red", alpha=0.7)
ax2.set_title("Scatter Plot")
ax2.set_xlabel("X Values")
ax2.set_ylabel("Y Values")

fig.suptitle("Two Charts in One Figure", fontsize=16, fontweight="bold")
fig.tight_layout()
fig.savefig(r"C:\\Users\\YourName\\Desktop\\subplots.png", dpi=150, bbox_inches="tight")
plt.close(fig)
print("Subplot figure saved!")`,
      explanation:
        'plt.subplots(1, 2) creates a 1-row, 2-column grid. We unpack the two Axes into ax1 and ax2. Each Axes is independent — it gets its own plot, title, and labels. fig.suptitle() adds an overall title above all subplots. fig.tight_layout() automatically adjusts spacing so labels don\'t overlap. This pattern scales to any grid: subplots(2, 3) gives you 6 charts in a 2x3 grid.',
    },
    {
      prompt:
        'Using seaborn, create a heatmap from a pandas DataFrame of monthly temperatures for 4 cities. Annotate each cell with its value.',
      solution: `import seaborn as sns
import matplotlib.pyplot as plt
import pandas as pd

data = {
    "Jan": [32, 45, 55, 28],
    "Apr": [55, 62, 70, 50],
    "Jul": [85, 78, 90, 75],
    "Oct": [58, 60, 72, 52],
}
df = pd.DataFrame(data, index=["New York", "Seattle", "Phoenix", "Chicago"])

fig, ax = plt.subplots(figsize=(8, 5))
sns.heatmap(df, annot=True, fmt="d", cmap="YlOrRd", ax=ax,
            linewidths=0.5, cbar_kws={"label": "Temperature (F)"})
ax.set_title("Average Monthly Temperatures", fontsize=14, fontweight="bold")
ax.set_ylabel("City")
ax.set_xlabel("Month")
fig.savefig(r"C:\\Users\\YourName\\Desktop\\temp_heatmap.png", dpi=150, bbox_inches="tight")
plt.close(fig)
print("Heatmap saved!")`,
      explanation:
        'sns.heatmap() takes a DataFrame and colors each cell by value. annot=True prints the number inside each cell. fmt="d" formats as integers (use ".1f" for one decimal place). cmap="YlOrRd" is a color palette going from yellow (low) to red (high) — great for temperature data. linewidths adds thin borders between cells for readability. cbar_kws customizes the color bar legend on the side.',
    },
  ],
};
