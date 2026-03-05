import { Module } from '../../types';

export const webModule4: Module = {
  id: "web-4",
  phase: "ADVANCED",
  title: "Frontend Integration",
  icon: "🎨",
  difficulty: "Advanced",
  estimatedTime: "6-8 hours",
  summary:
    "Connect your Python backend to a frontend. Learn Jinja2 templates for server-rendered pages, and how to serve a separate frontend that calls your API.",
  deepExplanation: `There are two main approaches to building web apps with Flask:

1. Server-Side Rendering (SSR): Flask generates complete HTML pages using Jinja2 templates before sending them to the browser. The browser receives ready-to-display HTML. This is simpler and great for content-heavy sites.

2. Client-Side Rendering: A JavaScript frontend (React, Vue, or plain JS) runs in the browser and calls your Flask API for data. Flask serves the initial HTML/JS files, then the frontend takes over. This is how modern single-page applications (SPAs) work.

Jinja2 is Flask's template engine. Templates are HTML files with special syntax:
  {{ variable }}        → outputs a value
  {% if condition %}    → conditional logic
  {% for item in list %} → loops
  {% extends "base.html" %} → template inheritance

Template inheritance is powerful — you define a base layout once (navigation, footer, styles) and child templates fill in the unique content. This keeps your HTML DRY (Don't Repeat Yourself).

Static files (CSS, JavaScript, images) go in a static/ folder. Flask serves them automatically at the /static/ URL path.

For cross-origin API access (when your frontend runs on a different port or domain), you need CORS (Cross-Origin Resource Sharing). Install flask-cors on Windows:

  py -m pip install flask-cors

Your project structure typically looks like:

  C:\\Projects\\myapp\\
      app.py
      templates\\
          base.html
          index.html
          about.html
      static\\
          style.css
          script.js`,
  keyTakeaways: [
    "Jinja2 uses {{ variable }} for output and {% tag %} for logic in HTML templates",
    "Template inheritance with {% extends 'base.html' %} avoids repeating layout code",
    "Static files (CSS, JS, images) go in the static/ folder and are served at /static/",
    "Use flask-cors to allow cross-origin API access when frontend and backend are separate",
  ],
  codeExample: {
    title: "Jinja2 Templates with Base Layout and API Fetch",
    description:
      "A Flask app demonstrating template inheritance, dynamic data rendering, and a JavaScript fetch() call to an API endpoint.",
    code: `# app.py
from flask import Flask, render_template, jsonify

app = Flask(__name__)

# Sample data
books = [
    {"id": 1, "title": "Python Crash Course", "author": "Eric Matthes"},
    {"id": 2, "title": "Fluent Python", "author": "Luciano Ramalho"},
    {"id": 3, "title": "Automate the Boring Stuff", "author": "Al Sweigart"},
]

@app.route("/")
def index():
    return render_template("index.html", books=books, page_title="Home")

@app.route("/about")
def about():
    return render_template("about.html", page_title="About")

@app.route("/api/books")
def api_books():
    return jsonify(books)

if __name__ == "__main__":
    app.run(debug=True)


# --- templates/base.html ---
# <!DOCTYPE html>
# <html lang="en">
# <head>
#     <meta charset="UTF-8">
#     <title>{{ page_title }} | Book App</title>
#     <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
# </head>
# <body>
#     <nav>
#         <a href="/">Home</a> | <a href="/about">About</a>
#     </nav>
#     <main>
#         {% block content %}{% endblock %}
#     </main>
#     <footer>Built with Flask</footer>
# </body>
# </html>


# --- templates/index.html ---
# {% extends "base.html" %}
# {% block content %}
#     <h1>Book List</h1>
#     <ul>
#     {% for book in books %}
#         <li><strong>{{ book.title }}</strong> by {{ book.author }}</li>
#     {% endfor %}
#     </ul>
#
#     <h2>Live API Data</h2>
#     <div id="api-data">Loading...</div>
#     <script>
#         fetch("/api/books")
#             .then(response => response.json())
#             .then(data => {
#                 const div = document.getElementById("api-data");
#                 div.innerHTML = data
#                     .map(b => b.title + " by " + b.author)
#                     .join("<br>");
#             });
#     </script>
# {% endblock %}


# --- templates/about.html ---
# {% extends "base.html" %}
# {% block content %}
#     <h1>About</h1>
#     <p>A demo app showing Jinja2 templates and API integration.</p>
# {% endblock %}`,
    output: `C:\\Projects\\myapp> py app.py
 * Running on http://127.0.0.1:5000

# Browser at http://localhost:5000/ shows:
# ┌─────────────────────────────────────┐
# │ Home | About                        │
# │                                     │
# │ Book List                           │
# │ • Python Crash Course by Eric M.    │
# │ • Fluent Python by Luciano R.       │
# │ • Automate the Boring Stuff by Al S.│
# │                                     │
# │ Live API Data                       │
# │ Python Crash Course by Eric Matthes │
# │ Fluent Python by Luciano Ramalho    │
# │ Automate the Boring Stuff by Al S.  │
# │                                     │
# │ Built with Flask                    │
# └─────────────────────────────────────┘`,
  },
  resources: [
    {
      type: "docs",
      title: "Jinja2 Template Documentation",
      url: "https://jinja.palletsprojects.com/en/latest/templates/",
      platform: "Pallets Projects",
    },
    {
      type: "video",
      title: "Flask Templates & Static Files — Corey Schafer",
      url: "https://www.youtube.com/watch?v=QnDWIZuWYW0",
      platform: "YouTube",
      duration: "30 minutes",
    },
    {
      type: "docs",
      title: "Flask-CORS Documentation",
      url: "https://flask-cors.readthedocs.io/",
      platform: "Read the Docs",
    },
    {
      type: "article",
      title: "Serving a React App with Flask",
      url: "https://blog.miguelgrinberg.com/post/how-to-deploy-a-react-router-flask-application",
      platform: "miguelgrinberg.com",
    },
  ],
  exercises: [
    {
      prompt:
        "Create a Flask app with a base template (base.html) that includes a navigation bar and a footer. Then create two child templates: index.html (showing a welcome message) and contact.html (showing a contact form with name and email fields). Use template inheritance so both pages share the same layout.",
      solution: `# app.py
from flask import Flask, render_template, request

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/contact", methods=["GET", "POST"])
def contact():
    if request.method == "POST":
        name = request.form.get("name")
        email = request.form.get("email")
        return render_template("contact.html", message=f"Thanks, {name}! We'll email {email}.")
    return render_template("contact.html", message=None)

if __name__ == "__main__":
    app.run(debug=True)

# templates/base.html:
# <!DOCTYPE html>
# <html>
# <head><title>{% block title %}My Site{% endblock %}</title></head>
# <body>
#   <nav><a href="/">Home</a> | <a href="/contact">Contact</a></nav>
#   <main>{% block content %}{% endblock %}</main>
#   <footer>Copyright 2025</footer>
# </body>
# </html>

# templates/index.html:
# {% extends "base.html" %}
# {% block title %}Home{% endblock %}
# {% block content %}<h1>Welcome!</h1><p>This is the home page.</p>{% endblock %}

# templates/contact.html:
# {% extends "base.html" %}
# {% block title %}Contact{% endblock %}
# {% block content %}
#   <h1>Contact Us</h1>
#   {% if message %}<p>{{ message }}</p>{% endif %}
#   <form method="POST">
#     <input name="name" placeholder="Your name" required><br>
#     <input name="email" type="email" placeholder="Your email" required><br>
#     <button type="submit">Send</button>
#   </form>
# {% endblock %}`,
      explanation:
        "{% extends 'base.html' %} tells Jinja2 to use the base layout. {% block content %} defines a replaceable section — child templates fill it in. The contact form uses method='POST' so data is sent in the request body (not the URL). request.form.get() reads the submitted values. The {% if message %} conditional only shows the thank-you text after submission.",
    },
    {
      prompt:
        "Add a static CSS file (static/style.css) to your Flask app that styles the navigation bar and page content. Link it in base.html using Flask's url_for() function. Add at least 3 CSS rules.",
      solution: `# In templates/base.html, add to <head>:
# <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">

# static/style.css:
# body {
#     font-family: Arial, sans-serif;
#     max-width: 800px;
#     margin: 0 auto;
#     padding: 20px;
#     background-color: #f5f5f5;
# }
#
# nav {
#     background-color: #333;
#     padding: 10px 20px;
#     border-radius: 5px;
#     margin-bottom: 20px;
# }
#
# nav a {
#     color: white;
#     text-decoration: none;
#     margin-right: 15px;
# }
#
# nav a:hover {
#     text-decoration: underline;
# }
#
# footer {
#     margin-top: 40px;
#     padding-top: 10px;
#     border-top: 1px solid #ccc;
#     color: #888;
#     font-size: 0.9em;
# }

# Create the file at: C:\\Projects\\myapp\\static\\style.css
# Flask automatically serves it at /static/style.css`,
      explanation:
        "url_for('static', filename='style.css') generates the correct URL path to your static file — never hardcode '/static/style.css' because the path could change in different deployments. Flask looks for a folder named 'static' in your project root by default. The CSS file is loaded once by the browser and cached, so all pages sharing base.html get the same styling.",
    },
    {
      prompt:
        "Create a page that uses JavaScript fetch() to call a Flask API endpoint and display the results dynamically. The API should return a list of tasks as JSON. The page should show a loading message, then replace it with the task list when data arrives. Handle fetch errors gracefully.",
      solution: `# app.py
from flask import Flask, render_template, jsonify

app = Flask(__name__)

tasks = [
    {"id": 1, "title": "Learn Jinja2", "done": True},
    {"id": 2, "title": "Build REST API", "done": False},
    {"id": 3, "title": "Deploy to production", "done": False},
]

@app.route("/")
def index():
    return render_template("tasks.html")

@app.route("/api/tasks")
def get_tasks():
    return jsonify(tasks)

if __name__ == "__main__":
    app.run(debug=True)

# templates/tasks.html (extends base.html):
# {% extends "base.html" %}
# {% block content %}
# <h1>Tasks</h1>
# <div id="task-list">Loading tasks...</div>
# <script>
# fetch("/api/tasks")
#     .then(response => {
#         if (!response.ok) throw new Error("HTTP " + response.status);
#         return response.json();
#     })
#     .then(tasks => {
#         const div = document.getElementById("task-list");
#         if (tasks.length === 0) {
#             div.innerHTML = "<p>No tasks found.</p>";
#             return;
#         }
#         let html = "<ul>";
#         tasks.forEach(task => {
#             const status = task.done ? "&#10003;" : "&#9744;";
#             html += "<li>" + status + " " + task.title + "</li>";
#         });
#         html += "</ul>";
#         div.innerHTML = html;
#     })
#     .catch(error => {
#         document.getElementById("task-list").innerHTML =
#             "<p style='color:red'>Error loading tasks: " + error.message + "</p>";
#     });
# </script>
# {% endblock %}`,
      explanation:
        "This demonstrates the client-side rendering approach. The page loads with a 'Loading...' placeholder, then JavaScript calls the API endpoint asynchronously. The .then() chain processes the response: first checking for HTTP errors, then parsing JSON, then building HTML. The .catch() handles network failures and server errors. This pattern is the foundation of all modern web applications — the same API can serve a web page, mobile app, or another service.",
    },
  ],
};
