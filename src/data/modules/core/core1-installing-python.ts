import { Module } from '../../types';

export const coreModule1: Module = {
  id: 'core-1',
  phase: 'PREREQUISITES',
  title: 'Installing Python on Windows',
  icon: '🔧',
  difficulty: 'Setup',
  estimatedTime: '30-60 min',
  summary:
    "Before writing any code, you need Python on your Windows PC. Python is free and straightforward to install. This module walks you through downloading, installing, and verifying Python using Command Prompt and PowerShell.",
  deepExplanation: `Think of Python as a translator. Your computer only understands machine code (ones and zeros), but you want to write instructions in something close to English. Python is the translator that converts your readable code into instructions the computer can execute.

Installing Python means putting this translator on your machine so it's ready whenever you need it.

On Windows, the 'py' launcher is a special helper that finds the right Python version for you — even if you have multiple versions installed. When you install Python from python.org, the py launcher is included automatically.

The PATH environment variable is like a phone book for your computer: when you type 'python' in Command Prompt, Windows looks through PATH to find where Python lives. That's why checking "Add Python to PATH" during install is so important — without it, Windows won't know where to find Python.

If you forget to check that box, you can still use the 'py' launcher (which gets its own separate entry), or you can manually add Python to PATH later through System Environment Variables. But it's much easier to just check the box during installation.`,
  keyTakeaways: [
    'Download Python from python.org — always get the latest 3.x version',
    "CRITICAL: Check 'Add Python to PATH' during install on Windows",
    'Use the `py` launcher on Windows — it always finds the right Python',
    '`py -m pip` installs packages reliably on Windows',
    'Command Prompt and PowerShell both work for running Python',
  ],
  codeExample: {
    title: 'Verify Your Installation (Windows)',
    description:
      'After installing Python, open Command Prompt and run these commands to confirm everything is working correctly.',
    code: `# STEP 1: Open Command Prompt
# Press Win+R, type "cmd", press Enter
# Or search "Command Prompt" in Start Menu

# Check Python is installed:
py --version
# Expected: Python 3.12.x (or similar 3.x)

# Alternative commands (all should work):
python --version
python3 --version

# STEP 2: Check pip (package installer)
py -m pip --version
# Expected: pip 24.x from C:\\Users\\YourName\\...

# STEP 3: Install your first package
py -m pip install requests

# STEP 4: Test Python interactive mode
py
>>> print("Python is working!")
>>> 2 + 2
>>> exit()

# STEP 5: Create & run your first .py file
# Open Notepad, type: print("Hello from Python!")
# Save as: C:\\Users\\YourName\\Desktop\\hello.py
# Back in Command Prompt:
cd %USERPROFILE%\\Desktop
py hello.py`,
    output: `Python 3.12.4
pip 24.0 from C:\\Users\\YourName\\AppData\\Local\\...
Successfully installed requests-2.32.3
Python is working!
4
Hello from Python!`,
  },
  resources: [
    {
      type: 'video',
      title: 'How to Install Python on Windows 11',
      url: 'https://www.youtube.com/watch?v=YKSpANU8jPE',
      platform: 'YouTube',
      duration: '8 min',
    },
    {
      type: 'docs',
      title: 'Python.org Official Download Page',
      url: 'https://www.python.org/downloads/',
      platform: 'Python.org',
    },
    {
      type: 'docs',
      title: 'Using Python on Windows (Official Guide)',
      url: 'https://docs.python.org/3/using/windows.html',
      platform: 'Python.org',
    },
    {
      type: 'article',
      title: 'Python PATH Setup on Windows Explained',
      url: 'https://realpython.com/add-python-to-path/',
      platform: 'Real Python',
    },
  ],
  exercises: [
    {
      prompt:
        'Open Command Prompt and check which Python version you have installed.',
      solution: `py --version`,
      explanation:
        "The 'py' command is the Python Launcher for Windows. It was designed specifically for Windows to solve a common problem: when you have multiple Python versions installed, 'py' always finds the right one. Running 'py --version' prints the version number (e.g., Python 3.12.4), confirming Python is installed and accessible. If you get an error like \"'py' is not recognized\", Python isn't installed or wasn't installed correctly.",
    },
    {
      prompt:
        "Install the 'requests' library using pip, then verify it imported successfully.",
      solution: `py -m pip install requests
py -c "import requests; print('requests version:', requests.__version__)"`,
      explanation:
        "pip is Python's package manager — it downloads and installs third-party libraries from the Python Package Index (PyPI). We use 'py -m pip' instead of just 'pip' because it guarantees we're using the pip associated with our Python installation. The '-m' flag tells Python to run pip as a module. The '-c' flag lets you run a quick Python command without creating a file. The 'requests' library is one of the most popular Python packages — it makes downloading web pages and calling APIs simple.",
    },
    {
      prompt:
        'Create a file called test.py on your Desktop, write a print statement inside it, and run it from Command Prompt.',
      solution: `# 1. Open Notepad (Win+R, type "notepad", Enter)
# 2. Type this line:
print("My first Python script!")
# 3. File > Save As > navigate to Desktop
#    Change "Save as type" to "All Files (*.*)"
#    Name it: test.py
#    Click Save

# 4. Open Command Prompt (Win+R, type "cmd", Enter)
# 5. Navigate to Desktop and run:
cd %USERPROFILE%\\Desktop
py test.py`,
      explanation:
        "A .py file is just a plain text file with Python code inside it. The .py extension tells your computer (and VSCode) that it contains Python. When you run 'py test.py', the Python interpreter reads the file line by line and executes each instruction. The 'cd' command (Change Directory) moves you to the Desktop folder. %USERPROFILE% is a Windows shortcut that expands to your user folder (e.g., C:\\Users\\George). This workflow — write code in a file, save it, run it from the terminal — is the fundamental cycle of programming.",
    },
  ],
};
