# CodeSeekho: learn to code for free

**Live:** https://manishmaurya-ds.github.io/codeseekho/

CodeSeekho is a free, open-source website for learning **Python, DSA, SQL, HTML, CSS and JavaScript** in
**English or Hinglish**. Every example has a **Run** button, and the code runs right inside your browser, so it
works on phones too. No sign-up, no fees.

## What's inside

- **1,675 lessons and more than 18,600 self-checking exercises** across 6 courses, from the first line of code to professional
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
  - **HTML (332 lessons, 3,038 coding problems, 261 quiz questions):** every tag and attribute, step by step: text, colours, fonts,
    links, images, tables, page layout, forms, audio and video, canvas, SVG and web APIs. Then what can be built with HTML
    alone and together with CSS, JavaScript, Python and SQL: premium websites with real photos and 3D pictures, apps, games,
    a photo editor, a learning app with word cards and quiz, a small server with a database. Two chapters on **making PDFs**
    (certificate, invoice, resume, report, exam paper, ticket, planner, catalogue, slides), accessibility, SEO, speed, security,
    HTML mails, interview questions and challenges
    - **Project library, 514 projects:** 137 websites, 209 PDFs of 82 kinds, 61 calculators, 25 app screens, 32 parts with
      JavaScript, 30 effects and drawings, 20 Python programs. Each with the finished page, a check and an answer
    - **Master section, 560 tasks:** 28 skills, twenty times each, from "fill the gaps" to "here is an order from a customer"
  - **CSS (418 lessons, 3,064 coding problems, 329 quiz questions):** every property, selector, function and @-rule, step by
    step: selectors, cascade, layers, units, variables, text, fonts, colours, the box, backgrounds, masks, filters, position,
    Flexbox, Grid, responsive pages, container queries, animations, 3D, scroll effects, view transitions, lists, tables, forms,
    **paper and PDF**. Then the professional part: architecture, design tokens, speed, accessibility, a bug clinic, old browsers,
    HTML mails, CSS together with JavaScript, Python and SQL, nine premium websites and a UI kit step by step, challenges,
    interview questions, final tests, and an A to Z register that leads from each name to its lesson
    - **Project library, 521 projects:** 96 websites in twelve designs, 80 PDFs of 20 kinds, 60 app screens, 261 buttons,
      loaders, photo and letter effects, patterns, menus, cards, charts, drawings, 3D things and script-free games, 24 programs
      with JavaScript and Python. Each with the finished result, a design sheet, a check and an answer
    - **Master section, 600 tasks:** 30 skills, twenty times each, in five levels: fill the gaps, finish it, find the mistakes,
      from words to CSS, only from the picture
  - **JavaScript (573 lessons, 5,343 coding problems, 412 quiz questions):** the whole language from the very first line: values, loops,
    functions, text, numbers, arrays, objects, maps, binary data, regular expressions, dates and Temporal, classes, generators,
    Proxy, errors, tests, async code, modules. Then the page: DOM, events, forms, every browser API, canvas, a first look at WebGL,
    JavaScript with HTML and CSS, with Python and SQL, **Node.js and Express**, **TypeScript**, **React**, Vue, patterns, security, speed,
    algorithms, interview questions, 13 final tests, one-minute drills and an A to Z register with 1,083 names
    - **How the big websites are built, 47 lessons:** shop, marketplace, auction, photo network, friends network, short messages,
      video and music streaming, chat, mail, documents, spreadsheet, drive, calendar, rides, food delivery, maps, search, wiki,
      AI chat and many more: each with a working page and the thinking behind server and database
    - **Project library, 500+ projects:** calculators, converters, text tools, trackers, quizzes, timers, charts, drawings,
      UI parts, CSS tools, shops, bookings, configurators, dashboards, printable documents and PDFs, React apps, and
      **40 games** from noughts and crosses to chess moves, falling blocks, darts and a computer that thinks ahead
    - **Industry section, 308 problems** from banks, hospitals, railways, farms, telecom, insurance, HR, data and AI
    - **Master level:** a bug hunt with 720 programs that each contain one mistake, 111 hard problems, and building the
      tools of professionals yourself: a promise, signals, a small React, a JSON parser, a programming language, a test framework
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
| TypeScript | the TypeScript compiler in a Web Worker for the type check, [Sucrase](https://github.com/alangpierce/sucrase) for running |
| React, Vue | their own library files from `js/vendor/`, inside the same iframe |
| Node.js, servers | `js/runners/node-lite.js` and `practice-server.js`: small stand-ins, so server code can be practised without installing anything |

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
js/runners/           Python, SQL and web runners, turtle.py, html-checks.js (compares pages, styles and print rules),
                      js-checks.js, node-lite.js, practice-server.js, idb-lite.js, ts.js (for the JavaScript course)
js/vendor/            React, Vue and Sucrase (MIT), see the README there
pics/ photos/ media/  drawings, photos, sounds, a video and a QR code maker (media/qr.js) for the HTML course
fonts/                Inter, Inter Display, Anonymous Pro (SIL Open Font License)
```

## Credits

Developed with ❤️ by **Manish Kumar Maurya**. Made in India 🇮🇳

Lessons, explanations and problem texts are written in our own words. Many practice problems are classic interview and
contest problems, retold.

Icons: [Tabler Icons](https://tabler.io/icons) (MIT). Fonts: Inter and Anonymous Pro (SIL OFL 1.1).

Photos: see [photos/CREDITS.txt](photos/CREDITS.txt). The drawings in `pics/`, the 3D pictures, the sounds, the video and the QR code maker in `media/` were made for this site.

## License

Copyright (c) 2026 Manish Kumar Maurya. The code is open to read, and free for personal and other noncommercial use:

- **Allowed for free:** read it, learn from it, use, change and share it for yourself, for study, school or a hobby. Keep the copyright notice and give credit.
- **Not allowed:** selling it, or using it in a paid course, app or service, without written permission.
- **With permission to sell:** the credit "Based on CodeSeekho by Manish Kumar Maurya" with a link to this repository must be easy to see for customers.

The full terms are in [LICENSE](LICENSE) (it contains the PolyForm Noncommercial License 1.0.0). To ask for permission, open an [issue](https://github.com/Manishmaurya-ds/codeseekho/issues).
