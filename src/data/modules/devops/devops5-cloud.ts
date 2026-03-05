import { Module } from '../../types';

export const devopsModule5: Module = {
  id: "devops-5",
  phase: "ENTERPRISE",
  title: "Cloud Deployment",
  icon: "☁️",
  difficulty: "Advanced",
  estimatedTime: "8-10 hours",
  summary:
    "Deploy your Python applications to cloud platforms. Learn the fundamentals of cloud infrastructure and how to get your app running on AWS, Azure, or Railway.",
  deepExplanation: `Cloud platforms let you rent computing power instead of buying servers. The three major providers (AWS, Azure, GCP) can be overwhelming, so we'll focus on practical deployment. For beginners, platforms like Railway, Render, and Fly.io offer simpler workflows: connect your GitHub repo and they handle the rest. For more control, AWS Elastic Beanstalk or Azure App Service provides managed deployment.

Understanding environment variables is critical for cloud deployment. Hardcoding database passwords, API keys, or configuration values in your source code is a security risk and makes your app inflexible. Instead, you read these values from environment variables: \`os.getenv("DATABASE_URL")\`. Every cloud platform provides a way to set these variables securely, separate from your code.

Health check endpoints (\`/health\` or \`/ping\`) let the cloud platform monitor whether your app is running correctly. If the health check fails, the platform can automatically restart your container or route traffic elsewhere. This is a simple pattern — just a route that returns a 200 OK response — but it's essential for reliable deployments.

Logging in the cloud is different from local development. You can't just open a terminal and read print statements. Cloud platforms capture stdout/stderr output and provide log viewers. Use Python's built-in \`logging\` module instead of \`print()\` for structured, leveled output that cloud log systems can parse and filter.

Scaling means handling more users. Vertical scaling (bigger server) has limits. Horizontal scaling (more instances) is the cloud way — run 3, 10, or 100 copies of your app behind a load balancer. This requires your app to be stateless: don't store user sessions in memory; use a database or Redis instead.

On Windows, you manage cloud deployments through CLIs installed via \`pip\` or \`winget\` (e.g., \`py -m pip install awscli\`, \`winget install Railway.Railway\`), or through web dashboards. Push code with Git from Command Prompt or Git Bash, and the cloud platform handles the rest.`,
  keyTakeaways: [
    "Start with Railway or Render for simplicity — connect GitHub and deploy",
    "Use environment variables (os.getenv) for all configuration and secrets",
    "Add health check endpoints (/health) for platform monitoring",
    "Horizontal scaling means running multiple instances behind a load balancer",
    "Use Python's logging module instead of print() for cloud-compatible output"
  ],
  codeExample: {
    title: "Deploying a Flask App to Railway and AWS Elastic Beanstalk",
    description:
      "A production-ready Flask application with health checks, environment variables, and logging, plus deployment configurations for Railway and AWS EB — managed from Windows.",
    code: `# ============================================
# Project structure:
# C:\\Users\\YourName\\Projects\\cloud-deploy\\
#   app.py
#   requirements.txt
#   Procfile
#   Dockerfile
#   .ebextensions\\python.config
#   railway.json
# ============================================

# --- app.py ---
# import os
# import logging
# from flask import Flask, jsonify
#
# # Configure structured logging
# logging.basicConfig(
#     level=logging.INFO,
#     format="%(asctime)s [%(levelname)s] %(message)s"
# )
# logger = logging.getLogger(__name__)
#
# app = Flask(__name__)
#
# @app.route("/")
# def home():
#     logger.info("Home page accessed")
#     return jsonify({
#         "message": "Hello from the cloud!",
#         "version": os.getenv("APP_VERSION", "1.0.0"),
#         "environment": os.getenv("FLASK_ENV", "production")
#     })
#
# @app.route("/health")
# def health():
#     return jsonify({"status": "healthy"}), 200
#
# if __name__ == "__main__":
#     port = int(os.getenv("PORT", 5000))
#     app.run(host="0.0.0.0", port=port)

# --- requirements.txt ---
# flask==3.0.0
# gunicorn==21.2.0

# --- Procfile (for Railway/Render/Heroku-style platforms) ---
# web: gunicorn app:app --bind 0.0.0.0:$PORT

# --- railway.json (Railway configuration) ---
# {
#   "build": {
#     "builder": "NIXPACKS"
#   },
#   "deploy": {
#     "startCommand": "gunicorn app:app --bind 0.0.0.0:$PORT",
#     "healthcheckPath": "/health",
#     "restartPolicyType": "ON_FAILURE"
#   }
# }

# --- Dockerfile (for any Docker-based platform) ---
# FROM python:3.12-slim
# WORKDIR /app
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt
# COPY . .
# EXPOSE 5000
# CMD ["gunicorn", "app:app", "--bind", "0.0.0.0:5000"]

# --- .ebextensions/python.config (AWS Elastic Beanstalk) ---
# option_settings:
#   aws:elasticbeanstalk:container:python:
#     WSGIPath: app:app
#   aws:elasticbeanstalk:environment:proxy:staticfiles:
#     /static: static

# ============================================
# Deploy to Railway (simplest option)
# ============================================

# 1. Install Railway CLI on Windows
# Open PowerShell as Administrator:
# winget install Railway.Railway
# Or: npm install -g @railway/cli

# 2. Log in
railway login

# 3. Initialize project (from your project folder in Command Prompt)
cd C:\\Users\\YourName\\Projects\\cloud-deploy
railway init

# 4. Set environment variables
railway variables set APP_VERSION=1.0.0
railway variables set FLASK_ENV=production

# 5. Deploy
railway up

# 6. Get your public URL
railway domain

# ============================================
# Deploy to AWS Elastic Beanstalk
# ============================================

# 1. Install AWS CLI on Windows
py -m pip install awscli
aws configure
# Enter your AWS Access Key, Secret Key, region (e.g., us-east-1)

# 2. Install EB CLI
py -m pip install awsebcli

# 3. Initialize EB project
cd C:\\Users\\YourName\\Projects\\cloud-deploy
eb init -p python-3.12 cloud-deploy-app --region us-east-1

# 4. Create environment and deploy
eb create production-env

# 5. Set environment variables
eb setenv APP_VERSION=1.0.0 FLASK_ENV=production

# 6. Open in browser
eb open

# 7. Check logs
eb logs

# 8. Update deployment after code changes
eb deploy`,
    output: `# Railway deployment:
C:\\Users\\YourName\\Projects\\cloud-deploy> railway up
Uploading...  100%
Building...
==> Installing dependencies from requirements.txt
==> Starting web process: gunicorn app:app --bind 0.0.0.0:$PORT

Deployment live at: https://cloud-deploy-production.up.railway.app

C:\\Users\\YourName\\Projects\\cloud-deploy> railway domain
https://cloud-deploy-production.up.railway.app

# Visiting the URL returns:
{
  "message": "Hello from the cloud!",
  "version": "1.0.0",
  "environment": "production"
}

# AWS EB deployment:
C:\\Users\\YourName\\Projects\\cloud-deploy> eb create production-env
Creating application version...
Environment details for: production-env
  Application name: cloud-deploy-app
  Region: us-east-1
  Platform: Python 3.12

2024-01-15 INFO: createEnvironment is starting.
2024-01-15 INFO: Successfully launched environment.

C:\\Users\\YourName\\Projects\\cloud-deploy> eb open
# Opens http://production-env.us-east-1.elasticbeanstalk.com in browser`
  },
  resources: [
    {
      type: "docs",
      title: "Railway Documentation — Deploy Python",
      url: "https://docs.railway.app/guides/python",
      platform: "Railway",
      duration: "30 minutes"
    },
    {
      type: "docs",
      title: "AWS Elastic Beanstalk — Python Guide",
      url: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/create-deploy-python-flask.html",
      platform: "AWS",
      duration: "1-2 hours"
    },
    {
      type: "video",
      title: "Deploy Python Apps to the Cloud — Full Course",
      url: "https://www.youtube.com/watch?v=QnNA7YdvCYA",
      platform: "YouTube (freeCodeCamp)",
      duration: "2 hours"
    },
    {
      type: "article",
      title: "The Twelve-Factor App — Best Practices for Cloud Deployment",
      url: "https://12factor.net/",
      platform: "12factor.net",
      duration: "1 hour"
    }
  ],
  exercises: [
    {
      prompt:
        "Create a Flask application with a /health endpoint and proper logging. Configure it to read PORT and APP_ENV from environment variables. Test it locally on Windows with different environment variable values.",
      solution: `# app.py:
# import os
# import logging
# from flask import Flask, jsonify
#
# logging.basicConfig(level=logging.INFO,
#                     format="%(asctime)s [%(levelname)s] %(message)s")
# logger = logging.getLogger(__name__)
#
# app = Flask(__name__)
#
# @app.route("/")
# def home():
#     logger.info("Home endpoint called")
#     return jsonify({"env": os.getenv("APP_ENV", "development")})
#
# @app.route("/health")
# def health():
#     logger.info("Health check passed")
#     return jsonify({"status": "healthy"}), 200
#
# if __name__ == "__main__":
#     port = int(os.getenv("PORT", 5000))
#     logger.info(f"Starting app on port {port}")
#     app.run(host="0.0.0.0", port=port)

# Test locally in Command Prompt:
set PORT=8080
set APP_ENV=staging
py app.py
# Visit http://localhost:8080 and http://localhost:8080/health

# In PowerShell:
$env:PORT = "8080"
$env:APP_ENV = "staging"
py app.py`,
      explanation:
        "Environment variables let you change app behavior without modifying code. In Command Prompt, 'set PORT=8080' sets a variable for the current session. The os.getenv function reads these values with a fallback default. The /health endpoint is a cloud standard — platforms ping it every few seconds and restart your app if it stops responding. Using the logging module instead of print() gives you timestamps and log levels that cloud platforms can filter."
    },
    {
      prompt:
        "Write a Procfile and railway.json for deploying a Flask + Gunicorn app to Railway. Include a health check endpoint and proper configuration for production.",
      solution: `# Procfile:
# web: gunicorn app:app --bind 0.0.0.0:$PORT --workers 4 --timeout 120

# railway.json:
# {
#   "build": {
#     "builder": "NIXPACKS"
#   },
#   "deploy": {
#     "startCommand": "gunicorn app:app --bind 0.0.0.0:$PORT --workers 4",
#     "healthcheckPath": "/health",
#     "healthcheckTimeout": 30,
#     "restartPolicyType": "ON_FAILURE",
#     "restartPolicyMaxRetries": 5
#   }
# }

# requirements.txt must include:
# flask==3.0.0
# gunicorn==21.2.0

# Deploy from Command Prompt:
cd C:\\Users\\YourName\\Projects\\my-flask-app
railway login
railway init
railway variables set FLASK_ENV=production
railway up`,
      explanation:
        "The Procfile tells the platform how to start your app. Gunicorn (Green Unicorn) is a production WSGI server — Flask's built-in server is for development only. The --workers 4 flag runs 4 worker processes to handle concurrent requests. railway.json provides Railway-specific configuration: the health check path lets Railway verify your app is running, and the restart policy automatically recovers from crashes."
    },
    {
      prompt:
        "Set up an AWS Elastic Beanstalk deployment for a Python app. Create the .ebextensions configuration, deploy the app, set environment variables, and check the logs — all from Windows Command Prompt.",
      solution: `# 1. Install tools in a venv
cd C:\\Users\\YourName\\Projects\\eb-demo
py -m venv .venv
.venv\\Scripts\\activate
py -m pip install flask gunicorn awscli awsebcli

# 2. Create .ebextensions\\01_python.config:
# option_settings:
#   aws:elasticbeanstalk:container:python:
#     WSGIPath: app:app
#   aws:elasticbeanstalk:environment:process:default:
#     HealthCheckPath: /health
#     MatcherHTTPCode: 200

# 3. Create .ebignore (like .gitignore for EB):
# .venv/
# __pycache__/
# *.pyc
# .git/

# 4. Initialize and deploy
aws configure
# Enter access key, secret key, region

eb init -p python-3.12 eb-demo-app --region us-east-1
eb create production --single
# --single creates a single instance (cheaper for testing)

# 5. Set environment variables
eb setenv APP_ENV=production SECRET_KEY=your-secret-key

# 6. Check deployment status
eb status

# 7. View logs
eb logs

# 8. SSH into the instance (if needed)
eb ssh

# 9. After code changes, redeploy:
eb deploy

# 10. Clean up (to avoid charges):
eb terminate production`,
      explanation:
        "AWS Elastic Beanstalk manages the underlying EC2 instances, load balancers, and auto-scaling for you. The .ebextensions folder contains configuration files that customize the environment. WSGIPath tells EB how to find your Flask app. The --single flag creates a single instance without a load balancer, ideal for testing and keeping costs down. Always run 'eb terminate' when done experimenting to avoid unexpected AWS charges."
    }
  ]
};
