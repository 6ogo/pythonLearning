import { Module } from '../../types';

export const coreModule3: Module = {
  id: 'core-3',
  phase: 'FOUNDATION',
  title: 'What Is Python & Why It Matters',
  icon: '🐍',
  difficulty: 'Beginner',
  estimatedTime: '2-3 hours',
  summary:
    "Python is a programming language — a way to give instructions to a computer. Think of it like writing a recipe: you tell the computer what to do, step by step. Python is popular because it reads almost like English.",
  deepExplanation: `A programming language is a bridge between human thinking and computer execution. Computers are incredibly fast but incredibly literal — they do exactly what you tell them, nothing more, nothing less.

Python was designed by Guido van Rossum in 1991 with one radical idea: code should be readable. While other languages use curly braces {} and semicolons ;, Python uses plain indentation — the way you'd naturally organize an outline. This isn't just aesthetic; it means Python code written by someone else is usually readable without extensive training.

Compare this to other languages:
- In C++ or Java, a simple "Hello World" program requires 5-10 lines of boilerplate code.
- In Python, it's one line: print("Hello World")

Python is "interpreted" rather than "compiled," meaning you can write a line and see the result immediately, like having a conversation with your computer. You don't need to wait for a build step. Type a line, press Enter, see the result. This makes it perfect for learning — you get instant feedback.

The tradeoff is speed — Python is slower than C++ for raw computation — but for most real-world tasks (automation, data analysis, web apps), it's more than fast enough, and the time you save writing and debugging code vastly outweighs the milliseconds lost in execution.

Python's real superpower is its ecosystem. There are over 500,000 free packages (libraries) on PyPI that let you do almost anything: build websites (Django, Flask), analyze data (pandas, NumPy), create AI models (TensorFlow, PyTorch), automate tasks (Selenium, pyautogui), and much more.`,
  keyTakeaways: [
    'Python is a high-level, readable programming language',
    'Used by Google, Netflix, NASA, and banks worldwide',
    'Perfect for automation, data analysis, AI, and web development',
    'Free to install and use — massive community and 500k+ packages',
  ],
  codeExample: {
    title: 'Your First Python Program',
    description:
      'A gentle introduction to Python syntax: print statements, comments, variables, basic math, and simple logic. Every line is explained.',
    code: `# ============================================
# YOUR FIRST PYTHON PROGRAM
# ============================================
# Lines starting with # are "comments"
# Python ignores them — they're notes for humans

# 1. Print text to the screen
print("Hello, World!")
print("Welcome to Python!")

# 2. Math — Python is a calculator
print(2 + 3)          # Addition: 5
print(10 - 4)         # Subtraction: 6
print(3 * 7)          # Multiplication: 21
print(20 / 4)         # Division: 5.0 (always gives decimal)
print(2 ** 10)        # Exponent: 2 to the power of 10 = 1024

# 3. Variables — storing values with names
name = "George"
age = 25
height = 5.11
is_learning = True

# 4. f-strings — embedding variables in text
print(f"My name is {name}")
print(f"I am {age} years old")
print(f"Learning Python: {is_learning}")

# 5. Simple logic
if age >= 18:
    print(f"{name} is an adult")
else:
    print(f"{name} is a minor")

# 6. A loop — doing something multiple times
print("\\nCounting to 5:")
for number in range(1, 6):
    print(f"  {number}")

# 7. A list — a collection of items
languages = ["Python", "JavaScript", "C++"]
print(f"\\nI want to learn: {languages[0]}")
print(f"Total languages: {len(languages)}")`,
    output: `Hello, World!
Welcome to Python!
5
6
21
5.0
1024
My name is George
I am 25 years old
Learning Python: True
George is an adult

Counting to 5:
  1
  2
  3
  4
  5

I want to learn: Python
Total languages: 3`,
  },
  resources: [
    {
      type: 'video',
      title: 'Python for Beginners — Full Course (freeCodeCamp)',
      url: 'https://www.youtube.com/watch?v=eWRfhZUzrAc',
      platform: 'YouTube',
      duration: '4.5 hrs',
    },
    {
      type: 'video',
      title: 'Python Tutorial for Absolute Beginners — Mosh',
      url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc',
      platform: 'YouTube',
      duration: '6 hrs',
    },
    {
      type: 'interactive',
      title: 'LearnPython.org — Interactive Exercises',
      url: 'https://www.learnpython.org/',
      platform: 'Web',
    },
    {
      type: 'course',
      title: 'Python for Everybody (Dr. Chuck — Coursera)',
      url: 'https://www.coursera.org/specializations/python',
      platform: 'Coursera',
      duration: 'Free audit',
    },
  ],
  exercises: [
    {
      prompt:
        'Write a program that prints your name, your age, and your favorite food on three separate lines using three print() statements.',
      solution: `print("My name is George")
print("I am 25 years old")
print("My favorite food is pizza")`,
      explanation:
        'The print() function is the most fundamental tool in Python — it displays text on the screen. Each print() call outputs one line. Text inside quotes is called a "string" — Python treats it as literal text, not as code. This exercise teaches you the basic rhythm of Python: write an instruction, and Python executes it top to bottom, one line at a time. Every program you ever write will use print() for output.',
    },
    {
      prompt:
        'Create variables for your name (text), birth year (number), and calculate your approximate age. Print a sentence using an f-string that includes all three.',
      solution: `name = "George"
birth_year = 1999
age = 2026 - birth_year
print(f"{name} was born in {birth_year} and is approximately {age} years old.")`,
      explanation:
        'Variables are named containers that store values. The = sign in Python means "assign" (not "equals" like in math). So name = "George" means "create a box labeled name and put George in it." f-strings (formatted strings) start with the letter f before the opening quote and let you embed variables directly in text using {curly braces}. The math expression 2026 - birth_year is evaluated first, then the result is stored in age. Python figures out the type automatically — "George" is a string, 1999 is an integer, and you never need to declare types explicitly.',
    },
    {
      prompt:
        'Write a for loop that prints the numbers 1 through 10, and after the loop, print the sum of those numbers.',
      solution: `total = 0
for number in range(1, 11):
    print(number)
    total = total + number
print(f"Sum: {total}")`,
      explanation:
        'A for loop repeats a block of code for each item in a sequence. range(1, 11) generates numbers from 1 to 10 (the end number is excluded — a common Python convention). The indented lines under the for statement are the "loop body" — they run once for each number. Notice the indentation: Python uses 4 spaces to show which code belongs inside the loop. The variable total acts as an "accumulator" — it starts at 0 and we add each number to it. After the loop finishes, we print the total. This pattern (initialize, loop, accumulate, report) is one of the most common patterns in all of programming.',
    },
  ],
};
