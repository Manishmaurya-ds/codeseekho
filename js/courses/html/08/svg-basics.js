export default {
  id: 'svg-basics',
  title: { en: 'SVG: drawing with tags', hi: 'SVG: tags se drawing' },
  blocks: [
    { en: `**SVG** is a picture made of tags. It stays sharp at every size, can be styled with CSS and changed with JavaScript. Logos, icons and charts are usually SVG.

\`<svg viewBox="0 0 100 100" width="200">\`: the drawing uses coordinates from 0 to 100, and is shown 200 pixels wide.

| Element | Draws |
|---|---|
| \`<rect x y width height rx>\` | rectangle, \`rx\` round corners |
| \`<circle cx cy r>\` | circle |
| \`<ellipse cx cy rx ry>\` | oval |
| \`<line x1 y1 x2 y2>\` | line |
| \`<polyline points>\` | connected lines |
| \`<polygon points>\` | closed shape |
| \`<path d>\` | any shape |
| \`<text x y>\` | text |
| \`<g>\` | group |

\`fill\` is the inside colour, \`stroke\` the line, \`stroke-width\` its thickness.`, hi: `**SVG** tags se bani picture hai. Har size par saaf, CSS se style aur JavaScript se badalti hai. Logo, icon aur chart aksar SVG hote hain.

\`<svg viewBox="0 0 100 100" width="200">\`: drawing 0 se 100 coordinates use karti hai, aur 200 pixel chaudi dikhti hai.

| Element | Kya banata hai |
|---|---|
| \`<rect x y width height rx>\` | rectangle, \`rx\` gol kone |
| \`<circle cx cy r>\` | circle |
| \`<ellipse cx cy rx ry>\` | anda jaisa |
| \`<line x1 y1 x2 y2>\` | line |
| \`<polyline points>\` | judi hui lines |
| \`<polygon points>\` | band shape |
| \`<path d>\` | koi bhi shape |
| \`<text x y>\` | text |
| \`<g>\` | group |

\`fill\` andar ka rang, \`stroke\` line, \`stroke-width\` uski motai.` },
    { title: { en: 'Every shape once', hi: 'Har shape ek baar' }, code: `<svg viewBox="0 0 200 120" width="100%" role="img" aria-label="Examples of shapes">
  <rect x="5" y="5" width="50" height="40" rx="8" fill="tomato" />
  <circle cx="90" cy="25" r="20" fill="gold" stroke="black" stroke-width="2" />
  <ellipse cx="150" cy="25" rx="35" ry="18" fill="skyblue" />
  <line x1="5" y1="60" x2="60" y2="110" stroke="purple" stroke-width="4" />
  <polyline points="70,110 85,60 100,110 115,60" fill="none" stroke="seagreen" stroke-width="3" />
  <polygon points="150,60 175,110 125,110" fill="orange" />
  <text x="150" y="104" font-size="10" text-anchor="middle">△</text>
</svg>` },
    { how: { en: `1. All shapes are elements, written like HTML, but with \`/>\` when they are empty.
2. \`polygon\` closes itself, \`polyline\` stays open and needs \`fill="none"\`.
3. \`text-anchor="middle"\` centres the text at x.
4. \`role="img"\` and \`aria-label\` are the \`alt\` of an SVG.`, hi: `1. Saari shapes elements hain, HTML jaise, par khaali ho toh \`/>\`.
2. \`polygon\` khud band hota hai, \`polyline\` khula rehta hai aur \`fill="none"\` chahiye.
3. \`text-anchor="middle"\` text ko x par beech mein karta hai.
4. \`role="img"\` aur \`aria-label\` SVG ka \`alt\` hai.` } },
    { title: { en: 'A logo with a gradient', hi: 'Gradient wala logo' }, code: `<svg viewBox="0 0 120 120" width="160" role="img" aria-label="Logo of Lotus Yoga">
  <defs>
    <linearGradient id="dawn" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff9a44" />
      <stop offset="1" stop-color="#b5179e" />
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="56" fill="url(#dawn)" />
  <g fill="none" stroke="white" stroke-width="4" stroke-linejoin="round">
    <path d="M60 30 Q78 55 60 84 Q42 55 60 30 Z" />
    <path d="M60 84 Q30 82 28 52 Q48 56 60 84" />
    <path d="M60 84 Q90 82 92 52 Q72 56 60 84" />
  </g>
</svg>` },
    { how: { en: `1. \`defs\` holds things you use later: a gradient with the id \`dawn\`. \`fill="url(#dawn)"\` uses it.
2. \`g\` gives all three leaves the same line.
3. In a \`path\`: \`M\` move to, \`L\` line to, \`Q\` curve with one pulling point, \`C\` curve with two, \`A\` arc, \`Z\` close.`, hi: `1. \`defs\` mein baad ki cheezein: id \`dawn\` ka gradient. \`fill="url(#dawn)"\` use karta hai.
2. \`g\` teeno pattiyon ko same line deta hai.
3. \`path\` mein: \`M\` jao, \`L\` line, \`Q\` ek point wala curve, \`C\` do point wala, \`A\` arc, \`Z\` band.` } },
    { quiz: [{ q: { en: '? SVG or canvas for a logo?', hi: 'Logo ke liye SVG ya canvas?' }, options: ['SVG', 'Canvas', { en: 'Both are the same', hi: 'Dono same' }, { en: 'None', hi: 'Koi nahi' }], answer: 0, why: { en: 'SVG stays sharp and every part can be styled. Canvas is for games and thousands of points.', hi: 'SVG saaf rehta hai aur har hissa style ho sakta hai. Canvas games aur hazaaron points ke liye.' } }, { q: { en: '? What does `viewBox="0 0 50 50"` say?', hi: '`viewBox="0 0 50 50"` kya batata hai?' }, options: [{ en: 'The picture is 50 pixels wide', hi: 'Picture 50 pixel chaudi' }, { en: 'The coordinates go from 0 to 50', hi: 'Coordinates 0 se 50 tak' }, { en: 'There are 50 shapes', hi: '50 shapes hain' }, { en: '50% opacity', hi: '50% opacity' }], answer: 1, why: { en: 'The real size comes from `width` or CSS.', hi: 'Asli size `width` ya CSS se.' } }] },
    { exercise: { task: { en: 'Draw a red circle: an SVG with `viewBox` `0 0 100 100` and width `120`, the circle has the centre (50, 50), radius 40, fill `red`.', hi: 'Laal circle banao: SVG `viewBox` `0 0 100 100`, width `120`, circle centre (50, 50), radius 40, fill `red`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"120\\">\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"40\\" fill=\\"red\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="120">
  <circle cx="50" cy="50" r="40" fill="red" />
</svg>` } },
    { exercise: { task: { en: 'Draw a rectangle with round corners: `viewBox` `0 0 100 60`, width `200`; x 10, y 10, 80 wide, 40 high, `rx` 10, fill `teal`.', hi: 'Gol kone wala rectangle: `viewBox` `0 0 100 60`, width `200`; x 10, y 10, 80 chauda, 40 lamba, `rx` 10, fill `teal`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 60\\" width=\\"200\\">\\n  \\u003crect x=\\"10\\" y=\\"10\\" width=\\"80\\" height=\\"40\\" rx=\\"10\\" fill=\\"teal\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 60" width="200">
  <rect x="10" y="10" width="80" height="40" rx="10" fill="teal" />
</svg>` } },
    { exercise: { task: { en: 'Draw a triangle with `polygon`: points 50,10 90,90 10,90, fill `gold`, in `viewBox` `0 0 100 100`, width `150`.', hi: '`polygon` se triangle: points 50,10 90,90 10,90, fill `gold`, `viewBox` `0 0 100 100`, width `150`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"150\\">\\n  \\u003cpolygon points=\\"50,10 90,90 10,90\\" fill=\\"gold\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="150">
  <polygon points="50,10 90,90 10,90" fill="gold" />
</svg>` } },
    { exercise: { task: { en: 'Draw a plus sign from two lines: from (50, 10) to (50, 90) and from (10, 50) to (90, 50), stroke `black`, 10 thick (`viewBox` `0 0 100 100`, width `100`).', hi: 'Do lines se plus banao: (50, 10) se (50, 90) aur (10, 50) se (90, 50), stroke `black`, 10 moti (`viewBox` `0 0 100 100`, width `100`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\n  \\u003cline x1=\\"50\\" y1=\\"10\\" x2=\\"50\\" y2=\\"90\\" stroke=\\"black\\" stroke-width=\\"10\\" />\\n  \\u003cline x1=\\"10\\" y1=\\"50\\" x2=\\"90\\" y2=\\"50\\" stroke=\\"black\\" stroke-width=\\"10\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="100">
  <line x1="50" y1="10" x2="50" y2="90" stroke="black" stroke-width="10" />
  <line x1="10" y1="50" x2="90" y2="50" stroke="black" stroke-width="10" />
</svg>` } },
    { exercise: { task: { en: 'The smile is invisible: a `path` without a line. Give it `fill="none"`, `stroke="black"` and `stroke-width="4"`.', hi: 'Muskaan nahi dikhti: `path` mein line nahi. `fill="none"`, `stroke="black"` aur `stroke-width="4"` do.' }, starter: `<svg viewBox="0 0 100 100" width="150">
  <circle cx="50" cy="50" r="45" fill="gold" />
  <circle cx="35" cy="40" r="5" />
  <circle cx="65" cy="40" r="5" />
  <path d="M30 62 Q50 82 70 62" fill="gold" />
</svg>`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"150\\">\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"45\\" fill=\\"gold\\" />\\n  \\u003ccircle cx=\\"35\\" cy=\\"40\\" r=\\"5\\" />\\n  \\u003ccircle cx=\\"65\\" cy=\\"40\\" r=\\"5\\" />\\n  \\u003cpath d=\\"M30 62 Q50 82 70 62\\" fill=\\"none\\" stroke=\\"black\\" stroke-width=\\"4\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="150">
  <circle cx="50" cy="50" r="45" fill="gold" />
  <circle cx="35" cy="40" r="5" />
  <circle cx="65" cy="40" r="5" />
  <path d="M30 62 Q50 82 70 62" fill="none" stroke="black" stroke-width="4" />
</svg>` } },
    { exercise: { task: { en: 'Write a badge: a circle (centre 50, 50, radius 48, fill `#1c1917`) and in it the text `25%` at (50, 58), size 24, `white`, centred (`text-anchor`). `viewBox` `0 0 100 100`, width `120`.', hi: 'Badge banao: circle (centre 50, 50, radius 48, fill `#1c1917`) aur usme text `25%` (50, 58) par, size 24, `white`, beech (`text-anchor`). `viewBox` `0 0 100 100`, width `120`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"120\\">\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"48\\" fill=\\"#1c1917\\" />\\n  \\u003ctext x=\\"50\\" y=\\"58\\" font-size=\\"24\\" fill=\\"white\\" text-anchor=\\"middle\\">25%\\u003c/text>\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="120">
  <circle cx="50" cy="50" r="48" fill="#1c1917" />
  <text x="50" y="58" font-size="24" fill="white" text-anchor="middle">25%</text>
</svg>` } },
    { exercise: { task: { en: 'Give this drawing a name for screen readers: `role="img"` and the label `Green tick`.', hi: 'Drawing ko screen reader ke liye naam do: `role="img"` aur label `Green tick`.' }, starter: `<svg viewBox="0 0 24 24" width="48">
  <path d="M4 12 L10 18 L20 6" fill="none" stroke="green" stroke-width="3" />
</svg>`, test: 'return same("\\u003csvg viewBox=\\"0 0 24 24\\" width=\\"48\\" role=\\"img\\" aria-label=\\"Green tick\\">\\n  \\u003cpath d=\\"M4 12 L10 18 L20 6\\" fill=\\"none\\" stroke=\\"green\\" stroke-width=\\"3\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 24 24" width="48" role="img" aria-label="Green tick">
  <path d="M4 12 L10 18 L20 6" fill="none" stroke="green" stroke-width="3" />
</svg>` } },
    { exercise: { task: { en: 'Give both shapes the same colour with a group: a `g` with `fill="crimson"` around them, and no `fill` on the shapes.', hi: 'Group se dono shapes ko ek rang do: bahar `fill="crimson"` wala `g`, shapes par `fill` nahi.' }, starter: `<svg viewBox="0 0 100 50" width="200">
  <circle cx="25" cy="25" r="20" fill="crimson" />
  <rect x="55" y="5" width="40" height="40" fill="crimson" />
</svg>`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 50\\" width=\\"200\\">\\n  \\u003cg fill=\\"crimson\\">\\n    \\u003ccircle cx=\\"25\\" cy=\\"25\\" r=\\"20\\" />\\n    \\u003crect x=\\"55\\" y=\\"5\\" width=\\"40\\" height=\\"40\\" />\\n  \\u003c/g>\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 50" width="200">
  <g fill="crimson">
    <circle cx="25" cy="25" r="20" />
    <rect x="55" y="5" width="40" height="40" />
  </g>
</svg>` } },
  ],
};
