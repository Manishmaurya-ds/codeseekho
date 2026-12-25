export default {
  id: 'css-with-python-1',
  title: { en: 'CSS and Python 1', hi: 'CSS aur Python 1' },
  blocks: [
    { en: 'CSS is text, and Python is good with text. These are the small tools that teams really have: palettes, utilities, checks. Write the function, the examples in the task tell you exactly what it should return.', hi: 'CSS text hai, aur Python text mein maahir. Ye wo chhote tools hain jo teams ke paas sach mein hote hain: palette, utilities, jaanch. Function likho, task ke examples batate hain ki kya lautana hai.' },
    { h: { en: 'Rainbow of a brand', hi: 'Brand ka indradhanush' } },
    { exercise: { task: { en: '**Rainbow of a brand.** `palette(hue, n)` returns `n` colours as text: `oklch(L 0.15 hue)`, where `L` goes from `0.95` down to `0.25` in equal steps, written with two digits (`0.95`).', hi: '**Brand ka indradhanush.** `palette(hue, n)` `n` rang text mein de: `oklch(L 0.15 hue)`, `L` `0.95` se `0.25` tak barabar kadam, do ank ke saath (`0.95`).' }, lang: 'python', starter: `def palette(hue, n):
    pass`, test: `assert palette(200, 3) == ['oklch(0.95 0.15 200)', 'oklch(0.60 0.15 200)', 'oklch(0.25 0.15 200)'], 'Three steps: 0.95, 0.60, 0.25.'
assert len(palette(10, 8)) == 8 and palette(10, 8)[-1] == 'oklch(0.25 0.15 10)', 'The last one is always 0.25.'`, solution: `def palette(hue, n):
    step = (0.95 - 0.25) / (n - 1)
    return [f'oklch({0.95 - step * i:.2f} 0.15 {hue})' for i in range(n)]` } },
    { h: { en: 'Utilities by the dozen', hi: 'Darjan utilities' } },
    { exercise: { task: { en: '**Utilities by the dozen.** `utilities(prop, name, values)` returns one rule for each value: `utilities("margin-top", "mt", [4, 8])` gives `.mt-4 { margin-top: 4px; }` and `.mt-8 { margin-top: 8px; }` in two lines.', hi: '**Darjan utilities.** `utilities(prop, name, values)` har value ka ek rule de: `utilities("margin-top", "mt", [4, 8])` se do lines: `.mt-4 { margin-top: 4px; }` aur `.mt-8 { margin-top: 8px; }`.' }, lang: 'python', starter: `def utilities(prop, name, values):
    pass`, test: `assert utilities('margin-top', 'mt', [4, 8]) == '.mt-4 { margin-top: 4px; }\\n.mt-8 { margin-top: 8px; }', 'Two lines, one for each value.'
assert utilities('gap', 'g', [1]) == '.g-1 { gap: 1px; }'`, solution: `def utilities(prop, name, values):
    return '\\n'.join(f'.{name}-{v} {{ {prop}: {v}px; }}' for v in values)` } },
    { h: { en: 'Pixels into rem', hi: 'Pixel se rem' } },
    { exercise: { task: { en: '**Pixels into rem.** `to_rem(css)` turns every `…px` with 4 or more into `rem` (divide by 16, no useless zeros): `padding: 24px 2px` becomes `padding: 1.5rem 2px`.', hi: '**Pixel se rem.** `to_rem(css)` har `…px` jo 4 ya zyada ho use `rem` kare (16 se bhaag, bekaar zero nahi): `padding: 24px 2px` se `padding: 1.5rem 2px`.' }, lang: 'python', starter: `import re

def to_rem(css):
    pass`, test: `assert to_rem('padding: 24px 2px') == 'padding: 1.5rem 2px', '24px is 1.5rem, 2px stays.'
assert to_rem('font-size: 16px; border: 1px solid') == 'font-size: 1rem; border: 1px solid'
assert to_rem('gap: 10px') == 'gap: 0.625rem'`, solution: `import re

def to_rem(css):
    def change(match):
        px = float(match[1])
        return match[0] if px < 4 else f'{px / 16:g}rem'
    return re.sub(r'(\\d*\\.?\\d+)px', change, css)` } },
    { h: { en: 'How heavy is this selector?', hi: 'Selector ka wazan' } },
    { exercise: { task: { en: '**How heavy is this selector?.** `weight(selector)` returns `(ids, classes, tags)` for simple selectors: `#a .b p` is `(1, 1, 1)`. Attributes `[…]` and pseudo-classes `:hover` count as classes, pseudo-elements `::before` as tags.', hi: '**Selector ka wazan.** `weight(selector)` `(ids, classes, tags)` de: `#a .b p` se `(1, 1, 1)`. Attribute `[…]` aur `:hover` class ginen, `::before` tag.' }, lang: 'python', starter: `import re

def weight(selector):
    pass`, test: `assert weight('#a .b p') == (1, 1, 1), '#a .b p is 1, 1, 1.'
assert weight('nav a:hover') == (0, 1, 2), 'nav a:hover is 0, 1, 2.'
assert weight('p::first-line') == (0, 0, 2), 'p::first-line is 0, 0, 2.'
assert weight('input[type="text"].big') == (0, 2, 1)
assert weight('*') == (0, 0, 0)`, solution: `import re

def weight(selector):
    elements = len(re.findall(r'::[\\w-]+', selector))
    rest = re.sub(r'::[\\w-]+', '', selector)
    attributes = len(re.findall(r'\\[[^\\]]*\\]', rest))
    rest = re.sub(r'\\[[^\\]]*\\]', '', rest)
    ids = len(re.findall(r'#[\\w-]+', rest))
    classes = len(re.findall(r'\\.[\\w-]+', rest)) + len(re.findall(r':[\\w-]+', rest)) + attributes
    rest = re.sub(r'[#.:][\\w-]+', '', rest)
    tags = len(re.findall(r'[a-zA-Z][\\w-]*', rest)) + elements
    return (ids, classes, tags)` } },
    { h: { en: 'Who wins?', hi: 'Kaun jeeta?' } },
    { exercise: { task: { en: '**Who wins?.** `winner(rules)` gets a list of `((ids, classes, tags), value)` in the order of the file and returns the value that wins: the heaviest, and with equal weight the later one.', hi: '**Kaun jeeta?.** `winner(rules)` ko `((ids, classes, tags), value)` ki list milti hai, file ke order mein; jeetne wali value do: sabse bhaari, barabar ho to baad wali.' }, lang: 'python', starter: `def winner(rules):
    pass`, test: `assert winner([((0, 1, 0), 'red'), ((0, 0, 3), 'blue')]) == 'red', 'One class beats three tags.'
assert winner([((0, 1, 0), 'red'), ((0, 1, 0), 'blue')]) == 'blue', 'Equal weight: the later one.'
assert winner([((1, 0, 0), 'gold'), ((0, 9, 9), 'blue')]) == 'gold', 'One id beats nine classes.'`, solution: `def winner(rules):
    best = rules[0]
    for rule in rules:
        if rule[0] >= best[0]:
            best = rule
    return best[1]` } },
    { h: { en: 'Colour with a name for each step', hi: 'Har kadam ka naam' } },
    { exercise: { task: { en: '**Colour with a name for each step.** `shades(name, colours)` gives a dictionary for `:root`: names `--sea-100`, `--sea-200` … for the list of colours.', hi: '**Har kadam ka naam.** `shades(name, colours)` `:root` ke liye dictionary de: naam `--sea-100`, `--sea-200` … rangon ki list ke liye.' }, lang: 'python', starter: `def shades(name, colours):
    pass`, test: `assert shades('sea', ['#eef', '#99f']) == {'--sea-100': '#eef', '--sea-200': '#99f'}, 'Two colours: --sea-100 and --sea-200.'
assert shades('x', []) == {}`, solution: `def shades(name, colours):
    return {f'--{name}-{(i + 1) * 100}': colour for i, colour in enumerate(colours)}` } },
  ],
};
