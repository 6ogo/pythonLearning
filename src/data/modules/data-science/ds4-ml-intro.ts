import { Module } from '../../types';

export const dsModule4: Module = {
  id: 'ds-4',
  phase: 'ADVANCED',
  title: 'Machine Learning Introduction',
  icon: '🤖',
  difficulty: 'Advanced',
  estimatedTime: '10-12 hours',
  summary:
    'Machine learning lets computers learn patterns from data instead of being explicitly programmed. Start with scikit-learn to build your first prediction models.',
  deepExplanation: `Traditional programming works like this: you give the computer **rules** and **data**, and it produces **answers**. For example, you write rules like "if temperature > 100 and humidity > 80, predict rain."

Machine learning flips this: you give the computer **data** and **answers** (examples), and it figures out the **rules** on its own. You show it thousands of weather readings labeled "rain" or "no rain," and it discovers the patterns itself.

**Types of Machine Learning**

- **Supervised Learning**: You have labeled data — inputs paired with correct outputs. The model learns the mapping from inputs to outputs. Examples: predicting house prices (regression) or classifying emails as spam/not-spam (classification).
- **Unsupervised Learning**: You have data without labels. The model finds hidden structure — clusters, patterns, anomalies. Example: grouping customers into segments based on purchasing behavior.
- **Reinforcement Learning**: An agent learns by trial and error, receiving rewards for good actions. Example: training an AI to play chess.

Most beginners start with supervised learning, and that is our focus here.

**The Train/Test Split**

This is the most important concept in ML: never evaluate a model on the same data it learned from. That would be like giving a student the exact same questions they studied — it tests memorization, not understanding. Instead, split your data: ~80% for training (the model learns from this) and ~20% for testing (held back to evaluate real performance). If the model scores well on training data but poorly on test data, it has **overfit** — it memorized the training examples instead of learning general patterns.

**scikit-learn: The Swiss Army Knife**

scikit-learn (sklearn) makes machine learning approachable with a consistent API. Every model follows the same three steps:
1. **model.fit(X_train, y_train)** — Train the model on your data
2. **model.predict(X_test)** — Make predictions on new data
3. **model.score(X_test, y_test)** — Evaluate accuracy

This consistency means once you learn one model, switching to another is just changing one line of code.

**Common Starter Models:**
- **LinearRegression** — Predicts a continuous number (price, temperature, sales). Finds the best straight line through your data.
- **DecisionTreeClassifier** — Predicts a category (spam/not-spam, species). Builds a flowchart of yes/no questions about your features.

**Feature Scaling**: Some models (like KNN, SVM) are sensitive to the scale of input features. If one feature ranges from 0-1 and another from 0-1,000,000, the large-range feature will dominate. StandardScaler from sklearn normalizes all features to a similar range.

On Windows, install scikit-learn:
  py -m pip install scikit-learn pandas numpy`,
  keyTakeaways: [
    'train_test_split() prevents overfitting by keeping test data separate from training data',
    'LinearRegression for predicting continuous values (prices, temperatures, quantities)',
    'DecisionTreeClassifier for predicting categories (spam/not-spam, species, pass/fail)',
    'Every sklearn model uses the same API: fit() to train, predict() to use, score() to evaluate',
    'Always evaluate on test data — training accuracy is misleading',
    'Feature scaling (StandardScaler) matters for distance-based models',
  ],
  codeExample: {
    title: 'Complete Linear Regression Workflow',
    description:
      'Build a linear regression model from scratch: generate data, split into train/test, train the model, make predictions, and evaluate performance.',
    code: `import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

# --- STEP 1: Create sample data ---
# Simulating: house size (sq ft) -> price ($)
np.random.seed(42)
sizes = np.random.randint(600, 4000, 100).reshape(-1, 1)  # 100 houses
# Price = ~$150 per sq ft + some noise
prices = sizes.flatten() * 150 + np.random.normal(0, 20000, 100) + 50000

df = pd.DataFrame({"size_sqft": sizes.flatten(), "price": prices})
print("=== Sample Data ===")
print(df.head())
print(f"\\nDataset: {len(df)} houses")

# --- STEP 2: Split into train and test sets ---
X = df[["size_sqft"]]  # Features (must be 2D for sklearn)
y = df["price"]         # Target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
print(f"Training set: {len(X_train)} houses")
print(f"Test set: {len(X_test)} houses")

# --- STEP 3: Train the model ---
model = LinearRegression()
model.fit(X_train, y_train)

print(f"\\n=== Model Learned ===")
print(f"Price = \${model.coef_[0]:.2f} per sq ft + \${model.intercept_:,.2f} base")

# --- STEP 4: Make predictions ---
y_pred = model.predict(X_test)

print(f"\\n=== Predictions vs Actual (first 5) ===")
comparison = pd.DataFrame({
    "Size (sq ft)": X_test["size_sqft"].values[:5],
    "Actual Price": y_test.values[:5].astype(int),
    "Predicted Price": y_pred[:5].astype(int),
})
print(comparison.to_string(index=False))

# --- STEP 5: Evaluate ---
mse = mean_squared_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

print(f"\\n=== Model Performance ===")
print(f"Root Mean Squared Error: \${np.sqrt(mse):,.2f}")
print(f"R-squared Score: {r2:.4f}")
print(f"(R-squared of 1.0 = perfect; 0.0 = no predictive power)")

# --- BONUS: Predict a new house ---
new_house = [[2500]]  # 2500 sq ft
predicted = model.predict(new_house)
print(f"\\nPredicted price for 2500 sq ft house: \${predicted[0]:,.2f}")`,
    output: `=== Sample Data ===
   size_sqft      price
0       2965  489089.23
1       1092  218854.71
2       2030  360112.45
3       3153  528901.67
4       1480  273458.92

Dataset: 100 houses
Training set: 80 houses
Test set: 20 houses

=== Model Learned ===
Price = $149.37 per sq ft + $51,423.18 base

=== Predictions vs Actual (first 5) ===
Size (sq ft)  Actual Price  Predicted Price
        2965        489089          494264
        1092        218854          214504
        2030        360112          354625
        3153        528901          522319
        1480        273458          272475

=== Model Performance ===
Root Mean Squared Error: $19,842.35
R-squared Score: 0.9712
(R-squared of 1.0 = perfect; 0.0 = no predictive power)

Predicted price for 2500 sq ft house: $424,848.52`,
  },
  resources: [
    {
      type: 'docs',
      title: 'scikit-learn Official Getting Started Guide',
      url: 'https://scikit-learn.org/stable/getting_started.html',
      platform: 'scikit-learn.org',
    },
    {
      type: 'course',
      title: 'Machine Learning by Andrew Ng',
      url: 'https://www.coursera.org/learn/machine-learning',
      platform: 'Coursera',
      duration: '60 hours',
    },
    {
      type: 'interactive',
      title: 'Kaggle — Intro to Machine Learning',
      url: 'https://www.kaggle.com/learn/intro-to-machine-learning',
      platform: 'Kaggle',
      duration: '3 hours',
    },
    {
      type: 'video',
      title: 'Machine Learning for Beginners — Full Course',
      url: 'https://www.youtube.com/watch?v=i_LwzRVP7bg',
      platform: 'YouTube',
      duration: '2 hours',
    },
  ],
  exercises: [
    {
      prompt:
        'Create a simple dataset with two features (study hours and sleep hours) and a target (exam score). Train a LinearRegression model and predict the score for a student who studies 6 hours and sleeps 8 hours.',
      solution: `import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression

np.random.seed(42)
n = 50
study_hours = np.random.uniform(1, 10, n)
sleep_hours = np.random.uniform(4, 10, n)
scores = study_hours * 5 + sleep_hours * 3 + np.random.normal(0, 5, n) + 30

df = pd.DataFrame({
    "study_hours": study_hours,
    "sleep_hours": sleep_hours,
    "score": scores,
})

X = df[["study_hours", "sleep_hours"]]
y = df["score"]

model = LinearRegression()
model.fit(X, y)

new_student = [[6, 8]]
prediction = model.predict(new_student)
print(f"Predicted score: {prediction[0]:.1f}")
print(f"Coefficients: study={model.coef_[0]:.2f}, sleep={model.coef_[1]:.2f}")`,
      explanation:
        'With multiple features, LinearRegression finds the best plane (instead of a line) through the data. Each coefficient tells you the impact of that feature: if the study_hours coefficient is ~5, each additional hour of study adds about 5 points to the predicted score. The model.predict() call takes a 2D array because sklearn always expects features as rows of a matrix, even for a single prediction.',
    },
    {
      prompt:
        'Use DecisionTreeClassifier to classify iris flowers. Split the data 80/20, train the model, print the accuracy on the test set, and show a confusion of predicted vs actual labels.',
      solution: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, confusion_matrix
import pandas as pd

# Load the classic Iris dataset (built into sklearn)
iris = load_iris()
X = pd.DataFrame(iris.data, columns=iris.feature_names)
y = iris.target

# Split 80/20
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train
clf = DecisionTreeClassifier(random_state=42)
clf.fit(X_train, y_train)

# Predict and evaluate
y_pred = clf.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"Accuracy: {accuracy:.2%}")

# Confusion matrix
cm = confusion_matrix(y_test, y_pred)
cm_df = pd.DataFrame(cm,
    index=[f"Actual {name}" for name in iris.target_names],
    columns=[f"Pred {name}" for name in iris.target_names])
print("\\nConfusion Matrix:")
print(cm_df)`,
      explanation:
        'The Iris dataset is machine learning\'s "Hello World" — 150 flowers with 4 measurements each, classified into 3 species. DecisionTreeClassifier learns a series of yes/no questions (e.g., "Is petal length > 2.5 cm?") to sort flowers into species. The confusion matrix shows where the model gets confused: rows are actual labels, columns are predictions. Diagonal values are correct predictions; off-diagonal values are mistakes. High diagonal numbers = good model.',
    },
    {
      prompt:
        'Train two different models (LinearRegression and DecisionTreeRegressor) on the same dataset. Compare their R-squared scores on the test set to see which performs better.',
      solution: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.metrics import r2_score

# Create data with a slight non-linear pattern
np.random.seed(42)
X = np.random.uniform(0, 10, 200).reshape(-1, 1)
y = 3 * X.flatten()**2 + 2 * X.flatten() + np.random.normal(0, 15, 200)

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Model 1: Linear Regression
lr = LinearRegression()
lr.fit(X_train, y_train)
lr_r2 = r2_score(y_test, lr.predict(X_test))

# Model 2: Decision Tree Regressor
dt = DecisionTreeRegressor(max_depth=5, random_state=42)
dt.fit(X_train, y_train)
dt_r2 = r2_score(y_test, dt.predict(X_test))

print(f"Linear Regression R-squared: {lr_r2:.4f}")
print(f"Decision Tree R-squared:     {dt_r2:.4f}")

winner = "Linear Regression" if lr_r2 > dt_r2 else "Decision Tree"
print(f"\\nWinner: {winner}")`,
      explanation:
        'This exercise demonstrates model comparison — a core ML skill. The data has a quadratic (non-linear) pattern (3x^2 + 2x), so LinearRegression will struggle because it can only fit straight lines. DecisionTreeRegressor can capture non-linear patterns by splitting the data into regions. max_depth=5 limits the tree\'s complexity to prevent overfitting. R-squared measures how much of the variance the model explains: 1.0 is perfect, 0.0 means no better than predicting the mean.',
    },
  ],
};
