import { Module } from '../../types';

export const webModule1: Module = {
  id: "web-1",
  phase: "INTERMEDIATE",
  title: "Flask — Your First Web App",
  icon: "🌶️",
  difficulty: "Intermediate",
  estimatedTime: "6-8 hours",
  summary:
    "Flask is a lightweight Python web framework. In under 10 lines of code, you can create a working web application. It's the perfect starting point for web development.",
  deepExplanation: `The web works on a request-response cycle: a browser sends a request (like typing a URL), and a server sends back a response (HTML, JSON, etc.). Flask handles this cycle for you.

A "route" maps a URL path (like /about) to a Python function. That function returns what the browser should display. Flask is "micro" — it doesn't force a specific database or template engine on you. You add only what you need. This makes it ideal for learning because there's less magic and more understanding.

When a user visits http://localhost:5000/about, Flask looks up which function is decorated with @app.route("/about") and calls it. The return value becomes the HTTP response body. You can return plain strings, HTML, or use jsonify() for JSON.

On Windows, install Flask with:

  py -m pip install flask

Then run your app with:

  py app.py

Flask's built-in development server will start on http://localhost:5000 by default. It includes an auto-reloader that restarts the server when you save changes to your code, and a debugger that shows helpful error pages in the browser.`,
  keyTakeaways: [
    "@app.route() maps URLs to Python functions",
    "flask run or py app.py starts the development server on localhost:5000",
    "Templates go in a templates/ folder and are rendered with render_template()",
    "The request object gives you access to form data, query parameters, and headers",
  ],
  codeExample: {
    title: "Complete Flask App with Three Routes",
    description:
      "A Flask application with a home page, an about page, and a JSON API endpoint — all running on localhost:5000.",
    code: `from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return "<h1>Welcome to My Site</h1><p>Visit /about or /api/status</p>"

@app.route("/about")
def about():
    return "<h1>About</h1><p>This app was built with Flask!</p>"

@app.route("/api/status")
def api_status():
    return jsonify({
        "status": "running",
        "version": "1.0.0",
        "endpoints": ["/", "/about", "/api/status"]
    })

if __name__ == "__main__":
    app.run(debug=True)`,
    output: `C:\\Projects\\myapp> py app.py
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
Press CTRL+C to quit
 * Restarting with stat
 * Debugger is active!

# Visiting http://localhost:5000/ shows:
Welcome to My Site
Visit /about or /api/status

# Visiting http://localhost:5000/api/status returns:
{"endpoints":["/","/about","/api/status"],"status":"running","version":"1.0.0"}`,
  },
  resources: [
    {
      type: "docs",
      title: "Flask Official Documentation",
      url: "https://flask.palletsprojects.com/",
      platform: "Pallets Projects",
    },
    {
      type: "video",
      title: "Flask Tutorial — Corey Schafer",
      url: "https://www.youtube.com/playlist?list=PL-osiE80TeTs4UjLw5MM6OjgkjFeUxCYH",
      platform: "YouTube",
      duration: "10+ hours",
    },
    {
      type: "course",
      title: "The Flask Mega-Tutorial — Miguel Grinberg",
      url: "https://blog.miguelgrinberg.com/post/the-flask-mega-tutorial-part-i-hello-world",
      platform: "miguelgrinberg.com",
      duration: "23 chapters",
    },
    {
      type: "video",
      title: "Flask Crash Course — Traversy Media",
      url: "https://www.youtube.com/watch?v=Z1RJmh_OqeA",
      platform: "YouTube",
      duration: "1 hour",
    },
  ],
  exercises: [
    {
      prompt:
        "Create a minimal Flask application with a single route at '/' that returns 'Hello, World!'. Install Flask using the Windows command and run the app.",
      solution: `# 1. Open Command Prompt and install Flask:
#    py -m pip install flask

# 2. Create app.py:
from flask import Flask

app = Flask(__name__)

@app.route("/")
def hello():
    return "Hello, World!"

if __name__ == "__main__":
    app.run(debug=True)

# 3. Run it:
#    py app.py
# 4. Open http://localhost:5000 in your browser`,
      explanation:
        "Flask(__name__) creates the application instance. The @app.route('/') decorator tells Flask to call the hello() function when someone visits the root URL. app.run(debug=True) starts the development server with auto-reload and error pages enabled.",
    },
    {
      prompt:
        "Add a route '/greet' that reads a 'name' query parameter from the URL (e.g., /greet?name=Alice) and returns a personalized greeting. If no name is provided, default to 'stranger'.",
      solution: `from flask import Flask, request

app = Flask(__name__)

@app.route("/greet")
def greet():
    name = request.args.get("name", "stranger")
    return f"<h1>Hello, {name}!</h1>"

if __name__ == "__main__":
    app.run(debug=True)

# Visit: http://localhost:5000/greet?name=Alice
# Output: Hello, Alice!

# Visit: http://localhost:5000/greet
# Output: Hello, stranger!`,
      explanation:
        "request.args is a dictionary-like object containing query parameters from the URL. The .get() method lets you provide a default value ('stranger') when the parameter is missing. This is how Flask handles GET request data — no form submission needed.",
    },
    {
      prompt:
        "Create a JSON API endpoint at '/api/books' that returns a list of 3 books, each with a 'title', 'author', and 'year' field. Use proper JSON response formatting.",
      solution: `from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/api/books")
def get_books():
    books = [
        {"title": "Python Crash Course", "author": "Eric Matthes", "year": 2023},
        {"title": "Automate the Boring Stuff", "author": "Al Sweigart", "year": 2019},
        {"title": "Fluent Python", "author": "Luciano Ramalho", "year": 2022}
    ]
    return jsonify(books)

if __name__ == "__main__":
    app.run(debug=True)

# GET http://localhost:5000/api/books returns:
# [
#   {"title":"Python Crash Course","author":"Eric Matthes","year":2023},
#   {"title":"Automate the Boring Stuff","author":"Al Sweigart","year":2019},
#   {"title":"Fluent Python","author":"Luciano Ramalho","year":2022}
# ]`,
      explanation:
        "jsonify() converts Python lists and dictionaries into a proper JSON HTTP response with the Content-Type header set to application/json. This is essential for building APIs — frontends and other services expect JSON responses with the correct headers.",
    },
  ],
};
