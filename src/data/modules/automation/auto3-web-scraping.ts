import { Module } from '../../types';

export const autoModule3: Module = {
  id: "auto-3",
  phase: "ADVANCED",
  title: "Web Scraping & Data Extraction",
  icon: "🌐",
  difficulty: "Advanced",
  estimatedTime: "6-8 hours",
  summary:
    "APIs share data voluntarily; web scraping extracts data from web pages. Together, they pull data from virtually any source into Python.",
  deepExplanation: `The internet is the world's largest database, and Python can read it programmatically. There are two main approaches:

**APIs (Application Programming Interfaces)** are the polite way. A server explicitly offers data in a structured format (usually JSON). You send an HTTP request, you get clean data back. APIs are reliable, fast, and the preferred approach. The \`requests\` library makes API calls trivial.

**Web scraping** is the alternative when no API exists. You download the raw HTML of a web page and parse it to extract the data you need. BeautifulSoup turns messy HTML into a navigable tree structure. You search by tag name, CSS class, ID, or any attribute to find the data buried in the page.

How HTTP works in 30 seconds:
1. Your script sends a GET request to a URL (like typing it in a browser).
2. The server sends back HTML (or JSON for APIs) with a status code (200 = OK, 404 = not found, 403 = forbidden).
3. Your script parses the response and extracts data.

**Ethics of scraping:**
- Always check \`robots.txt\` (e.g., https://example.com/robots.txt) — it tells you what's allowed.
- Add delays between requests (\`time.sleep(1)\`) to avoid overwhelming servers.
- Respect rate limits. Getting your IP banned helps nobody.
- If an API exists, use it instead of scraping.
- Don't scrape personal data or copyrighted content without permission.

Install on Windows with:
\`\`\`
py -m pip install requests beautifulsoup4
\`\`\`

BeautifulSoup parses HTML into a tree you can search with methods like \`find()\`, \`find_all()\`, and \`select()\` (CSS selectors). Combined with \`requests\`, you can extract product prices, news headlines, weather data, or anything visible on a web page.`,
  keyTakeaways: [
    "Use requests.get() for HTTP calls — APIs return JSON, websites return HTML",
    "BeautifulSoup parses HTML into a searchable tree with find() and select()",
    "Always prefer APIs over scraping when available — they are faster and more reliable",
    "Respect robots.txt and add delays between requests to be ethical",
    "Install with: py -m pip install requests beautifulsoup4"
  ],
  codeExample: {
    title: "API Call + Web Scraping: Two Ways to Get Data",
    description:
      "Demonstrates fetching structured data from a public JSON API with requests, then scraping an HTML page with BeautifulSoup — both common patterns for data extraction.",
    code: `# Install: py -m pip install requests beautifulsoup4
import requests
from bs4 import BeautifulSoup
import json
from pathlib import Path
import time

data_dir = Path.home() / "Documents" / "PythonData"
data_dir.mkdir(exist_ok=True)

# === Part 1: API Call (the preferred approach) ===
print("--- Fetching from JSONPlaceholder API ---")
response = requests.get("https://jsonplaceholder.typicode.com/posts", params={"_limit": 5})

if response.status_code == 200:
    posts = response.json()  # Parse JSON response
    for post in posts:
        print(f"  [{post['id']}] {post['title'][:50]}...")

    # Save to file
    api_path = data_dir / "api_posts.json"
    with open(api_path, "w", encoding="utf-8") as f:
        json.dump(posts, f, indent=2)
    print(f"  Saved {len(posts)} posts to {api_path}")
else:
    print(f"  Error: HTTP {response.status_code}")

# === Part 2: Web Scraping with BeautifulSoup ===
print("\\n--- Scraping quotes from quotes.toscrape.com ---")
url = "https://quotes.toscrape.com/"
response = requests.get(url)

if response.status_code == 200:
    soup = BeautifulSoup(response.text, "html.parser")
    quotes_data = []

    for quote_div in soup.find_all("div", class_="quote"):
        text = quote_div.find("span", class_="text").get_text()
        author = quote_div.find("small", class_="author").get_text()
        tags = [tag.get_text() for tag in quote_div.find_all("a", class_="tag")]
        quotes_data.append({
            "text": text,
            "author": author,
            "tags": tags
        })
        print(f'  "{text[:60]}..." — {author}')

    # Save scraped data
    scrape_path = data_dir / "scraped_quotes.json"
    with open(scrape_path, "w", encoding="utf-8") as f:
        json.dump(quotes_data, f, indent=2, ensure_ascii=False)
    print(f"\\n  Saved {len(quotes_data)} quotes to {scrape_path}")

# === Part 3: Pagination (scraping multiple pages) ===
print("\\n--- Scraping multiple pages ---")
all_quotes = []
for page in range(1, 4):  # Pages 1-3
    page_url = f"https://quotes.toscrape.com/page/{page}/"
    resp = requests.get(page_url)
    if resp.status_code != 200:
        break
    soup = BeautifulSoup(resp.text, "html.parser")
    page_quotes = soup.find_all("div", class_="quote")
    all_quotes.extend(page_quotes)
    print(f"  Page {page}: {len(page_quotes)} quotes")
    time.sleep(1)  # Be polite — wait between requests

print(f"  Total collected: {len(all_quotes)} quotes")`,
    output: `--- Fetching from JSONPlaceholder API ---
  [1] sunt aut facere repellat provident occaecati exc...
  [2] qui est esse...
  [3] ea molestias quasi exercitationem repellat qui i...
  [4] eum et est occaecati...
  [5] nesciunt quas odio...
  Saved 5 posts to C:\\Users\\YourName\\Documents\\PythonData\\api_posts.json

--- Scraping quotes from quotes.toscrape.com ---
  "The world as we have created it is a process of our..." — Albert Einstein
  "It is our choices, Harry, that show what we truly a..." — J.K. Rowling
  "There are only two ways to live your life. One is a..." — Albert Einstein
  ... (7 more quotes)

  Saved 10 quotes to C:\\Users\\YourName\\Documents\\PythonData\\scraped_quotes.json

--- Scraping multiple pages ---
  Page 1: 10 quotes
  Page 2: 10 quotes
  Page 3: 10 quotes
  Total collected: 30 quotes`
  },
  resources: [
    {
      type: "video",
      title: "Web Scraping with BeautifulSoup and Python",
      url: "https://www.youtube.com/watch?v=87Gx3U0BDlo",
      platform: "YouTube (Corey Schafer)",
      duration: "45 minutes"
    },
    {
      type: "article",
      title: "Beautiful Soup: Build a Web Scraper With Python",
      url: "https://realpython.com/beautiful-soup-web-scraper-python/",
      platform: "Real Python",
      duration: "45 minutes"
    },
    {
      type: "interactive",
      title: "Quotes to Scrape — Practice Scraping Site",
      url: "https://quotes.toscrape.com/",
      platform: "Scraping Sandbox"
    },
    {
      type: "docs",
      title: "Requests: HTTP for Humans",
      url: "https://requests.readthedocs.io/en/latest/",
      platform: "Requests Official Docs"
    }
  ],
  exercises: [
    {
      prompt:
        "Write a script that fetches the top 10 stories from the Hacker News API (https://hacker-news.firebaseio.com/v0/topstories.json) and saves their titles, URLs, and scores to a CSV file.",
      solution: `import requests
import csv
from pathlib import Path

data_dir = Path.home() / "Documents" / "PythonData"
data_dir.mkdir(exist_ok=True)

# Get top story IDs
top_ids = requests.get("https://hacker-news.firebaseio.com/v0/topstories.json").json()[:10]

stories = []
for story_id in top_ids:
    url = f"https://hacker-news.firebaseio.com/v0/item/{story_id}.json"
    story = requests.get(url).json()
    stories.append({
        "title": story.get("title", "N/A"),
        "url": story.get("url", "N/A"),
        "score": story.get("score", 0)
    })
    print(f"  [{story.get('score', 0)}] {story.get('title', 'N/A')}")

csv_path = data_dir / "hacker_news_top10.csv"
with open(csv_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["title", "url", "score"])
    writer.writeheader()
    writer.writerows(stories)

print(f"\\nSaved to {csv_path}")`,
      explanation:
        "The Hacker News API is a great free API for practice. We first fetch the list of top story IDs, then fetch each story's details individually. The .get() method on dictionaries provides a default value if a key is missing, preventing KeyError crashes. csv.DictWriter writes dictionaries directly as CSV rows — much cleaner than manual string formatting."
    },
    {
      prompt:
        "Scrape the titles and prices of all books on the first page of https://books.toscrape.com/ and save them to a JSON file. Include the star rating (extracted from the CSS class).",
      solution: `import requests
from bs4 import BeautifulSoup
import json
from pathlib import Path

data_dir = Path.home() / "Documents" / "PythonData"
data_dir.mkdir(exist_ok=True)

response = requests.get("https://books.toscrape.com/")
soup = BeautifulSoup(response.text, "html.parser")

rating_map = {"One": 1, "Two": 2, "Three": 3, "Four": 4, "Five": 5}
books = []

for article in soup.find_all("article", class_="product_pod"):
    title = article.find("h3").find("a")["title"]
    price = article.find("p", class_="price_color").get_text()
    rating_class = article.find("p", class_="star-rating")["class"]
    # rating_class is like ["star-rating", "Three"]
    star_word = rating_class[1] if len(rating_class) > 1 else "Zero"
    rating = rating_map.get(star_word, 0)

    books.append({
        "title": title,
        "price": price,
        "rating": rating
    })

json_path = data_dir / "books_page1.json"
with open(json_path, "w", encoding="utf-8") as f:
    json.dump(books, f, indent=2)

print(f"Scraped {len(books)} books")
for book in books[:5]:
    print(f"  {'*' * book['rating']} {book['title'][:40]} - {book['price']}")
print(f"\\nSaved to {json_path}")`,
      explanation:
        "books.toscrape.com is a safe practice site designed for learning scraping. The star rating is stored as a CSS class name (e.g., 'star-rating Three'), so we extract the second class and map it to a number. The ['title'] syntax on a tag accesses HTML attributes. This exercise demonstrates a realistic pattern: find repeating elements (articles), extract multiple fields from each, and save structured data."
    },
    {
      prompt:
        "Build a script that checks if a website is up by sending a GET request and checking the status code. Check a list of 5 URLs, add a 1-second delay between each, and print a status report. Save results to a JSON file with timestamps.",
      solution: `import requests
import time
import json
from datetime import datetime
from pathlib import Path

data_dir = Path.home() / "Documents" / "PythonData"
data_dir.mkdir(exist_ok=True)

urls = [
    "https://www.google.com",
    "https://www.github.com",
    "https://httpstat.us/404",     # Always returns 404
    "https://httpstat.us/500",     # Always returns 500
    "https://www.python.org",
]

results = []
print("Checking websites...\\n")

for url in urls:
    try:
        start = time.time()
        response = requests.get(url, timeout=10)
        elapsed = round(time.time() - start, 2)

        status = "UP" if response.status_code == 200 else f"ISSUE ({response.status_code})"
        result = {
            "url": url,
            "status_code": response.status_code,
            "status": status,
            "response_time_sec": elapsed,
            "checked_at": datetime.now().isoformat()
        }
    except requests.RequestException as e:
        result = {
            "url": url,
            "status_code": None,
            "status": f"DOWN ({type(e).__name__})",
            "response_time_sec": None,
            "checked_at": datetime.now().isoformat()
        }

    results.append(result)
    print(f"  {result['status']:>20}  {elapsed if result['response_time_sec'] else 'N/A':>6}s  {url}")
    time.sleep(1)

report_path = data_dir / "uptime_check.json"
with open(report_path, "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2)

up_count = sum(1 for r in results if r["status"] == "UP")
print(f"\\n{up_count}/{len(urls)} sites are UP")
print(f"Report saved to {report_path}")`,
      explanation:
        "This is a practical monitoring script. requests.get() with a timeout prevents hanging on unresponsive servers. We measure response time with time.time() before and after the request. The try/except catches connection errors, DNS failures, and timeouts — all subclasses of requests.RequestException. The 1-second delay between requests is good practice to avoid triggering rate limits. This pattern scales easily into a scheduled monitoring job via Windows Task Scheduler."
    }
  ]
};
