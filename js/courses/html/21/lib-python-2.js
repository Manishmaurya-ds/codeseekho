export default {
  id: 'lib-python-2',
  title: { en: 'Python programs for the web 2', hi: 'Web ke liye Python programs 2' },
  blocks: [
    { en: 'Python programs for the web: reports, menus, feeds, calendars. The page is text, and Python is the best typist in the world.', hi: 'Web ke liye Python programs: reports, menus, feeds, calendars. Page text hai, aur Python duniya ka sabse achha typist.' },
    { h: { en: 'Table of contents', hi: 'Table of contents' } },
    { exercise: { task: { en: '**Table of contents.** `toc(html)` gives the texts of all `<h2>` as a list.', hi: '**Table of contents.** `toc(html)` saare `<h2>` ke text list mein de.' }, lang: 'python', starter: `import re

def toc(html):
    pass
`, test: `assert toc('<h2>One</h2><p>x</p><h2>Two</h2>') == ['One', 'Two'], 'Two headings in a list'
assert toc('') == []`, solution: `import re

def toc(html):
    return re.findall(r'<h2>(.*?)</h2>', html)` } },
    { h: { en: 'Text without tags', hi: 'Text without tags' } },
    { exercise: { task: { en: '**Text without tags.** `strip(html)` takes all tags away: `<p>Hi <b>you</b></p>` becomes `Hi you`.', hi: '**Text without tags.** `strip(html)` saare tags hataye: `<p>Hi <b>you</b></p>` ban jaaye `Hi you`.' }, lang: 'python', starter: `import re

def strip(html):
    pass
`, test: `assert strip('<p>Hi <b>you</b></p>') == 'Hi you', 'Only the words stay'
assert strip('plain') == 'plain'`, solution: `import re

def strip(html):
    return re.sub(r'<[^>]+>', '', html)` } },
    { h: { en: 'Certificate for a class', hi: 'Certificate for a class' } },
    { exercise: { task: { en: '**Certificate for a class.** `all_certs(names)` gives one page for each name: `<section><h1>Certificate</h1><h2>Asha</h2></section>`, joined with `\\n`.', hi: '**Certificate for a class.** `all_certs(names)` har naam ka ek page de: `<section><h1>Certificate</h1><h2>Asha</h2></section>`, `\\n` se jude.' }, lang: 'python', starter: `def all_certs(names):
    pass
`, test: `assert all_certs(['Asha']) == '<section><h1>Certificate</h1><h2>Asha</h2></section>'
assert all_certs(['A', 'B', 'C']).count('<section>') == 3 and all_certs(['A', 'B']).count('\\n') == 1, 'One section for each name, joined with a line break'`, solution: `def all_certs(names):
    return '\\n'.join(f'<section><h1>Certificate</h1><h2>{n}</h2></section>' for n in names)` } },
    { h: { en: 'Seats of a hall', hi: 'Seats of a hall' } },
    { exercise: { task: { en: `**Seats of a hall.** \`seats(rows, each)\` gives all seats: \`seats('AB', 2)\` is \`['A1', 'A2', 'B1', 'B2']\`.`, hi: `**Seats of a hall.** \`seats(rows, each)\` saari seats de: \`seats('AB', 2)\` hai \`['A1', 'A2', 'B1', 'B2']\`.` }, lang: 'python', starter: `def seats(rows, each):
    pass
`, test: `assert seats('AB', 2) == ['A1', 'A2', 'B1', 'B2'], 'First all seats of row A'
assert len(seats('ABCDE', 12)) == 60`, solution: `def seats(rows, each):
    return [f'{r}{n}' for r in rows for n in range(1, each + 1)]` } },
    { h: { en: 'Colour of a grade', hi: 'Colour of a grade' } },
    { exercise: { task: { en: '**Colour of a grade.** `colour(marks)` gives `#1f8f5f` from 80 on, `#c98f00` from 40 on, otherwise `#b3372f`.', hi: '**Colour of a grade.** `colour(marks)` 80 se `#1f8f5f`, 40 se `#c98f00`, warna `#b3372f` de.' }, lang: 'python', starter: `def colour(marks):
    pass
`, test: `assert [colour(m) for m in (95, 80, 79, 40, 39)] == ['#1f8f5f', '#1f8f5f', '#c98f00', '#c98f00', '#b3372f'], 'Check the borders 80 and 40'`, solution: `def colour(marks):
    return '#1f8f5f' if marks >= 80 else '#c98f00' if marks >= 40 else '#b3372f'` } },
    { h: { en: 'RSS feed', hi: 'RSS feed' } },
    { exercise: { task: { en: '**RSS feed.** `feed(items)` gets pairs of title and address and gives `<item><title>Rain</title><link>rain.html</link></item>` for each, all inside `<rss><channel>…</channel></rss>`.', hi: '**RSS feed.** `feed(items)` ko title aur address ki jodiyan milti hain; har ek ka `<item><title>Rain</title><link>rain.html</link></item>`, sab `<rss><channel>…</channel></rss>` ke andar.' }, lang: 'python', starter: `def feed(items):
    pass
`, test: `assert feed([('Rain', 'rain.html')]) == '<rss><channel><item><title>Rain</title><link>rain.html</link></item></channel></rss>', 'Look at the example once more'
assert feed([]) == '<rss><channel></channel></rss>'`, solution: `def feed(items):
    body = ''.join(f'<item><title>{t}</title><link>{a}</link></item>' for t, a in items)
    return f'<rss><channel>{body}</channel></rss>'` } },
    { h: { en: 'Weather in words', hi: 'Weather in words' } },
    { exercise: { task: { en: '**Weather in words.** `words(c)` gives `cold` below 15, `nice` from 15 to 27, `hot` from 28 on.', hi: '**Weather in words.** `words(c)` 15 se kam `cold`, 15 se 27 `nice`, 28 se `hot` de.' }, lang: 'python', starter: `def words(c):
    pass
`, test: `assert [words(c) for c in (14, 15, 27, 28, 40)] == ['cold', 'nice', 'nice', 'hot', 'hot'], 'Check the borders 15 and 28'`, solution: `def words(c):
    if c < 15:
        return 'cold'
    return 'nice' if c < 28 else 'hot'` } },
    { h: { en: 'Word cloud sizes', hi: 'Word cloud sizes' } },
    { exercise: { task: { en: `**Word cloud sizes.** \`sizes(text)\` counts each word (small letters) and gives a dictionary with the size \`12 + 6 × count\`: \`sizes('tea Tea rain')\` is \`{'tea': 24, 'rain': 18}\`.`, hi: `**Word cloud sizes.** \`sizes(text)\` har shabd gine (chhote akshar) aur dictionary de, size \`12 + 6 × ginti\`: \`sizes('tea Tea rain')\` hai \`{'tea': 24, 'rain': 18}\`.` }, lang: 'python', starter: `from collections import Counter

def sizes(text):
    pass
`, test: `assert sizes('tea Tea rain') == {'tea': 24, 'rain': 18}, 'tea appears twice: 12 + 12'
assert sizes('') == {}`, solution: `from collections import Counter

def sizes(text):
    return {w: 12 + 6 * n for w, n in Counter(text.lower().split()).items()}` } },
    { h: { en: 'Timetable page', hi: 'Timetable page' } },
    { exercise: { task: { en: `**Timetable page.** \`table(plan)\` gets \`{'Mon': ['Maths', 'Art']}\` and gives \`<tr><th>Mon</th><td>Maths</td><td>Art</td></tr>\` for each day, joined without a gap.`, hi: `**Timetable page.** \`table(plan)\` ko \`{'Mon': ['Maths', 'Art']}\` milta hai; har din ka \`<tr><th>Mon</th><td>Maths</td><td>Art</td></tr>\`, bina gap jude.` }, lang: 'python', starter: `def table(plan):
    pass
`, test: `assert table({'Mon': ['Maths', 'Art']}) == '<tr><th>Mon</th><td>Maths</td><td>Art</td></tr>', 'Look at the example once more'
assert table({'Mon': ['A'], 'Tue': ['B']}).count('<tr>') == 2`, solution: `def table(plan):
    return ''.join(f'<tr><th>{d}</th>' + ''.join(f'<td>{x}</td>' for x in l) + '</tr>' for d, l in plan.items())` } },
    { h: { en: 'Safe comment', hi: 'Safe comment' } },
    { exercise: { task: { en: '**Safe comment.** `comment(name, text)` gives `<p><b>Asha</b>: Hi</p>` with escaped name and text, and cuts the text after 100 letters before escaping.', hi: '**Safe comment.** `comment(name, text)` de `<p><b>Asha</b>: Hi</p>`, naam aur text escape karke, aur text ko escape se pehle 100 akshar par kaate.' }, lang: 'python', starter: `from html import escape

def comment(name, text):
    pass
`, test: `assert comment('Asha', 'Hi') == '<p><b>Asha</b>: Hi</p>'
assert comment('<i>', 'a<b') == '<p><b>&lt;i&gt;</b>: a&lt;b</p>', 'Escape both'
assert comment('A', 'x' * 300) == '<p><b>A</b>: ' + 'x' * 100 + '</p>', 'Not more than 100 letters'`, solution: `from html import escape

def comment(name, text):
    return f'<p><b>{escape(name)}</b>: {escape(text[:100])}</p>'` } },
  ],
};
