import { Module } from '../../types';

export const devopsModule4: Module = {
  id: "devops-4",
  phase: "ADVANCED",
  title: "CI/CD Pipelines",
  icon: "🔄",
  difficulty: "Advanced",
  estimatedTime: "6-8 hours",
  summary:
    "Continuous Integration and Continuous Deployment automate testing and deploying your code every time you push changes. GitHub Actions makes this free and built into GitHub.",
  deepExplanation: `Without CI/CD, deploying looks like: manually run tests, manually build, manually upload to server, pray nothing breaks. CI/CD automates the entire pipeline. Continuous Integration means every push triggers automated tests — broken code is caught before it reaches production. Continuous Deployment means passing code is automatically deployed.

GitHub Actions defines workflows in YAML files inside \`.github/workflows/\`. A workflow has triggers (on push, on pull_request), jobs (test, build, deploy), and steps (individual commands). Each job runs on a virtual machine — you choose the OS with \`runs-on: ubuntu-latest\` (or \`windows-latest\` if needed).

Here's how it works in practice: you push code to GitHub, GitHub detects the workflow file, spins up a fresh virtual machine, checks out your code, installs Python and dependencies, runs your tests, and reports the results. If anything fails, you get a notification and a red X on your commit. If everything passes, you see a green checkmark.

On Windows, you write and test your code locally using Command Prompt or PowerShell. When you push with Git (from Git Bash, CMD, or PowerShell), the CI pipeline runs on GitHub's servers. You can also run tests locally before pushing using \`py -m pytest\` to catch issues early.

A typical Python CI pipeline includes: installing dependencies from requirements.txt, running tests with pytest, checking code style with flake8 or ruff, and optionally checking type hints with mypy. You can define a matrix strategy to test across multiple Python versions (3.10, 3.11, 3.12) automatically.

GitHub Actions is free for public repositories and offers 2,000 minutes/month for private repos on the free plan. Workflow files are version-controlled alongside your code, so your CI/CD configuration evolves with your project.`,
  keyTakeaways: [
    ".github/workflows/ contains YAML pipeline definitions",
    "Triggers include push, pull_request, schedule, and manual dispatch",
    "pytest automates test execution in the pipeline",
    "Matrix strategy tests across multiple Python versions simultaneously",
    "GitHub Actions is free for public repos with generous limits for private repos"
  ],
  codeExample: {
    title: "Complete GitHub Actions CI Pipeline for Python",
    description:
      "A production-ready GitHub Actions workflow that installs dependencies, runs pytest, lints with flake8, and tests across multiple Python versions.",
    code: `# ============================================
# File: .github/workflows/ci.yml
# ============================================
# name: Python CI
#
# on:
#   push:
#     branches: [main]
#   pull_request:
#     branches: [main]
#
# jobs:
#   test:
#     runs-on: ubuntu-latest
#     strategy:
#       matrix:
#         python-version: ["3.10", "3.11", "3.12"]
#
#     steps:
#       - name: Checkout code
#         uses: actions/checkout@v4
#
#       - name: Set up Python \${{ matrix.python-version }}
#         uses: actions/setup-python@v5
#         with:
#           python-version: \${{ matrix.python-version }}
#
#       - name: Install dependencies
#         run: |
#           python -m pip install --upgrade pip
#           pip install -r requirements.txt
#           pip install pytest flake8
#
#       - name: Lint with flake8
#         run: |
#           # Stop the build if there are syntax errors or undefined names
#           flake8 . --count --select=E9,F63,F7,F82 --show-source --statistics
#           # Warnings as non-blocking
#           flake8 . --count --exit-zero --max-line-length=120 --statistics
#
#       - name: Run tests with pytest
#         run: |
#           pytest -v --tb=short

# ============================================
# Project setup on Windows (local development)
# ============================================

# Create project structure
mkdir C:\\Users\\YourName\\Projects\\ci-demo
cd C:\\Users\\YourName\\Projects\\ci-demo

# Create virtual environment
py -m venv .venv
.venv\\Scripts\\activate

# Install development dependencies
py -m pip install flask pytest flake8

# Freeze requirements
py -m pip freeze > requirements.txt

# --- app.py ---
# from flask import Flask, jsonify
#
# app = Flask(__name__)
#
# @app.route("/")
# def home():
#     return jsonify({"message": "Hello, CI/CD!"})
#
# def add(a, b):
#     return a + b
#
# def multiply(a, b):
#     return a * b

# --- tests/test_app.py ---
# from app import add, multiply
#
# def test_add():
#     assert add(2, 3) == 5
#     assert add(-1, 1) == 0
#     assert add(0, 0) == 0
#
# def test_multiply():
#     assert multiply(2, 3) == 6
#     assert multiply(-1, 5) == -5
#     assert multiply(0, 100) == 0

# Run tests locally before pushing (Windows Command Prompt)
py -m pytest -v

# Create the workflow directory and file
mkdir .github\\workflows

# (Create ci.yml with the YAML content above)

# Push to GitHub
git init
git add .
git commit -m "Add CI pipeline with pytest and flake8"
git remote add origin https://github.com/yourusername/ci-demo.git
git branch -M main
git push -u origin main

# Check the Actions tab on GitHub to see your pipeline run!`,
    output: `# Local test output (Windows):
(.venv) C:\\Users\\YourName\\Projects\\ci-demo> py -m pytest -v
========================= test session starts =========================
platform win32 -- Python 3.12.1, pytest-7.4.3
collected 2 items

tests/test_app.py::test_add PASSED                              [ 50%]
tests/test_app.py::test_multiply PASSED                          [100%]

========================= 2 passed in 0.03s ==========================

# GitHub Actions output (on push):
Run pytest -v --tb=short
========================= test session starts =========================
platform linux -- Python 3.12.1, pytest-7.4.3
collected 2 items

tests/test_app.py::test_add PASSED                              [ 50%]
tests/test_app.py::test_multiply PASSED                          [100%]

========================= 2 passed in 0.05s ==========================

# Matrix results:
  Python 3.10 ✓ All tests passed
  Python 3.11 ✓ All tests passed
  Python 3.12 ✓ All tests passed`
  },
  resources: [
    {
      type: "docs",
      title: "GitHub Actions Documentation",
      url: "https://docs.github.com/en/actions",
      platform: "GitHub",
      duration: "2-3 hours"
    },
    {
      type: "video",
      title: "GitHub Actions Tutorial — From Zero to Hero",
      url: "https://www.youtube.com/watch?v=R8_veQiYBjI",
      platform: "YouTube (TechWorld with Nana)",
      duration: "1.5 hours"
    },
    {
      type: "article",
      title: "Python Testing with pytest — Getting Started",
      url: "https://realpython.com/pytest-python-testing/",
      platform: "Real Python",
      duration: "1 hour"
    },
    {
      type: "docs",
      title: "GitHub Actions Starter Workflows for Python",
      url: "https://github.com/actions/starter-workflows/blob/main/ci/python-app.yml",
      platform: "GitHub",
      duration: "15 minutes"
    }
  ],
  exercises: [
    {
      prompt:
        "Create a Python project with at least 3 test functions using pytest. Run them locally on Windows, then write a GitHub Actions workflow that runs these tests on every push to main.",
      solution: `# Project structure:
# C:\\Users\\YourName\\Projects\\ci-exercise\\
#   calculator.py
#   tests\\test_calculator.py
#   requirements.txt
#   .github\\workflows\\ci.yml

# calculator.py:
# def add(a, b):
#     return a + b
#
# def subtract(a, b):
#     return a - b
#
# def divide(a, b):
#     if b == 0:
#         raise ValueError("Cannot divide by zero")
#     return a / b

# tests/test_calculator.py:
# import pytest
# from calculator import add, subtract, divide
#
# def test_add():
#     assert add(10, 5) == 15
#
# def test_subtract():
#     assert subtract(10, 5) == 5
#
# def test_divide():
#     assert divide(10, 2) == 5.0
#
# def test_divide_by_zero():
#     with pytest.raises(ValueError):
#         divide(10, 0)

# Run locally:
py -m pytest -v

# .github/workflows/ci.yml:
# name: Run Tests
# on:
#   push:
#     branches: [main]
# jobs:
#   test:
#     runs-on: ubuntu-latest
#     steps:
#       - uses: actions/checkout@v4
#       - uses: actions/setup-python@v5
#         with:
#           python-version: "3.12"
#       - run: pip install pytest
#       - run: pytest -v`,
      explanation:
        "This exercise covers the full loop: write code, write tests, test locally, automate with CI. The test_divide_by_zero test demonstrates testing for expected exceptions with pytest.raises. Running tests locally first (py -m pytest) catches issues before pushing, and the CI pipeline serves as a safety net."
    },
    {
      prompt:
        "Add a flake8 linting step to your CI pipeline that fails the build on syntax errors but only warns on style issues. Configure it with a setup.cfg file.",
      solution: `# setup.cfg:
# [flake8]
# max-line-length = 120
# exclude = .venv,__pycache__,.git
# ignore = E203,W503

# Update .github/workflows/ci.yml to add a lint job:
# name: Python CI
# on:
#   push:
#     branches: [main]
#   pull_request:
#     branches: [main]
# jobs:
#   lint:
#     runs-on: ubuntu-latest
#     steps:
#       - uses: actions/checkout@v4
#       - uses: actions/setup-python@v5
#         with:
#           python-version: "3.12"
#       - run: pip install flake8
#       - name: Critical errors (fail build)
#         run: flake8 . --count --select=E9,F63,F7,F82 --show-source
#       - name: Style warnings (non-blocking)
#         run: flake8 . --count --exit-zero --statistics
#   test:
#     runs-on: ubuntu-latest
#     steps:
#       - uses: actions/checkout@v4
#       - uses: actions/setup-python@v5
#         with:
#           python-version: "3.12"
#       - run: pip install pytest
#       - run: pytest -v

# Test locally on Windows:
py -m pip install flake8
py -m flake8 . --statistics`,
      explanation:
        "Separating critical errors (E9, F63, F7, F82 — syntax errors and undefined names) from style warnings is a best practice. Critical errors break your code and should fail the build. Style issues (line length, whitespace) are worth knowing but shouldn't block deployment. setup.cfg centralizes flake8 configuration so local and CI runs use the same rules."
    },
    {
      prompt:
        "Create a GitHub Actions workflow that uses a matrix strategy to test your Python project on Python 3.10, 3.11, and 3.12 on both Ubuntu and Windows runners.",
      solution: `# .github/workflows/matrix-ci.yml:
# name: Cross-Platform CI
# on:
#   push:
#     branches: [main]
#   pull_request:
#     branches: [main]
# jobs:
#   test:
#     runs-on: \${{ matrix.os }}
#     strategy:
#       matrix:
#         os: [ubuntu-latest, windows-latest]
#         python-version: ["3.10", "3.11", "3.12"]
#       fail-fast: false
#     steps:
#       - uses: actions/checkout@v4
#       - name: Set up Python \${{ matrix.python-version }}
#         uses: actions/setup-python@v5
#         with:
#           python-version: \${{ matrix.python-version }}
#       - name: Install dependencies
#         run: |
#           python -m pip install --upgrade pip
#           pip install -r requirements.txt
#           pip install pytest
#       - name: Run tests
#         run: pytest -v --tb=short

# This creates 6 jobs: 2 OS x 3 Python versions
# All run in parallel for fast feedback`,
      explanation:
        "Matrix strategies multiply your test coverage with minimal configuration. This workflow creates 6 parallel jobs (2 operating systems times 3 Python versions). The 'fail-fast: false' setting ensures all combinations run even if one fails — useful for seeing the full picture. Testing on Windows alongside Linux catches platform-specific bugs like path separator differences (backslash vs forward slash)."
    }
  ]
};
