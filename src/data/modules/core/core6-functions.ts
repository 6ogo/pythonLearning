import { Module } from '../../types';

export const coreModule6: Module = {
  id: 'core-6',
  phase: 'FOUNDATION',
  title: 'Functions & Modules',
  icon: '⚙️',
  difficulty: 'Beginner',
  estimatedTime: '4-5 hours',
  summary:
    "Functions are reusable blocks of code — like a recipe you can call by name anytime. Modules are files full of functions others have written for you.",
  deepExplanation: `Imagine you make the same Excel calculation in 15 different cells. If the formula changes, you have to update all 15. Functions solve this problem. You define the logic once, give it a name, and call it whenever you need it. If the logic changes, you update it in one place.

A function has three parts: a name (what you call it), parameters (what data it needs), and a return value (what it gives back). Think of it like a vending machine: you put in money (parameters), press a button (call the function), and get a drink (return value).

Modules extend this idea to entire files of functions. Python's standard library comes with hundreds of modules — math, datetime, json, os, pathlib. And pip lets you install thousands more from the community. When you write \`import pandas as pd\`, you're loading an entire toolbox that someone else built and tested, ready for you to use.`,
  keyTakeaways: [
    'Functions are defined with `def`, take parameters, and can return values',
    'Parameters can have default values: `def greet(name="World")`',
    'Use `return` to send a result back to the caller; without it, the function returns None',
    'Modules are imported with `import` — use the standard library before reinventing the wheel',
  ],
  codeExample: {
    title: 'Building Reusable Functions',
    description:
      'Define functions with parameters and return values, then use built-in modules to extend your programs.',
    code: `# --- DEFINING FUNCTIONS ---
def greet(name):
    """Return a greeting message."""
    return f"Hello, {name}!"

print(greet("Alice"))
print(greet("Bob"))

# Default parameter values
def power(base, exponent=2):
    """Raise base to exponent (default: squared)."""
    return base ** exponent

print(power(5))       # 5^2
print(power(2, 10))   # 2^10

# Multiple return values
def min_max(numbers):
    """Return the smallest and largest values."""
    return min(numbers), max(numbers)

low, high = min_max([4, 1, 88, 23, 7])
print(f"Min: {low}, Max: {high}")

# --- USING MODULES ---
import math

print(f"Pi: {math.pi:.4f}")
print(f"Square root of 144: {math.sqrt(144)}")
print(f"Ceiling of 4.2: {math.ceil(4.2)}")

from datetime import datetime

now = datetime.now()
print(f"Current time: {now.strftime('%Y-%m-%d %H:%M')}")

import random

numbers = [10, 20, 30, 40, 50]
print(f"Random choice: {random.choice(numbers)}")
print(f"Random int 1-100: {random.randint(1, 100)}")

# --- PRACTICAL EXAMPLE ---
def calculate_bmi(weight_kg, height_m):
    """Calculate BMI and return category."""
    bmi = weight_kg / (height_m ** 2)
    if bmi < 18.5:
        category = "Underweight"
    elif bmi < 25:
        category = "Normal"
    elif bmi < 30:
        category = "Overweight"
    else:
        category = "Obese"
    return round(bmi, 1), category

bmi, cat = calculate_bmi(70, 1.75)
print(f"BMI: {bmi} ({cat})")`,
    output: `Hello, Alice!
Hello, Bob!
25
1024
Min: 1, Max: 88
Pi: 3.1416
Square root of 144: 12.0
Ceiling of 4.2: 5
Current time: 2024-07-15 14:30
Random choice: 30
Random int 1-100: 42
BMI: 22.9 (Normal)`,
  },
  resources: [
    {
      type: 'video',
      title: 'Python Functions – Programming with Mosh',
      url: 'https://www.youtube.com/watch?v=u-OmVr_fT4s',
      platform: 'YouTube',
      duration: '21 min',
    },
    {
      type: 'interactive',
      title: 'W3Schools Python Functions',
      url: 'https://www.w3schools.com/python/python_functions.asp',
      platform: 'W3Schools',
    },
    {
      type: 'docs',
      title: 'Defining Functions (Official Tutorial)',
      url: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions',
      platform: 'Python.org',
    },
    {
      type: 'article',
      title: 'Python Modules and Packages – Real Python',
      url: 'https://realpython.com/python-modules-packages/',
      platform: 'Real Python',
    },
  ],
  exercises: [
    {
      prompt:
        'Write a function called `celsius_to_fahrenheit` that takes a temperature in Celsius and returns it in Fahrenheit. Test it with 0, 100, and 37.',
      solution: `def celsius_to_fahrenheit(celsius):
    return (celsius * 9/5) + 32

print(celsius_to_fahrenheit(0))    # 32.0
print(celsius_to_fahrenheit(100))  # 212.0
print(celsius_to_fahrenheit(37))   # 98.6`,
      explanation:
        'This exercise practices defining a function with one parameter and a return value. It reinforces that functions encapsulate a formula so you can reuse it without retyping the math each time.',
    },
    {
      prompt:
        'Write a function called `count_vowels` that takes a string and returns how many vowels (a, e, i, o, u) it contains. Test it with "Hello World".',
      solution: `def count_vowels(text):
    vowels = "aeiouAEIOU"
    count = 0
    for char in text:
        if char in vowels:
            count += 1
    return count

print(count_vowels("Hello World"))  # 3`,
      explanation:
        'This exercise combines functions with loops and conditionals. It shows how a function can process each character in a string and accumulate a result — a fundamental pattern in text processing.',
    },
    {
      prompt:
        'Use the `random` module to write a function that generates a random password of a given length using letters and digits.',
      solution: `import random
import string

def generate_password(length=12):
    characters = string.ascii_letters + string.digits
    password = ""
    for _ in range(length):
        password += random.choice(characters)
    return password

print(generate_password())
print(generate_password(8))
print(generate_password(20))`,
      explanation:
        'This exercise teaches importing and using standard library modules (random and string), default parameter values, and building up a result in a loop. The underscore _ is a Python convention for a loop variable you do not need.',
    },
  ],
};
