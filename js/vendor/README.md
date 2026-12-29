# Other people's work used by the lessons

| File | What | License |
|---|---|---|
| `react.min.js` | React and React DOM 19.3.1, bundled so that a lesson can use them without a build step | MIT, © Meta Platforms, Inc. and affiliates |
| `vue.min.js` | Vue 3.5.48, the global build | MIT, © Yuxi (Evan) You and Vue contributors |
| `sucrase.min.js` | Sucrase 3.35.1, turns JSX and TypeScript into plain JavaScript | MIT, © Sucrase contributors |
| `temporal.min.js` | temporal-polyfill 1.0.9, `Temporal` for browsers that do not have it yet | MIT, © Adam Shaw |

## Python packages in `py/`

Pyodide does not have these packages, so the site brings them along. They are the original files from the Python Package Index
(only `django-lite.whl` is a smaller copy: the translations and some parts that need a server were taken out). A lesson loads one
of them only when its program imports it. Each file contains the full text of its license.

| File | What | License |
|---|---|---|
| `seaborn-0.13.2` | statistical charts | BSD 3-Clause, © Michael L. Waskom |
| `flask-3.1.3`, `werkzeug-3.1.9`, `itsdangerous-2.2.0` | Flask and its parts | BSD 3-Clause, © Pallets |
| `blinker-1.9.0` | signals for Flask | MIT, © Jason Kirtland |
| `django-lite` | Django 6.1.4, made smaller | BSD 3-Clause, © Django Software Foundation and individual contributors |
| `asgiref-3.14.0` | needed by Django | BSD 3-Clause, © Django Software Foundation and individual contributors |
| `sqlparse-0.6.1` | needed by Django | BSD 3-Clause, © Andi Albrecht |
| `openpyxl-3.1.5`, `et_xmlfile-2.0.0` | Excel files | MIT, © openpyxl |
| `fpdf2-2.9.0` | writes PDF files | LGPL 3.0, © fpdf2 contributors, source: https://github.com/py-pdf/fpdf2 |
| `defusedxml-0.7.1` | needed by fpdf2 | Python Software Foundation License, © Christian Heimes |
| `pypdf-7.4.2` | reads and changes PDF files | BSD 3-Clause, © Mathieu Fenniak and contributors |
| `python_docx-1.2.0` | Word files | MIT, © Steve Canny |
| `qrcode-8.3.1` | QR codes | BSD 3-Clause, © Lincoln Loop |
| `markdown-3.11.5` | Markdown to HTML | BSD 3-Clause, © The Python Markdown Project |

"QR Code" is a registered trademark of DENSO WAVE INCORPORATED.

## The MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files, to deal in the software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the software, and to permit persons to
whom the software is furnished to do so, provided that the copyright notice above and this permission notice are
included in all copies or substantial portions of the software. The software is provided "as is", without warranty of
any kind.
