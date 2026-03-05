import { Module } from '../../types';

export const coreModule4: Module = {
  id: 'core-4',
  phase: 'FOUNDATION',
  title: 'Variables, Data Types & Operators',
  icon: '📦',
  difficulty: 'Beginner',
  estimatedTime: '3-4 hours',
  summary:
    "Variables are like labeled boxes that store information. You give a box a name, put something inside, and later use the name to retrieve it. Python has different types for different kinds of data.",
  deepExplanation: `Think of your computer's memory as a massive warehouse with billions of tiny storage slots. When you write \`age = 25\`, you're telling Python: 'Reserve a slot, label it age, and store the number 25 there.' The label (variable name) is for YOU — the computer only cares about the memory address.

Python is 'dynamically typed', meaning you don't have to declare what kind of data a variable will hold — Python figures it out. This is different from languages like Java where you must write \`int age = 25\`. Dynamic typing makes Python faster to write but means you need to be mindful of what's in your variables.

Strings are text wrapped in quotes. Integers are whole numbers. Floats are decimal numbers. Booleans are True/False values. Lists are ordered collections (like a numbered shopping list). Dictionaries are key-value pairs (like a real dictionary: word → definition).

Understanding these types is crucial because operations behave differently depending on the type: \`"3" + "4"\` gives \`"34"\` (string concatenation), while \`3 + 4\` gives \`7\` (math).`,
  keyTakeaways: [
    'Variables store data with a name you choose — use descriptive names like `user_age` not `x`',
    'Strings (text), Integers (whole numbers), Floats (decimals), Booleans (True/False) are the basic types',
    'Lists hold ordered collections; Dictionaries hold key-value pairs',
    'Operators like +, -, *, / work on numbers; + also concatenates strings',
  ],
  codeExample: {
    title: 'Working with Variables & Types',
    description:
      'Create variables of different types, check their types, and see how operators behave with each.',
    code: `# Strings — text data (use single or double quotes)
name = "Alice"
greeting = 'Hello'
full_greeting = greeting + ", " + name + "!"
print(full_greeting)

# Integers — whole numbers
age = 30
birth_year = 2024 - age
print(f"{name} was born around {birth_year}")

# Floats — decimal numbers
price = 19.99
tax_rate = 0.08
total = price * (1 + tax_rate)
print(f"Total: \${total:.2f}")

# Booleans — True or False
is_adult = age >= 18
print(f"Is adult? {is_adult}")

# Check types with type()
print(type(name))      # <class 'str'>
print(type(age))       # <class 'int'>
print(type(price))     # <class 'float'>
print(type(is_adult))  # <class 'bool'>

# Lists — ordered, changeable collections
colors = ["red", "green", "blue"]
colors.append("yellow")
print(colors)
print(f"First color: {colors[0]}")

# Dictionaries — key-value pairs
person = {
    "name": "Alice",
    "age": 30,
    "city": "New York"
}
print(person["name"])
print(person.get("email", "Not provided"))

# Type matters! Compare these:
print("3" + "4")   # "34" (string concatenation)
print(3 + 4)       # 7 (addition)`,
    output: `Hello, Alice!
Alice was born around 1994
Total: $21.59
Is adult? True
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
['red', 'green', 'blue', 'yellow']
First color: red
Alice
Not provided
34
7`,
  },
  resources: [
    {
      type: 'video',
      title: 'Python Variables and Data Types for Beginners',
      url: 'https://www.youtube.com/watch?v=cQT33yu9pY8',
      platform: 'YouTube',
      duration: '20 min',
    },
    {
      type: 'interactive',
      title: 'W3Schools Python Variables Tutorial',
      url: 'https://www.w3schools.com/python/python_variables.asp',
      platform: 'W3Schools',
    },
    {
      type: 'docs',
      title: 'Python Built-in Types (Official Docs)',
      url: 'https://docs.python.org/3/library/stdtypes.html',
      platform: 'Python.org',
    },
    {
      type: 'article',
      title: 'Variables in Python – Real Python',
      url: 'https://realpython.com/python-variables/',
      platform: 'Real Python',
    },
  ],
  exercises: [
    {
      prompt:
        'Create variables for your name (string), age (integer), and height in meters (float). Print a sentence using all three with an f-string.',
      solution: `name = "George"
age = 25
height = 1.80
print(f"My name is {name}, I'm {age} years old, and {height}m tall.")`,
      explanation:
        'This exercise practices creating variables of three fundamental types (str, int, float) and combining them in an f-string, which is the modern Python way to embed variables inside text.',
    },
    {
      prompt:
        'Create a list of 4 favorite foods. Add a 5th food, then print the second item and the total count.',
      solution: `foods = ["pizza", "sushi", "tacos", "pasta"]
foods.append("ice cream")
print(f"Second food: {foods[1]}")
print(f"Total foods: {len(foods)}")`,
      explanation:
        'This exercise teaches list creation, the append() method for adding items, zero-based indexing (index 1 is the second item), and the len() function for counting elements.',
    },
    {
      prompt:
        'Create a dictionary representing a book with keys for title, author, year, and pages. Print each value and check the type of the year value.',
      solution: `book = {
    "title": "Python Crash Course",
    "author": "Eric Matthes",
    "year": 2023,
    "pages": 544
}
print(f"Title: {book['title']}")
print(f"Author: {book['author']}")
print(f"Year: {book['year']}")
print(f"Pages: {book['pages']}")
print(f"Type of year: {type(book['year'])}")`,
      explanation:
        'This exercise practices dictionary creation with mixed value types and accessing values by key. It also reinforces using type() to inspect data, showing that dictionary values retain their original types.',
    },
  ],
};
