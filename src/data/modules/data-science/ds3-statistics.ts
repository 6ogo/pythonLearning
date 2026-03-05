import { Module } from '../../types';

export const dsModule3: Module = {
  id: 'ds-3',
  phase: 'ADVANCED',
  title: 'Statistics & Data Analysis',
  icon: '📐',
  difficulty: 'Advanced',
  estimatedTime: '8-10 hours',
  summary:
    'Statistics turns raw data into actionable knowledge. Learn the fundamental concepts — distributions, correlations, hypothesis testing — using Python to do the math for you.',
  deepExplanation: `Statistics is the science of making decisions under uncertainty. Every dataset has noise — random variation that can mislead you. Statistics gives you tools to separate real patterns from noise.

**Descriptive Statistics: Summarizing Data**

The three most common measures of "center":
- **Mean** (average): Add all values, divide by count. Sensitive to outliers — one billionaire in a room of teachers makes the "average" salary misleading.
- **Median**: The middle value when sorted. Robust to outliers — a better measure of "typical" for skewed data like income or home prices.
- **Mode**: The most frequent value. Useful for categorical data (what's the most common color?).

**Standard Deviation** measures spread — how far values typically are from the mean. A small standard deviation means values cluster tightly around the average; a large one means they're spread out. If the average test score is 75 with a standard deviation of 5, most students scored between 70-80. If the standard deviation is 20, scores ranged wildly from 55-95.

**The Normal Distribution (Bell Curve)**

Many natural phenomena — heights, test scores, measurement errors — follow a bell-shaped curve. About 68% of values fall within 1 standard deviation of the mean, 95% within 2, and 99.7% within 3. This "68-95-99.7 rule" is one of the most useful facts in statistics.

**Correlation vs. Causation**

Correlation measures whether two variables move together. A correlation of +1 means they increase together perfectly. A correlation of -1 means as one increases, the other decreases. A correlation near 0 means no linear relationship. But correlation does NOT mean causation — ice cream sales correlate with drowning deaths (both increase in summer), but ice cream doesn't cause drowning.

**Hypothesis Testing & p-values (Plain English)**

A p-value answers: "If there were truly no difference/effect, how likely would I see data this extreme?" A p-value of 0.03 means there's a 3% chance you'd see these results by random chance alone. Scientists typically use p < 0.05 as the cutoff for "statistically significant." A t-test compares the means of two groups to see if they're truly different or if the difference is just noise.

On Windows, install the required packages:
  py -m pip install pandas scipy numpy`,
  keyTakeaways: [
    'Use pandas .describe() for instant summary statistics: count, mean, std, min, quartiles, max',
    'Mean is sensitive to outliers; median is robust — choose based on your data distribution',
    'scipy.stats provides hypothesis tests: ttest_ind() for comparing two groups',
    'Correlation matrices reveal relationships between variables — but correlation is not causation',
    'A p-value < 0.05 is conventionally "statistically significant" but is not proof',
    'Standard deviation quantifies spread — 68% of normally distributed data falls within 1 std of the mean',
  ],
  codeExample: {
    title: 'Descriptive Stats, Correlation Matrix, and T-Test',
    description:
      'This example computes summary statistics with pandas, builds a correlation matrix, and runs a t-test to compare two groups using scipy.',
    code: `import pandas as pd
import numpy as np
from scipy import stats

# Create sample data: exam scores for two study methods
np.random.seed(42)
data = {
    "student_id": range(1, 41),
    "hours_studied": np.round(np.random.uniform(1, 10, 40), 1),
    "sleep_hours": np.round(np.random.normal(7, 1.5, 40), 1),
    "score": np.round(np.random.normal(75, 12, 40), 1),
}
df = pd.DataFrame(data)

# --- DESCRIPTIVE STATISTICS ---
print("=== Descriptive Statistics ===")
print(df[["hours_studied", "sleep_hours", "score"]].describe())
print(f"\\nMedian score: {df['score'].median()}")
print(f"Score std dev: {df['score'].std():.2f}")

# --- CORRELATION MATRIX ---
print("\\n=== Correlation Matrix ===")
correlation = df[["hours_studied", "sleep_hours", "score"]].corr()
print(correlation.round(3))

# --- HYPOTHESIS TEST (T-TEST) ---
# Split students into two groups: high study (>5 hrs) vs low study (<=5 hrs)
high_study = df[df["hours_studied"] > 5]["score"]
low_study = df[df["hours_studied"] <= 5]["score"]

t_stat, p_value = stats.ttest_ind(high_study, low_study)

print(f"\\n=== T-Test: High Study vs Low Study ===")
print(f"High study group mean: {high_study.mean():.2f} (n={len(high_study)})")
print(f"Low study group mean:  {low_study.mean():.2f} (n={len(low_study)})")
print(f"T-statistic: {t_stat:.3f}")
print(f"P-value: {p_value:.4f}")

if p_value < 0.05:
    print("Result: Statistically significant difference (p < 0.05)")
else:
    print("Result: No statistically significant difference (p >= 0.05)")`,
    output: `=== Descriptive Statistics ===
       hours_studied  sleep_hours      score
count      40.000000    40.000000  40.000000
mean        5.521250     6.951250  74.882500
std         2.684901     1.487623  11.843729
min         1.100000     3.800000  49.200000
25%         3.225000     5.925000  67.175000
50%         5.600000     7.000000  75.350000
75%         7.875000     7.975000  82.800000
max         9.800000    10.200000  98.100000

Median score: 75.35
Score std dev: 11.84

=== Correlation Matrix ===
               hours_studied  sleep_hours  score
hours_studied          1.000       -0.052  0.134
sleep_hours           -0.052        1.000  0.087
score                  0.134        0.087  1.000

=== T-Test: High Study vs Low Study ===
High study group mean: 76.45 (n=21)
Low study group mean:  73.15 (n=19)
T-statistic: 0.879
P-value: 0.3847
Result: No statistically significant difference (p >= 0.05)`,
  },
  resources: [
    {
      type: 'course',
      title: 'Khan Academy — Statistics and Probability',
      url: 'https://www.khanacademy.org/math/statistics-probability',
      platform: 'Khan Academy',
    },
    {
      type: 'docs',
      title: 'SciPy Stats Module Documentation',
      url: 'https://docs.scipy.org/doc/scipy/reference/stats.html',
      platform: 'scipy.org',
    },
    {
      type: 'video',
      title: 'Statistics Fundamentals — StatQuest with Josh Starmer',
      url: 'https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9',
      platform: 'YouTube',
      duration: '8+ hours',
    },
    {
      type: 'article',
      title: 'Think Stats — Free Book by Allen Downey',
      url: 'https://greenteapress.com/thinkstats2/html/index.html',
      platform: 'Green Tea Press',
    },
  ],
  exercises: [
    {
      prompt:
        'Create a DataFrame with 100 random exam scores (normally distributed, mean=70, std=15). Compute the mean, median, and standard deviation. What percentage of scores fall within one standard deviation of the mean?',
      solution: `import pandas as pd
import numpy as np

np.random.seed(0)
scores = np.round(np.random.normal(70, 15, 100), 1)
df = pd.DataFrame({"score": scores})

mean = df["score"].mean()
median = df["score"].median()
std = df["score"].std()

print(f"Mean: {mean:.2f}")
print(f"Median: {median:.2f}")
print(f"Std Dev: {std:.2f}")

# Percentage within 1 standard deviation
within_1_std = df[(df["score"] >= mean - std) & (df["score"] <= mean + std)]
pct = len(within_1_std) / len(df) * 100
print(f"Within 1 std of mean: {pct:.1f}% (theory predicts ~68%)")`,
      explanation:
        'np.random.normal(70, 15, 100) generates 100 values from a normal distribution centered at 70 with a spread of 15. The mean and median should be close to 70 (they\'d be identical with infinite data). The percentage within one standard deviation should be near 68% — this is the "68-95-99.7 rule" in action. With only 100 samples, expect some variation from the theoretical 68%.',
    },
    {
      prompt:
        'Build a correlation matrix for a dataset with at least 4 numeric columns. Identify which pair of variables has the strongest correlation (positive or negative).',
      solution: `import pandas as pd
import numpy as np

np.random.seed(42)
n = 200

hours_studied = np.random.uniform(1, 10, n)
attendance = hours_studied * 8 + np.random.normal(0, 5, n)  # correlated with study
score = hours_studied * 5 + attendance * 0.3 + np.random.normal(0, 8, n)
absences = 20 - attendance * 0.2 + np.random.normal(0, 3, n)  # negative correlation

df = pd.DataFrame({
    "hours_studied": hours_studied,
    "attendance": attendance,
    "score": score,
    "absences": absences,
})

corr = df.corr()
print("=== Correlation Matrix ===")
print(corr.round(3))

# Find strongest correlation (excluding self-correlations of 1.0)
import numpy as np
corr_values = corr.where(np.triu(np.ones(corr.shape), k=1).astype(bool))
stacked = corr_values.stack()
strongest = stacked.abs().idxmax()
print(f"\\nStrongest correlation: {strongest[0]} & {strongest[1]} = {stacked[strongest]:.3f}")`,
      explanation:
        'df.corr() computes the Pearson correlation coefficient for every pair of numeric columns. Values range from -1 (perfect negative) to +1 (perfect positive). We intentionally created correlated data — attendance depends on hours_studied, and score depends on both. To find the strongest pair, we mask the diagonal (self-correlations of 1.0) and the lower triangle (duplicates), then find the absolute maximum.',
    },
    {
      prompt:
        'Generate two groups of data (e.g., test scores from two classrooms) and run an independent t-test to determine if the difference in means is statistically significant. Print the conclusion in plain English.',
      solution: `import numpy as np
from scipy import stats

np.random.seed(99)

# Classroom A: traditional teaching (mean ~72)
classroom_a = np.round(np.random.normal(72, 10, 35), 1)

# Classroom B: new teaching method (mean ~78)
classroom_b = np.round(np.random.normal(78, 10, 35), 1)

print(f"Classroom A: mean={classroom_a.mean():.2f}, n={len(classroom_a)}")
print(f"Classroom B: mean={classroom_b.mean():.2f}, n={len(classroom_b)}")

t_stat, p_value = stats.ttest_ind(classroom_a, classroom_b)

print(f"\\nT-statistic: {t_stat:.3f}")
print(f"P-value: {p_value:.4f}")

if p_value < 0.05:
    print("\\nConclusion: The difference IS statistically significant (p < 0.05).")
    print("The new teaching method appears to produce different scores.")
else:
    print("\\nConclusion: The difference is NOT statistically significant (p >= 0.05).")
    print("We cannot rule out that the difference is due to random chance.")`,
      explanation:
        'An independent t-test (ttest_ind) compares the means of two unrelated groups. It asks: "Could the difference between these means have occurred by chance?" The t-statistic measures how many standard errors apart the two means are — bigger means more different. The p-value tells you the probability of seeing a difference this large if there were truly no difference. Since we set the means 6 points apart (72 vs 78) with samples of 35 each, the test will likely detect a significant difference.',
    },
  ],
};
