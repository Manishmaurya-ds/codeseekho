# CodeSeekho: learn to code for free

**Live:** https://manishmaurya-ds.github.io/codeseekho/

CodeSeekho is a free, open-source website for learning **Python, DSA, SQL, HTML, CSS and JavaScript** in
**English or Hinglish**. Every example has a **Run** button, and the code runs right inside your browser, so it
works on phones too. No sign-up, no fees.

## What's inside

- **459 lessons and 7,103 self-checking exercises** across 6 courses, from the first line of code to professional
  level:
  - **Python (108 lessons, 1,734 exercises):** basics to decorators, OOP in depth, testing and logging, files, JSON/CSV/SQLite, asyncio,
    networking, packaging, security, plus a full **data track**: a common toolkit (NumPy, pandas, visualisation,
    statistics) and separate sections for **data analysis**, **machine learning** (scikit-learn) and
    **AI and deep learning** (neural networks, NLP, LLM APIs)
  - **DSA in Python (183 lessons, 4,028 coding problems, 935 quiz questions):** from "what is an algorithm?" to interview
    level. It opens with **Chapter 0**, the Python you need for DSA from the very first `print` (23 parts, 381 problems).
    Then Big-O and recursion, arrays, hashing, strings, searching, sorting, linked lists, stacks, queues, trees,
    balanced search trees, heaps, tries, graphs, range queries, greedy, backtracking, dynamic programming, memory and
    B-trees, network flow, NP-completeness, plus OPPE-style exam papers, interview practice sets, contest and mock-interview sets, and a chapter on DSA behind AI and ML
  - **SQL and MySQL (61 lessons, 1,234 exercises):** SELECT to window functions, every join, subqueries and
    recursive CTEs, ROLLUP-style subtotals, INSERT/UPDATE/DELETE and upserts, table design and normalisation,
    views, indexes and EXPLAIN, transactions, triggers, JSON, regular expressions, security, administration,
    interview-style problem sets, interview questions and analytics/ML case studies
  - **HTML (26):** semantic HTML, forms, tables, media, SVG and canvas, ARIA, SEO, PWAs
  - **CSS (36):** the cascade, Flexbox and Grid in depth, animations, transforms, architecture, interview questions
  - **JavaScript (45):** the language in depth, async code, the DOM, browser APIs, modules, patterns, performance
- **Coding problems that check themselves:** every answer is tested on worked examples, edge cases and random inputs,
  and many also on a big input, so a slow method is noticed
- **Python turtle graphics in the browser:** draw shapes, spirals and rangoli, even on a phone
- **Exercises that check themselves**, with hints and answers
- **XP, levels, daily streaks and badges** to keep you going (saved in your browser)
- **Practice playground** for every language, with a ready-made SQL database to query
- **English and Hinglish**, light and dark themes
- Works on phones: a symbol bar for hard-to-type characters like `( ) : " { }`

## How it works

It's a static website: plain HTML, CSS and JavaScript, with no build step and no server.

| Language | Runs with |
|---|---|
| Python | [Pyodide](https://pyodide.org) (Python compiled to WebAssembly) in a Web Worker |
| SQL | [sql.js](https://sql.js.org) 1.12 (SQLite compiled to WebAssembly) |
| HTML, CSS, JavaScript | a sandboxed iframe, with console output brought back to the page |

Python's `turtle` module normally needs a desktop window. CodeSeekho ships its own `turtle.py` with the same
commands, which records every move; the page then animates the drawing as SVG.

## Run it on your computer

```bash
git clone https://github.com/Manishmaurya-ds/codeseekho.git
cd codeseekho
python3 -m http.server 8000
```

Open http://localhost:8000. Python and SQL need an internet connection the first time, to download their engines.

## Put it online for free (GitHub Pages)

In your GitHub repository: **Settings → Pages → Branch: `main`, folder `/ (root)` → Save**. The site appears at
`https://<your-username>.github.io/codeseekho/` within a minute or two.

## Tests

Every code example and every exercise answer in the courses is run automatically:

```bash
python3 tests/check_python.py      # all Python examples and exercise answers
python3 tests/check_sql.py         # all SQL examples and exercise answers
python3 tests/devserver.py 8123 &  # then, with Playwright installed:
python3 tests/check_web.py         # all HTML, CSS and JavaScript blocks in a real browser
python3 tests/ui_check.py          # clicks through the site on a phone and a laptop screen
```

## Project layout

```
index.html            the page shell
css/app.css           all styles
js/app.js             pages and routing
js/editor.js          the code editor with Run, Check and output
js/courses/           lesson content (English + Hinglish); a lesson is loaded only when it is opened
js/courses/outline.js course list with all titles, made by scripts/build_outline.mjs (run it after changing a lesson)
js/runners/           Python, SQL and web runners, turtle.py
fonts/                Inter, Inter Display, Anonymous Pro (SIL Open Font License)
```

## Credits

Developed with ❤️ by **Manish Kumar Maurya**. Made in India 🇮🇳

Lessons, explanations and problem texts are written in our own words. Many practice problems are classic interview and
contest problems, retold.

Icons: [Tabler Icons](https://tabler.io/icons) (MIT). Fonts: Inter and Anonymous Pro (SIL OFL 1.1).

Released under the [MIT License](LICENSE).
