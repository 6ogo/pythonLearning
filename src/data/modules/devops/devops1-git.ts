import { Module } from '../../types';

export const devopsModule1: Module = {
  id: "devops-1",
  phase: "INTERMEDIATE",
  title: "Git & Version Control",
  icon: "📝",
  difficulty: "Intermediate",
  estimatedTime: "4-6 hours",
  summary:
    "Git tracks every change you make to your code, letting you undo mistakes, collaborate with others, and maintain a complete history. GitHub hosts your code online.",
  deepExplanation: `Imagine writing an essay and wanting to keep every draft. You could save essay_v1.docx, essay_v2.docx, essay_final.docx, essay_final_FINAL.docx... Git solves this properly. It takes snapshots (commits) of your project at moments you choose. Each commit has a message explaining what changed and why. You can go back to any snapshot, compare versions, or branch off to try experiments without affecting the main code.

On Windows, install Git from git-scm.com — it includes Git Bash, a Unix-like terminal. But you can also use Git from Command Prompt or PowerShell after installation. Once installed, open Command Prompt and type \`git --version\` to verify.

A repository (repo) is just a folder that Git is tracking. \`git init\` turns any folder into a repo. From there, the workflow is: make changes, stage them with \`git add\`, then save a snapshot with \`git commit\`. Staging lets you choose exactly which changes go into each commit — you don't have to commit everything at once.

Branches are parallel timelines of your code. The \`main\` branch is your stable version. Create a feature branch to experiment: if it works, merge it back; if not, delete it. No harm done. GitHub is a website that hosts your repositories online. You \`push\` your local commits to GitHub and \`pull\` others' changes down. This is how teams collaborate — everyone has their own local copy and syncs through GitHub.

A \`.gitignore\` file tells Git which files to skip — things like \`.venv/\`, \`__pycache__/\`, and \`.env\` files that shouldn't be shared. GitHub provides templates for Python projects.`,
  keyTakeaways: [
    "git init creates a repository in your current folder",
    "git add + git commit saves snapshots of your project",
    "git push uploads your commits to GitHub",
    "Branches let you experiment safely without affecting main code",
    ".gitignore excludes files like .venv/ and __pycache__/ from tracking"
  ],
  codeExample: {
    title: "Full Git Workflow: Init to Push with Branching",
    description:
      "A complete walkthrough of initializing a Git repository on Windows, making commits, connecting to GitHub, pushing code, and creating a feature branch.",
    code: `# Open Command Prompt or PowerShell on Windows

# 1. Configure Git (one-time setup)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 2. Create a project folder and initialize Git
mkdir C:\\Users\\YourName\\Projects\\my-python-app
cd C:\\Users\\YourName\\Projects\\my-python-app
git init

# 3. Create some files
echo print("Hello, World!") > app.py
echo .venv/ > .gitignore
echo __pycache__/ >> .gitignore
echo *.pyc >> .gitignore

# 4. Check status — see untracked files
git status

# 5. Stage files for commit
git add app.py .gitignore

# 6. Commit with a descriptive message
git commit -m "Initial commit: add app.py and .gitignore"

# 7. Create a repository on GitHub (via browser or GitHub CLI)
#    Then connect your local repo to GitHub:
git remote add origin https://github.com/yourusername/my-python-app.git
git branch -M main
git push -u origin main

# 8. Create a feature branch
git checkout -b add-greeting-function

# 9. Make changes on the branch
echo def greet(name): > greet.py
echo     return f"Hello, {name}!" >> greet.py

git add greet.py
git commit -m "Add greeting function"

# 10. Push the branch to GitHub
git push -u origin add-greeting-function

# 11. Merge back to main (after code review / PR)
git checkout main
git merge add-greeting-function
git push origin main

# 12. View commit history
git log --oneline`,
    output: `Initialized empty Git repository in C:/Users/YourName/Projects/my-python-app/.git/

On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
        .gitignore
        app.py

[main (root-commit) a1b2c3d] Initial commit: add app.py and .gitignore
 2 files changed, 4 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 app.py

Switched to a new branch 'add-greeting-function'

[add-greeting-function e4f5g6h] Add greeting function
 1 file changed, 2 insertions(+)
 create mode 100644 greet.py

Switched to branch 'main'
Merge made by the 'ort' strategy.

a1b2c3d Initial commit: add app.py and .gitignore
e4f5g6h Add greeting function
f7g8h9i Merge branch 'add-greeting-function'`
  },
  resources: [
    {
      type: "docs",
      title: "Official Git Documentation",
      url: "https://git-scm.com/doc",
      platform: "Git",
      duration: "Self-paced"
    },
    {
      type: "docs",
      title: "GitHub Quickstart Guide",
      url: "https://docs.github.com/en/get-started/quickstart",
      platform: "GitHub",
      duration: "1-2 hours"
    },
    {
      type: "video",
      title: "Git and GitHub for Beginners — Crash Course",
      url: "https://www.youtube.com/watch?v=RGOj5yH7evk",
      platform: "YouTube (freeCodeCamp)",
      duration: "1 hour"
    },
    {
      type: "interactive",
      title: "Learn Git Branching",
      url: "https://learngitbranching.js.org/",
      platform: "learngitbranching.js.org",
      duration: "2-3 hours"
    }
  ],
  exercises: [
    {
      prompt:
        "Create a new Git repository, add a Python file called calculator.py with a function that adds two numbers, and make your first commit with a meaningful message.",
      solution: `mkdir C:\\Users\\YourName\\Projects\\calculator
cd C:\\Users\\YourName\\Projects\\calculator
git init

# Create calculator.py with content:
# def add(a, b):
#     return a + b
#
# if __name__ == "__main__":
#     print(add(3, 5))

git add calculator.py
git commit -m "Add calculator module with add function"`,
      explanation:
        "This exercise practices the fundamental Git workflow: init, add, commit. The commit message should describe what was added and why. Good messages help you and your team understand the project history."
    },
    {
      prompt:
        "Create a .gitignore file for a Python project that excludes virtual environments, bytecode files, environment variable files, and IDE settings. Then verify Git ignores those files.",
      solution: `# Create .gitignore with these contents:
# .venv/
# __pycache__/
# *.pyc
# .env
# .vscode/
# .idea/
# *.egg-info/
# dist/
# build/

git add .gitignore
git commit -m "Add .gitignore for Python project"

# Create an ignored file to test:
mkdir .venv
echo test > .venv\\pyvenv.cfg
git status
# .venv/ should NOT appear in untracked files`,
      explanation:
        "A .gitignore file prevents sensitive or unnecessary files from being tracked. Virtual environments (.venv/) are large and machine-specific. __pycache__/ contains compiled bytecode that Python regenerates. .env files often contain secrets like API keys that must never be committed."
    },
    {
      prompt:
        "Create a feature branch called 'add-subtraction', add a subtract function to calculator.py, commit it, then merge it back into main.",
      solution: `# Make sure you're on main and it's clean
git checkout main

# Create and switch to a feature branch
git checkout -b add-subtraction

# Edit calculator.py to add:
# def subtract(a, b):
#     return a - b

git add calculator.py
git commit -m "Add subtract function to calculator"

# Switch back to main and merge
git checkout main
git merge add-subtraction

# Optionally delete the branch after merging
git branch -d add-subtraction`,
      explanation:
        "Feature branches isolate your work so the main branch stays stable. The workflow is: branch off, make changes, commit, merge back. If something goes wrong on the feature branch, main is unaffected. The -d flag safely deletes a branch only if it has been fully merged."
    }
  ]
};
