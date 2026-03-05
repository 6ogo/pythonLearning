import { Module } from '../../types';

export const webModule2: Module = {
  id: "web-2",
  phase: "INTERMEDIATE",
  title: "Databases & SQL with Python",
  icon: "🗄️",
  difficulty: "Intermediate",
  estimatedTime: "8-10 hours",
  summary:
    "Databases store data permanently and let you query it efficiently. SQLite comes built into Python — no installation needed. Learn SQL basics and how to connect databases to your Python applications.",
  deepExplanation: `Files are fine for small data, but databases handle millions of records efficiently. SQL (Structured Query Language) is how you talk to databases. SQLite is unique — it's a database in a single file (no server needed), and Python includes it by default via the sqlite3 module.

Think of a database table like an Excel spreadsheet with strict rules: every column has a defined type (TEXT, INTEGER, REAL), and SQL lets you search, filter, sort, and join data across tables instantly. The four fundamental operations are called CRUD: Create (INSERT), Read (SELECT), Update (UPDATE), and Delete (DELETE).

A connection object represents your link to the database file. A cursor executes SQL commands and fetches results. Always use parameterized queries with ? placeholders instead of string formatting — this prevents SQL injection attacks where malicious input can destroy or steal your data.

For production applications, you'd use PostgreSQL or MySQL, but the SQL syntax is 95% the same as SQLite. Learning SQLite first means you can switch databases later with minimal code changes.

On Windows, no installation is needed — just open Command Prompt and run:

  py -c "import sqlite3; print(sqlite3.sqlite_version)"

This confirms SQLite is ready to use.`,
  keyTakeaways: [
    "sqlite3 is built into Python — no installation required",
    "CREATE TABLE defines the structure (columns and their types)",
    "INSERT / SELECT / UPDATE / DELETE handle all CRUD operations",
    "Always use parameterized queries with ? placeholders to prevent SQL injection",
  ],
  codeExample: {
    title: "Complete SQLite CRUD with Python",
    description:
      "Create a database, define a table, insert records, query with filters, and wrap it all in reusable Python functions.",
    code: `import sqlite3

def get_connection(db_path="contacts.db"):
    """Connect to SQLite database (creates file if it doesn't exist)."""
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row  # Access columns by name
    return conn

def create_table(conn):
    """Create the contacts table if it doesn't exist."""
    conn.execute("""
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    conn.commit()

def add_contact(conn, name, email, phone=None):
    """Insert a new contact using parameterized query."""
    conn.execute(
        "INSERT INTO contacts (name, email, phone) VALUES (?, ?, ?)",
        (name, email, phone)
    )
    conn.commit()

def get_all_contacts(conn):
    """Retrieve all contacts."""
    cursor = conn.execute("SELECT * FROM contacts ORDER BY name")
    return cursor.fetchall()

def search_contacts(conn, keyword):
    """Search contacts by name or email."""
    cursor = conn.execute(
        "SELECT * FROM contacts WHERE name LIKE ? OR email LIKE ?",
        (f"%{keyword}%", f"%{keyword}%")
    )
    return cursor.fetchall()

def delete_contact(conn, contact_id):
    """Delete a contact by ID."""
    conn.execute("DELETE FROM contacts WHERE id = ?", (contact_id,))
    conn.commit()

# --- Main usage ---
if __name__ == "__main__":
    conn = get_connection()
    create_table(conn)

    # Add contacts
    add_contact(conn, "Alice Smith", "alice@example.com", "555-0101")
    add_contact(conn, "Bob Jones", "bob@example.com", "555-0102")
    add_contact(conn, "Charlie Brown", "charlie@example.com")

    # Query all
    print("All contacts:")
    for row in get_all_contacts(conn):
        print(f"  {row['id']}: {row['name']} - {row['email']}")

    # Search
    print("\\nSearch for 'alice':")
    for row in search_contacts(conn, "alice"):
        print(f"  {row['name']} - {row['email']}")

    conn.close()`,
    output: `C:\\Projects\\myapp> py database.py
All contacts:
  1: Alice Smith - alice@example.com
  2: Bob Jones - bob@example.com
  3: Charlie Brown - charlie@example.com

Search for 'alice':
  Alice Smith - alice@example.com`,
  },
  resources: [
    {
      type: "docs",
      title: "Python sqlite3 Official Documentation",
      url: "https://docs.python.org/3/library/sqlite3.html",
      platform: "Python Docs",
    },
    {
      type: "interactive",
      title: "SQLBolt — Learn SQL with Interactive Exercises",
      url: "https://sqlbolt.com/",
      platform: "SQLBolt",
      duration: "3-4 hours",
    },
    {
      type: "video",
      title: "SQLite Databases with Python — Corey Schafer",
      url: "https://www.youtube.com/watch?v=pd-0G0MigUA",
      platform: "YouTube",
      duration: "30 minutes",
    },
    {
      type: "course",
      title: "Databases and SQL for Data Science — IBM",
      url: "https://www.coursera.org/learn/sql-data-science",
      platform: "Coursera",
      duration: "20 hours",
    },
  ],
  exercises: [
    {
      prompt:
        "Create a SQLite database called 'tasks.db' with a table named 'tasks' that has columns: id (auto-increment primary key), title (text, required), completed (integer, default 0), and created_at (timestamp, default current time). Insert 3 sample tasks and print them all.",
      solution: `import sqlite3

conn = sqlite3.connect("tasks.db")
conn.row_factory = sqlite3.Row

conn.execute("""
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
""")

# Insert sample tasks
tasks = ["Learn SQL basics", "Build a Flask app", "Deploy to production"]
for task in tasks:
    conn.execute("INSERT INTO tasks (title) VALUES (?)", (task,))
conn.commit()

# Print all tasks
cursor = conn.execute("SELECT * FROM tasks")
for row in cursor.fetchall():
    status = "Done" if row["completed"] else "Pending"
    print(f"[{status}] {row['id']}: {row['title']} (created: {row['created_at']})")

conn.close()`,
      explanation:
        "AUTOINCREMENT makes SQLite assign unique IDs automatically. DEFAULT values fill in when you don't provide them — so 'completed' starts at 0 (false) and 'created_at' gets the current time. The ? placeholder in the INSERT prevents SQL injection even though our data here is safe.",
    },
    {
      prompt:
        "Write a function that takes a SQLite connection and a status (True/False) and returns all tasks matching that completion status. Use a parameterized query. Test it by marking one task as completed first.",
      solution: `import sqlite3

conn = sqlite3.connect("tasks.db")
conn.row_factory = sqlite3.Row

def get_tasks_by_status(conn, completed):
    """Return tasks filtered by completion status."""
    cursor = conn.execute(
        "SELECT * FROM tasks WHERE completed = ?",
        (int(completed),)
    )
    return cursor.fetchall()

def mark_completed(conn, task_id):
    """Mark a task as completed."""
    conn.execute(
        "UPDATE tasks SET completed = 1 WHERE id = ?",
        (task_id,)
    )
    conn.commit()

# Mark task 1 as done
mark_completed(conn, 1)

# Get pending tasks
print("Pending tasks:")
for row in get_tasks_by_status(conn, False):
    print(f"  {row['id']}: {row['title']}")

# Get completed tasks
print("\\nCompleted tasks:")
for row in get_tasks_by_status(conn, True):
    print(f"  {row['id']}: {row['title']}")

conn.close()`,
      explanation:
        "SQLite stores booleans as integers (0 = False, 1 = True), so we convert with int(completed). The UPDATE statement modifies existing rows — the WHERE clause is critical, or it would update every row. Parameterized queries ensure the task_id value is treated as data, never as SQL code.",
    },
    {
      prompt:
        "Write a Python script that creates a 'students' table and a 'grades' table with a foreign key relationship. Insert some students with grades, then write a JOIN query that prints each student's name alongside their grade.",
      solution: `import sqlite3

conn = sqlite3.connect("school.db")
conn.execute("PRAGMA foreign_keys = ON")  # Enable FK support
conn.row_factory = sqlite3.Row

# Create tables
conn.execute("""
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
    )
""")
conn.execute("""
    CREATE TABLE IF NOT EXISTS grades (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER NOT NULL,
        subject TEXT NOT NULL,
        score INTEGER NOT NULL,
        FOREIGN KEY (student_id) REFERENCES students(id)
    )
""")

# Insert students
conn.execute("INSERT INTO students (name) VALUES (?)", ("Alice",))
conn.execute("INSERT INTO students (name) VALUES (?)", ("Bob",))

# Insert grades
conn.execute("INSERT INTO grades (student_id, subject, score) VALUES (?, ?, ?)", (1, "Math", 92))
conn.execute("INSERT INTO grades (student_id, subject, score) VALUES (?, ?, ?)", (1, "Science", 88))
conn.execute("INSERT INTO grades (student_id, subject, score) VALUES (?, ?, ?)", (2, "Math", 76))
conn.commit()

# JOIN query
cursor = conn.execute("""
    SELECT students.name, grades.subject, grades.score
    FROM students
    JOIN grades ON students.id = grades.student_id
    ORDER BY students.name, grades.subject
""")

print("Student Grades:")
for row in cursor.fetchall():
    print(f"  {row['name']}: {row['subject']} = {row['score']}")

conn.close()`,
      explanation:
        "Foreign keys create relationships between tables — each grade row points to a student via student_id. The JOIN query combines rows from both tables where the IDs match. PRAGMA foreign_keys = ON is required in SQLite to enforce foreign key constraints (it's off by default). This relational model is the foundation of all database design.",
    },
  ],
};
