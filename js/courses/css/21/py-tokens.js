export default {
  id: 'py-tokens',
  title: { en: 'Python writes the variables', hi: 'Python variables likhta hai' },
  blocks: [
    { en: 'Big companies keep their colours in **one** list (JSON or a table) and let a program write the CSS, the iPhone file and the Android file. In Python these are a few lines.', hi: 'Badi companies apne rang **ek** list (JSON ya table) mein rakhti hain, program CSS, iPhone aur Android ki file likhta hai. Python mein ye chand lines hain.' },
    { title: { en: 'From a dictionary to CSS', hi: 'Dictionary se CSS' }, code: `tokens = {"ground": "#fbf6ee", "text": "#101828", "action": "#2952cc"}

lines = [":root {"]
for name, value in tokens.items():
    lines.append(f"  --{name}: {value};")
lines.append("}")
print("\\n".join(lines))`, lang: 'python' },
    { how: { en: 'Each pair becomes one line. `f"…{name}…"` puts the values into the text, `"\\n".join` sets a new line between them.', hi: 'Har jodi ek line. `f"…{name}…"` values daalta hai, `"\\n".join` beech mein nayi line.' } },
    { exercise: { task: { en: 'Write `to_css(selector, tokens)`: it returns the whole rule as text, like in the example.', hi: '`to_css(selector, tokens)` likho: poora rule text mein de, example jaisa.' }, lang: 'python', starter: `def to_css(selector, tokens):
    pass`, test: `assert to_css(":root", {"a": "red"}) == ":root {\\n  --a: red;\\n}", "One token: three lines, two spaces in front of --a."
assert to_css("[data-theme=dark]", {"ground": "#000", "text": "#fff"}) == "[data-theme=dark] {\\n  --ground: #000;\\n  --text: #fff;\\n}", "Two tokens: four lines."
assert to_css(".x", {}) == ".x {\\n}", "Without tokens only the two brackets."`, solution: `def to_css(selector, tokens):
    lines = [selector + " {"]
    for name, value in tokens.items():
        lines.append(f"  --{name}: {value};")
    lines.append("}")
    return "\\n".join(lines)` } },
    { exercise: { task: { en: 'Write `spacing(base, steps)`: a list of CSS lines, `--space-1` with `base` pixels, `--space-2` with twice as many …', hi: '`spacing(base, steps)` likho: CSS lines ki list, `--space-1` `base` pixel, `--space-2` dugna …' }, lang: 'python', starter: `def spacing(base, steps):
    pass`, test: `assert spacing(4, 3) == ["--space-1: 4px;", "--space-2: 8px;", "--space-3: 12px;"], "4 and 3 steps: 4px, 8px, 12px."
assert spacing(5, 1) == ["--space-1: 5px;"]
assert spacing(4, 0) == []`, solution: `def spacing(base, steps):
    return [f"--space-{i}: {base * i}px;" for i in range(1, steps + 1)]` } },
    { exercise: { task: { en: 'Write `scale(base, ratio, steps)` for letter sizes in `rem`: each step is `ratio` times larger, rounded to 3 places. `scale(1, 1.25, 3)` gives `[1, 1.25, 1.562]`.', hi: '`scale(base, ratio, steps)` likho, akshar size `rem` mein: har kadam `ratio` guna, 3 ank tak round. `scale(1, 1.25, 3)` se `[1, 1.25, 1.562]`.' }, lang: 'python', starter: `def scale(base, ratio, steps):
    pass`, test: `assert scale(1, 1.25, 3) == [1, 1.25, 1.562], "scale(1, 1.25, 3) should be [1, 1.25, 1.562]."
assert scale(1, 2, 4) == [1, 2, 4, 8]
assert scale(2, 1.5, 2) == [2, 3.0]`, solution: `def scale(base, ratio, steps):
    return [round(base * ratio ** i, 3) for i in range(steps)]` } },
  ],
};
