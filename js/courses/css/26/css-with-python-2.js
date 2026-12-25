export default {
  id: 'css-with-python-2',
  title: { en: 'CSS and Python 2', hi: 'CSS aur Python 2' },
  blocks: [
    { en: 'CSS is text, and Python is good with text. These are the small tools that teams really have: palettes, utilities, checks. Write the function, the examples in the task tell you exactly what it should return.', hi: 'CSS text hai, aur Python text mein maahir. Ye wo chhote tools hain jo teams ke paas sach mein hote hain: palette, utilities, jaanch. Function likho, task ke examples batate hain ki kya lautana hai.' },
    { h: { en: 'Grid from a drawing', hi: 'Drawing se grid' } },
    { exercise: { task: { en: '**Grid from a drawing.** Somebody draws a layout: `["hhh", "nmm"]` with the names `{"h": "head", "n": "nav", "m": "main"}`. `areas(rows, names)` returns the value for `grid-template-areas`: `"head head head" "nav main main"` (with the quotes).', hi: '**Drawing se grid.** Koi layout banata hai: `["hhh", "nmm"]`, naam `{"h": "head", "n": "nav", "m": "main"}`. `areas(rows, names)` `grid-template-areas` ki value de: `"head head head" "nav main main"` (quotes ke saath).' }, lang: 'python', starter: `def areas(rows, names):
    pass`, test: `assert areas(['hhh', 'nmm'], {'h': 'head', 'n': 'nav', 'm': 'main'}) == '"head head head" "nav main main"', 'Every row stands in its own quotes.'
assert areas(['a'], {'a': 'x'}) == '"x"'`, solution: `def areas(rows, names):
    return ' '.join('"' + ' '.join(names[c] for c in row) + '"' for row in rows)` } },
    { h: { en: 'Missing brackets', hi: 'Gayab brackets' } },
    { exercise: { task: { en: '**Missing brackets.** `balanced(css)` says `True` if every `{` has its `}` in the right order. Brackets inside of quotes do not count.', hi: '**Gayab brackets.** `balanced(css)` `True` de jab har `{` ka `}` sahi order mein ho. Quotes ke andar ke bracket nahi ginte.' }, lang: 'python', starter: `import re

def balanced(css):
    pass`, test: `assert balanced('a { color: red } b { top: 0 }') is True
assert balanced('a { color: red') is False, 'One bracket is still open.'
assert balanced('} a {') is False, 'A closing one cannot come first.'
assert balanced('a::before { content: "{" }') is True, 'A bracket in quotes is only text.'`, solution: `import re

def balanced(css):
    css = re.sub(r'"[^"]*"', '', css)
    depth = 0
    for sign in css:
        if sign == '{':
            depth += 1
        elif sign == '}':
            depth -= 1
            if depth < 0:
                return False
    return depth == 0` } },
    { h: { en: 'Dark twin of a theme', hi: 'Theme ka gehra judwa' } },
    { exercise: { task: { en: '**Dark twin of a theme.** `dark(theme)` gets hex colours, for example `{"ground": "#ffffff"}`, and returns the same names with inverted colours (255 minus each part), small letters.', hi: '**Theme ka gehra judwa.** `dark(theme)` ko hex rang milte hain, jaise `{"ground": "#ffffff"}`; wahi naam ulte rang (255 minus har hissa) ke saath do, chhote akshar.' }, lang: 'python', starter: `def dark(theme):
    pass`, test: `assert dark({'ground': '#ffffff', 'text': '#101828'}) == {'ground': '#000000', 'text': '#efe7d7'}, 'White becomes black, #101828 becomes #efe7d7.'
assert dark({}) == {}`, solution: `def dark(theme):
    def turn(colour):
        return '#' + ''.join(f'{255 - int(colour[i:i + 2], 16):02x}' for i in (1, 3, 5))
    return {name: turn(colour) for name, colour in theme.items()}` } },
    { h: { en: 'Animation delays for a list', hi: 'List ke animation delay' } },
    { exercise: { task: { en: '**Animation delays for a list.** `delays(n, step)` returns CSS lines for `li:nth-child(1)` to `n`: the first waits `0.0s`, the next `step` seconds longer, one digit after the point.', hi: '**List ke animation delay.** `delays(n, step)` `li:nth-child(1)` se `n` tak CSS lines de: pehla `0.0s`, agla `step` second zyada, point ke baad ek ank.' }, lang: 'python', starter: `def delays(n, step):
    pass`, test: `assert delays(3, 0.2) == ['li:nth-child(1) { animation-delay: 0.0s; }', 'li:nth-child(2) { animation-delay: 0.2s; }', 'li:nth-child(3) { animation-delay: 0.4s; }'], '0.0s, 0.2s, 0.4s.'
assert delays(0, 1) == []`, solution: `def delays(n, step):
    return [f'li:nth-child({i + 1}) {{ animation-delay: {i * step:.1f}s; }}' for i in range(n)]` } },
    { h: { en: 'Which screens get this rule?', hi: 'Kaunsi screen ko ye rule?' } },
    { exercise: { task: { en: '**Which screens get this rule?.** `matches(query, width)` understands `(min-width: 600px)`, `(max-width: 900px)` and both joined by ` and `.', hi: '**Kaunsi screen ko ye rule?.** `matches(query, width)` `(min-width: 600px)`, `(max-width: 900px)` aur ` and ` se jude dono samjhe.' }, lang: 'python', starter: `import re

def matches(query, width):
    pass`, test: `assert matches('(min-width: 600px)', 600) is True, 'The border belongs to it.'
assert matches('(min-width: 600px)', 599) is False
assert matches('(min-width: 600px) and (max-width: 900px)', 1000) is False
assert matches('(min-width: 600px) and (max-width: 900px)', 700) is True`, solution: `import re

def matches(query, width):
    for kind, number in re.findall(r'\\((min|max)-width:\\s*(\\d+)px\\)', query):
        if kind == 'min' and width < int(number):
            return False
        if kind == 'max' and width > int(number):
            return False
    return True` } },
    { h: { en: 'Clamp for flexible letters', hi: 'Lacheele akshar ka clamp' } },
    { exercise: { task: { en: '**Clamp for flexible letters.** Letters grow from `a` px at 400 px width to `b` px at 1200 px. `fluid(a, b)` returns `clamp(16px, 8px + 2vw, 32px)` for `16, 32`: the slope is `(b - a) / 8` in `vw`, the start `a - slope * 4`, numbers without useless zeros.', hi: '**Lacheele akshar ka clamp.** Akshar 400 px chaudai par `a` px se 1200 px par `b` px tak. `fluid(a, b)` `16, 32` par `clamp(16px, 8px + 2vw, 32px)` de: dhalaan `(b - a) / 8` `vw` mein, shuru `a - dhalaan * 4`, bekaar zero nahi.' }, lang: 'python', starter: `def fluid(a, b):
    pass`, test: `assert fluid(16, 32) == 'clamp(16px, 8px + 2vw, 32px)', '16 to 32: clamp(16px, 8px + 2vw, 32px).'
assert fluid(20, 60) == 'clamp(20px, 0px + 5vw, 60px)'
assert fluid(18, 22) == 'clamp(18px, 16px + 0.5vw, 22px)'`, solution: `def fluid(a, b):
    slope = (b - a) / 8
    start = a - slope * 4
    return f'clamp({a}px, {start:g}px + {slope:g}vw, {b}px)'` } },
  ],
};
