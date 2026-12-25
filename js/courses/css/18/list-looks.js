export default {
  id: 'list-looks',
  title: { en: 'Points and numbers: list-style', hi: 'Point aur number: list-style' },
  blocks: [
    { en: '`list-style` is short for three things: the sign (`list-style-type`), its place (`list-style-position`), and a picture (`list-style-image`).', hi: '`list-style` teen cheezon ka chhota roop: nishaan (`list-style-type`), jagah (`list-style-position`), picture (`list-style-image`).' },
    { title: { en: 'The values side by side', hi: 'Saari values saath-saath' }, code: `.one { list-style-type: square; }
.two { list-style-type: upper-roman; }
.three { list-style-type: lower-alpha; }
.four { list-style-type: decimal-leading-zero; }
.five { list-style-type: devanagari; }
.six { list-style-type: "→ "; }
.seven { list-style: none; padding-left: 0; }
.eight { list-style-position: inside; }`, html: `<style data-cs>
@layer base {
  .show { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 24px; }
  .show code { display: block; margin-bottom: 8px; font-size: 14px; color: #5b6475; }
  .todo { max-width: 300px; background: #eef4ff; padding-block: 14px; border-radius: 14px; }
}
</style>
<main class="show">
<section>
  <code>list-style-type: square</code>
  <ul class="todo one"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>
</section>
<section>
  <code>list-style-type: upper-roman</code>
  <ul class="todo two"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>
</section>
<section>
  <code>list-style-type: lower-alpha</code>
  <ul class="todo three"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>
</section>
<section>
  <code>list-style-type: decimal-leading-zero</code>
  <ul class="todo four"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>
</section>
<section>
  <code>list-style-type: devanagari</code>
  <ul class="todo five"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>
</section>
<section>
  <code>list-style-type: "→ "</code>
  <ul class="todo six"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>
</section>
<section>
  <code>list-style: none; padding-left: 0</code>
  <ul class="todo seven"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>
</section>
<section>
  <code>list-style-position: inside</code>
  <ul class="todo eight"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>
</section>
</main>` },
    { en: `| You write | What happens |
|---|---|
| \`list-style-type: square\` | the points are little squares |
| \`list-style-type: upper-roman\` | the lines count with Roman numbers: I, II, III |
| \`list-style-type: lower-alpha\` | the lines count with a, b, c |
| \`list-style-type: decimal-leading-zero\` | the lines count 01, 02, 03 |
| \`list-style-type: devanagari\` | the lines count with Hindi digits |
| \`list-style-type: "→ "\` | each line begins with an arrow (\`"→ "\`) |
| \`list-style: none; padding-left: 0\` | there are no points and no room for them |
| \`list-style-position: inside\` | the points stand inside of the text, not beside it |
| \`list-style-image: url(pics/ball.gif)\` | a small picture is the point: \`pics/ball.gif\` |
| \`list-style: disc inside\` | round points, inside of the text, in one line of code |`, hi: `| Tum likhte ho | Kya hota hai |
|---|---|
| \`list-style-type: square\` | point chhote chaukor |
| \`list-style-type: upper-roman\` | lines Roman number se: I, II, III |
| \`list-style-type: lower-alpha\` | lines a, b, c se |
| \`list-style-type: decimal-leading-zero\` | lines 01, 02, 03 se |
| \`list-style-type: devanagari\` | lines Hindi digit se |
| \`list-style-type: "→ "\` | har line teer se shuru (\`"→ "\`) |
| \`list-style: none; padding-left: 0\` | na point, na unki jagah |
| \`list-style-position: inside\` | point text ke andar, bagal mein nahi |
| \`list-style-image: url(pics/ball.gif)\` | chhoti picture point hai: \`pics/ball.gif\` |
| \`list-style: disc inside\` | gol point, text ke andar, ek line mein |` },
    { quiz: [{ q: { en: 'What does `list-style-type: devanagari` do?', hi: '`list-style-type: devanagari` kya karta hai?' }, options: [{ en: 'There are no points and no room for them', hi: 'Na point, na unki jagah' }, { en: 'The points stand inside of the text, not beside it', hi: 'Point text ke andar, bagal mein nahi' }, { en: 'The lines count with Hindi digits', hi: 'Lines Hindi digit se' }, { en: 'Each line begins with an arrow (`"→ "`)', hi: 'Har line teer se shuru (`"→ "`)' }], answer: 2, why: { en: '`list-style-type: devanagari`: the lines count with Hindi digits.', hi: '`list-style-type: devanagari`: lines Hindi digit se.' } }, { q: { en: 'Which line do you need for this: there are no points and no room for them?', hi: 'Iske liye kaunsi line: na point, na unki jagah?' }, options: ['list-style-image: url(pics/ball.gif)', 'list-style: disc inside', 'list-style: none; padding-left: 0', 'list-style-position: inside'], answer: 2, why: { en: '`list-style: none; padding-left: 0` is the one. There are no points and no room for them.', hi: '`list-style: none; padding-left: 0` sahi hai. Na point, na unki jagah.' } }] },
    { exercise: { task: { en: '**The steps** (`.steps`): the points are little squares. You need `list-style-type`.', hi: '**Steps** (`.steps`): point chhote chaukor. Isme `list-style-type` lagega.' }, html: `<style data-cs>
@layer base {
  .steps { max-width: 300px; background: #fff3d6; padding-block: 14px; border-radius: 14px; }
}
</style>
<ol class="steps"><li>Boil the water</li><li>Wait</li><li>Drink</li></ol>`, starter: '', test: 'return sheet(".steps {\\n  list-style-type: square;\\n}");', solution: `.steps {
  list-style-type: square;
}` } },
    { exercise: { task: { en: '**The list for the bag** (`.bag`): the lines count with Roman numbers: I, II, III. You need `list-style-type`.', hi: '**Bag ki list** (`.bag`): lines Roman number se: I, II, III. Isme `list-style-type` lagega.' }, html: `<style data-cs>
@layer base {
  .bag { max-width: 300px; background: #e8f6ee; padding-block: 14px; border-radius: 14px; }
}
</style>
<ul class="bag"><li>Boots</li><li>Torch</li><li>Two apples</li></ul>`, starter: '', test: 'return sheet(".bag {\\n  list-style-type: upper-roman;\\n}");', solution: `.bag {
  list-style-type: upper-roman;
}` } },
    { exercise: { task: { en: '**The winners** (`.winners`): the lines count with a, b, c. You need `list-style-type`.', hi: '**Jeetne wale** (`.winners`): lines a, b, c se. Isme `list-style-type` lagega.' }, html: `<style data-cs>
@layer base {
  .winners { max-width: 300px; background: #fdeef3; padding-block: 14px; border-radius: 14px; }
}
</style>
<ol class="winners"><li>Farida</li><li>Kabir</li><li>Joy</li></ol>`, starter: '', test: 'return sheet(".winners {\\n  list-style-type: lower-alpha;\\n}");', solution: `.winners {
  list-style-type: lower-alpha;
}` } },
    { exercise: { task: { en: '**The rules of the house** (`.rules`): the lines count 01, 02, 03. You need `list-style-type`.', hi: '**Ghar ke niyam** (`.rules`): lines 01, 02, 03 se. Isme `list-style-type` lagega.' }, html: `<style data-cs>
@layer base {
  .rules { max-width: 300px; background: #f3effc; padding-block: 14px; border-radius: 14px; }
}
</style>
<ol class="rules"><li>Shoes off</li><li>Phones down</li><li>Second helping</li></ol>`, starter: '', test: 'return sheet(".rules {\\n  list-style-type: decimal-leading-zero;\\n}");', solution: `.rules {
  list-style-type: decimal-leading-zero;
}` } },
    { exercise: { task: { en: '**The list of birds** (`.birds`): the lines count with Hindi digits. You need `list-style-type`.', hi: '**Chidiyon ki list** (`.birds`): lines Hindi digit se. Isme `list-style-type` lagega.' }, html: `<style data-cs>
@layer base {
  .birds { max-width: 300px; background: #d9eff3; padding-block: 14px; border-radius: 14px; }
}
</style>
<ul class="birds"><li>Myna</li><li>Kite</li><li>Owl</li></ul>`, starter: '', test: 'return sheet(".birds {\\n  list-style-type: devanagari;\\n}");', solution: `.birds {
  list-style-type: devanagari;
}` } },
    { exercise: { task: { en: '**The to-do list** (`.todo`): each line begins with an arrow (`"→ "`).', hi: '**To-do list** (`.todo`): har line teer se shuru (`"→ "`).' }, html: `<style data-cs>
@layer base {
  .todo { max-width: 300px; background: #eef4ff; padding-block: 14px; border-radius: 14px; }
}
</style>
<ul class="todo"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>`, starter: '', test: 'return sheet(".todo {\\n  list-style-type: \\"→ \\";\\n}");', solution: `.todo {
  list-style-type: "→ ";
}`, hint: { en: 'You need `list-style-type`.', hi: 'Isme `list-style-type` lagega.' } } },
    { exercise: { task: { en: '**The steps** (`.steps`): there are no points and no room for them.', hi: '**Steps** (`.steps`): na point, na unki jagah.' }, html: `<style data-cs>
@layer base {
  .steps { max-width: 300px; background: #fff3d6; padding-block: 14px; border-radius: 14px; }
}
</style>
<ol class="steps"><li>Boil the water</li><li>Wait</li><li>Drink</li></ol>`, starter: '', test: 'return sheet(".steps {\\n  list-style: none;\\n  padding-left: 0;\\n}");', solution: `.steps {
  list-style: none;
  padding-left: 0;
}`, hint: { en: 'You need `list-style`, `padding-left`.', hi: 'Isme `list-style`, `padding-left` lagega.' } } },
    { exercise: { task: { en: '**The list for the bag** (`.bag`): the points stand inside of the text, not beside it.', hi: '**Bag ki list** (`.bag`): point text ke andar, bagal mein nahi.' }, html: `<style data-cs>
@layer base {
  .bag { max-width: 300px; background: #e8f6ee; padding-block: 14px; border-radius: 14px; }
}
</style>
<ul class="bag"><li>Boots</li><li>Torch</li><li>Two apples</li></ul>`, starter: '', test: 'return sheet(".bag {\\n  list-style-position: inside;\\n}");', solution: `.bag {
  list-style-position: inside;
}`, hint: { en: 'You need `list-style-position`.', hi: 'Isme `list-style-position` lagega.' } } },
    { exercise: { task: { en: '**The winners** (`.winners`): a small picture is the point: `pics/ball.gif`.', hi: '**Jeetne wale** (`.winners`): chhoti picture point hai: `pics/ball.gif`.' }, html: `<style data-cs>
@layer base {
  .winners { max-width: 300px; background: #fdeef3; padding-block: 14px; border-radius: 14px; }
}
</style>
<ol class="winners"><li>Farida</li><li>Kabir</li><li>Joy</li></ol>`, starter: '', test: 'return sheet(".winners {\\n  list-style-image: url(pics/ball.gif);\\n}");', solution: `.winners {
  list-style-image: url(pics/ball.gif);
}`, hint: { en: 'You need `list-style-image`.', hi: 'Isme `list-style-image` lagega.' } } },
    { exercise: { task: { en: '**The rules of the house** (`.rules`): round points, inside of the text, in one line of code.', hi: '**Ghar ke niyam** (`.rules`): gol point, text ke andar, ek line mein.' }, html: `<style data-cs>
@layer base {
  .rules { max-width: 300px; background: #f3effc; padding-block: 14px; border-radius: 14px; }
}
</style>
<ol class="rules"><li>Shoes off</li><li>Phones down</li><li>Second helping</li></ol>`, starter: '', test: 'return sheet(".rules {\\n  list-style: disc inside;\\n}");', solution: `.rules {
  list-style: disc inside;
}`, hint: { en: 'You need `list-style`.', hi: 'Isme `list-style` lagega.' } } },
    { exercise: { task: { en: '**Fill the gap.** **The list of birds** (`.birds`): there are no points and no room for them.', hi: '**Khaali jagah bharo.** **Chidiyon ki list** (`.birds`): na point, na unki jagah.' }, html: `<style data-cs>
@layer base {
  .birds { max-width: 300px; background: #d9eff3; padding-block: 14px; border-radius: 14px; }
}
</style>
<ul class="birds"><li>Myna</li><li>Kite</li><li>Owl</li></ul>`, starter: `.birds {
  list-style: none;
  padding-left: ___;
}`, test: 'return sheet(".birds {\\n  list-style: none;\\n  padding-left: 0;\\n}");', solution: `.birds {
  list-style: none;
  padding-left: 0;
}` } },
    { exercise: { task: { en: '**One mistake is hiding in this code. Find it.** **The to-do list** (`.todo`): the points stand inside of the text, not beside it.', hi: '**Is code mein ek galti chhupi hai. Dhoondho.** **To-do list** (`.todo`): point text ke andar, bagal mein nahi.' }, html: `<style data-cs>
@layer base {
  .todo { max-width: 300px; background: #eef4ff; padding-block: 14px; border-radius: 14px; }
}
</style>
<ul class="todo"><li>Water the mint</li><li>Call the plumber</li><li>Sleep early</li></ul>`, starter: `.todo {
  list-style-position: inside;`, test: 'return sheet(".todo {\\n  list-style-position: inside;\\n}");', solution: `.todo {
  list-style-position: inside;
}` } },
    { exercise: { task: { en: `**Two at once.**

- The steps (\`.steps\`): round points, inside of the text, in one line of code
- The list for the bag (\`.bag\`): the lines count 01, 02, 03`, hi: `**Do ek saath.**

- Steps (\`.steps\`): gol point, text ke andar, ek line mein
- Bag ki list (\`.bag\`): lines 01, 02, 03 se` }, html: `<style data-cs>
@layer base {
  .steps { max-width: 300px; background: #fff3d6; padding-block: 14px; border-radius: 14px; }
  .bag { max-width: 300px; background: #e8f6ee; padding-block: 14px; border-radius: 14px; }
}
</style>
<ol class="steps"><li>Boil the water</li><li>Wait</li><li>Drink</li></ol>
<ul class="bag"><li>Boots</li><li>Torch</li><li>Two apples</li></ul>`, starter: '', test: 'return sheet(".steps {\\n  list-style: disc inside;\\n}\\n.bag {\\n  list-style-type: decimal-leading-zero;\\n}");', solution: `.steps {
  list-style: disc inside;
}
.bag {
  list-style-type: decimal-leading-zero;
}` } },
    { tip: { en: 'A list without points is still a list. But Safari then stops calling it one for blind visitors. Write `role="list"` into the HTML if the counting matters.', hi: 'Bina point ki list bhi list hai. Par Safari blind visitors ko phir list nahi bolta. Ginti zaroori ho to HTML mein `role="list"` likho.' } },
    { exercise: { task: { en: 'The most used list of the web: a menu in a row, without points and padding, `20px` apart.', hi: 'Web ki sabse zyada istemal hone wali list: menu ek line mein, bina point aur padding, `20px` doori.' }, html: '<ul class="menu"><li><a href="#r">Rooms</a></li><li><a href="#f">Food</a></li><li><a href="#w">Way</a></li></ul>', starter: '', test: 'return sheet(".menu {\\n  list-style: none;\\n  padding: 0;\\n  display: flex;\\n  gap: 20px;\\n}");', solution: `.menu {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 20px;
}` } },
  ],
};
