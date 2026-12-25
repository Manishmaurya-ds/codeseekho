export default {
  id: 'css-master-states',
  title: { en: 'Master: Hover, focus, pressed', hi: 'Master: Hover, focus, dabaya' },
  blocks: [
    { en: '`:hover` under the mouse, `:focus-visible` reached with the keyboard, `:active` while pressed, `:disabled` switched off. Never take the ring of the focus away without giving something better.', hi: '`:hover` mouse ke neeche, `:focus-visible` keyboard se, `:active` dabate waqt, `:disabled` band. Focus ki ring bina behtar cheez ke kabhi mat hatao.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.go:hover {
  background: #5a2a14;
  color: #fff3ea;
}
.go:focus-visible {
  outline: 3px solid #5a2a14;
  outline-offset: 3px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 99px;
    background: #d9531e;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Bake tomorrow</a> <button class="go" disabled>Oven</button>` },
    { how: { en: `- **\`.go:hover\`**: ground \`#5a2a14\`, letters \`#fff3ea\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #5a2a14\`, \`outline-offset: 3px\`
- **\`.go:active\`**: moved by \`0 3px\`
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\``, hi: `- **\`.go:hover\`**: zameen \`#5a2a14\`, akshar \`#fff3ea\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #5a2a14\`, \`outline-offset: 3px\`
- **\`.go:active\`**: \`0 3px\` khiska
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.go:hover\`**: ground \`#1f3324\`, letters \`#f1f5ec\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #1f3324\`, \`outline-offset: 2px\`
- **\`.go:active\`**: moved by \`0 3px\`
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.go:hover\`**: zameen \`#1f3324\`, akshar \`#f1f5ec\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #1f3324\`, \`outline-offset: 2px\`
- **\`.go:active\`**: \`0 3px\` khiska
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 12px;
    background: #3c7a45;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Sit down</a> <button class="go" disabled>FREE TEA</button>`, starter: `.go:hover {
  background: #1f3324;
  ___: #f1f5ec;
}
.go:focus-visible {
  outline: 3px solid #1f3324;
  outline-offset: ___;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  ___: 0.4;
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #1f3324;\\n  color: #f1f5ec;\\n}\\n.go:focus-visible {\\n  outline: 3px solid #1f3324;\\n  outline-offset: 2px;\\n}\\n.go:active {\\n  translate: 0 3px;\\n}\\n.go:disabled {\\n  opacity: 0.4;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #1f3324;
  color: #f1f5ec;
}
.go:focus-visible {
  outline: 3px solid #1f3324;
  outline-offset: 2px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.go:hover\`**: ground \`#e9ebff\`, letters \`#0f1230\`
- **\`.go:focus-visible\`**: \`outline: 4px solid #e9ebff\`, \`outline-offset: 3px\`
- **\`.go:active\`**: size times \`0.96\`
- **\`.go:disabled\`**: opacity \`0.45\`, pointer \`not-allowed\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.go:hover\`**: zameen \`#e9ebff\`, akshar \`#0f1230\`
- **\`.go:focus-visible\`**: \`outline: 4px solid #e9ebff\`, \`outline-offset: 3px\`
- **\`.go:active\`**: size \`0.96\` guna
- **\`.go:disabled\`**: opacity \`0.45\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 99px;
    background: #8ea2ff;
    color: #0d1030;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Bring the band</a> <button class="go" disabled>Backstage</button>`, starter: `.go:hover {
  background: ___;
  color: #0f1230;
}
.go:focus-visible {
  outline: 4px solid #e9ebff;
  outline-offset: ___;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  ___: 0.45;
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #e9ebff;\\n  color: #0f1230;\\n}\\n.go:focus-visible {\\n  outline: 4px solid #e9ebff;\\n  outline-offset: 3px;\\n}\\n.go:active {\\n  scale: 0.96;\\n}\\n.go:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #e9ebff;
  color: #0f1230;
}
.go:focus-visible {
  outline: 4px solid #e9ebff;
  outline-offset: 3px;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.go:hover\`**: ground \`#f1efe9\`, letters \`#121317\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #f1efe9\`, \`outline-offset: 4px\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: opacity \`0.5\`, pointer \`not-allowed\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.go:hover\`**: zameen \`#f1efe9\`, akshar \`#121317\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #f1efe9\`, \`outline-offset: 4px\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: opacity \`0.5\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 0px;
    background: #e8b04b;
    color: #1a1303;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Come by</a> <button class="go" disabled>Night Shift</button>`, starter: `.go:hover {
  background: ___;
  color: #121317;
}
.go:focus-visible {
  ___: 5px solid #f1efe9;
  outline-offset: 4px;
}
.go:active {
  opacity: 0.8;
}
.go:disabled {
  ___: 0.5;
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #f1efe9;\\n  color: #121317;\\n}\\n.go:focus-visible {\\n  outline: 5px solid #f1efe9;\\n  outline-offset: 4px;\\n}\\n.go:active {\\n  opacity: 0.8;\\n}\\n.go:disabled {\\n  opacity: 0.5;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #f1efe9;
  color: #121317;
}
.go:focus-visible {
  outline: 5px solid #f1efe9;
  outline-offset: 4px;
}
.go:active {
  opacity: 0.8;
}
.go:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.go:hover\`**: ground \`#4a2415\`, letters \`#fbf1eb\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #4a2415\`, \`outline-offset: 5px\`
- **\`.go:active\`**: moved by \`0 3px\`
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.go:hover\`**: zameen \`#4a2415\`, akshar \`#fbf1eb\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #4a2415\`, \`outline-offset: 5px\`
- **\`.go:active\`**: \`0 3px\` khiska
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 20px;
    background: #b34a25;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Leave a film</a> <button class="go" disabled>Photo Kiosk</button>`, starter: `.go:hover {
  background: ___;
  color: #fbf1eb;
}
.go:focus-visible {
  ___: 3px solid #4a2415;
  outline-offset: 5px;
}
.go:active {
  translate: ___;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #4a2415;\\n  color: #fbf1eb;\\n}\\n.go:focus-visible {\\n  outline: 3px solid #4a2415;\\n  outline-offset: 5px;\\n}\\n.go:active {\\n  translate: 0 3px;\\n}\\n.go:disabled {\\n  opacity: 0.4;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #4a2415;
  color: #fbf1eb;
}
.go:focus-visible {
  outline: 3px solid #4a2415;
  outline-offset: 5px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.go:hover\`**: letters \`#fff3ea\`
- **\`.go:focus-visible\`**: \`outline-offset: 2px\`
- **\`.go:disabled\`**: opacity \`0.45\``, hi: `Ye lines abhi baaki hain:

- **\`.go:hover\`**: akshar \`#fff3ea\`
- **\`.go:focus-visible\`**: \`outline-offset: 2px\`
- **\`.go:disabled\`**: opacity \`0.45\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 12px;
    background: #d9531e;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Smell it first</a> <button class="go" disabled>Bread Fair</button>`, starter: `.go:hover {
  background: #5a2a14;
}
.go:focus-visible {
  outline: 4px solid #5a2a14;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #5a2a14;\\n  color: #fff3ea;\\n}\\n.go:focus-visible {\\n  outline: 4px solid #5a2a14;\\n  outline-offset: 2px;\\n}\\n.go:active {\\n  scale: 0.96;\\n}\\n.go:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #5a2a14;
  color: #fff3ea;
}
.go:focus-visible {
  outline: 4px solid #5a2a14;
  outline-offset: 2px;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.go:hover\`**: ground \`#3b2a1a\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #3b2a1a\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: pointer \`not-allowed\``, hi: `Ye lines abhi baaki hain:

- **\`.go:hover\`**: zameen \`#3b2a1a\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #3b2a1a\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 99px;
    background: #a8501f;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Bag (2)</a> <button class="go" disabled>Kiln Street</button>`, starter: `.go:hover {
  color: #fbf5ea;
}
.go:focus-visible {
  outline-offset: 3px;
}
.go:active {
}
.go:disabled {
  opacity: 0.5;
}`, test: 'return sheet(".go:hover {\\n  background: #3b2a1a;\\n  color: #fbf5ea;\\n}\\n.go:focus-visible {\\n  outline: 5px solid #3b2a1a;\\n  outline-offset: 3px;\\n}\\n.go:active {\\n  opacity: 0.8;\\n}\\n.go:disabled {\\n  opacity: 0.5;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #3b2a1a;
  color: #fbf5ea;
}
.go:focus-visible {
  outline: 5px solid #3b2a1a;
  outline-offset: 3px;
}
.go:active {
  opacity: 0.8;
}
.go:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.go:hover\`**: letters \`#f1f5ec\`
- **\`.go:focus-visible\`**: \`outline-offset: 4px\`
- **\`.go:disabled\`**: opacity \`0.4\``, hi: `Ye lines abhi baaki hain:

- **\`.go:hover\`**: akshar \`#f1f5ec\`
- **\`.go:focus-visible\`**: \`outline-offset: 4px\`
- **\`.go:disabled\`**: opacity \`0.4\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 0px;
    background: #3c7a45;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Bag (4)</a> <button class="go" disabled>Grain and Berry</button>`, starter: `.go:hover {
  background: #1f3324;
}
.go:focus-visible {
  outline: 3px solid #1f3324;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #1f3324;\\n  color: #f1f5ec;\\n}\\n.go:focus-visible {\\n  outline: 3px solid #1f3324;\\n  outline-offset: 4px;\\n}\\n.go:active {\\n  translate: 0 3px;\\n}\\n.go:disabled {\\n  opacity: 0.4;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #1f3324;
  color: #f1f5ec;
}
.go:focus-visible {
  outline: 3px solid #1f3324;
  outline-offset: 4px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.go:hover\`**: ground \`#1f3324\`
- **\`.go:focus-visible\`**: \`outline: 4px solid #1f3324\`
- **\`.go:active\`**: size times \`0.96\`
- **\`.go:disabled\`**: pointer \`not-allowed\``, hi: `Ye lines abhi baaki hain:

- **\`.go:hover\`**: zameen \`#1f3324\`
- **\`.go:focus-visible\`**: \`outline: 4px solid #1f3324\`
- **\`.go:active\`**: size \`0.96\` guna
- **\`.go:disabled\`**: pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 20px;
    background: #3c7a45;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Choose a walk</a> <button class="go" disabled>Trailhead</button>`, starter: `.go:hover {
  color: #f1f5ec;
}
.go:focus-visible {
  outline-offset: 5px;
}
.go:active {
}
.go:disabled {
  opacity: 0.45;
}`, test: 'return sheet(".go:hover {\\n  background: #1f3324;\\n  color: #f1f5ec;\\n}\\n.go:focus-visible {\\n  outline: 4px solid #1f3324;\\n  outline-offset: 5px;\\n}\\n.go:active {\\n  scale: 0.96;\\n}\\n.go:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #1f3324;
  color: #f1f5ec;
}
.go:focus-visible {
  outline: 4px solid #1f3324;
  outline-offset: 5px;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.go:hover\`**: ground \`#f1efe9\`, letters \`#121317\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #f1efe9\`, \`outline-offset: 2px\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: opacity \`0.5\`, pointer \`not-allowed\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.go:hover\`**: zameen \`#f1efe9\`, akshar \`#121317\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #f1efe9\`, \`outline-offset: 2px\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: opacity \`0.5\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 12px;
    background: #e8b04b;
    color: #1a1303;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Listen in the shop</a> <button class="go" disabled>Silence Works</button>`, starter: `.go:hover {
  background: #f1efe9;
  color #121317;
}
.go:focus-visible {
  outline: 5px solid #f1efe9;
  outline-offset: 2px;
}
.go:active {
  opaity: 0.8;
}
.go:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #f1efe9;\\n  color: #121317;\\n}\\n.go:focus-visible {\\n  outline: 5px solid #f1efe9;\\n  outline-offset: 2px;\\n}\\n.go:active {\\n  opacity: 0.8;\\n}\\n.go:disabled {\\n  opacity: 0.5;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #f1efe9;
  color: #121317;
}
.go:focus-visible {
  outline: 5px solid #f1efe9;
  outline-offset: 2px;
}
.go:active {
  opacity: 0.8;
}
.go:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.go:hover\`**: ground \`#4a2415\`, letters \`#fbf1eb\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #4a2415\`, \`outline-offset: 3px\`
- **\`.go:active\`**: moved by \`0 3px\`
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.go:hover\`**: zameen \`#4a2415\`, akshar \`#fbf1eb\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #4a2415\`, \`outline-offset: 3px\`
- **\`.go:active\`**: \`0 3px\` khiska
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 99px;
    background: #b34a25;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Open from seven until the cake is gone.</a> <button class="go" disabled>Corner Seven</button>`, starter: `.go:hover {
  background: #4a2415;
  color: #fbf1eb;
}
.go:focus-visible {
  outline = 3px solid #4a2415;
  outline-offset: 3px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: "0.4";
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #4a2415;\\n  color: #fbf1eb;\\n}\\n.go:focus-visible {\\n  outline: 3px solid #4a2415;\\n  outline-offset: 3px;\\n}\\n.go:active {\\n  translate: 0 3px;\\n}\\n.go:disabled {\\n  opacity: 0.4;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #4a2415;
  color: #fbf1eb;
}
.go:focus-visible {
  outline: 3px solid #4a2415;
  outline-offset: 3px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.go:hover\`**: ground \`#111111\`, letters \`#ffffff\`
- **\`.go:focus-visible\`**: \`outline: 4px solid #111111\`, \`outline-offset: 4px\`
- **\`.go:active\`**: size times \`0.96\`
- **\`.go:disabled\`**: opacity \`0.45\`, pointer \`not-allowed\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.go:hover\`**: zameen \`#111111\`, akshar \`#ffffff\`
- **\`.go:focus-visible\`**: \`outline: 4px solid #111111\`, \`outline-offset: 4px\`
- **\`.go:active\`**: size \`0.96\` guna
- **\`.go:disabled\`**: opacity \`0.45\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 0px;
    background: #d7261b;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">He sold the house and kept the garage.</a> <button class="go" disabled>Night Drive</button>`, starter: `.go:hover {
  background: #111111;
  color: #ffffff;
}
.go:focus-visible {
  outline: 4px solid #111111;
  outine-offset: 4px;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  opacity: 0.45;
  cursor not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #111111;\\n  color: #ffffff;\\n}\\n.go:focus-visible {\\n  outline: 4px solid #111111;\\n  outline-offset: 4px;\\n}\\n.go:active {\\n  scale: 0.96;\\n}\\n.go:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #111111;
  color: #ffffff;
}
.go:focus-visible {
  outline: 4px solid #111111;
  outline-offset: 4px;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.go:hover\`**: ground \`#371645\`, letters \`#f7f1fa\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #371645\`, \`outline-offset: 5px\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: opacity \`0.5\`, pointer \`not-allowed\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.go:hover\`**: zameen \`#371645\`, akshar \`#f7f1fa\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #371645\`, \`outline-offset: 5px\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: opacity \`0.5\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 20px;
    background: #8a35a8;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Film makes you honest: you have twelve tries.</a> <button class="go" disabled>Old Glass</button>`, starter: `.go:hover {
  background = #371645;
  color: #f7f1fa;
}
.go:focus-visible {
  outline: 5px solid #371645;
  outline-offset: 5px;
}
.go:active {
  opacity: "0.8";
}
.go:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`, test: 'return sheet(".go:hover {\\n  background: #371645;\\n  color: #f7f1fa;\\n}\\n.go:focus-visible {\\n  outline: 5px solid #371645;\\n  outline-offset: 5px;\\n}\\n.go:active {\\n  opacity: 0.8;\\n}\\n.go:disabled {\\n  opacity: 0.5;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #371645;
  color: #f7f1fa;
}
.go:focus-visible {
  outline: 5px solid #371645;
  outline-offset: 5px;
}
.go:active {
  opacity: 0.8;
}
.go:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.go:hover\`**: ground \`#5a2a14\`, letters \`#fff3ea\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #5a2a14\`, \`outline-offset: 2px\`
- **\`.go:active\`**: moved by \`0 3px\`
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\``, hi: `Sab likho:

- **\`.go:hover\`**: zameen \`#5a2a14\`, akshar \`#fff3ea\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #5a2a14\`, \`outline-offset: 2px\`
- **\`.go:active\`**: \`0 3px\` khiska
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 12px;
    background: #d9531e;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Bake tomorrow</a> <button class="go" disabled>Oven</button>`, starter: '', test: 'return sheet(".go:hover {\\n  background: #5a2a14;\\n  color: #fff3ea;\\n}\\n.go:focus-visible {\\n  outline: 3px solid #5a2a14;\\n  outline-offset: 2px;\\n}\\n.go:active {\\n  translate: 0 3px;\\n}\\n.go:disabled {\\n  opacity: 0.4;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #5a2a14;
  color: #fff3ea;
}
.go:focus-visible {
  outline: 3px solid #5a2a14;
  outline-offset: 2px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.go:hover\`**: ground \`#3a3204\`, letters \`#fffbe3\`
- **\`.go:focus-visible\`**: \`outline: 4px solid #3a3204\`, \`outline-offset: 3px\`
- **\`.go:active\`**: size times \`0.96\`
- **\`.go:disabled\`**: opacity \`0.45\`, pointer \`not-allowed\``, hi: `Sab likho:

- **\`.go:hover\`**: zameen \`#3a3204\`, akshar \`#fffbe3\`
- **\`.go:focus-visible\`**: \`outline: 4px solid #3a3204\`, \`outline-offset: 3px\`
- **\`.go:active\`**: size \`0.96\` guna
- **\`.go:disabled\`**: opacity \`0.45\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 99px;
    background: #f2c200;
    color: #2a2300;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">I come on Monday</a> <button class="go" disabled>SHAPE CLUB</button>`, starter: '', test: 'return sheet(".go:hover {\\n  background: #3a3204;\\n  color: #fffbe3;\\n}\\n.go:focus-visible {\\n  outline: 4px solid #3a3204;\\n  outline-offset: 3px;\\n}\\n.go:active {\\n  scale: 0.96;\\n}\\n.go:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #3a3204;
  color: #fffbe3;
}
.go:focus-visible {
  outline: 4px solid #3a3204;
  outline-offset: 3px;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `scale`, `opacity`, `cursor`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.go:hover\`**: ground \`#10264f\`, letters \`#f0f6ff\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #10264f\`, \`outline-offset: 4px\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: opacity \`0.5\`, pointer \`not-allowed\``, hi: `Sab likho:

- **\`.go:hover\`**: zameen \`#10264f\`, akshar \`#f0f6ff\`
- **\`.go:focus-visible\`**: \`outline: 5px solid #10264f\`, \`outline-offset: 4px\`
- **\`.go:active\`**: opacity \`0.8\`
- **\`.go:disabled\`**: opacity \`0.5\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 0px;
    background: #2459d6;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Send a bug</a> <button class="go" disabled>BUG ZOO</button>`, starter: '', test: 'return sheet(".go:hover {\\n  background: #10264f;\\n  color: #f0f6ff;\\n}\\n.go:focus-visible {\\n  outline: 5px solid #10264f;\\n  outline-offset: 4px;\\n}\\n.go:active {\\n  opacity: 0.8;\\n}\\n.go:disabled {\\n  opacity: 0.5;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #10264f;
  color: #f0f6ff;
}
.go:focus-visible {
  outline: 5px solid #10264f;
  outline-offset: 4px;
}
.go:active {
  opacity: 0.8;
}
.go:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `opacity`, `cursor`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.go:hover\`**: ground \`#f1efe9\`, letters \`#121317\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #f1efe9\`, \`outline-offset: 5px\`
- **\`.go:active\`**: moved by \`0 3px\`
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\``, hi: `Sab likho:

- **\`.go:hover\`**: zameen \`#f1efe9\`, akshar \`#121317\`
- **\`.go:focus-visible\`**: \`outline: 3px solid #f1efe9\`, \`outline-offset: 5px\`
- **\`.go:active\`**: \`0 3px\` khiska
- **\`.go:disabled\`**: opacity \`0.4\`, pointer \`not-allowed\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 20px;
    background: #e8b04b;
    color: #1a1303;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">See how it works</a> <button class="go" disabled>Lumen</button>`, starter: '', test: 'return sheet(".go:hover {\\n  background: #f1efe9;\\n  color: #121317;\\n}\\n.go:focus-visible {\\n  outline: 3px solid #f1efe9;\\n  outline-offset: 5px;\\n}\\n.go:active {\\n  translate: 0 3px;\\n}\\n.go:disabled {\\n  opacity: 0.4;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #f1efe9;
  color: #121317;
}
.go:focus-visible {
  outline: 3px solid #f1efe9;
  outline-offset: 5px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, hint: { en: 'Properties: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`', hi: 'Ye properties lagengi: `background`, `color`, `outline`, `outline-offset`, `translate`, `opacity`, `cursor`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.go:hover\`, \`.go:focus-visible\`, \`.go:active\`, \`.go:disabled\`

The numbers and colours, not in order: \`#10264f\`, \`#f0f6ff\`, \`0.45\`, \`0.96\`, \`2px\`, \`4px solid #10264f\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.go:hover\`, \`.go:focus-visible\`, \`.go:active\`, \`.go:disabled\`

Number aur rang, bina kram ke: \`#10264f\`, \`#f0f6ff\`, \`0.45\`, \`0.96\`, \`2px\`, \`4px solid #10264f\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 12px;
    background: #2459d6;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Take a seat</a> <button class="go" disabled>Outside</button>`, starter: '', test: 'return sheet(".go:hover {\\n  background: #10264f;\\n  color: #f0f6ff;\\n}\\n.go:focus-visible {\\n  outline: 4px solid #10264f;\\n  outline-offset: 2px;\\n}\\n.go:active {\\n  scale: 0.96;\\n}\\n.go:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #10264f;
  color: #f0f6ff;
}
.go:focus-visible {
  outline: 4px solid #10264f;
  outline-offset: 2px;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`, hint: { en: 'First step: **`.go:hover`**: ground `#10264f`, letters `#f0f6ff`', hi: 'Pehla kadam: **`.go:hover`**: zameen `#10264f`, akshar `#f0f6ff`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.go:hover\`, \`.go:focus-visible\`, \`.go:active\`, \`.go:disabled\`

The numbers and colours, not in order: \`#0b3954\`, \`#eef7fb\`, \`0.5\`, \`0.8\`, \`3px\`, \`5px solid #0b3954\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.go:hover\`, \`.go:focus-visible\`, \`.go:active\`, \`.go:disabled\`

Number aur rang, bina kram ke: \`#0b3954\`, \`#eef7fb\`, \`0.5\`, \`0.8\`, \`3px\`, \`5px solid #0b3954\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 99px;
    background: #0f7ea8;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Reserve a boat</a> <button class="go" disabled>Harbour Boats</button>`, starter: '', test: 'return sheet(".go:hover {\\n  background: #0b3954;\\n  color: #eef7fb;\\n}\\n.go:focus-visible {\\n  outline: 5px solid #0b3954;\\n  outline-offset: 3px;\\n}\\n.go:active {\\n  opacity: 0.8;\\n}\\n.go:disabled {\\n  opacity: 0.5;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #0b3954;
  color: #eef7fb;
}
.go:focus-visible {
  outline: 5px solid #0b3954;
  outline-offset: 3px;
}
.go:active {
  opacity: 0.8;
}
.go:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`, hint: { en: 'First step: **`.go:hover`**: ground `#0b3954`, letters `#eef7fb`', hi: 'Pehla kadam: **`.go:hover`**: zameen `#0b3954`, akshar `#eef7fb`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.go:hover\`, \`.go:focus-visible\`, \`.go:active\`, \`.go:disabled\`

The numbers and colours, not in order: \`#571430\`, \`#fff1f4\`, \`0 3px\`, \`0.4\`, \`3px solid #571430\`, \`4px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.go:hover\`, \`.go:focus-visible\`, \`.go:active\`, \`.go:disabled\`

Number aur rang, bina kram ke: \`#571430\`, \`#fff1f4\`, \`0 3px\`, \`0.4\`, \`3px solid #571430\`, \`4px\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 0px;
    background: #c92a5f;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Come and dance</a> <button class="go" disabled>Red Thread</button>`, starter: '', test: 'return sheet(".go:hover {\\n  background: #571430;\\n  color: #fff1f4;\\n}\\n.go:focus-visible {\\n  outline: 3px solid #571430;\\n  outline-offset: 4px;\\n}\\n.go:active {\\n  translate: 0 3px;\\n}\\n.go:disabled {\\n  opacity: 0.4;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #571430;
  color: #fff1f4;
}
.go:focus-visible {
  outline: 3px solid #571430;
  outline-offset: 4px;
}
.go:active {
  translate: 0 3px;
}
.go:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}`, hint: { en: 'First step: **`.go:hover`**: ground `#571430`, letters `#fff1f4`', hi: 'Pehla kadam: **`.go:hover`**: zameen `#571430`, akshar `#fff1f4`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.go:hover\`, \`.go:focus-visible\`, \`.go:active\`, \`.go:disabled\`

The numbers and colours, not in order: \`#111111\`, \`#ffffff\`, \`0.45\`, \`0.96\`, \`4px solid #111111\`, \`5px\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.go:hover\`, \`.go:focus-visible\`, \`.go:active\`, \`.go:disabled\`

Number aur rang, bina kram ke: \`#111111\`, \`#ffffff\`, \`0.45\`, \`0.96\`, \`4px solid #111111\`, \`5px\`` }, html: `<style data-cs>
@layer base {
  .go {
    display: inline-block;
    padding: 14px 24px;
    border: 0;
    border-radius: 20px;
    background: #d7261b;
    color: #ffffff;
    font: 700 17px system-ui, sans-serif;
    text-decoration: none;
  }
}
</style>
<a class="go" href="#x">Run with us</a> <button class="go" disabled>Night Run</button>`, starter: '', test: 'return sheet(".go:hover {\\n  background: #111111;\\n  color: #ffffff;\\n}\\n.go:focus-visible {\\n  outline: 4px solid #111111;\\n  outline-offset: 5px;\\n}\\n.go:active {\\n  scale: 0.96;\\n}\\n.go:disabled {\\n  opacity: 0.45;\\n  cursor: not-allowed;\\n}");', solution: `.go:hover {
  background: #111111;
  color: #ffffff;
}
.go:focus-visible {
  outline: 4px solid #111111;
  outline-offset: 5px;
}
.go:active {
  scale: 0.96;
}
.go:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}`, hint: { en: 'First step: **`.go:hover`**: ground `#111111`, letters `#ffffff`', hi: 'Pehla kadam: **`.go:hover`**: zameen `#111111`, akshar `#ffffff`' } } },
  ],
};
