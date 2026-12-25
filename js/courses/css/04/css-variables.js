export default {
  id: 'css-variables',
  title: { en: 'Variables: write it once', hi: 'Variables: ek baar likho' },
  blocks: [
    { en: 'A variable (its real name is **custom property**) is a value with a name of your own. It begins with two dashes. You define it once, mostly in `:root`, and use it with `var(--name)` as often as you like. Change one line, and the whole page has another colour.', hi: 'Variable (asli naam **custom property**) yaani tumhare naam wali value. Do dash se shuru. Ek baar banao, zyadatar `:root` mein, aur `var(--naam)` se jitni baar chaaho lagao. Ek line badlo, poore page ka rang badal jaata hai.' },
    { title: { en: 'One theme, and a second one for the night', hi: 'Ek theme, aur raat ke liye doosri' }, code: `:root {
  --main: #0e7fa8;
  --paper: #e6f6fb;
}

.card { background: var(--paper); color: var(--main); }
button { background: var(--main); color: var(--paper); }

.night { --main: #ffd76a; --paper: #14202b; }`, html: `<style data-cs>
@layer base {
  .card { padding: 18px; margin-bottom: 12px; }
  button { border: 0; padding: 10px 20px; }
}
</style>
<article class="card"><h3>Tide School</h3><p>First everybody swims.</p><button>Join</button></article>
<article class="card night"><h3>Night swim</h3><p>With lamps on the head.</p><button>Join</button></article>` },
    { how: { en: `1. Two names, two colours.
2. The card and the button use only the names.
3. \`.night\` gives the names other values. Everything inside follows by itself, without a single new rule for the button.`, hi: `1. Do naam, do rang.
2. Card aur button sirf naam use karte hain.
3. \`.night\` naamon ko doosri value deta hai. Andar sab apne aap badalta hai, button ke liye naya rule nahi.` } },
    { exercise: { task: { en: 'Define `--accent: crimson` in `:root` and use it for the `h3` and as the background of the buttons.', hi: '`:root` mein `--accent: crimson` banao, `h3` aur buttons ke background mein lagao.' }, html: `<style data-cs>
@layer base {
  .card { padding: 18px; margin-bottom: 12px; }
  button { border: 0; padding: 10px 20px; }
}
</style>
<article class="card"><h3>Tide School</h3><p>First everybody swims.</p><button>Join</button></article>
<article class="card night"><h3>Night swim</h3><p>With lamps on the head.</p><button>Join</button></article>`, starter: '', test: 'return sheet(":root {\\n  --accent: crimson;\\n}\\nh3 {\\n  color: var(--accent);\\n}\\nbutton {\\n  background: var(--accent);\\n}") && ck(["loose",["src:/var\\\\(\\\\s*--accent/","Use var(--accent)","var(--accent) use karo"]]);', solution: `:root {
  --accent: crimson;
}
h3 {
  color: var(--accent);
}
button {
  background: var(--accent);
}` } },
    { exercise: { task: { en: '`.night` changes only the variable: there `--accent` is `orange`.', hi: '`.night` sirf variable badle: wahan `--accent` `orange`.' }, html: `<style data-cs>
@layer base {
  .card { padding: 18px; margin-bottom: 12px; }
  button { border: 0; padding: 10px 20px; }
}
</style>
<article class="card"><h3>Tide School</h3><p>First everybody swims.</p><button>Join</button></article>
<article class="card night"><h3>Night swim</h3><p>With lamps on the head.</p><button>Join</button></article>`, starter: `:root { --accent: teal; }
h3 { color: var(--accent); }
`, test: `return sheet(":root { --accent: teal; }\\nh3 { color: var(--accent); }\\n.night { --accent: orange; }") && ck(["loose",["js:getComputedStyle($$('h3')[1]).color === 'rgb(255, 165, 0)'","The second heading should be orange","Doosri heading orange ho"]]);`, solution: `:root { --accent: teal; }
h3 { color: var(--accent); }
.night { --accent: orange; }` } },
    { exercise: { task: { en: 'If a variable is missing, `var()` takes the second value: `color: var(--text, navy)` for the paragraphs. Do not define `--text`.', hi: 'Variable na ho to `var()` doosri value leta hai: paragraph par `color: var(--text, navy)`. `--text` mat banao.' }, html: `<style data-cs>
@layer base {
  .card { padding: 18px; margin-bottom: 12px; }
  button { border: 0; padding: 10px 20px; }
}
</style>
<article class="card"><h3>Tide School</h3><p>First everybody swims.</p><button>Join</button></article>
<article class="card night"><h3>Night swim</h3><p>With lamps on the head.</p><button>Join</button></article>`, starter: '', test: 'return sheet("p {\\n  color: var(--text, navy);\\n}") && ck(["loose",["src:/var\\\\(\\\\s*--text\\\\s*,\\\\s*navy/","Use var(--text, navy)","var(--text, navy) use karo"]]);', solution: `p {
  color: var(--text, navy);
}` } },
    { exercise: { task: { en: 'Count with a variable: `--gap: 8px` in `:root`; the card has twice that as padding, the button once.', hi: 'Variable se hisaab: `:root` mein `--gap: 8px`; card ki padding uska dugna, button ki ek guna.' }, html: `<style data-cs>
@layer base {
  .card { padding: 18px; margin-bottom: 12px; }
  button { border: 0; padding: 10px 20px; }
}
</style>
<article class="card"><h3>Tide School</h3><p>First everybody swims.</p><button>Join</button></article>
<article class="card night"><h3>Night swim</h3><p>With lamps on the head.</p><button>Join</button></article>`, starter: '', test: 'return sheet(":root {\\n  --gap: 8px;\\n}\\n.card {\\n  padding: calc(var(--gap) * 2);\\n}\\nbutton {\\n  padding: var(--gap);\\n}") && ck(["loose",["src:/calc\\\\(\\\\s*(var\\\\(\\\\s*--gap\\\\s*\\\\)\\\\s*\\\\*\\\\s*2|2\\\\s*\\\\*\\\\s*var\\\\(\\\\s*--gap\\\\s*\\\\))\\\\s*\\\\)/","Use calc(var(--gap) * 2)","calc(var(--gap) * 2) use karo"]]);', solution: `:root {
  --gap: 8px;
}
.card {
  padding: calc(var(--gap) * 2);
}
button {
  padding: var(--gap);
}` } },
    { warn: { en: 'Big and small letters are different here: `--Main` and `--main` are two variables. And without `var()` nothing happens: `color: --main` is wrong.', hi: 'Yahan bade-chhote akshar alag hain: `--Main` aur `--main` do variable. Aur `var()` ke bina kuch nahi: `color: --main` galat.' } },
    { quiz: [{ q: { en: 'What is a variable in CSS good for?', hi: 'CSS mein variable kis kaam ka?' }, options: [{ en: 'It makes the page load faster', hi: 'Page jaldi load hota hai' }, { en: 'One value is written once and used in many places', hi: 'Ek value ek baar likhi, kai jagah lagi' }, { en: 'It hides values from visitors', hi: 'Visitor se value chhupata hai' }], answer: 1, why: { en: 'Change it in one place, it changes everywhere.', hi: 'Ek jagah badlo, har jagah badle.' } }] },
  ],
};
