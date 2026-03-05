import { Module } from '../../types';

export const webModule5: Module = {
  id: "web-5",
  phase: "ENTERPRISE",
  title: "Deployment to Production",
  icon: "🚀",
  difficulty: "Advanced",
  estimatedTime: "6-8 hours",
  summary:
    "Ship your Flask app to the internet. Learn production servers, environment variables, and deployment to platforms like Render, Railway, or PythonAnywhere.",
  deepExplanation: `Flask's built-in server is for development only — it handles one request at a time and has no security hardening. Moving to production requires several changes:

1. Production WSGI Server: WSGI (Web Server Gateway Interface) is the standard for Python web servers. Gunicorn is the most popular, but it doesn't work on Windows. Waitress is the Windows-compatible alternative — it's pure Python, production-ready, and simple to use. Install with: py -m pip install waitress

2. Environment Variables: Secrets like database passwords, API keys, and Flask's secret key must never be in your source code. Store them in environment variables. On Windows, set them in Command Prompt with: set FLASK_SECRET_KEY=my-super-secret-key
Or in PowerShell: $env:FLASK_SECRET_KEY="my-super-secret-key"
The python-dotenv package lets you store them in a .env file locally.

3. Requirements File: A requirements.txt file lists every package your app needs with exact versions. Generate it with: py -m pip freeze > requirements.txt
Deployment platforms read this file to install your dependencies.

4. Deployment Platforms: Services like Render, Railway, and PythonAnywhere let you deploy Flask apps for free. Most connect to your GitHub repo and auto-deploy when you push. They provide HTTPS, custom domains, and basic monitoring.

5. Project Structure for Deployment:
  C:\\Projects\\myapp\\
      app.py              ← your Flask application
      requirements.txt    ← package list
      Procfile            ← tells platform how to run your app
      .env                ← local secrets (never commit this!)
      .gitignore          ← excludes .env and __pycache__`,
  keyTakeaways: [
    "Never use Flask's built-in development server in production",
    "Waitress is a production WSGI server that works on Windows (Gunicorn does not)",
    "Store secrets in environment variables — never hardcode them in source files",
    "requirements.txt lists all dependencies so deployment platforms can install them",
  ],
  codeExample: {
    title: "Production-Ready Flask App with Waitress",
    description:
      "A Flask application configured for production deployment with Waitress, environment variables, and proper project structure files.",
    code: `# app.py — Production-ready Flask application
import os
from flask import Flask, jsonify

app = Flask(__name__)

# Load secret key from environment variable
app.config["SECRET_KEY"] = os.environ.get("FLASK_SECRET_KEY", "dev-key-change-me")

# Use environment variable for debug mode
DEBUG = os.environ.get("FLASK_DEBUG", "false").lower() == "true"

@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to the API",
        "status": "running",
        "version": "1.0.0"
    })

@app.route("/health")
def health():
    """Health check endpoint for deployment platforms."""
    return jsonify({"status": "healthy"}), 200

if __name__ == "__main__":
    if DEBUG:
        # Development: use Flask's built-in server
        app.run(debug=True, port=5000)
    else:
        # Production: use Waitress
        from waitress import serve
        port = int(os.environ.get("PORT", 5000))
        print(f"Starting production server on port {port}...")
        serve(app, host="0.0.0.0", port=port)


# --- requirements.txt ---
# flask==3.1.0
# waitress==3.0.2
# python-dotenv==1.0.1


# --- Procfile (for Render / Railway) ---
# web: python app.py


# --- .env (local development only — do NOT commit) ---
# FLASK_SECRET_KEY=a1b2c3d4e5f6g7h8i9j0-change-this
# FLASK_DEBUG=true
# PORT=5000


# --- .gitignore ---
# .env
# __pycache__/
# *.pyc
# venv/`,
    output: `# Development (with FLASK_DEBUG=true):
C:\\Projects\\myapp> set FLASK_DEBUG=true
C:\\Projects\\myapp> py app.py
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000

# Production (with Waitress):
C:\\Projects\\myapp> set FLASK_DEBUG=false
C:\\Projects\\myapp> py app.py
Starting production server on port 5000...
Serving on http://0.0.0.0:5000

# Generate requirements.txt:
C:\\Projects\\myapp> py -m pip freeze > requirements.txt

# Deploy to Render:
# 1. Push code to GitHub
# 2. Go to render.com → New Web Service
# 3. Connect your GitHub repo
# 4. Set Build Command: pip install -r requirements.txt
# 5. Set Start Command: python app.py
# 6. Add environment variables in Render dashboard
# 7. Deploy — your app is live at https://your-app.onrender.com`,
  },
  resources: [
    {
      type: "docs",
      title: "Flask — Deploying to Production",
      url: "https://flask.palletsprojects.com/en/latest/deploying/",
      platform: "Pallets Projects",
    },
    {
      type: "docs",
      title: "Waitress Documentation",
      url: "https://docs.pylonsproject.org/projects/waitress/en/stable/",
      platform: "Pylons Project",
    },
    {
      type: "video",
      title: "Deploy Flask App to Render — Free Hosting",
      url: "https://www.youtube.com/watch?v=4SO8CnLXZ_8",
      platform: "YouTube",
      duration: "20 minutes",
    },
    {
      type: "article",
      title: "PythonAnywhere — Hosting Python Web Apps",
      url: "https://help.pythonanywhere.com/pages/Flask/",
      platform: "PythonAnywhere",
    },
  ],
  exercises: [
    {
      prompt:
        "Convert a basic Flask app to use Waitress as the production server. The app should check an environment variable called FLASK_ENV to decide whether to run in development mode (Flask dev server) or production mode (Waitress). Default to production if the variable is not set.",
      solution: `# Install Waitress first:
# py -m pip install waitress

import os
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    env = os.environ.get("FLASK_ENV", "production")
    return jsonify({"message": "Hello!", "environment": env})

if __name__ == "__main__":
    env = os.environ.get("FLASK_ENV", "production")

    if env == "development":
        print("Starting DEVELOPMENT server...")
        app.run(debug=True, port=5000)
    else:
        from waitress import serve
        port = int(os.environ.get("PORT", 5000))
        print(f"Starting PRODUCTION server on port {port}...")
        serve(app, host="0.0.0.0", port=port)

# Run in development:
#   Command Prompt: set FLASK_ENV=development && py app.py
#   PowerShell:     $env:FLASK_ENV="development"; py app.py

# Run in production:
#   Command Prompt: py app.py
#   (defaults to production since FLASK_ENV is not set)`,
      explanation:
        "Waitress replaces Flask's development server for production. It handles multiple concurrent requests, is more secure, and is pure Python so it works on Windows. The host='0.0.0.0' tells Waitress to accept connections from any network interface (not just localhost), which is required for deployment platforms. The PORT environment variable is set automatically by most hosting platforms.",
    },
    {
      prompt:
        "Create a requirements.txt file and a .gitignore file for a Flask project. Then write a Python script that reads configuration from environment variables with sensible defaults: FLASK_SECRET_KEY, DATABASE_URL, and PORT. Use python-dotenv to load from a .env file during development.",
      solution: `# 1. Generate requirements.txt:
#    py -m pip install flask waitress python-dotenv
#    py -m pip freeze > requirements.txt

# 2. .gitignore contents:
# .env
# __pycache__/
# *.pyc
# venv/
# *.db
# .vscode/

# 3. .env file (for local development):
# FLASK_SECRET_KEY=super-secret-dev-key-12345
# DATABASE_URL=sqlite:///local.db
# PORT=5000

# 4. config.py — configuration loader
import os
from dotenv import load_dotenv

# Load .env file if it exists (development only)
load_dotenv()

class Config:
    SECRET_KEY = os.environ.get("FLASK_SECRET_KEY", "fallback-change-me")
    DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///app.db")
    PORT = int(os.environ.get("PORT", 5000))

# 5. app.py — using the config
from flask import Flask, jsonify

app = Flask(__name__)
app.config.from_object(Config)

@app.route("/")
def home():
    return jsonify({"message": "Configured and running!"})

if __name__ == "__main__":
    from waitress import serve
    print(f"Database: {Config.DATABASE_URL}")
    print(f"Port: {Config.PORT}")
    serve(app, host="0.0.0.0", port=Config.PORT)

# On Windows Command Prompt:
#   py -m pip install python-dotenv
#   py app.py`,
      explanation:
        "python-dotenv reads the .env file and loads its values into environment variables. load_dotenv() does nothing if the file doesn't exist, so the same code works in production (where environment variables are set by the platform) and development (where they come from .env). The Config class centralizes all settings with defaults. Never commit .env to Git — the .gitignore file prevents this. On deployment platforms, you set environment variables through their dashboard.",
    },
    {
      prompt:
        "Write a step-by-step deployment script (as comments in Python) that prepares a Flask app for deployment to Render. Include creating the required files, setting up Git, and the Render configuration. Also write a /health endpoint that deployment platforms can use to check if your app is running.",
      solution: `import os
from flask import Flask, jsonify

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev")

@app.route("/")
def home():
    return jsonify({"message": "Live on the internet!"})

@app.route("/health")
def health():
    """Health check endpoint — deployment platforms ping this."""
    return jsonify({
        "status": "healthy",
        "version": "1.0.0",
        "checks": {
            "app": "running",
            "config": "loaded"
        }
    }), 200

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    debug = os.environ.get("FLASK_DEBUG", "false").lower() == "true"

    if debug:
        app.run(debug=True, port=port)
    else:
        from waitress import serve
        print(f"Production server starting on port {port}")
        serve(app, host="0.0.0.0", port=port)

# ============================================================
# DEPLOYMENT STEPS FOR RENDER (Windows Command Prompt)
# ============================================================
#
# Step 1: Make sure your app runs locally
#   py app.py
#   (visit http://localhost:5000/health to verify)
#
# Step 2: Create requirements.txt
#   py -m pip freeze > requirements.txt
#
# Step 3: Create a Procfile (no extension)
#   echo web: python app.py > Procfile
#
# Step 4: Create .gitignore
#   echo .env > .gitignore
#   echo __pycache__/ >> .gitignore
#   echo venv/ >> .gitignore
#
# Step 5: Initialize Git and push to GitHub
#   git init
#   git add .
#   git commit -m "Initial commit"
#   git branch -M main
#   git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
#   git push -u origin main
#
# Step 6: Deploy on Render
#   1. Go to https://render.com and sign in with GitHub
#   2. Click "New" then "Web Service"
#   3. Connect your GitHub repository
#   4. Configure:
#      - Name: my-flask-app
#      - Runtime: Python 3
#      - Build Command: pip install -r requirements.txt
#      - Start Command: python app.py
#   5. Add environment variables:
#      - SECRET_KEY = (generate a random string)
#      - FLASK_DEBUG = false
#   6. Click "Create Web Service"
#
# Step 7: Verify deployment
#   Visit https://my-flask-app.onrender.com/health
#   Should return: {"status": "healthy", ...}
#
# Step 8: Auto-deploy on push
#   Render auto-deploys when you push to main:
#   git add .
#   git commit -m "Update feature"
#   git push
#   (Render rebuilds and redeploys automatically)
# ============================================================`,
      explanation:
        "The /health endpoint is a standard practice — deployment platforms (Render, Railway, AWS) periodically call it to verify your app is running. If it stops responding, they restart it automatically. The Procfile tells the platform which command starts your app. requirements.txt ensures the exact same packages are installed in production as in development. Environment variables on Render are set through the web dashboard, keeping secrets out of your code and Git history.",
    },
  ],
};
