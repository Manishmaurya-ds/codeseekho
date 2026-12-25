export default {
  id: 'modern-colour',
  title: { en: 'New colours: oklch, color-mix, light-dark, moving gradients', hi: 'Naye rang: oklch, color-mix, light-dark, chalte gradient' },
  blocks: [
    { en: `\`hsl\` has a weakness: yellow with 50 % lightness looks much brighter than blue with 50 %. **\`oklch\`** measures the way eyes do. Same lightness, really same brightness:

\`oklch(70% 0.15 250)\` means: lightness 70 %, strength 0.15 (0 is grey, 0.3 very strong), angle 250 (0 pink, 90 yellow, 150 green, 250 blue, 300 violet).

| New | Does |
|---|---|
| \`color-mix(in oklch, red 30%, white)\` | mixes two colours |
| \`oklch(from var(--c) calc(l - 0.1) c h)\` | makes a new colour from another: here 10 % darker |
| \`light-dark(white, black)\` | first in the day, second at night (needs \`color-scheme: light dark\`) |
| \`accent-color\` | colours checkboxes, sliders, progress |
| \`@property --a { … }\` | tells the browser the type of a variable, then even a gradient can move |

One colour in \`:root\` and all others calculated from it: change one line, and the whole site has a new face.`, hi: `\`hsl\` ki kamzori: 50 % lightness wala peela, 50 % wale neele se bahut chamakdar lagta hai. **\`oklch\`** aankh ki tarah naapta hai. Ek jaisi lightness, sach mein ek jaisi chamak:

\`oklch(70% 0.15 250)\` matlab: lightness 70 %, taakat 0.15 (0 grey, 0.3 bahut tez), angle 250 (0 pink, 90 peela, 150 hara, 250 neela, 300 violet).

| Naya | Kaam |
|---|---|
| \`color-mix(in oklch, red 30%, white)\` | do rang milata hai |
| \`oklch(from var(--c) calc(l - 0.1) c h)\` | ek rang se naya banata hai: yahan 10 % gehra |
| \`light-dark(white, black)\` | pehla din mein, doosra raat mein (\`color-scheme: light dark\` chahiye) |
| \`accent-color\` | checkbox, slider, progress ko rang deta hai |
| \`@property --a { … }\` | browser ko variable ka type batata hai, phir gradient bhi chal sakta hai |

\`:root\` mein ek rang, baaki sab usse nikle: ek line badlo, poori site ka chehra naya.` },
    { title: { en: 'One slider, a whole design system', hi: 'Ek slider, poora design system' }, code: `<style>
  :root { --hue: 30; --brand: oklch(62% 0.19 var(--hue)); --soft: color-mix(in oklch, var(--brand) 14%, white); --deep: oklch(from var(--brand) 32% 0.08 h); }
  body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: var(--soft); color: var(--deep); }
  .btn { padding: 14px 24px; border: 0; border-radius: 12px; background: var(--brand); color: white; font: inherit; }
  .box { margin-top: 20px; padding: 24px; border-radius: 20px; background: white; border: 2px solid color-mix(in oklch, var(--brand) 35%, white); }
  input { width: 100%; accent-color: var(--brand); }
</style>
<input type="range" min="0" max="360" value="30" aria-label="Colour" oninput="document.documentElement.style.setProperty('--hue', this.value)">
<div class="box"><h2>One number, every colour</h2><p>Ground, text, button and border come from the same angle.</p><button class="btn">Buy</button></div>` },
    { how: { en: `1. \`--hue\` is the only number that changes.
2. \`--brand\` is the strong colour, \`--soft\` the same with a lot of white, \`--deep\` a dark one of the same angle (\`h\` is taken over from \`--brand\`).
3. Because \`oklch\` keeps the brightness, white letters stay readable on the button at every angle.`, hi: `1. \`--hue\` akela number hai jo badalta hai.
2. \`--brand\` tez rang, \`--soft\` wahi bahut safed ke saath, \`--deep\` usi angle ka gehra (\`h\` \`--brand\` se liya).
3. \`oklch\` chamak barabar rakhta hai, isliye button par safed akshar har angle par padhe jaate hain.` } },
    { title: { en: 'A border that glows and turns', hi: 'Kinaara jo chamakta aur ghoomta hai' }, code: `<style>
  @property --turn { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
  body { background: #0c0b14; display: grid; place-items: center; min-height: 300px; margin: 0; }
  .glow { padding: 3px; border-radius: 24px; background: conic-gradient(from var(--turn), #ff3d81, #7b2ff7, #00c2ff, #39ff88, #ff3d81); animation: turn 4s linear infinite; }
  .glow div { padding: 36px 44px; border-radius: 21px; background: #14121f; color: white; font: 22px system-ui, sans-serif; }
  @keyframes turn { to { --turn: 360deg; } }
</style>
<div class="glow"><div>Early access</div></div>` },
    { how: { en: `1. Normally a variable is only text for the browser, and text cannot move step by step.
2. \`@property\` says: \`--turn\` is an angle and starts at \`0deg\`. Now the animation can count from 0 to 360.
3. The outer box shows 3 pixels of the turning \`conic-gradient\`, the inner box covers the rest.`, hi: `1. Aam taur par variable browser ke liye sirf text hai, aur text step by step nahi chalta.
2. \`@property\` kehta hai: \`--turn\` angle hai aur \`0deg\` se shuru. Ab animation 0 se 360 gin sakta hai.
3. Bahar ka box ghoomte \`conic-gradient\` ke 3 pixel dikhata hai, andar wala baaki dhak deta hai.` } },
    { exercise: { task: { en: 'Mix: `p` has the background `color-mix(in srgb, tomato 25%, white)`.', hi: 'Milao: `p` background `color-mix(in srgb, tomato 25%, white)`.' }, starter: '<p>A soft red</p>', test: 'return same("\\u003cstyle>\\n  p { background: color-mix(in srgb, tomato 25%, white); }\\n\\u003c/style>\\n\\u003cp>A soft red\\u003c/p>");', solution: `<style>
  p { background: color-mix(in srgb, tomato 25%, white); }
</style>
<p>A soft red</p>` } },
    { exercise: { task: { en: 'Day and night in one line: `:root` has `color-scheme: light dark`, `body` the background `light-dark(#ffffff, #101418)` and the colour `light-dark(#1c2430, #e6ebf2)`.', hi: 'Din aur raat ek line mein: `:root` par `color-scheme: light dark`, `body` background `light-dark(#ffffff, #101418)`, rang `light-dark(#1c2430, #e6ebf2)`.' }, starter: '<p>Both ways</p>', test: 'return css("\\u003cstyle>\\n  :root { color-scheme: light dark; }\\n  body { background: light-dark(#ffffff, #101418); color: light-dark(#1c2430, #e6ebf2); }\\n\\u003c/style>\\n\\u003cp>Both ways\\u003c/p>") && ck([["src:/light-dark\\\\(\\\\s*#ffffff\\\\s*,\\\\s*#101418\\\\s*\\\\)/i","The background needs light-dark(#ffffff, #101418)","Background light-dark(#ffffff, #101418) ho"],["src:/light-dark\\\\(\\\\s*#1c2430\\\\s*,\\\\s*#e6ebf2\\\\s*\\\\)/i","The text needs light-dark(#1c2430, #e6ebf2)","Text light-dark(#1c2430, #e6ebf2) ho"]]);', solution: `<style>
  :root { color-scheme: light dark; }
  body { background: light-dark(#ffffff, #101418); color: light-dark(#1c2430, #e6ebf2); }
</style>
<p>Both ways</p>` } },
    { exercise: { task: { en: 'The colour of checkboxes and sliders: `form` gets `accent-color: #7c5cff`.', hi: 'Checkbox aur slider ka rang: `form` ko `accent-color: #7c5cff`.' }, starter: '<form><input type="checkbox" checked aria-label="Yes"> <input type="range" aria-label="Volume"></form>', test: 'return same("\\u003cstyle>\\n  form { accent-color: #7c5cff; }\\n\\u003c/style>\\n\\u003cform>\\u003cinput type=\\"checkbox\\" checked aria-label=\\"Yes\\"> \\u003cinput type=\\"range\\" aria-label=\\"Volume\\">\\u003c/form>");', solution: `<style>
  form { accent-color: #7c5cff; }
</style>
<form><input type="checkbox" checked aria-label="Yes"> <input type="range" aria-label="Volume"></form>` } },
    { exercise: { task: { en: 'Three buttons from one colour: `:root` has `--brand: oklch(60% 0.18 260)`. `.a` has it as background, `.b` the mix `color-mix(in oklch, var(--brand) 20%, white)`, `.c` only a border `2px solid var(--brand)`.', hi: 'Ek rang se teen button: `:root` mein `--brand: oklch(60% 0.18 260)`. `.a` ka background wahi, `.b` ka `color-mix(in oklch, var(--brand) 20%, white)`, `.c` sirf border `2px solid var(--brand)`.' }, starter: '<button class="a">Buy</button> <button class="b">Later</button> <button class="c">More</button>', test: 'return same("\\u003cstyle>\\n  :root { --brand: oklch(60% 0.18 260); }\\n  .a { background: var(--brand); }\\n  .b { background: color-mix(in oklch, var(--brand) 20%, white); }\\n  .c { border: 2px solid var(--brand); }\\n\\u003c/style>\\n\\u003cbutton class=\\"a\\">Buy\\u003c/button> \\u003cbutton class=\\"b\\">Later\\u003c/button> \\u003cbutton class=\\"c\\">More\\u003c/button>");', solution: `<style>
  :root { --brand: oklch(60% 0.18 260); }
  .a { background: var(--brand); }
  .b { background: color-mix(in oklch, var(--brand) 20%, white); }
  .c { border: 2px solid var(--brand); }
</style>
<button class="a">Buy</button> <button class="b">Later</button> <button class="c">More</button>` } },
    { exercise: { task: { en: 'Declare the variable `--w` as a number: `@property --w` with `syntax: "<number>"`, `inherits: false`, `initial-value: 0`.', hi: 'Variable `--w` ko number batao: `@property --w`, `syntax: "<number>"`, `inherits: false`, `initial-value: 0`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["src:/@property\\\\s+--w\\\\s*\\\\{/","Start with @property --w {","@property --w { se shuru karo"],["src:/syntax:\\\\s*[\\"']\\u003cnumber>[\\"']/","It needs syntax: \\"\\u003cnumber>\\"","syntax: \\"\\u003cnumber>\\" chahiye"],["src:/inherits:\\\\s*false/","It needs inherits: false","inherits: false chahiye"],["src:/initial-value:\\\\s*0\\\\s*[;}]/","It needs initial-value: 0","initial-value: 0 chahiye"]]);`, solution: `<style>
  @property --w { syntax: "<number>"; inherits: false; initial-value: 0; }
</style>` } },
  ],
};
