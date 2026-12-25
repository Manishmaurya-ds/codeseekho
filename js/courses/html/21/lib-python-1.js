export default {
  id: 'lib-python-1',
  title: { en: 'Python programs for the web 1', hi: 'Web ke liye Python programs 1' },
  blocks: [
    { en: 'Python programs for the web: reports, menus, feeds, calendars. The page is text, and Python is the best typist in the world.', hi: 'Web ke liye Python programs: reports, menus, feeds, calendars. Page text hai, aur Python duniya ka sabse achha typist.' },
    { h: { en: 'Report card page', hi: 'Report card page' } },
    { exercise: { task: { en: `**Report card page.** \`card(name, marks)\` gives \`<h1>Asha</h1><p>Average 80.0</p>\` for \`card('Asha', [70, 90])\`, one digit after the point.`, hi: `**Report card page.** \`card(name, marks)\` \`card('Asha', [70, 90])\` par \`<h1>Asha</h1><p>Average 80.0</p>\` de, point ke baad ek digit.` }, lang: 'python', starter: `def card(name, marks):
    pass
`, test: `assert card('Asha', [70, 90]) == '<h1>Asha</h1><p>Average 80.0</p>', 'Look at the example once more'
assert card('Omar', [50, 55, 60]) == '<h1>Omar</h1><p>Average 55.0</p>'`, solution: `def card(name, marks):
    return f'<h1>{name}</h1><p>Average {sum(marks) / len(marks):.1f}</p>'` } },
    { h: { en: 'Bar chart in SVG', hi: 'Bar chart in SVG' } },
    { exercise: { task: { en: '**Bar chart in SVG.** `bars(values)` gives one `<rect x="0" y="80" width="20" height="20"/>` for each value: x goes up by 30, the height is the value, the foot is at 100. All in one text.', hi: '**Bar chart in SVG.** `bars(values)` har value ka ek `<rect x="0" y="80" width="20" height="20"/>` de: x 30 se badhe, height value ho, neeche 100. Sab ek text mein.' }, lang: 'python', starter: `def bars(values):
    pass
`, test: `assert bars([20]) == '<rect x="0" y="80" width="20" height="20"/>', 'One value gives one rect'
assert bars([10, 50]).count('<rect') == 2 and 'x="30" y="50"' in bars([10, 50]), 'The second bar starts at x 30'`, solution: `def bars(values):
    return ''.join(f'<rect x="{i * 30}" y="{100 - v}" width="20" height="{v}"/>' for i, v in enumerate(values))` } },
    { h: { en: 'Pie in numbers', hi: 'Pie in numbers' } },
    { exercise: { task: { en: '**Pie in numbers.** `shares(values)` gives the percent of each value, rounded: `[1, 1, 2]` becomes `[25, 25, 50]`.', hi: '**Pie in numbers.** `shares(values)` har value ka percent de, round: `[1, 1, 2]` ban jaaye `[25, 25, 50]`.' }, lang: 'python', starter: `def shares(values):
    pass
`, test: `assert shares([1, 1, 2]) == [25, 25, 50], '1 of 4 is 25 percent'
assert shares([5]) == [100]`, solution: `def shares(values):
    return [round(v / sum(values) * 100) for v in values]` } },
    { h: { en: 'Calendar as a table', hi: 'Calendar as a table' } },
    { exercise: { task: { en: '**Calendar as a table.** `rows(first, days)` gives the weeks of a month as lists of 7. `first` is the place of day 1 (0 is Monday). Empty places are 0.', hi: '**Calendar as a table.** `rows(first, days)` mahine ke hafte 7-7 ki lists mein de. `first` din 1 ki jagah (0 Monday). Khaali jagah 0.' }, lang: 'python', starter: `def rows(first, days):
    pass
`, test: `assert rows(4, 31)[0] == [0, 0, 0, 0, 1, 2, 3], 'January 2027 starts on a Friday (4)'
assert len(rows(4, 31)) == 5 and all(len(r) == 7 for r in rows(4, 31)), 'Every week has 7 places'
assert rows(0, 28)[-1] == [22, 23, 24, 25, 26, 27, 28]`, solution: `def rows(first, days):
    cells = [0] * first + list(range(1, days + 1))
    cells += [0] * (-len(cells) % 7)
    return [cells[i:i + 7] for i in range(0, len(cells), 7)]` } },
    { h: { en: 'Invoice total', hi: 'Invoice total' } },
    { exercise: { task: { en: '**Invoice total.** `total(rows, gst)` adds quantity × price of all rows and puts the tax on top, rounded: `total([(2, 100)], 18)` is 236.', hi: '**Invoice total.** `total(rows, gst)` saari rows ka ginti × daam jode aur tax lagaye, round: `total([(2, 100)], 18)` hai 236.' }, lang: 'python', starter: `def total(rows, gst):
    pass
`, test: `assert total([(2, 100)], 18) == 236, '200 and 18 percent'
assert total([(1, 50), (3, 10)], 5) == 84 and total([], 18) == 0`, solution: `def total(rows, gst):
    return round(sum(q * p for q, p in rows) * (1 + gst / 100))` } },
    { h: { en: 'Links for a menu', hi: 'Links for a menu' } },
    { exercise: { task: { en: '**Links for a menu.** `menu(names, now)` gives `<a href="tea.html">tea</a>` for each name, joined by a space. The link of `now` also has ` class="on"` after the address.', hi: '**Links for a menu.** `menu(names, now)` har naam ka `<a href="tea.html">tea</a>` de, space se jude. `now` wale link mein address ke baad ` class="on"` bhi.' }, lang: 'python', starter: `def menu(names, now):
    pass
`, test: `assert menu(['tea', 'rain'], 'rain') == '<a href="tea.html">tea</a> <a href="rain.html" class="on">rain</a>', 'Only the current page has the class on'`, solution: `def menu(names, now):
    return ' '.join(f'<a href="{n}.html"{" class=" + chr(34) + "on" + chr(34) if n == now else ""}>{n}</a>' for n in names)` } },
    { h: { en: 'File name from a title', hi: 'File name from a title' } },
    { exercise: { task: { en: '**File name from a title.** `slug(title)` makes an address: small letters, words joined by `-`, everything else gone: `Hello, World 2!` becomes `hello-world-2`.', hi: '**File name from a title.** `slug(title)` address banaye: chhote akshar, shabd `-` se jude, baaki sab gayab: `Hello, World 2!` ban jaaye `hello-world-2`.' }, lang: 'python', starter: `import re

def slug(title):
    pass
`, test: `assert slug('Hello, World 2!') == 'hello-world-2', 'Look at the example once more'
assert slug('  Tea & Rain ') == 'tea-rain'`, solution: `import re

def slug(title):
    return '-'.join(re.findall(r'[a-z0-9]+', title.lower()))` } },
    { h: { en: 'Reading time', hi: 'Reading time' } },
    { exercise: { task: { en: '**Reading time.** `minutes(text)` counts the words and gives the minutes at 200 words a minute, rounded up, at least 1.', hi: '**Reading time.** `minutes(text)` shabd gine aur 200 shabd/minute par minute de, upar round, kam se kam 1.' }, lang: 'python', starter: `import math

def minutes(text):
    pass
`, test: `assert minutes('word ' * 401) == 3 and minutes('word ' * 200) == 1, '401 words need 3 minutes'
assert minutes('') == 1`, solution: `import math

def minutes(text):
    return max(1, math.ceil(len(text.split()) / 200))` } },
    { h: { en: 'Page numbers', hi: 'Page numbers' } },
    { exercise: { task: { en: '**Page numbers.** `pager(now, last)` gives a list like `[1, 2, 3]` of the page before, the current and the next, never below 1 or above `last`.', hi: '**Page numbers.** `pager(now, last)` pichhla, abhi ka aur agla page ki list de jaise `[1, 2, 3]`, 1 se kam ya `last` se zyada kabhi nahi.' }, lang: 'python', starter: `def pager(now, last):
    pass
`, test: `assert pager(2, 9) == [1, 2, 3] and pager(1, 9) == [1, 2] and pager(9, 9) == [8, 9], 'At the ends there are only two'
assert pager(1, 1) == [1]`, solution: `def pager(now, last):
    return [p for p in (now - 1, now, now + 1) if 1 <= p <= last]` } },
    { h: { en: 'Find all pictures without alt', hi: 'Find all pictures without alt' } },
    { exercise: { task: { en: '**Find all pictures without alt.** `naked(html)` gives the number of `<img …>` that have no `alt=`.', hi: '**Find all pictures without alt.** `naked(html)` un `<img …>` ki ginti de jinme `alt=` nahi.' }, lang: 'python', starter: `import re

def naked(html):
    pass
`, test: `assert naked('<img src="a.jpg"><img src="b.jpg" alt="B">') == 1, 'Only the first has no alt'
assert naked('<p>no picture</p>') == 0`, solution: `import re

def naked(html):
    return sum('alt=' not in tag for tag in re.findall(r'<img[^>]*>', html))` } },
  ],
};
