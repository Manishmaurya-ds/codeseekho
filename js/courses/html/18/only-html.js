export default {
  id: 'only-html',
  title: { en: 'With HTML alone: more than you think', hi: 'Sirf HTML se: tumhari soch se zyada' },
  blocks: [
    { en: 'No CSS, no JavaScript. Still you get windows that open, a story with choices, a form with checks, a player, a map to tap on. Old computers, slow phones and screen readers all understand it. Every good site should still make sense in this form.', hi: 'Na CSS, na JavaScript. Phir bhi khulne wale hisse, choices wali kahani, check karne wala form, player, tap karne wala map. Purane computer, dheeme phone aur screen reader sab samajhte hain. Har achhi site is roop mein bhi samajh aani chahiye.' },
    { title: { en: 'A story with choices', hi: 'Choices wali kahani' }, code: `<h1>The old lift</h1>
<p>The lift stops between two floors. The light goes out.</p>
<p><a href="#wait">Wait</a> or <a href="#call">press the red button</a>?</p>

<details>
  <summary id="wait">You wait</summary>
  <p>After ten minutes you hear music from below. <a href="#call">Now press the button.</a></p>
</details>
<details>
  <summary id="call">You press the button</summary>
  <p>A tired voice says: "Again?" Then the lift moves, sideways.</p>
</details>` },
    { how: { en: `1. Two \`details\` hide the ways the story can go.
2. The links jump to the \`id\` of the \`summary\`, and one tap opens the text.
3. The browser does everything: opening, closing, the back button.`, hi: `1. Do \`details\` kahani ke raaste chhupate hain.
2. Links \`summary\` ki \`id\` par jump karte hain, ek tap text kholta hai.
3. Sab browser karta hai: kholna, band karna, back button.` } },
    { exercise: { task: { en: 'A family tree from nested lists: `Dadi Kamla` has the children `Suresh` and `Lata`. `Lata` has the child `Ira`. Only `ul` and `li`.', hi: 'Nested lists se family tree: `Dadi Kamla` ke bachche `Suresh` aur `Lata`. `Lata` ka bachcha `Ira`. Sirf `ul` aur `li`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\n  \\u003cli>Dadi Kamla\\n    \\u003cul>\\n      \\u003cli>Suresh\\u003c/li>\\n      \\u003cli>Lata\\n        \\u003cul>\\n          \\u003cli>Ira\\u003c/li>\\n        \\u003c/ul>\\n      \\u003c/li>\\n    \\u003c/ul>\\n  \\u003c/li>\\n\\u003c/ul>");', solution: `<ul>
  <li>Dadi Kamla
    <ul>
      <li>Suresh</li>
      <li>Lata
        <ul>
          <li>Ira</li>
        </ul>
      </li>
    </ul>
  </li>
</ul>` } },
    { exercise: { task: { en: 'An exam form that checks itself: a `form` to `/exam`, sent with `post`. A needed text field `name` (label `Name `), a needed number field `roll` from 1 to 60 (label `Roll number `), the button `Start`.', hi: 'Khud check karne wala exam form: `/exam` ka `form`, `post` se. Zaroori text field `name` (label `Name `), zaroori number field `roll` 1 se 60 (label `Roll number `), button `Start`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/exam\\" method=\\"post\\">\\n  \\u003clabel>Name \\u003cinput name=\\"name\\" required>\\u003c/label>\\n  \\u003clabel>Roll number \\u003cinput type=\\"number\\" name=\\"roll\\" min=\\"1\\" max=\\"60\\" required>\\u003c/label>\\n  \\u003cbutton>Start\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/exam" method="post">
  <label>Name <input name="name" required></label>
  <label>Roll number <input type="number" name="roll" min="1" max="60" required></label>
  <button>Start</button>
</form>` } },
    { exercise: { task: { en: 'A museum guide: a `figure` with the image `photos/telephone.jpg` (`Black telephone from 1950`), the audio `media/tune.mp3` with controls, and the `figcaption` `Number 14: listen to the ring`.', hi: 'Museum guide: `figure` mein image `photos/telephone.jpg` (`Black telephone from 1950`), controls wala audio `media/tune.mp3`, `figcaption` `Number 14: listen to the ring`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\n  \\u003cimg src=\\"photos/telephone.jpg\\" alt=\\"Black telephone from 1950\\">\\n  \\u003caudio src=\\"media/tune.mp3\\" controls>\\u003c/audio>\\n  \\u003cfigcaption>Number 14: listen to the ring\\u003c/figcaption>\\n\\u003c/figure>");', solution: `<figure>
  <img src="photos/telephone.jpg" alt="Black telephone from 1950">
  <audio src="media/tune.mp3" controls></audio>
  <figcaption>Number 14: listen to the ring</figcaption>
</figure>` } },
    { exercise: { task: { en: 'A dictionary page: `dl` with the words `Monsoon` (`The season of rain`) and `Verandah` (`A covered place in front of a house`), each word in a `dfn` inside the `dt`.', hi: 'Dictionary page: `dl` mein `Monsoon` (`The season of rain`) aur `Verandah` (`A covered place in front of a house`), har shabd `dt` ke andar `dfn` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\n  \\u003cdt>\\u003cdfn>Monsoon\\u003c/dfn>\\u003c/dt>\\n  \\u003cdd>The season of rain\\u003c/dd>\\n  \\u003cdt>\\u003cdfn>Verandah\\u003c/dfn>\\u003c/dt>\\n  \\u003cdd>A covered place in front of a house\\u003c/dd>\\n\\u003c/dl>");', solution: `<dl>
  <dt><dfn>Monsoon</dfn></dt>
  <dd>The season of rain</dd>
  <dt><dfn>Verandah</dfn></dt>
  <dd>A covered place in front of a house</dd>
</dl>` } },
    { exercise: { task: { en: 'A progress page without a line of script: the `h2` `Library roof`, a `meter` from 0 to 50000 with the value 32000 and the text `₹32,000 of ₹50,000`, and a link `Give something` to `mailto:roof@example.com`.', hi: 'Bina script progress page: `h2` `Library roof`, `meter` 0 se 50000, value 32000, text `₹32,000 of ₹50,000`, aur `mailto:roof@example.com` ka link `Give something`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Library roof\\u003c/h2>\\n\\u003cmeter min=\\"0\\" max=\\"50000\\" value=\\"32000\\">₹32,000 of ₹50,000\\u003c/meter>\\n\\u003ca href=\\"mailto:roof@example.com\\">Give something\\u003c/a>");', solution: `<h2>Library roof</h2>
<meter min="0" max="50000" value="32000">₹32,000 of ₹50,000</meter>
<a href="mailto:roof@example.com">Give something</a>` } },
  ],
};
