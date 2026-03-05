import { Module } from '../../types';

export const devopsModule2: Module = {
  id: "devops-2",
  phase: "INTERMEDIATE",
  title: "Virtual Environments & Dependencies",
  icon: "📦",
  difficulty: "Intermediate",
  estimatedTime: "3-4 hours",
  summary:
    "Virtual environments isolate your project's packages from other projects and the system Python. This prevents version conflicts and makes your projects reproducible.",
  deepExplanation: `Imagine two projects: Project A needs pandas 1.5, Project B needs pandas 2.0. Without isolation, installing one breaks the other. A virtual environment is a self-contained Python installation for each project. On Windows, \`py -m venv .venv\` creates one, and \`.venv\\Scripts\\activate\` activates it. Once activated, pip installs packages only into that environment.

requirements.txt is your project's ingredient list — anyone can recreate your exact setup with \`py -m pip install -r requirements.txt\`. Always create a venv for every new project. It's like having separate toolboxes for different jobs.

When you run \`py -m venv .venv\`, Python creates a \`.venv\` folder containing a copy of the Python interpreter, a \`Scripts\` folder (on Windows) with activate scripts, and a \`Lib\\site-packages\` folder where pip installs packages. The \`.venv\` folder is typically 20-40 MB — small enough to recreate easily, which is why you add it to \`.gitignore\` instead of committing it.

Activating a venv modifies your shell's PATH so that \`python\` and \`pip\` point to the venv's copies. In Command Prompt, you'll see \`(.venv)\` at the start of your prompt. In PowerShell, you may need to run \`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned\` first to allow the activation script to run.

\`pip freeze\` outputs every installed package and its exact version. Redirect this to requirements.txt to create a reproducible snapshot. When someone else (or a CI server) clones your project, they run \`py -m pip install -r requirements.txt\` and get the exact same packages. This eliminates "it works on my machine" issues caused by different library versions.

For more advanced dependency management, tools like \`pip-tools\` (with \`requirements.in\` and compiled \`requirements.txt\`) or \`pipenv\` provide better dependency resolution, but the built-in \`venv\` + \`pip\` workflow covers most use cases.`,
  keyTakeaways: [
    "py -m venv .venv creates an isolated Python environment on Windows",
    ".venv\\Scripts\\activate activates the environment in Command Prompt",
    "pip freeze > requirements.txt captures exact dependency versions",
    "py -m pip install -r requirements.txt reproduces the environment",
    "Always use one virtual environment per project to avoid version conflicts"
  ],
  codeExample: {
    title: "Complete Virtual Environment Workflow on Windows",
    description:
      "Creating, activating, using, and sharing a virtual environment using Command Prompt and PowerShell on Windows.",
    code: `# ============================================
# Virtual Environment Workflow on Windows
# ============================================

# --- Command Prompt ---

# 1. Navigate to your project folder
cd C:\\Users\\YourName\\Projects\\my-project

# 2. Create a virtual environment
py -m venv .venv

# 3. Activate it (Command Prompt)
.venv\\Scripts\\activate

# Your prompt now shows: (.venv) C:\\Users\\YourName\\Projects\\my-project>

# 4. Upgrade pip inside the venv
py -m pip install --upgrade pip

# 5. Install packages — they go into .venv only
py -m pip install requests flask pandas

# 6. Verify packages are installed
py -m pip list

# 7. Freeze dependencies to requirements.txt
py -m pip freeze > requirements.txt

# 8. View the requirements file
type requirements.txt

# 9. Deactivate when done
deactivate

# --- PowerShell (if you prefer) ---

# You may need to allow scripts first (one-time):
# Set-ExecutionPolicy -Scope CurrentUser RemoteSigned

# Activate in PowerShell:
.venv\\Scripts\\Activate.ps1

# --- Recreating the environment (teammate or new machine) ---

# 1. Clone the project
git clone https://github.com/yourusername/my-project.git
cd my-project

# 2. Create a fresh venv
py -m venv .venv
.venv\\Scripts\\activate

# 3. Install exact dependencies
py -m pip install -r requirements.txt

# 4. Verify everything matches
py -m pip list

# --- .gitignore entry ---
# Make sure .venv/ is in your .gitignore!
# echo .venv/ >> .gitignore`,
    output: `C:\\Users\\YourName\\Projects\\my-project> py -m venv .venv

C:\\Users\\YourName\\Projects\\my-project> .venv\\Scripts\\activate

(.venv) C:\\Users\\YourName\\Projects\\my-project> py -m pip install requests flask pandas
Collecting requests
  Downloading requests-2.31.0-py3-none-any.whl (62 kB)
Collecting flask
  Downloading flask-3.0.0-py3-none-any.whl (101 kB)
Collecting pandas
  Downloading pandas-2.1.4-cp312-cp312-win_amd64.whl (10.5 MB)
Successfully installed flask-3.0.0 pandas-2.1.4 requests-2.31.0 ...

(.venv) C:\\Users\\YourName\\Projects\\my-project> py -m pip freeze > requirements.txt

(.venv) C:\\Users\\YourName\\Projects\\my-project> type requirements.txt
blinker==1.7.0
certifi==2023.11.17
click==8.1.7
flask==3.0.0
pandas==2.1.4
requests==2.31.0
...

(.venv) C:\\Users\\YourName\\Projects\\my-project> deactivate
C:\\Users\\YourName\\Projects\\my-project>`
  },
  resources: [
    {
      type: "docs",
      title: "Python venv Documentation",
      url: "https://docs.python.org/3/library/venv.html",
      platform: "Python.org",
      duration: "30 minutes"
    },
    {
      type: "docs",
      title: "pip User Guide — Requirements Files",
      url: "https://pip.pypa.io/en/stable/user_guide/#requirements-files",
      platform: "pip",
      duration: "20 minutes"
    },
    {
      type: "video",
      title: "Python Virtual Environments — Full Tutorial",
      url: "https://www.youtube.com/watch?v=KxvKCSwlUv8",
      platform: "YouTube (Tech With Tim)",
      duration: "20 minutes"
    },
    {
      type: "article",
      title: "A Guide to Python Virtual Environments",
      url: "https://realpython.com/python-virtual-environments-a-primer/",
      platform: "Real Python",
      duration: "45 minutes"
    }
  ],
  exercises: [
    {
      prompt:
        "Create a virtual environment for a new data analysis project, install pandas and matplotlib, then generate a requirements.txt file.",
      solution: `mkdir C:\\Users\\YourName\\Projects\\data-analysis
cd C:\\Users\\YourName\\Projects\\data-analysis
py -m venv .venv
.venv\\Scripts\\activate
py -m pip install --upgrade pip
py -m pip install pandas matplotlib
py -m pip freeze > requirements.txt
type requirements.txt`,
      explanation:
        "This practices the core venv workflow. By freezing requirements immediately after installing packages, you capture the exact versions. Notice that pip freeze also lists sub-dependencies (like numpy, which pandas requires) — this ensures complete reproducibility."
    },
    {
      prompt:
        "Your teammate sent you a project with a requirements.txt. Set up the project from scratch on your Windows machine, recreating their exact environment.",
      solution: `# Assuming you've cloned or downloaded the project:
cd C:\\Users\\YourName\\Projects\\teammate-project

# Create a fresh virtual environment
py -m venv .venv

# Activate it
.venv\\Scripts\\activate

# Install all dependencies from requirements.txt
py -m pip install -r requirements.txt

# Verify everything is installed correctly
py -m pip list

# Run the project
py main.py`,
      explanation:
        "This is the consumer side of the venv workflow. requirements.txt acts as a contract — it guarantees that everyone on the team uses the same package versions. Without it, one person might have pandas 1.5 and another pandas 2.0, leading to subtle bugs that are hard to track down."
    },
    {
      prompt:
        "You have a project using an older version of requests (2.28.0). Create a venv, install that specific version, verify it, then upgrade to the latest version and update requirements.txt.",
      solution: `cd C:\\Users\\YourName\\Projects\\version-test
py -m venv .venv
.venv\\Scripts\\activate

# Install a specific version
py -m pip install requests==2.28.0

# Verify the version
py -m pip show requests

# Upgrade to latest
py -m pip install --upgrade requests

# Verify the new version
py -m pip show requests

# Update requirements.txt
py -m pip freeze > requirements.txt`,
      explanation:
        "Version pinning (requests==2.28.0) installs an exact version. This is critical when you need to match a production environment or fix compatibility issues. The --upgrade flag tells pip to install the newest available version, replacing the old one. Always update requirements.txt after changing packages."
    }
  ]
};
