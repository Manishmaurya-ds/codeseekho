export default {
  id: 'underlines',
  title: { en: 'Underlines and other lines', hi: 'Underline aur baaki lines' },
  blocks: [
    { en: '`text-decoration` draws lines at the text. It is short for four things: which line, which style, which colour, how thick.', hi: '`text-decoration` text par lines banata hai. Ye chaar cheezon ka chhota roop: kaunsi line, kaisi, kis rang ki, kitni moti.' },
    { title: { en: 'A link, an old price, a spelling mistake', hi: 'Link, purana daam, spelling ki galti' }, code: `a {
  color: #1d6fd1;
  text-decoration: underline;
  text-decoration-thickness: 3px;
  text-underline-offset: 5px;
}

.old { text-decoration: line-through 2px crimson; }

.odd { text-decoration: underline wavy red; }`, html: '<p>Fresh <a href="#today">bread of today</a>, <s class="old">₹80</s> now ₹50, and <span class="odd">breat</span> of yesterday.</p>' },
    { how: { en: '1. The link gets a thick line with some air above it. `text-underline-offset` pushes the line down.', hi: '1. Link ko moti line, uske upar thodi hawa. `text-underline-offset` line ko neeche khisakta hai.' } },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { text-decoration: underline; }
.two { text-decoration: line-through; }
.three { text-decoration: overline; }
.four { text-decoration: underline dotted; }
.five { text-decoration: underline wavy crimson; }
.six {
  text-decoration-line: underline;
  text-decoration-style: double;
}
.seven {
  text-decoration: underline;
  text-decoration-thickness: 4px;
}
.eight {
  text-decoration: underline;
  text-underline-offset: 8px;
}`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<main class="show">
<section>
  <code>text-decoration: underline</code>
  <p class="menu-note one">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-decoration: line-through</code>
  <p class="menu-note two">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-decoration: overline</code>
  <p class="menu-note three">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-decoration: underline dotted</code>
  <p class="menu-note four">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-decoration: underline wavy crimson</code>
  <p class="menu-note five">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-decoration-line: underline; text-decoration-style: double</code>
  <p class="menu-note six">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-decoration: underline; text-decoration-thickness: 4px</code>
  <p class="menu-note seven">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
<section>
  <code>text-decoration: underline; text-underline-offset: 8px</code>
  <p class="menu-note eight">Everything here is made today. What is left at nine goes to the dogs of the street.</p>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`text-decoration: underline\` | there is a line under the words |
| \`text-decoration: line-through\` | the words are crossed out |
| \`text-decoration: overline\` | there is a line above the words |
| \`text-decoration: underline dotted\` | the line below is made of dots |
| \`text-decoration: underline wavy crimson\` | a red wave (\`crimson\`) runs below the words |
| \`text-decoration-line: underline; text-decoration-style: double\` | there are two lines below the words |
| \`text-decoration: underline; text-decoration-thickness: 4px\` | the line below is 4 pixels thick |
| \`text-decoration: underline; text-underline-offset: 8px\` | the line stands 8 pixels below the letters |
| \`text-decoration: underline; text-decoration-skip-ink: none\` | the line cuts through the legs of g, p and y |
| \`text-decoration: underline; text-underline-position: under\` | the line lies below all legs of the letters |
| \`text-decoration-line: underline; text-decoration-color: orange\` | the line below is orange, the words keep their colour |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`text-decoration: underline\` | shabdon ke neeche line |
| \`text-decoration: line-through\` | shabd kate hue |
| \`text-decoration: overline\` | shabdon ke upar line |
| \`text-decoration: underline dotted\` | neeche ki line dots se bani |
| \`text-decoration: underline wavy crimson\` | shabdon ke neeche laal lehar (\`crimson\`) |
| \`text-decoration-line: underline; text-decoration-style: double\` | shabdon ke neeche do lines |
| \`text-decoration: underline; text-decoration-thickness: 4px\` | neeche ki line 4 pixel moti |
| \`text-decoration: underline; text-underline-offset: 8px\` | line aksharon se 8 pixel neeche |
| \`text-decoration: underline; text-decoration-skip-ink: none\` | line g, p aur y ki poonchh ko kaat-ti hai |
| \`text-decoration: underline; text-underline-position: under\` | line saari poonchhon ke neeche |
| \`text-decoration-line: underline; text-decoration-color: orange\` | neeche ki line orange, shabdon ka rang wahi |` },
    { quiz: [{ q: { en: 'What does `text-decoration: underline; text-decoration-skip-ink: none` do?', hi: '`text-decoration: underline; text-decoration-skip-ink: none` kya karta hai?' }, options: [{ en: 'The line cuts through the legs of g, p and y', hi: 'Line g, p aur y ki poonchh ko kaat-ti hai' }, { en: 'The line below is orange, the words keep their colour', hi: 'Neeche ki line orange, shabdon ka rang wahi' }, { en: 'The words are crossed out', hi: 'Shabd kate hue' }, { en: 'The line below is made of dots', hi: 'Neeche ki line dots se bani' }], answer: 0, why: { en: '`text-decoration: underline; text-decoration-skip-ink: none`: the line cuts through the legs of g, p and y.', hi: '`text-decoration: underline; text-decoration-skip-ink: none`: line g, p aur y ki poonchh ko kaat-ti hai.' } }, { q: { en: 'Which line do you need for this: the line below is made of dots?', hi: 'Iske liye kaunsi line: neeche ki line dots se bani?' }, options: ['text-decoration: underline dotted', 'text-decoration-line: underline; text-decoration-style: double', 'text-decoration: underline; text-underline-offset: 8px', 'text-decoration: underline; text-underline-position: under'], answer: 0, why: { en: '`text-decoration: underline dotted` is the one. The line below is made of dots.', hi: '`text-decoration: underline dotted` sahi hai. Neeche ki line dots se bani.' } }] },
    { exercise: { task: { en: '**The poem** (`.poem`): there is a line under the words. You need `text-decoration`.', hi: '**Kavita** (`.poem`): shabdon ke neeche line. Isme `text-decoration` lagega.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: '', test: 'return sheet(".poem {\\n  text-decoration: underline;\\n}");', solution: `.poem {
  text-decoration: underline;
}` } },
    { exercise: { task: { en: '**The notice at the lift** (`.notice`): the words are crossed out. You need `text-decoration`.', hi: '**Lift ka notice** (`.notice`): shabd kate hue. Isme `text-decoration` lagega.' }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>`, starter: '', test: 'return sheet(".notice {\\n  text-decoration: line-through;\\n}");', solution: `.notice {
  text-decoration: line-through;
}` } },
    { exercise: { task: { en: '**The review** (`.review`): there is a line above the words. You need `text-decoration`.', hi: '**Review** (`.review`): shabdon ke upar line. Isme `text-decoration` lagega.' }, html: `<style data-cs>
@layer base {
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".review {\\n  text-decoration: overline;\\n}");', solution: `.review {
  text-decoration: overline;
}` } },
    { exercise: { task: { en: '**The letter** (`.letter`): the line below is made of dots. You need `text-decoration`.', hi: '**Chitthi** (`.letter`): neeche ki line dots se bani. Isme `text-decoration` lagega.' }, html: `<style data-cs>
@layer base {
  .letter { max-width: 340px; padding: 26px; background: #fffdf5; box-shadow: 0 6px 24px #0002; font: 18px/1.6 Georgia, serif; }
}
</style>
<p class="letter">Dear Leela, the mangoes are ripe. Bring a bag, two hands and no plans for the evening.</p>`, starter: '', test: 'return sheet(".letter {\\n  text-decoration: underline dotted;\\n}");', solution: `.letter {
  text-decoration: underline dotted;
}` } },
    { exercise: { task: { en: '**The recipe** (`.recipe`): a red wave (`crimson`) runs below the words. You need `text-decoration`.', hi: '**Recipe** (`.recipe`): shabdon ke neeche laal lehar (`crimson`). Isme `text-decoration` lagega.' }, html: `<style data-cs>
@layer base {
  .recipe { max-width: 320px; padding: 20px; background: #e8f6ee; border-radius: 14px; color: #123d28; }
}
</style>
<p class="recipe">Heat the oil, wait for the mustard seeds to jump, then add everything you like.</p>`, starter: '', test: 'return sheet(".recipe {\\n  text-decoration: underline wavy crimson;\\n}");', solution: `.recipe {
  text-decoration: underline wavy crimson;
}` } },
    { exercise: { task: { en: '**The diary page** (`.diary`): there are two lines below the words. You need `text-decoration-line`, `text-decoration-style`.', hi: '**Diary ka page** (`.diary`): shabdon ke neeche do lines. Isme `text-decoration-line`, `text-decoration-style` lagega.' }, html: `<style data-cs>
@layer base {
  .diary { max-width: 320px; padding: 22px; background: #f3effc; border-radius: 4px 28px 4px 28px; color: #2d1c5a; }
}
</style>
<p class="diary">Monday. The cat sat on the keyboard and wrote a better line than I did.</p>`, starter: '', test: 'return sheet(".diary {\\n  text-decoration-line: underline;\\n  text-decoration-style: double;\\n}");', solution: `.diary {
  text-decoration-line: underline;
  text-decoration-style: double;
}` } },
    { exercise: { task: { en: '**The news** (`.news`): the line below is 4 pixels thick.', hi: '**Khabar** (`.news`): neeche ki line 4 pixel moti.' }, html: `<style data-cs>
@layer base {
  .news { max-width: 340px; padding: 18px 0; border-top: 4px solid #101828; border-bottom: 1px solid #101828; }
}
</style>
<p class="news">The night bus has a new driver. She sings, and nobody gets off at their stop any more.</p>`, starter: '', test: 'return sheet(".news {\\n  text-decoration: underline;\\n  text-decoration-thickness: 4px;\\n}");', solution: `.news {
  text-decoration: underline;
  text-decoration-thickness: 4px;
}`, hint: { en: 'You need `text-decoration`, `text-decoration-thickness`.', hi: 'Isme `text-decoration`, `text-decoration-thickness` lagega.' } } },
    { exercise: { task: { en: '**The story** (`.story`): the line stands 8 pixels below the letters.', hi: '**Kahani** (`.story`): line aksharon se 8 pixel neeche.' }, html: `<style data-cs>
@layer base {
  .story { max-width: 330px; padding: 24px; background: #12202e; color: #e9f1f8; border-radius: 18px; }
}
</style>
<p class="story">Once there was a lift that only went up. People left the house by the window.</p>`, starter: '', test: 'return sheet(".story {\\n  text-decoration: underline;\\n  text-underline-offset: 8px;\\n}");', solution: `.story {
  text-decoration: underline;
  text-underline-offset: 8px;
}`, hint: { en: 'You need `text-decoration`, `text-underline-offset`.', hi: 'Isme `text-decoration`, `text-underline-offset` lagega.' } } },
    { exercise: { task: { en: '**The sign at the pool** (`.sign`): the line cuts through the legs of g, p and y.', hi: '**Pool ka board** (`.sign`): line g, p aur y ki poonchh ko kaat-ti hai.' }, html: `<style data-cs>
@layer base {
  .sign { max-width: 300px; padding: 22px; background: #0e7fa8; color: white; border-radius: 12px; }
}
</style>
<p class="sign">Shower first. Jump second. Shout as much as you like.</p>`, starter: '', test: 'return sheet(".sign {\\n  text-decoration: underline;\\n  text-decoration-skip-ink: none;\\n}");', solution: `.sign {
  text-decoration: underline;
  text-decoration-skip-ink: none;
}`, hint: { en: 'You need `text-decoration`, `text-decoration-skip-ink`.', hi: 'Isme `text-decoration`, `text-decoration-skip-ink` lagega.' } } },
    { exercise: { task: { en: '**The label on the jar** (`.label`): the line lies below all legs of the letters.', hi: '**Jar ka label** (`.label`): line saari poonchhon ke neeche.' }, html: `<style data-cs>
@layer base {
  .label { max-width: 280px; padding: 18px; background: #ffe5d0; border: 2px solid #c4541a; color: #5a2205; }
}
</style>
<p class="label">Orange with pepper. Open slowly, eat quickly, keep the glass.</p>`, starter: '', test: 'return sheet(".label {\\n  text-decoration: underline;\\n  text-underline-position: under;\\n}");', solution: `.label {
  text-decoration: underline;
  text-underline-position: under;
}`, hint: { en: 'You need `text-decoration`, `text-underline-position`.', hi: 'Isme `text-decoration`, `text-underline-position` lagega.' } } },
    { exercise: { task: { en: '**The plate on the bench** (`.plaque`): the line below is orange, the words keep their colour.', hi: '**Bench ki plate** (`.plaque`): neeche ki line orange, shabdon ka rang wahi.' }, html: `<style data-cs>
@layer base {
  .plaque { max-width: 320px; padding: 20px; background: linear-gradient(#d8b36a, #b98a35); color: #2f1f00; border-radius: 6px; }
}
</style>
<p class="plaque">For Mr Rao, who fed the birds here every morning, and never told his wife.</p>`, starter: '', test: 'return sheet(".plaque {\\n  text-decoration-line: underline;\\n  text-decoration-color: orange;\\n}");', solution: `.plaque {
  text-decoration-line: underline;
  text-decoration-color: orange;
}`, hint: { en: 'You need `text-decoration-line`, `text-decoration-color`.', hi: 'Isme `text-decoration-line`, `text-decoration-color` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The line on the menu** (`.menu-note`): a red wave (`crimson`) runs below the words.', hi: '**Khaali jagah bharo.** **Menu ki line** (`.menu-note`): shabdon ke neeche laal lehar (`crimson`).' }, html: `<style data-cs>
@layer base {
  .menu-note { max-width: 330px; padding: 20px; background: #f2f5e9; color: #2c3d12; border-radius: 12px; }
}
</style>
<p class="menu-note">Everything here is made today. What is left at nine goes to the dogs of the street.</p>`, starter: `.menu-note {
  ___: underline wavy crimson;
}`, test: 'return sheet(".menu-note {\\n  text-decoration: underline wavy crimson;\\n}");', solution: `.menu-note {
  text-decoration: underline wavy crimson;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The poem** (`.poem`): the line below is orange, the words keep their colour.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **Kavita** (`.poem`): neeche ki line orange, shabdon ka rang wahi.' }, html: `<style data-cs>
@layer base {
  .poem { max-width: 320px; padding: 20px; background: #eef4ff; border-radius: 16px; font: 19px/1.6 Georgia, serif; color: #1c2c4c; }
}
</style>
<p class="poem">The rain came late, the tea came early, and nobody minded either of them.</p>`, starter: `poem {
  text-decoration-line: underline;
  text-decoration-color: orange;
}`, test: 'return sheet(".poem {\\n  text-decoration-line: underline;\\n  text-decoration-color: orange;\\n}");', solution: `.poem {
  text-decoration-line: underline;
  text-decoration-color: orange;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The notice at the lift (\`.notice\`): the line lies below all legs of the letters
- The review (\`.review\`): the line below is 4 pixels thick`, hi: `**Do ek saath.**

- Lift ka notice (\`.notice\`): line saari poonchhon ke neeche
- Review (\`.review\`): neeche ki line 4 pixel moti` }, html: `<style data-cs>
@layer base {
  .notice { max-width: 320px; padding: 20px; background: #fff3d6; border-left: 6px solid #e09b00; color: #3d2c00; }
  .review { max-width: 320px; padding: 22px; background: #fdeef3; border-radius: 22px; color: #4d1229; }
}
</style>
<p class="notice">This lift is tired. Please take the stairs until Friday, or ask it nicely.</p>
<p class="review">Best dosa of my life. The queue was long, the talk in the queue was better.</p>`, starter: '', test: 'return sheet(".notice {\\n  text-decoration: underline;\\n  text-underline-position: under;\\n}\\n.review {\\n  text-decoration: underline;\\n  text-decoration-thickness: 4px;\\n}");', solution: `.notice {
  text-decoration: underline;
  text-underline-position: under;
}
.review {
  text-decoration: underline;
  text-decoration-thickness: 4px;
}` } },
    { tip: { en: 'Take the line away from links only if they look like links in another way: buttons, menus, strong colour. In a text the line helps people who cannot see colours.', hi: 'Links ki line tabhi hatao jab wo kisi aur tarah se link lage: button, menu, tez rang. Text mein line unki madad karti hai jo rang nahi dekh paate.' } },
    { exercise: { task: { en: 'Links in the `nav` have no line. The other link keeps its line.', hi: '`nav` ke links bina line ke. Doosre link ki line rahe.' }, html: `<nav><a href="#rooms">Rooms</a> <a href="#food">Food</a> <a href="#way">The way</a></nav>
<p>Read our <a href="#rules">house rules</a> first.</p>`, starter: '', test: 'return sheet("nav a {\\n  text-decoration: none;\\n}");', solution: `nav a {
  text-decoration: none;
}` } },
    { exercise: { task: { en: 'Under the mouse, a link in the `nav` gets its line back (`nav a:hover`). Without the mouse it has none.', hi: 'Mouse aane par `nav` ke link ki line wapas aaye (`nav a:hover`). Bina mouse ke line nahi.' }, html: `<nav><a href="#rooms">Rooms</a> <a href="#food">Food</a> <a href="#way">The way</a></nav>
<p>Read our <a href="#rules">house rules</a> first.</p>`, starter: '', test: 'return sheet("nav a {\\n  text-decoration: none;\\n}\\nnav a:hover {\\n  text-decoration: underline;\\n}");', solution: `nav a {
  text-decoration: none;
}
nav a:hover {
  text-decoration: underline;
}` } },
  ],
};
