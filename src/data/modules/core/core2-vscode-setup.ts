import { Module } from '../../types';

export const coreModule2: Module = {
  id: 'core-2',
  phase: 'PREREQUISITES',
  title: 'VSCode — Your Code Editor',
  icon: '💻',
  difficulty: 'Setup',
  estimatedTime: '30-45 min',
  summary:
    "Visual Studio Code is a free code editor by Microsoft. It's where you'll write, run, and debug Python code. Think of it as Microsoft Word, but for code — with syntax highlighting, auto-completion, error detection, and a built-in terminal.",
  deepExplanation: `Imagine trying to write an essay in Notepad — no spell check, no formatting, no word count. You could do it, but it would be painful. A code editor like VSCode is the equivalent of upgrading from Notepad to Word.

It color-codes your code so you can see what's what at a glance (syntax highlighting). It suggests completions as you type (IntelliSense). It underlines errors before you even run the code. And it has a built-in terminal so you never have to leave the editor to run your scripts.

On Windows, the keyboard shortcut Ctrl+\` (backtick, the key below Esc) toggles the integrated terminal — this is the shortcut you'll use most. The terminal inside VSCode works exactly like Command Prompt or PowerShell, but it's right there in your editor.

The Command Palette (Ctrl+Shift+P) is your Swiss Army knife. It lets you search for and run any command in VSCode. Need to change the color theme? Ctrl+Shift+P, type "theme". Need to select which Python version to use? Ctrl+Shift+P, type "Python: Select Interpreter". You don't need to memorize where every setting is — just open the Command Palette and search.

VSCode is not the same as Visual Studio (the full IDE). VSCode is lightweight, free, and extensible. Visual Studio is a much larger, heavier application. For Python development, VSCode is the better choice.`,
  keyTakeaways: [
    'VSCode is free, fast, and the most popular code editor worldwide',
    'Install the Python extension for autocomplete, linting, and debugging',
    'Ctrl+` toggles the integrated terminal on Windows',
    'Ctrl+Shift+P opens the Command Palette — your Swiss Army knife',
    'Select your Python interpreter via Command Palette after installing the extension',
  ],
  codeExample: {
    title: 'VSCode Setup Walkthrough (Windows)',
    description:
      'Step-by-step instructions for setting up VSCode for Python development on Windows, including essential keyboard shortcuts.',
    code: `# ============================================
# STEP 1: Download & Install VSCode
# ============================================
# Go to: https://code.visualstudio.com/
# Click "Download for Windows"
# Run the installer — check ALL boxes:
#   [x] Add "Open with Code" to context menu
#   [x] Add to PATH (important!)

# ============================================
# STEP 2: Install the Python Extension
# ============================================
# Open VSCode
# Click Extensions icon in left sidebar (or Ctrl+Shift+X)
# Search "Python" — install the one by Microsoft
# It includes: IntelliSense, linting, debugging, Jupyter support

# ============================================
# STEP 3: Select Python Interpreter
# ============================================
# Press Ctrl+Shift+P (Command Palette)
# Type: "Python: Select Interpreter"
# Choose the Python 3.x version you installed
# You should see it in the bottom-left status bar

# ============================================
# STEP 4: Create a Project Folder
# ============================================
# In Windows Explorer, create: C:\\Users\\YourName\\PythonProjects
# In VSCode: File > Open Folder > select PythonProjects
# Create a new file: Ctrl+N
# Save it as: hello_vscode.py (Ctrl+S)

# ============================================
# STEP 5: Write & Run Your Code
# ============================================

name = "George"
editor = "VSCode"
print(f"Hello {name}, {editor} is ready!")

# List your favorite VSCode features
features = [
    "Syntax Highlighting — color-coded code",
    "IntelliSense — smart autocomplete",
    "Integrated Terminal — run code without leaving",
    "Debugger — step through code line by line",
    "Extensions — add any language or tool",
    "Git Integration — version control built in",
]

print("\\nVSCode Features:")
for i, feature in enumerate(features, 1):
    print(f"  {i}. {feature}")

# ============================================
# ESSENTIAL KEYBOARD SHORTCUTS (Windows)
# ============================================
# Ctrl+\`          — Toggle integrated terminal
# Ctrl+S           — Save current file
# Ctrl+Shift+P     — Command Palette (search anything)
# F5               — Run/Debug current file
# Ctrl+/           — Toggle comment on selected lines
# Ctrl+Space       — Trigger autocomplete suggestions
# Alt+Up/Down      — Move current line up or down
# Ctrl+D           — Select next occurrence of word
# Ctrl+Shift+X     — Open Extensions panel
# Ctrl+B           — Toggle sidebar visibility`,
    output: `Hello George, VSCode is ready!

VSCode Features:
  1. Syntax Highlighting — color-coded code
  2. IntelliSense — smart autocomplete
  3. Integrated Terminal — run code without leaving
  4. Debugger — step through code line by line
  5. Extensions — add any language or tool
  6. Git Integration — version control built in`,
  },
  resources: [
    {
      type: 'video',
      title: 'VSCode Tutorial for Beginners — Fireship',
      url: 'https://www.youtube.com/watch?v=B-s71n0dHUk',
      platform: 'YouTube',
      duration: '8 min',
    },
    {
      type: 'video',
      title: 'Python in VSCode — Full Setup (Corey Schafer)',
      url: 'https://www.youtube.com/watch?v=-nh9rCzPJ20',
      platform: 'YouTube',
      duration: '15 min',
    },
    {
      type: 'docs',
      title: 'VSCode Official Python Tutorial',
      url: 'https://code.visualstudio.com/docs/python/python-tutorial',
      platform: 'Microsoft',
    },
    {
      type: 'docs',
      title: 'VSCode Keyboard Shortcuts (Windows PDF)',
      url: 'https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf',
      platform: 'Microsoft',
    },
  ],
  exercises: [
    {
      prompt:
        'Install VSCode and the Python extension. Verify that your Python interpreter is selected by checking the bottom-left status bar.',
      solution: `# 1. Download VSCode from https://code.visualstudio.com/
# 2. Run installer, check all optional boxes
# 3. Open VSCode
# 4. Press Ctrl+Shift+X to open Extensions
# 5. Search "Python" and install the Microsoft extension
# 6. Press Ctrl+Shift+P, type "Python: Select Interpreter"
# 7. Choose Python 3.x from the list
# 8. Check bottom-left of VSCode — it should show "Python 3.12.x"`,
      explanation:
        'The Python extension by Microsoft is the most important extension for Python development. It provides IntelliSense (smart code completion that understands Python), linting (automatic error detection), debugging support, and Jupyter notebook integration. Selecting the interpreter tells VSCode which Python installation to use — this matters if you have multiple versions installed. The status bar at the bottom-left always shows which interpreter is active.',
    },
    {
      prompt:
        'Create a folder called "PythonPractice" on your Desktop. Open it in VSCode and create three Python files: greet.py, math_test.py, and notes.py. Each should have at least one print statement.',
      solution: `# 1. Open Windows Explorer
# 2. Navigate to Desktop, create folder "PythonPractice"
# 3. Open VSCode > File > Open Folder > select PythonPractice
# 4. In VSCode Explorer (left panel), click New File icon:

# greet.py
print("Hello! Welcome to Python practice.")

# math_test.py
print("5 + 3 =", 5 + 3)
print("10 * 7 =", 10 * 7)

# notes.py
print("Today I learned how to use VSCode!")
print("Python files end with .py")`,
      explanation:
        "Working with folders (not individual files) is the standard workflow in VSCode. When you open a folder, VSCode treats it as your 'workspace' — it shows all files in the Explorer panel, remembers your settings, and makes it easy to navigate between files. Creating multiple .py files in one folder is how real projects are organized. Each file can focus on a different task or topic. The Explorer panel on the left side lets you see and manage all your files at a glance.",
    },
    {
      prompt:
        "Open the integrated terminal in VSCode using Ctrl+`, install the pandas library, and run a quick test to confirm it works.",
      solution: `# 1. In VSCode, press Ctrl+\` to open the terminal
# 2. You should see a Command Prompt or PowerShell at the bottom
# 3. Type:
py -m pip install pandas

# 4. Create a file called test_pandas.py with this content:
import pandas as pd
data = {"Name": ["Alice", "Bob"], "Age": [25, 30]}
df = pd.DataFrame(data)
print(df)
print(f"\\npandas version: {pd.__version__}")

# 5. In the terminal, run:
py test_pandas.py`,
      explanation:
        "The integrated terminal is one of VSCode's killer features. Instead of switching between your editor and a separate Command Prompt window, you can run commands right inside VSCode. Ctrl+` (backtick) toggles it open and closed. pandas is one of Python's most important libraries for working with data — it provides DataFrames, which are like spreadsheets you can manipulate with code. Installing it with pip and importing it in a script is a workflow you'll repeat hundreds of times with different libraries.",
    },
  ],
};
