import { Module } from '../../types';

export const webModule3: Module = {
  id: "web-3",
  phase: "ADVANCED",
  title: "Building REST APIs",
  icon: "🔌",
  difficulty: "Advanced",
  estimatedTime: "8-10 hours",
  summary:
    "REST APIs let different applications communicate over HTTP. Build APIs with Flask that mobile apps, frontends, and other services can consume.",
  deepExplanation: `REST (Representational State Transfer) is a design pattern for web APIs. The core idea is simple: resources are nouns (users, products, orders), and HTTP methods are verbs (GET = read, POST = create, PUT = update, DELETE = remove).

A well-designed REST API is predictable. If you know the pattern, you can guess the endpoints:
  GET    /tasks       → list all tasks
  GET    /tasks/5     → get task with ID 5
  POST   /tasks       → create a new task
  PUT    /tasks/5     → update task 5
  DELETE /tasks/5     → delete task 5

JSON is the universal data format for APIs. When a client sends data (POST/PUT), it sends JSON in the request body. When the server responds, it sends JSON back.

HTTP status codes communicate what happened:
  200 OK            → success (GET, PUT)
  201 Created       → resource created (POST)
  204 No Content    → success, nothing to return (DELETE)
  400 Bad Request   → client sent invalid data
  404 Not Found     → resource doesn't exist
  500 Server Error  → something broke on the server

In Flask, request.get_json() parses incoming JSON, and jsonify() creates JSON responses. You can test your API using PowerShell's Invoke-RestMethod command or install a tool like Postman.

On Windows, install Flask if you haven't:

  py -m pip install flask

Test endpoints from PowerShell:

  Invoke-RestMethod -Uri http://localhost:5000/api/tasks -Method GET`,
  keyTakeaways: [
    "HTTP methods map to CRUD: GET=Read, POST=Create, PUT=Update, DELETE=Remove",
    "Use jsonify() to return proper JSON responses with correct Content-Type headers",
    "Status codes communicate results — 200 for success, 404 for not found, 201 for created",
    "request.get_json() parses incoming JSON from the request body",
  ],
  codeExample: {
    title: "Complete CRUD API for Tasks",
    description:
      "A full REST API with GET (list/detail), POST (create), PUT (update), and DELETE endpoints, using proper HTTP status codes.",
    code: `from flask import Flask, jsonify, request, abort

app = Flask(__name__)

# In-memory storage (use a database in production)
tasks = [
    {"id": 1, "title": "Learn Flask", "completed": False},
    {"id": 2, "title": "Build an API", "completed": False},
]
next_id = 3

@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    """List all tasks."""
    return jsonify(tasks), 200

@app.route("/api/tasks/<int:task_id>", methods=["GET"])
def get_task(task_id):
    """Get a single task by ID."""
    task = next((t for t in tasks if t["id"] == task_id), None)
    if task is None:
        return jsonify({"error": "Task not found"}), 404
    return jsonify(task), 200

@app.route("/api/tasks", methods=["POST"])
def create_task():
    """Create a new task."""
    global next_id
    data = request.get_json()

    if not data or "title" not in data:
        return jsonify({"error": "Title is required"}), 400

    new_task = {
        "id": next_id,
        "title": data["title"],
        "completed": data.get("completed", False)
    }
    tasks.append(new_task)
    next_id += 1
    return jsonify(new_task), 201

@app.route("/api/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):
    """Update an existing task."""
    task = next((t for t in tasks if t["id"] == task_id), None)
    if task is None:
        return jsonify({"error": "Task not found"}), 404

    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided"}), 400

    task["title"] = data.get("title", task["title"])
    task["completed"] = data.get("completed", task["completed"])
    return jsonify(task), 200

@app.route("/api/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    """Delete a task."""
    global tasks
    original_len = len(tasks)
    tasks = [t for t in tasks if t["id"] != task_id]

    if len(tasks) == original_len:
        return jsonify({"error": "Task not found"}), 404
    return "", 204

if __name__ == "__main__":
    app.run(debug=True)`,
    output: `C:\\Projects\\myapp> py api.py
 * Running on http://127.0.0.1:5000

# PowerShell — List all tasks:
PS> Invoke-RestMethod -Uri http://localhost:5000/api/tasks
id title        completed
-- -----        ---------
 1 Learn Flask      False
 2 Build an API     False

# PowerShell — Create a task:
PS> $body = '{"title": "Deploy app"}'
PS> Invoke-RestMethod -Uri http://localhost:5000/api/tasks -Method POST -Body $body -ContentType "application/json"
id        : 3
title     : Deploy app
completed : False

# PowerShell — Delete a task:
PS> Invoke-RestMethod -Uri http://localhost:5000/api/tasks/1 -Method DELETE`,
  },
  resources: [
    {
      type: "docs",
      title: "Flask — API Development Quickstart",
      url: "https://flask.palletsprojects.com/en/latest/quickstart/#apis-with-json",
      platform: "Pallets Projects",
    },
    {
      type: "video",
      title: "REST API with Flask — Tech With Tim",
      url: "https://www.youtube.com/watch?v=GMppyAPbLYk",
      platform: "YouTube",
      duration: "45 minutes",
    },
    {
      type: "article",
      title: "RESTful API Design — Best Practices",
      url: "https://restfulapi.net/",
      platform: "restfulapi.net",
    },
    {
      type: "interactive",
      title: "Postman Learning Center — API Testing",
      url: "https://learning.postman.com/docs/getting-started/introduction/",
      platform: "Postman",
      duration: "2-3 hours",
    },
  ],
  exercises: [
    {
      prompt:
        "Create a REST API for a 'books' resource with endpoints to list all books (GET /api/books) and get a single book by ID (GET /api/books/<id>). Store books in a list with fields: id, title, author, and year. Start with 3 hardcoded books. Return 404 with an error message if a book ID is not found.",
      solution: `from flask import Flask, jsonify

app = Flask(__name__)

books = [
    {"id": 1, "title": "Python Crash Course", "author": "Eric Matthes", "year": 2023},
    {"id": 2, "title": "Automate the Boring Stuff", "author": "Al Sweigart", "year": 2019},
    {"id": 3, "title": "Fluent Python", "author": "Luciano Ramalho", "year": 2022},
]

@app.route("/api/books", methods=["GET"])
def get_books():
    return jsonify(books), 200

@app.route("/api/books/<int:book_id>", methods=["GET"])
def get_book(book_id):
    book = next((b for b in books if b["id"] == book_id), None)
    if book is None:
        return jsonify({"error": "Book not found"}), 404
    return jsonify(book), 200

if __name__ == "__main__":
    app.run(debug=True)`,
      explanation:
        "The <int:book_id> in the route is a URL variable — Flask extracts it from the URL and passes it as a function argument. The next() function with a generator expression is a clean way to find an item in a list. Returning a tuple like (jsonify(...), 404) sets both the response body and the HTTP status code.",
    },
    {
      prompt:
        "Add POST and DELETE endpoints to the books API. POST /api/books should accept JSON with title, author, and year (all required) and return 201 on success or 400 if any field is missing. DELETE /api/books/<id> should return 204 on success or 404 if not found.",
      solution: `from flask import Flask, jsonify, request

app = Flask(__name__)

books = [
    {"id": 1, "title": "Python Crash Course", "author": "Eric Matthes", "year": 2023},
]
next_id = 2

@app.route("/api/books", methods=["GET"])
def get_books():
    return jsonify(books), 200

@app.route("/api/books", methods=["POST"])
def create_book():
    global next_id
    data = request.get_json()

    if not data:
        return jsonify({"error": "Request body must be JSON"}), 400

    required = ["title", "author", "year"]
    missing = [f for f in required if f not in data]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    new_book = {
        "id": next_id,
        "title": data["title"],
        "author": data["author"],
        "year": data["year"]
    }
    books.append(new_book)
    next_id += 1
    return jsonify(new_book), 201

@app.route("/api/books/<int:book_id>", methods=["DELETE"])
def delete_book(book_id):
    global books
    original_len = len(books)
    books = [b for b in books if b["id"] != book_id]
    if len(books) == original_len:
        return jsonify({"error": "Book not found"}), 404
    return "", 204

if __name__ == "__main__":
    app.run(debug=True)`,
      explanation:
        "Validation is critical in APIs — never trust client input. We check that the request body is valid JSON, then verify all required fields are present. The 201 status code means 'Created' and is the correct response for successful POST requests. The 204 status code means 'No Content' — the delete worked but there's nothing to return.",
    },
    {
      prompt:
        "Add query parameter filtering to GET /api/books. Support ?author=name to filter by author (partial match, case-insensitive) and ?year=2023 to filter by exact year. Both filters should work together.",
      solution: `from flask import Flask, jsonify, request

app = Flask(__name__)

books = [
    {"id": 1, "title": "Python Crash Course", "author": "Eric Matthes", "year": 2023},
    {"id": 2, "title": "Automate the Boring Stuff", "author": "Al Sweigart", "year": 2019},
    {"id": 3, "title": "Fluent Python", "author": "Luciano Ramalho", "year": 2022},
    {"id": 4, "title": "Effective Python", "author": "Brett Slatkin", "year": 2019},
]

@app.route("/api/books", methods=["GET"])
def get_books():
    results = books

    # Filter by author (partial, case-insensitive)
    author_filter = request.args.get("author")
    if author_filter:
        results = [
            b for b in results
            if author_filter.lower() in b["author"].lower()
        ]

    # Filter by year (exact match)
    year_filter = request.args.get("year")
    if year_filter:
        try:
            year_val = int(year_filter)
            results = [b for b in results if b["year"] == year_val]
        except ValueError:
            return jsonify({"error": "year must be a number"}), 400

    return jsonify(results), 200

if __name__ == "__main__":
    app.run(debug=True)

# Test in PowerShell:
# Invoke-RestMethod http://localhost:5000/api/books?author=al
# Returns books by Al Sweigart and Luciano Ramalho
#
# Invoke-RestMethod "http://localhost:5000/api/books?year=2019"
# Returns books from 2019`,
      explanation:
        "request.args.get() reads query parameters from the URL. By chaining filters (each one narrows down the results list), both parameters work together naturally. The try/except handles invalid year values gracefully. Partial case-insensitive matching uses Python's 'in' operator with .lower() — a simple but effective search approach.",
    },
  ],
};
