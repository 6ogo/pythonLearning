import { Module } from '../../types';

export const coreModule5: Module = {
  id: 'core-5',
  phase: 'FOUNDATION',
  title: 'Control Flow: If/Else & Loops',
  icon: '🔀',
  difficulty: 'Beginner',
  estimatedTime: '4-5 hours',
  summary:
    "Control flow lets your program make decisions and repeat tasks. 'If' statements are crossroads — go one way or another based on a condition. Loops repeat actions without rewriting code.",
  deepExplanation: `Without control flow, a program is just a list of instructions executed top to bottom — like a recipe with no "if it's too salty, add sugar" steps. Real programs need to react to different situations.

An if/elif/else chain is like a flowchart: check a condition, and branch accordingly. The critical thing to understand is that Python evaluates conditions as True or False. Everything in Python has a "truthiness" — empty strings, zero, None, and empty lists are all "falsy" (treated as False), while everything else is "truthy."

Loops are the second superpower. A for loop says "do this for each item in a collection" — perfect when you know what you're iterating over. A while loop says "keep doing this as long as a condition is true" — useful when you don't know how many iterations you'll need.

Indentation isn't just style in Python — it's syntax. The indented block after if or for IS the body. Get the indentation wrong and your code breaks or does the wrong thing.`,
  keyTakeaways: [
    'if/elif/else lets your program choose different paths based on conditions',
    'Comparison operators: == (equal), != (not equal), <, >, <=, >=',
    'for loops iterate over sequences (lists, strings, ranges); while loops repeat until a condition is False',
    'Indentation defines code blocks in Python — it is not optional',
  ],
  codeExample: {
    title: 'Decision Making & Repetition',
    description:
      'Use if/elif/else to make decisions and for/while loops to repeat tasks efficiently.',
    code: `# --- IF / ELIF / ELSE ---
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(f"Score {score} = Grade {grade}")

# Truthiness — these are all "falsy":
for value in [0, "", [], None, False]:
    if not value:
        print(f"{str(value):>8} is falsy")

# --- FOR LOOPS ---
# Loop through a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(f"I like {fruit}")

# range() generates numbers
for i in range(5):
    print(f"Count: {i}")

# Loop with index using enumerate()
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# --- WHILE LOOPS ---
countdown = 5
while countdown > 0:
    print(f"T-minus {countdown}...")
    countdown -= 1
print("Liftoff!")

# break and continue
for num in range(10):
    if num == 3:
        continue  # skip 3
    if num == 7:
        break     # stop at 7
    print(num, end=" ")
print()  # newline`,
    output: `Score 85 = Grade B
       0 is falsy
         is falsy
      [] is falsy
    None is falsy
   False is falsy
I like apple
I like banana
I like cherry
Count: 0
Count: 1
Count: 2
Count: 3
Count: 4
0: apple
1: banana
2: cherry
T-minus 5...
T-minus 4...
T-minus 3...
T-minus 2...
T-minus 1...
Liftoff!
0 1 2 4 5 6 `,
  },
  resources: [
    {
      type: 'video',
      title: 'Python If Else and Loops – Beginner Tutorial',
      url: 'https://www.youtube.com/watch?v=Zp5MuPOtsSY',
      platform: 'YouTube',
      duration: '25 min',
    },
    {
      type: 'interactive',
      title: 'W3Schools Python Conditions',
      url: 'https://www.w3schools.com/python/python_conditions.asp',
      platform: 'W3Schools',
    },
    {
      type: 'docs',
      title: 'More Control Flow Tools (Official Docs)',
      url: 'https://docs.python.org/3/tutorial/controlflow.html',
      platform: 'Python.org',
    },
    {
      type: 'article',
      title: 'Python Conditional Statements – Real Python',
      url: 'https://realpython.com/python-conditional-statements/',
      platform: 'Real Python',
    },
  ],
  exercises: [
    {
      prompt:
        'Write a program that checks if a number is positive, negative, or zero, and prints an appropriate message.',
      solution: `number = -7

if number > 0:
    print(f"{number} is positive")
elif number < 0:
    print(f"{number} is negative")
else:
    print("The number is zero")`,
      explanation:
        'This exercise practices the if/elif/else pattern with comparison operators. It shows how to handle three mutually exclusive cases — a very common real-world pattern.',
    },
    {
      prompt:
        'Use a for loop to print the multiplication table for 7 (from 7×1 to 7×10).',
      solution: `for i in range(1, 11):
    result = 7 * i
    print(f"7 x {i} = {result}")`,
      explanation:
        'This exercise teaches range() with start and stop arguments and shows how for loops eliminate repetitive code. Without a loop you would need 10 separate print statements.',
    },
    {
      prompt:
        'Write a while loop that starts at 1 and doubles the number each iteration, printing each value, until the number exceeds 1000.',
      solution: `number = 1
while number <= 1000:
    print(number)
    number *= 2`,
      explanation:
        'This exercise demonstrates when to use a while loop instead of a for loop — when you do not know in advance how many iterations are needed. The loop runs until the condition becomes False.',
    },
  ],
};
