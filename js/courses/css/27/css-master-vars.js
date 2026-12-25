export default {
  id: 'css-master-vars',
  title: { en: 'Master: Variables', hi: 'Master: Variables' },
  blocks: [
    { en: 'Write a value once: `--main: teal;` and use it everywhere with `var(--main)`. A child can give it another value. With `calc()` you count with it.', hi: 'Value ek baar likho: `--main: teal;`, har jagah `var(--main)`. Bachcha doosri value de sakta hai. `calc()` se hisaab.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.kit {
  --main: #4a5f7d;
  --air: 31px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 10px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #7c2d12;
}
.kit p {
  color: var(--main);
}`, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Somebody always picks up.</button>
  <button class="other">The number is known by nine people</button>
  <p>In a hotel by the river stands an old telephone. It rings on Thursdays.</p>
</section>` },
    { how: { en: `- **\`.kit\`**: the variable \`--main\` is \`#4a5f7d\`, the variable \`--air\` is \`31px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 10px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#7c2d12\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `- **\`.kit\`**: variable \`--main\` \`#4a5f7d\`, variable \`--air\` \`31px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 10px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#7c2d12\`
- **\`.kit p\`**: akshar \`var(--main)\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.kit\`**: the variable \`--main\` is \`#f2c200\`, the variable \`--air\` is \`10px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 8px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#334155\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.kit\`**: variable \`--main\` \`#f2c200\`, variable \`--air\` \`10px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 8px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#334155\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>I come on Monday</button>
  <button class="other">Monday</button>
  <p>A drawing class for people who say they cannot draw. We do not teach. We draw.</p>
</section>`, starter: `.kit {
  --main: #f2c200;
  ___: 10px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: ___;
  border: 0;
  background: var(--main);
  ___: white;
}
.kit .other {
  --main: #334155;
}
.kit p {
  color: var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #f2c200;\\n  --air: 10px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 8px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #334155;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #f2c200;
  --air: 10px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 8px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #334155;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.kit\`**: the variable \`--main\` is \`#2459d6\`, the variable \`--air\` is \`11px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 10px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#7c2d12\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.kit\`**: variable \`--main\` \`#2459d6\`, variable \`--air\` \`11px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 10px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#7c2d12\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Send a bug</button>
  <button class="other">Rule 1</button>
  <p>Once a month, on a big screen, with popcorn and without names.</p>
</section>`, starter: `.kit {
  --main: #2459d6;
  --air: 11px;
  padding: calc(var(--air) * 2);
  border: ___;
}
.kit button {
  padding: var(--air) calc(var(--air) + 10px);
  border: 0;
  ___: var(--main);
  color: white;
}
.kit .other {
  --main: #7c2d12;
}
.kit p {
  color: ___;
}`, test: 'return sheet(".kit {\\n  --main: #2459d6;\\n  --air: 11px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 10px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #7c2d12;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #2459d6;
  --air: 11px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 10px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #7c2d12;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.kit\`**: the variable \`--main\` is \`#e8b04b\`, the variable \`--air\` is \`12px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 12px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#14532d\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.kit\`**: variable \`--main\` \`#e8b04b\`, variable \`--air\` \`12px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 12px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#14532d\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>See how it works</button>
  <button class="other">Light</button>
  <p>It knows when you sleep, leave, or read, and does the rest.</p>
</section>`, starter: `.kit {
  --main: #e8b04b;
  ___: 12px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 12px);
  ___: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: ___;
}
.kit p {
  color: var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #e8b04b;\\n  --air: 12px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 12px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #14532d;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #e8b04b;
  --air: 12px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 12px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #14532d;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.kit\`**: the variable \`--main\` is \`#2459d6\`, the variable \`--air\` is \`13px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 14px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#581c87\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.kit\`**: variable \`--main\` \`#2459d6\`, variable \`--air\` \`13px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 14px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#581c87\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Take a seat</button>
  <button class="other">Live</button>
  <p>You sit on your sofa with a headset. They float. You hear them breathe.</p>
</section>`, starter: `.kit {
  ___: #2459d6;
  --air: 13px;
  padding: calc(var(--air) * 2);
  border: ___;
}
.kit button {
  padding: var(--air) calc(var(--air) + 14px);
  border: 0;
  background: var(--main);
  color: ___;
}
.kit .other {
  --main: #581c87;
}
.kit p {
  color: var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #2459d6;\\n  --air: 13px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 14px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #581c87;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #2459d6;
  --air: 13px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 14px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #581c87;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.kit\`**: the variable \`--air\` is \`14px\`, border \`2px solid var(--main)\`
- **\`.kit button\`**: no border, letters \`white\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Ye lines abhi baaki hain:

- **\`.kit\`**: variable \`--air\` \`14px\`, border \`2px solid var(--main)\`
- **\`.kit button\`**: bina border, akshar \`white\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Reserve a boat</button>
  <button class="other">Rowing boat, two hours</button>
  <p>Life jackets are included, courage is not.</p>
</section>`, starter: `.kit {
  --main: #0f7ea8;
  padding: calc(var(--air) * 2);
}
.kit button {
  padding: var(--air) calc(var(--air) + 8px);
  background: var(--main);
}
.kit .other {
  --main: #334155;
}
.kit p {
}`, test: 'return sheet(".kit {\\n  --main: #0f7ea8;\\n  --air: 14px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 8px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #334155;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #0f7ea8;
  --air: 14px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 8px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #334155;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.kit\`**: the variable \`--main\` is \`#c92a5f\`, \`calc(var(--air) * 2)\` air inside
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 10px)\` air inside, ground \`var(--main)\`
- **\`.kit .other\`**: the variable \`--main\` is \`#7c2d12\``, hi: `Ye lines abhi baaki hain:

- **\`.kit\`**: variable \`--main\` \`#c92a5f\`, andar \`calc(var(--air) * 2)\` hawa
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 10px)\` hawa, zameen \`var(--main)\`
- **\`.kit .other\`**: variable \`--main\` \`#7c2d12\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Come and dance</button>
  <button class="other">Fri</button>
  <p>no shoes on the wooden floor</p>
</section>`, starter: `.kit {
  --air: 15px;
  border: 2px solid var(--main);
}
.kit button {
  border: 0;
  color: white;
}
.kit .other {
}
.kit p {
  color: var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #c92a5f;\\n  --air: 15px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 10px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #7c2d12;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #c92a5f;
  --air: 15px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 10px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #7c2d12;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.kit\`**: the variable \`--air\` is \`16px\`, border \`2px solid var(--main)\`
- **\`.kit button\`**: no border, letters \`white\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Ye lines abhi baaki hain:

- **\`.kit\`**: variable \`--air\` \`16px\`, border \`2px solid var(--main)\`
- **\`.kit button\`**: bina border, akshar \`white\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Run with us</button>
  <button class="other">21:00</button>
  <p>lamps are given out at the start</p>
</section>`, starter: `.kit {
  --main: #d7261b;
  padding: calc(var(--air) * 2);
}
.kit button {
  padding: var(--air) calc(var(--air) + 12px);
  background: var(--main);
}
.kit .other {
  --main: #14532d;
}
.kit p {
}`, test: 'return sheet(".kit {\\n  --main: #d7261b;\\n  --air: 16px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 12px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #14532d;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #d7261b;
  --air: 16px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 12px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #14532d;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.kit\`**: the variable \`--main\` is \`#2459d6\`, \`calc(var(--air) * 2)\` air inside
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 14px)\` air inside, ground \`var(--main)\`
- **\`.kit .other\`**: the variable \`--main\` is \`#581c87\``, hi: `Ye lines abhi baaki hain:

- **\`.kit\`**: variable \`--main\` \`#2459d6\`, andar \`calc(var(--air) * 2)\` hawa
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 14px)\` hawa, zameen \`var(--main)\`
- **\`.kit .other\`**: variable \`--main\` \`#581c87\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Bag (3)</button>
  <button class="other">Headphones</button>
  <p>Every machine has a small card with what was broken.</p>
</section>`, starter: `.kit {
  --air: 17px;
  border: 2px solid var(--main);
}
.kit button {
  border: 0;
  color: white;
}
.kit .other {
}
.kit p {
  color: var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #2459d6;\\n  --air: 17px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 14px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #581c87;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #2459d6;
  --air: 17px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 14px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #581c87;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.kit\`**: the variable \`--main\` is \`#0f7ea8\`, the variable \`--air\` is \`18px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 8px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#334155\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.kit\`**: variable \`--main\` \`#0f7ea8\`, variable \`--air\` \`18px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 8px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#334155\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Reserve a morning</button>
  <button class="other">Warm</button>
  <p>Every morning at six, with towels and too much coffee.</p>
</section>`, starter: `.kit {
  --main: #0f7ea8;
  --air: 18px;
  padding: calc(var(--air) * 2);
  borders: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 8px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main #334155;
}
.kit p {
  color: var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #0f7ea8;\\n  --air: 18px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 8px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #334155;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #0f7ea8;
  --air: 18px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 8px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #334155;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.kit\`**: the variable \`--main\` is \`#b34a25\`, the variable \`--air\` is \`19px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 10px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#7c2d12\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.kit\`**: variable \`--main\` \`#b34a25\`, variable \`--air\` \`19px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 10px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#7c2d12\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Join on Thursday</button>
  <button class="other">Week 1</button>
  <p>A course with twelve evenings, one pan, and people who also burn onions.</p>
</section>`, starter: `.kit {
  --main: #b34a25;
  --air: 19px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: "var(--air) calc(var(--air) + 10px)";
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #7c2d12;
}
.kit p {
  color = var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #b34a25;\\n  --air: 19px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 10px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #7c2d12;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #b34a25;
  --air: 19px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 10px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #7c2d12;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.kit\`**: the variable \`--main\` is \`#d7261b\`, the variable \`--air\` is \`20px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 12px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#14532d\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.kit\`**: variable \`--main\` \`#d7261b\`, variable \`--air\` \`20px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 12px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#14532d\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Every Sunday at eight, at the old post office.</button>
  <button class="other">Roofs</button>
  <p>Walks for people who think they know this city.</p>
</section>`, starter: `.kit {
  --mains: #d7261b;
  --air: 20px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 12px);
  border 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #14532d;
}
.kit p {
  color: var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #d7261b;\\n  --air: 20px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 12px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #14532d;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #d7261b;
  --air: 20px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 12px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #14532d;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.kit\`**: the variable \`--main\` is \`#4a5f7d\`, the variable \`--air\` is \`21px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 14px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#581c87\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.kit\`**: variable \`--main\` \`#4a5f7d\`, variable \`--air\` \`21px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 14px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#581c87\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Visitors on Saturdays, if they can find us.</button>
  <button class="other">Since 1931</button>
  <p>A small station on a hill, and a room for guests who like clouds.</p>
</section>`, starter: `.kit {
  --main: #4a5f7d;
  --air: "21px";
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 14px);
  border: 0;
  background = var(--main);
  color: white;
}
.kit .other {
  --main: #581c87;
}
.kit p {
  color: var(--main);
}`, test: 'return sheet(".kit {\\n  --main: #4a5f7d;\\n  --air: 21px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 14px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #581c87;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #4a5f7d;
  --air: 21px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 14px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #581c87;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.kit\`**: the variable \`--main\` is \`#4a5f7d\`, the variable \`--air\` is \`22px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 8px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#334155\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Sab likho:

- **\`.kit\`**: variable \`--main\` \`#4a5f7d\`, variable \`--air\` \`22px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 8px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#334155\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Somebody always picks up.</button>
  <button class="other">The number is known by nine people</button>
  <p>In a hotel by the river stands an old telephone. It rings on Thursdays.</p>
</section>`, starter: '', test: 'return sheet(".kit {\\n  --main: #4a5f7d;\\n  --air: 22px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 8px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #334155;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #4a5f7d;
  --air: 22px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 8px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #334155;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.kit\`**: the variable \`--main\` is \`#0f7f69\`, the variable \`--air\` is \`23px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 10px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#7c2d12\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Sab likho:

- **\`.kit\`**: variable \`--main\` \`#0f7f69\`, variable \`--air\` \`23px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 10px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#7c2d12\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Get the app</button>
  <button class="other">9 meals</button>
  <p>Take a photo of the shelf. Pantry tells you what to cook before it goes bad.</p>
</section>`, starter: '', test: 'return sheet(".kit {\\n  --main: #0f7f69;\\n  --air: 23px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 10px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #7c2d12;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #0f7f69;
  --air: 23px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 10px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #7c2d12;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.kit\`**: the variable \`--main\` is \`#8ea2ff\`, the variable \`--air\` is \`24px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 12px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#14532d\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Sab likho:

- **\`.kit\`**: variable \`--main\` \`#8ea2ff\`, variable \`--air\` \`24px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 12px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#14532d\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Remind me</button>
  <button class="other">T-4 days</button>
  <p>Countdown, weather and the best hill to stand on.</p>
</section>`, starter: '', test: 'return sheet(".kit {\\n  --main: #8ea2ff;\\n  --air: 24px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 12px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #14532d;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #8ea2ff;
  --air: 24px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 12px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #14532d;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.kit\`**: the variable \`--main\` is \`#3c7a45\`, the variable \`--air\` is \`25px\`, \`calc(var(--air) * 2)\` air inside, border \`2px solid var(--main)\`
- **\`.kit button\`**: \`var(--air) calc(var(--air) + 14px)\` air inside, no border, ground \`var(--main)\`, letters \`white\`
- **\`.kit .other\`**: the variable \`--main\` is \`#581c87\`
- **\`.kit p\`**: letters \`var(--main)\``, hi: `Sab likho:

- **\`.kit\`**: variable \`--main\` \`#3c7a45\`, variable \`--air\` \`25px\`, andar \`calc(var(--air) * 2)\` hawa, border \`2px solid var(--main)\`
- **\`.kit button\`**: andar \`var(--air) calc(var(--air) + 14px)\` hawa, bina border, zameen \`var(--main)\`, akshar \`white\`
- **\`.kit .other\`**: variable \`--main\` \`#581c87\`
- **\`.kit p\`**: akshar \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Take a bag</button>
  <button class="other">1 kg</button>
  <p>We spend nothing on the bag. Look at it.</p>
</section>`, starter: '', test: 'return sheet(".kit {\\n  --main: #3c7a45;\\n  --air: 25px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 14px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #581c87;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #3c7a45;
  --air: 25px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 14px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #581c87;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'Properties: `padding`, `border`, `background`, `color`', hi: 'Ye properties lagengi: `padding`, `border`, `background`, `color`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.kit\`, \`.kit button\`, \`.kit .other\`, \`.kit p\`

The numbers and colours, not in order: \`#334155\`, \`#8ea2ff\`, \`0\`, \`26px\`, \`2px solid var(--main)\`, \`calc(var(--air) * 2)\`, \`var(--air) calc(var(--air) + 8px)\`, \`var(--main)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.kit\`, \`.kit button\`, \`.kit .other\`, \`.kit p\`

Number aur rang, bina kram ke: \`#334155\`, \`#8ea2ff\`, \`0\`, \`26px\`, \`2px solid var(--main)\`, \`calc(var(--air) * 2)\`, \`var(--air) calc(var(--air) + 8px)\`, \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Look for a free night</button>
  <button class="other">18°</button>
  <p>A glass dome in the desert, four beds, one telescope.</p>
</section>`, starter: '', test: 'return sheet(".kit {\\n  --main: #8ea2ff;\\n  --air: 26px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 8px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #334155;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #8ea2ff;
  --air: 26px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 8px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #334155;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'First step: **`.kit`**: the variable `--main` is `#8ea2ff`, the variable `--air` is `26px`, `calc(var(--air) * 2)` air inside, border `2px solid var(--main)`', hi: 'Pehla kadam: **`.kit`**: variable `--main` `#8ea2ff`, variable `--air` `26px`, andar `calc(var(--air) * 2)` hawa, border `2px solid var(--main)`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.kit\`, \`.kit button\`, \`.kit .other\`, \`.kit p\`

The numbers and colours, not in order: \`#5fd3a2\`, \`#7c2d12\`, \`0\`, \`27px\`, \`2px solid var(--main)\`, \`calc(var(--air) * 2)\`, \`var(--air) calc(var(--air) + 10px)\`, \`var(--main)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.kit\`, \`.kit button\`, \`.kit .other\`, \`.kit p\`

Number aur rang, bina kram ke: \`#5fd3a2\`, \`#7c2d12\`, \`0\`, \`27px\`, \`2px solid var(--main)\`, \`calc(var(--air) * 2)\`, \`var(--air) calc(var(--air) + 10px)\`, \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Check a mountain</button>
  <button class="other">06:00</button>
  <p>Weather for each hour and each hundred metres.</p>
</section>`, starter: '', test: 'return sheet(".kit {\\n  --main: #5fd3a2;\\n  --air: 27px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 10px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #7c2d12;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #5fd3a2;
  --air: 27px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 10px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #7c2d12;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'First step: **`.kit`**: the variable `--main` is `#5fd3a2`, the variable `--air` is `27px`, `calc(var(--air) * 2)` air inside, border `2px solid var(--main)`', hi: 'Pehla kadam: **`.kit`**: variable `--main` `#5fd3a2`, variable `--air` `27px`, andar `calc(var(--air) * 2)` hawa, border `2px solid var(--main)`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.kit\`, \`.kit button\`, \`.kit .other\`, \`.kit p\`

The numbers and colours, not in order: \`#14532d\`, \`#c92a5f\`, \`0\`, \`28px\`, \`2px solid var(--main)\`, \`calc(var(--air) * 2)\`, \`var(--air) calc(var(--air) + 12px)\`, \`var(--main)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.kit\`, \`.kit button\`, \`.kit .other\`, \`.kit p\`

Number aur rang, bina kram ke: \`#14532d\`, \`#c92a5f\`, \`0\`, \`28px\`, \`2px solid var(--main)\`, \`calc(var(--air) * 2)\`, \`var(--air) calc(var(--air) + 12px)\`, \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Choose an hour</button>
  <button class="other">Hands, forty minutes</button>
  <p>One treatment at a time, one person at a time.</p>
</section>`, starter: '', test: 'return sheet(".kit {\\n  --main: #c92a5f;\\n  --air: 28px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 12px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #14532d;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #c92a5f;
  --air: 28px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 12px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #14532d;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'First step: **`.kit`**: the variable `--main` is `#c92a5f`, the variable `--air` is `28px`, `calc(var(--air) * 2)` air inside, border `2px solid var(--main)`', hi: 'Pehla kadam: **`.kit`**: variable `--main` `#c92a5f`, variable `--air` `28px`, andar `calc(var(--air) * 2)` hawa, border `2px solid var(--main)`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.kit\`, \`.kit button\`, \`.kit .other\`, \`.kit p\`

The numbers and colours, not in order: \`#581c87\`, \`#d7261b\`, \`0\`, \`29px\`, \`2px solid var(--main)\`, \`calc(var(--air) * 2)\`, \`var(--air) calc(var(--air) + 14px)\`, \`var(--main)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.kit\`, \`.kit button\`, \`.kit .other\`, \`.kit p\`

Number aur rang, bina kram ke: \`#581c87\`, \`#d7261b\`, \`0\`, \`29px\`, \`2px solid var(--main)\`, \`calc(var(--air) * 2)\`, \`var(--air) calc(var(--air) + 14px)\`, \`var(--main)\`` }, html: `<style data-cs>
@layer base {
  .kit {
    font: 17px/1.5 system-ui, sans-serif;
  }
  .kit button {
    font: 700 16px system-ui, sans-serif;
    border-radius: 10px;
  }
}
</style>
<section class="kit">
  <button>Take a table</button>
  <button class="other">An hour</button>
  <p>No calls, no music. The rule is on the door and in our faces.</p>
</section>`, starter: '', test: 'return sheet(".kit {\\n  --main: #d7261b;\\n  --air: 29px;\\n  padding: calc(var(--air) * 2);\\n  border: 2px solid var(--main);\\n}\\n.kit button {\\n  padding: var(--air) calc(var(--air) + 14px);\\n  border: 0;\\n  background: var(--main);\\n  color: white;\\n}\\n.kit .other {\\n  --main: #581c87;\\n}\\n.kit p {\\n  color: var(--main);\\n}");', solution: `.kit {
  --main: #d7261b;
  --air: 29px;
  padding: calc(var(--air) * 2);
  border: 2px solid var(--main);
}
.kit button {
  padding: var(--air) calc(var(--air) + 14px);
  border: 0;
  background: var(--main);
  color: white;
}
.kit .other {
  --main: #581c87;
}
.kit p {
  color: var(--main);
}`, hint: { en: 'First step: **`.kit`**: the variable `--main` is `#d7261b`, the variable `--air` is `29px`, `calc(var(--air) * 2)` air inside, border `2px solid var(--main)`', hi: 'Pehla kadam: **`.kit`**: variable `--main` `#d7261b`, variable `--air` `29px`, andar `calc(var(--air) * 2)` hawa, border `2px solid var(--main)`' } } },
  ],
};
