import { Module } from '../../types';

export const devopsModule3: Module = {
  id: "devops-3",
  phase: "ADVANCED",
  title: "Docker for Python Applications",
  icon: "🐳",
  difficulty: "Advanced",
  estimatedTime: "6-8 hours",
  summary:
    "Docker packages your Python application with all its dependencies into a container that runs identically everywhere — your laptop, a server, or the cloud.",
  deepExplanation: `"It works on my machine" is the most common debugging excuse. Docker eliminates it by packaging your code, Python version, libraries, and system dependencies into a standardized container. A Dockerfile is a recipe for building this container. A Docker image is the built result (like a snapshot). A container is a running instance of an image.

On Windows, install Docker Desktop from docker.com — it provides the Docker engine and a GUI for managing containers. Docker Desktop requires Windows 10/11 with WSL 2 (Windows Subsystem for Linux) or Hyper-V enabled. After installation, open Command Prompt or PowerShell and run \`docker --version\` to verify.

Think of it like shipping containers in global trade. Before standardized shipping containers, every port had different loading equipment and methods. Containers made it universal — any crane at any port can handle any container. Docker does the same for software: any machine with Docker installed can run any Docker container.

A Dockerfile starts with a base image (\`FROM python:3.12-slim\`), copies your code in (\`COPY . /app\`), installs dependencies (\`RUN pip install -r requirements.txt\`), and defines how to start your app (\`CMD ["python", "app.py"]\`). The \`slim\` variant of Python images is much smaller than the default — always prefer it unless you need system-level build tools.

Docker Compose handles multi-container applications. A typical web app needs at least a web server and a database — that's two containers. \`docker-compose.yml\` defines all your services, networks, and volumes in one file. Run \`docker-compose up\` and everything starts together, properly connected.

A \`.dockerignore\` file works like \`.gitignore\` — it prevents unnecessary files (like \`.venv/\`, \`.git/\`, \`__pycache__/\`) from being copied into the image, keeping it small and secure.`,
  keyTakeaways: [
    "A Dockerfile defines your container recipe — base image, dependencies, and startup command",
    "docker build creates an image from your Dockerfile",
    "docker run starts a container from an image",
    "docker-compose orchestrates multi-container applications like app + database",
    "Use .dockerignore to exclude unnecessary files and keep images small"
  ],
  codeExample: {
    title: "Dockerizing a Flask App with Docker Compose",
    description:
      "Building a Dockerfile for a Flask web application, running it, and using docker-compose to add a PostgreSQL database — all from Windows Command Prompt.",
    code: `# ============================================
# Project structure:
# C:\\Users\\YourName\\Projects\\flask-docker\\
#   app.py
#   requirements.txt
#   Dockerfile
#   docker-compose.yml
#   .dockerignore
# ============================================

# --- app.py ---
# from flask import Flask, jsonify
# import os
#
# app = Flask(__name__)
#
# @app.route("/")
# def home():
#     return jsonify({
#         "message": "Hello from Docker!",
#         "environment": os.getenv("FLASK_ENV", "production")
#     })
#
# @app.route("/health")
# def health():
#     return jsonify({"status": "healthy"})
#
# if __name__ == "__main__":
#     app.run(host="0.0.0.0", port=5000)

# --- requirements.txt ---
# flask==3.0.0
# gunicorn==21.2.0
# psycopg2-binary==2.9.9

# --- Dockerfile ---
# FROM python:3.12-slim
#
# WORKDIR /app
#
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt
#
# COPY . .
#
# EXPOSE 5000
#
# CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]

# --- .dockerignore ---
# .venv/
# __pycache__/
# *.pyc
# .git/
# .env
# *.md

# --- docker-compose.yml ---
# version: "3.9"
# services:
#   web:
#     build: .
#     ports:
#       - "5000:5000"
#     environment:
#       - FLASK_ENV=development
#       - DATABASE_URL=postgresql://user:password@db:5432/myapp
#     depends_on:
#       - db
#   db:
#     image: postgres:16-alpine
#     environment:
#       - POSTGRES_USER=user
#       - POSTGRES_PASSWORD=password
#       - POSTGRES_DB=myapp
#     volumes:
#       - pgdata:/var/lib/postgresql/data
#     ports:
#       - "5432:5432"
# volumes:
#   pgdata:

# --- Build and run from Command Prompt ---

# Build the Docker image
docker build -t flask-docker-app .

# Run a single container
docker run -d -p 5000:5000 --name my-flask-app flask-docker-app

# Check it's running
docker ps

# View logs
docker logs my-flask-app

# Stop and remove
docker stop my-flask-app
docker rm my-flask-app

# --- Or use Docker Compose for app + database ---
docker-compose up -d

# Check both services
docker-compose ps

# View logs for all services
docker-compose logs

# Shut everything down
docker-compose down`,
    output: `C:\\Users\\YourName\\Projects\\flask-docker> docker build -t flask-docker-app .
[+] Building 12.3s (10/10) FINISHED
 => [1/5] FROM python:3.12-slim
 => [2/5] WORKDIR /app
 => [3/5] COPY requirements.txt .
 => [4/5] RUN pip install --no-cache-dir -r requirements.txt
 => [5/5] COPY . .
 => exporting to image
 => => naming to docker.io/library/flask-docker-app

C:\\Users\\YourName\\Projects\\flask-docker> docker run -d -p 5000:5000 --name my-flask-app flask-docker-app
a3b4c5d6e7f8...

C:\\Users\\YourName\\Projects\\flask-docker> docker ps
CONTAINER ID   IMAGE              STATUS          PORTS                    NAMES
a3b4c5d6e7f8   flask-docker-app   Up 5 seconds    0.0.0.0:5000->5000/tcp   my-flask-app

C:\\Users\\YourName\\Projects\\flask-docker> docker-compose up -d
Creating network "flask-docker_default" with the default driver
Creating flask-docker_db_1  ... done
Creating flask-docker_web_1 ... done

C:\\Users\\YourName\\Projects\\flask-docker> docker-compose ps
        Name                      State           Ports
-----------------------------------------------------------
flask-docker_db_1       Up      0.0.0.0:5432->5432/tcp
flask-docker_web_1      Up      0.0.0.0:5000->5000/tcp`
  },
  resources: [
    {
      type: "docs",
      title: "Docker Official Getting Started Guide",
      url: "https://docs.docker.com/get-started/",
      platform: "Docker",
      duration: "2-3 hours"
    },
    {
      type: "video",
      title: "Docker Tutorial for Beginners — Full Course",
      url: "https://www.youtube.com/watch?v=fqMOX6JJhGo",
      platform: "YouTube (TechWorld with Nana)",
      duration: "3 hours"
    },
    {
      type: "article",
      title: "Dockerizing Python Applications",
      url: "https://realpython.com/docker-in-action-fitter-happier-more-productive/",
      platform: "Real Python",
      duration: "1 hour"
    },
    {
      type: "interactive",
      title: "Play with Docker — Online Sandbox",
      url: "https://labs.play-with-docker.com/",
      platform: "Play with Docker",
      duration: "Self-paced"
    }
  ],
  exercises: [
    {
      prompt:
        "Write a Dockerfile for a simple Python script that prints system information (Python version, OS, current time). Build the image and run it.",
      solution: `# Create info.py:
# import sys
# import platform
# from datetime import datetime
#
# print(f"Python version: {sys.version}")
# print(f"Platform: {platform.platform()}")
# print(f"Current time: {datetime.now()}")

# Create Dockerfile:
# FROM python:3.12-slim
# WORKDIR /app
# COPY info.py .
# CMD ["python", "info.py"]

# Build and run from Command Prompt:
docker build -t system-info .
docker run system-info`,
      explanation:
        "This is the simplest Docker workflow: Dockerfile, build, run. Notice that the platform output will say 'Linux' even though you're on Windows — the container runs a Linux environment inside Docker Desktop. This demonstrates Docker's isolation: your app runs in a consistent Linux environment regardless of the host OS."
    },
    {
      prompt:
        "Create a docker-compose.yml that runs a Flask API and a Redis cache. The Flask app should connect to Redis to store and retrieve a visit counter.",
      solution: `# docker-compose.yml:
# version: "3.9"
# services:
#   web:
#     build: .
#     ports:
#       - "5000:5000"
#     environment:
#       - REDIS_HOST=redis
#     depends_on:
#       - redis
#   redis:
#     image: redis:7-alpine
#     ports:
#       - "6379:6379"

# app.py:
# from flask import Flask, jsonify
# import redis
# import os
#
# app = Flask(__name__)
# r = redis.Redis(host=os.getenv("REDIS_HOST", "localhost"), port=6379)
#
# @app.route("/")
# def home():
#     count = r.incr("visits")
#     return jsonify({"visits": int(count)})
#
# if __name__ == "__main__":
#     app.run(host="0.0.0.0", port=5000)

# requirements.txt:
# flask==3.0.0
# redis==5.0.1

# Run:
docker-compose up -d
# Visit http://localhost:5000 — counter increments each time`,
      explanation:
        "Docker Compose shines with multi-service apps. The 'depends_on' directive ensures Redis starts before Flask. Services communicate using their service names as hostnames — 'redis' resolves to the Redis container's IP inside the Docker network. The Redis Alpine image is only ~30MB, demonstrating how lightweight containers can be."
    },
    {
      prompt:
        "Optimize a Dockerfile for a Python project by using multi-stage builds and proper layer caching. Explain why each optimization matters.",
      solution: `# Optimized Dockerfile:
# FROM python:3.12-slim AS builder
# WORKDIR /app
# COPY requirements.txt .
# RUN pip install --no-cache-dir --user -r requirements.txt
#
# FROM python:3.12-slim
# WORKDIR /app
# COPY --from=builder /root/.local /root/.local
# COPY . .
# ENV PATH=/root/.local/bin:\$PATH
# EXPOSE 5000
# CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]

# .dockerignore:
# .venv/
# __pycache__/
# *.pyc
# .git/
# .gitignore
# Dockerfile
# docker-compose.yml
# *.md
# tests/

docker build -t optimized-app .
docker images optimized-app`,
      explanation:
        "Three key optimizations: (1) Copy requirements.txt before the rest of the code — Docker caches layers, so dependencies are only reinstalled when requirements.txt changes, not when you edit your code. (2) Use --no-cache-dir with pip to avoid storing download caches in the image. (3) A comprehensive .dockerignore keeps the build context small, speeding up builds and reducing image size."
    }
  ]
};
