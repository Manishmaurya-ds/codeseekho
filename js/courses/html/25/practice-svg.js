export default {
  id: 'practice-svg',
  title: { en: 'Practice: SVG and canvas', hi: 'Practice: SVG aur canvas' },
  blocks: [
    { en: `A solved task: "Draw a target: three circles around the same point."

1. One coordinate system: \`viewBox="0 0 100 100"\`, so the centre is (50, 50).
2. Later shapes lie on top, so the biggest circle comes first.
3. Radius 45, 30 and 15.`, hi: `Solve kiya task: "Nishaana banao: ek hi point ke aas-paas teen circle."

1. Ek coordinate system: \`viewBox="0 0 100 100"\`, centre (50, 50).
2. Baad ki shapes upar, isliye sabse bada circle pehle.
3. Radius 45, 30 aur 15.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: `<svg viewBox="0 0 100 100" width="160">
  <circle cx="50" cy="50" r="45" fill="crimson" />
  <circle cx="50" cy="50" r="30" fill="white" />
  <circle cx="50" cy="50" r="15" fill="crimson" />
</svg>` },
    { en: 'If the task says nothing else, use `viewBox="0 0 100 100"` and `width="100"`.', hi: 'Task mein kuch aur na ho toh `viewBox="0 0 100 100"` aur `width="100"` use karo.' },
    { h: { en: 'SVG shapes', hi: 'SVG shapes' } },
    { exercise: { task: { en: 'A green square of 60 × 60 in the middle (x 20, y 20).', hi: 'Beech mein 60 × 60 ka hara square (x 20, y 20).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003crect x=\\"20\\" y=\\"20\\" width=\\"60\\" height=\\"60\\" fill=\\"green\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><rect x="20" y="20" width="60" height="60" fill="green" /></svg>' } },
    { exercise: { task: { en: 'A ring: circle in the middle, radius 40, no fill, stroke `navy`, 8 thick.', hi: 'Ring: beech mein circle, radius 40, fill nahi, stroke `navy`, 8 mota.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"40\\" fill=\\"none\\" stroke=\\"navy\\" stroke-width=\\"8\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><circle cx="50" cy="50" r="40" fill="none" stroke="navy" stroke-width="8" /></svg>' } },
    { exercise: { task: { en: 'A diagonal line from the top left to the bottom right corner, stroke `black`.', hi: 'Upar-left se neeche-right kone tak line, stroke `black`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cline x1=\\"0\\" y1=\\"0\\" x2=\\"100\\" y2=\\"100\\" stroke=\\"black\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><line x1="0" y1="0" x2="100" y2="100" stroke="black" /></svg>' } },
    { exercise: { task: { en: 'A big X: two lines from corner to corner, `red`, 6 thick, first from the top left.', hi: 'Bada X: kone se kone do lines, `red`, 6 moti, pehli upar-left se.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\n  \\u003cline x1=\\"0\\" y1=\\"0\\" x2=\\"100\\" y2=\\"100\\" stroke=\\"red\\" stroke-width=\\"6\\" />\\n  \\u003cline x1=\\"100\\" y1=\\"0\\" x2=\\"0\\" y2=\\"100\\" stroke=\\"red\\" stroke-width=\\"6\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="100">
  <line x1="0" y1="0" x2="100" y2="100" stroke="red" stroke-width="6" />
  <line x1="100" y1="0" x2="0" y2="100" stroke="red" stroke-width="6" />
</svg>` } },
    { exercise: { task: { en: 'An egg: ellipse in the middle, `rx` 30, `ry` 42, fill `wheat`.', hi: 'Anda: beech mein ellipse, `rx` 30, `ry` 42, fill `wheat`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cellipse cx=\\"50\\" cy=\\"50\\" rx=\\"30\\" ry=\\"42\\" fill=\\"wheat\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><ellipse cx="50" cy="50" rx="30" ry="42" fill="wheat" /></svg>' } },
    { exercise: { task: { en: 'A diamond with `polygon`: top (50, 5), right (95, 50), bottom (50, 95), left (5, 50), fill `orchid`.', hi: '`polygon` se diamond: upar (50, 5), right (95, 50), neeche (50, 95), left (5, 50), fill `orchid`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cpolygon points=\\"50,5 95,50 50,95 5,50\\" fill=\\"orchid\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><polygon points="50,5 95,50 50,95 5,50" fill="orchid" /></svg>' } },
    { exercise: { task: { en: 'A mountain line: `polyline` through 0,80 30,30 50,60 75,20 100,80, no fill, stroke `slategray`, 3 thick.', hi: 'Pahad ki line: `polyline` 0,80 30,30 50,60 75,20 100,80, fill nahi, stroke `slategray`, 3 moti.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cpolyline points=\\"0,80 30,30 50,60 75,20 100,80\\" fill=\\"none\\" stroke=\\"slategray\\" stroke-width=\\"3\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><polyline points="0,80 30,30 50,60 75,20 100,80" fill="none" stroke="slategray" stroke-width="3" /></svg>' } },
    { exercise: { task: { en: 'The letter L as a `path`: from (20, 10) down to (20, 90), then to (70, 90); no fill, stroke `black`, 10 thick.', hi: 'Akshar L `path` se: (20, 10) se neeche (20, 90), phir (70, 90); fill nahi, stroke `black`, 10 mota.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cpath d=\\"M20 10 L20 90 L70 90\\" fill=\\"none\\" stroke=\\"black\\" stroke-width=\\"10\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><path d="M20 10 L20 90 L70 90" fill="none" stroke="black" stroke-width="10" /></svg>' } },
    { exercise: { task: { en: 'The text `SVG` in the middle: x 50, y 58, size 30, centred.', hi: 'Beech mein text `SVG`: x 50, y 58, size 30, centred.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003ctext x=\\"50\\" y=\\"58\\" font-size=\\"30\\" text-anchor=\\"middle\\">SVG\\u003c/text>\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><text x="50" y="58" font-size="30" text-anchor="middle">SVG</text></svg>' } },
    { exercise: { task: { en: 'A traffic light: black `rect` (x 30, y 5, 40 × 90, `rx` 8) and three circles with radius 11 at x 50: y 22 `red`, y 50 `yellow`, y 78 `green`.', hi: 'Traffic light: kaala `rect` (x 30, y 5, 40 × 90, `rx` 8) aur radius 11 ke teen circles x 50 par: y 22 `red`, y 50 `yellow`, y 78 `green`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"100\\"] rect[x=\\"30\\"][y=\\"5\\"][width=\\"40\\"][height=\\"90\\"][rx=\\"8\\"]","circle[cx=\\"50\\"][cy=\\"22\\"][r=\\"11\\"][fill=\\"red\\"]","circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"11\\"][fill=\\"yellow\\"]","circle[cx=\\"50\\"][cy=\\"78\\"][r=\\"11\\"][fill=\\"green\\"]","circle*3"]);', solution: `<svg viewBox="0 0 100 100" width="100">
  <rect x="30" y="5" width="40" height="90" rx="8" />
  <circle cx="50" cy="22" r="11" fill="red" />
  <circle cx="50" cy="50" r="11" fill="yellow" />
  <circle cx="50" cy="78" r="11" fill="green" />
</svg>` } },
    { exercise: { task: { en: 'A play button: circle in the middle (radius 48, `tomato`) and a white triangle with the points 40,30 40,70 72,50.', hi: 'Play button: beech mein circle (radius 48, `tomato`) aur safed triangle 40,30 40,70 72,50.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"48\\" fill=\\"tomato\\" />\\n  \\u003cpolygon points=\\"40,30 40,70 72,50\\" fill=\\"white\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="100">
  <circle cx="50" cy="50" r="48" fill="tomato" />
  <polygon points="40,30 40,70 72,50" fill="white" />
</svg>` } },
    { exercise: { task: { en: 'The shapes lie in the wrong order: the white dot is hidden. Put it on top.', hi: 'Shapes galat order mein: safed dot chhupa hai. Upar laao.' }, starter: `<svg viewBox="0 0 100 100" width="100">
  <circle cx="50" cy="50" r="10" fill="white" />
  <circle cx="50" cy="50" r="40" fill="black" />
</svg>`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"40\\" fill=\\"black\\" />\\n  \\u003ccircle cx=\\"50\\" cy=\\"50\\" r=\\"10\\" fill=\\"white\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="100">
  <circle cx="50" cy="50" r="40" fill="black" />
  <circle cx="50" cy="50" r="10" fill="white" />
</svg>` } },
    { exercise: { task: { en: 'A dashed line from (5, 50) to (95, 50): `teal`, 4 thick, dashes of 8 with gaps of 4.', hi: '(5, 50) se (95, 50) tak dashed line: `teal`, 4 moti, 8 ke dash, 4 ka gap.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cline x1=\\"5\\" y1=\\"50\\" x2=\\"95\\" y2=\\"50\\" stroke=\\"teal\\" stroke-width=\\"4\\" stroke-dasharray=\\"8 4\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><line x1="5" y1="50" x2="95" y2="50" stroke="teal" stroke-width="4" stroke-dasharray="8 4" /></svg>' } },
    { exercise: { task: { en: 'A link inside a drawing: the square (x 10, y 10, 80 × 80, `gold`) leads to `gold.html`.', hi: 'Drawing mein link: square (x 10, y 10, 80 × 80, `gold`) `gold.html` par jaaye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003ca href=\\"gold.html\\">\\u003crect x=\\"10\\" y=\\"10\\" width=\\"80\\" height=\\"80\\" fill=\\"gold\\" />\\u003c/a>\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><a href="gold.html"><rect x="10" y="10" width="80" height="80" fill="gold" /></a></svg>' } },
    { exercise: { task: { en: 'Turn the group by 45 degrees around the middle (`transform`).', hi: 'Group ko beech ke aas-paas 45 degree ghumao (`transform`).' }, starter: '<svg viewBox="0 0 100 100" width="100"><g><rect x="30" y="30" width="40" height="40" /></g></svg>', test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\u003cg transform=\\"rotate(45 50 50)\\">\\u003crect x=\\"30\\" y=\\"30\\" width=\\"40\\" height=\\"40\\" />\\u003c/g>\\u003c/svg>");', solution: '<svg viewBox="0 0 100 100" width="100"><g transform="rotate(45 50 50)"><rect x="30" y="30" width="40" height="40" /></g></svg>' } },
    { exercise: { task: { en: 'Two values as bars in one drawing: `rect` 20 wide on the line y = 90: at x 20 with the height 40, at x 60 with the height 75, both `indigo`.', hi: 'Do values bars mein: line y = 90 par 20 chaude `rect`: x 20 par height 40, x 60 par height 75, dono `indigo`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\n  \\u003crect x=\\"20\\" y=\\"50\\" width=\\"20\\" height=\\"40\\" fill=\\"indigo\\" />\\n  \\u003crect x=\\"60\\" y=\\"15\\" width=\\"20\\" height=\\"75\\" fill=\\"indigo\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="100">
  <rect x="20" y="50" width="20" height="40" fill="indigo" />
  <rect x="60" y="15" width="20" height="75" fill="indigo" />
</svg>` } },
    { exercise: { task: { en: 'Reuse a shape: a circle with the id `dot` (radius 8, at 20, 20) in `defs`, then two `use`: one with `href="#dot"`, one also with `x` 30.', hi: 'Shape dobara use: `defs` mein id `dot` ka circle (radius 8, 20, 20 par), phir do `use`: ek `href="#dot"`, ek par `x` 30 bhi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 100 100\\" width=\\"100\\">\\n  \\u003cdefs>\\u003ccircle id=\\"dot\\" cx=\\"20\\" cy=\\"20\\" r=\\"8\\" />\\u003c/defs>\\n  \\u003cuse href=\\"#dot\\" />\\n  \\u003cuse href=\\"#dot\\" x=\\"30\\" />\\n\\u003c/svg>");', solution: `<svg viewBox="0 0 100 100" width="100">
  <defs><circle id="dot" cx="20" cy="20" r="8" /></defs>
  <use href="#dot" />
  <use href="#dot" x="30" />
</svg>` } },
    { h: { en: 'Canvas', hi: 'Canvas' } },
    { exercise: { task: { en: 'Paint the whole sheet (120 × 80) `skyblue`.', hi: 'Poora kaagaz (120 × 80) `skyblue` rango.' }, starter: `<canvas id="p" width="120" height="80"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:[[1, 1], [118, 78], [60, 40]].every(([x, y]) => [...$('#p').getContext('2d').getImageData(x, y, 1, 1).data].join() === '135,206,235,255')","The whole sheet should be skyblue.","Poora kaagaz skyblue ho."]]);`, solution: `<canvas id="p" width="120" height="80"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillStyle = 'skyblue';
  c.fillRect(0, 0, 120, 80);
</script>` } },
    { exercise: { task: { en: 'Only the border of a rectangle: `strokeRect` at (20, 20), 80 × 40, `lineWidth` 4.', hi: 'Rectangle ka sirf border: (20, 20) par `strokeRect`, 80 × 40, `lineWidth` 4.' }, starter: `<canvas id="p" width="120" height="80"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((on) => on(20, 40) && on(100, 40) && on(60, 20) && on(60, 60) && !on(60, 40) && on(21, 40) && !on(25, 40))((x, y) => $('#p').getContext('2d').getImageData(x, y, 1, 1).data[3] > 200)","A frame from (20, 20) to (100, 60), 4 thick, empty inside.","(20, 20) se (100, 60) ka frame, 4 mota, andar khaali."]]);`, solution: `<canvas id="p" width="120" height="80"></canvas>
<script>
  const c = p.getContext('2d');
  c.lineWidth = 4;
  c.strokeRect(20, 20, 80, 40);
</script>` } },
    { exercise: { task: { en: 'A half circle (a setting sun) in `orange`: centre (60, 80), radius 40, the upper half.', hi: 'Aadha circle (doobta suraj) `orange`: centre (60, 80), radius 40, upar ka aadha.' }, starter: `<canvas id="p" width="120" height="80"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((at) => at(60, 60) === '255,165,0,255' && at(60, 44) === '255,165,0,255' && at(25, 76) === '255,165,0,255' && at(60, 36).endsWith(',0') && at(10, 76).endsWith(',0'))((x, y) => [...$('#p').getContext('2d').getImageData(x, y, 1, 1).data].join())","The orange half circle should reach from y = 40 to the bottom.","Orange aadha circle y = 40 se neeche tak ho."]]);`, solution: `<canvas id="p" width="120" height="80"></canvas>
<script>
  const c = p.getContext('2d');
  c.fillStyle = 'orange';
  c.beginPath();
  c.arc(60, 80, 40, Math.PI, 2 * Math.PI);
  c.fill();
</script>` } },
    { exercise: { task: { en: 'Ten dots in a row by a loop: radius 4, height 20, x = 10, 22, 34 … (always 12 further).', hi: 'Loop se das dots ek line mein: radius 4, height 20, x = 10, 22, 34 … (har baar 12 aage).' }, starter: `<canvas id="p" width="130" height="40"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((on) => Array.from({ length: 10 }, (_, i) => 10 + i * 12).every((x) => on(x, 20) && !on(x + 6, 20)) && !on(10, 30))((x, y) => $('#p').getContext('2d').getImageData(x, y, 1, 1).data[3] > 200)","Ten dots at x = 10, 22, 34 … 118.","Das dots x = 10, 22, 34 … 118 par."]]);`, solution: `<canvas id="p" width="130" height="40"></canvas>
<script>
  const c = p.getContext('2d');
  for (let i = 0; i < 10; i++) {
    c.beginPath();
    c.arc(10 + i * 12, 20, 4, 0, 2 * Math.PI);
    c.fill();
  }
</script>` } },
    { exercise: { task: { en: 'A chessboard of 4 × 4 fields, each 25 pixels. The field in the top left corner stays white, `black` is every field where row + column is odd.', hi: '4 × 4 ka chessboard, har field 25 pixel. Upar-left safed, row + column odd wala har field `black`.' }, starter: `<canvas id="p" width="100" height="100"></canvas>
<script>
  const c = p.getContext('2d');

</script>`, test: `return ck([["js:((on) => [0, 1, 2, 3].every((r) => [0, 1, 2, 3].every((k) => on(k * 25 + 12, r * 25 + 12) === ((r + k) % 2 === 1))))((x, y) => $('#p').getContext('2d').getImageData(x, y, 1, 1).data[3] > 200)","Black where row + column is odd.","Row + column odd ho wahan kaala."]]);`, solution: `<canvas id="p" width="100" height="100"></canvas>
<script>
  const c = p.getContext('2d');
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if ((row + col) % 2 === 1) c.fillRect(col * 25, row * 25, 25, 25);
    }
  }
</script>` } },
  ],
};
