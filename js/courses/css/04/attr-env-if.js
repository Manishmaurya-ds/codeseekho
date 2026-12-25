export default {
  id: 'attr-env-if',
  title: { en: 'Values from the HTML, the phone and a condition', hi: 'HTML, phone aur shart se value' },
  blocks: [
    { en: `More functions that fetch a value from somewhere:

- \`attr(data-x)\` takes it from an attribute; new browsers can read it with a type: \`attr(data-w px)\`.
- \`env(safe-area-inset-bottom)\` knows how much room the bar at the foot of an iPhone takes.
- \`if()\` chooses a value by a condition, for example by a variable.
- \`inherit(--x)\` takes the variable of the parent.
- \`random(1, 6)\` throws dice, \`sibling-index()\` is the place among the brothers and sisters, \`sibling-count()\` their number.`, hi: `Aur functions jo kahin se value laate hain:

- \`attr(data-x)\` attribute se; naye browser type ke saath: \`attr(data-w px)\`.
- \`env(safe-area-inset-bottom)\` jaanta hai iPhone ke neeche ki bar kitni jagah leti hai.
- \`if()\` shart se value chunta hai, jaise variable se.
- \`inherit(--x)\` parent ka variable leta hai.
- \`random(1, 6)\` paasa phenkta hai, \`sibling-index()\` bhai-behnon mein jagah, \`sibling-count()\` unki ginti.` },
    { exercise: { task: { en: 'Every bar is as wide as its `data-w` in pixels: `attr(data-w px)`.', hi: 'Har bar apne `data-w` jitna pixel chauda: `attr(data-w px)`.' }, html: `<style data-cs>
@layer base {
  .bars i { display: block; margin: 6px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; box-sizing: border-box; }
  .bar { background: #eef4ff; padding: 12px; }
}
</style>
<div class="bars"><i data-w="120">Mon</i><i data-w="200">Tue</i><i data-w="90">Wed</i></div>
<footer class="bar">Home Search Me</footer>`, starter: '', test: 'return sheet(".bars i {\\n  width: attr(data-w px);\\n}");', solution: `.bars i {
  width: attr(data-w px);
}` } },
    { exercise: { task: { en: 'The footer leaves room for the bar of the iPhone: padding below `calc(12px + env(safe-area-inset-bottom))`.', hi: 'Footer iPhone ki bar ke liye jagah chhode: neeche padding `calc(12px + env(safe-area-inset-bottom))`.' }, html: `<style data-cs>
@layer base {
  .bars i { display: block; margin: 6px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; box-sizing: border-box; }
  .bar { background: #eef4ff; padding: 12px; }
}
</style>
<div class="bars"><i data-w="120">Mon</i><i data-w="200">Tue</i><i data-w="90">Wed</i></div>
<footer class="bar">Home Search Me</footer>`, starter: '', test: 'return sheet(".bar {\\n  padding-bottom: calc(12px + env(safe-area-inset-bottom));\\n}") && ck(["loose",["src:/env\\\\(\\\\s*safe-area-inset-bottom/","Use env(safe-area-inset-bottom)","env(safe-area-inset-bottom) use karo"]]);', solution: `.bar {
  padding-bottom: calc(12px + env(safe-area-inset-bottom));
}` } },
    { exercise: { task: { en: 'Each bar is 40 pixels wider than the one before: width `calc(sibling-index() * 40px + 60px)`.', hi: 'Har bar pichhle se 40 pixel chauda: width `calc(sibling-index() * 40px + 60px)`.' }, html: `<style data-cs>
@layer base {
  .bars i { display: block; margin: 6px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; box-sizing: border-box; }
  .bar { background: #eef4ff; padding: 12px; }
}
</style>
<div class="bars"><i data-w="120">Mon</i><i data-w="200">Tue</i><i data-w="90">Wed</i></div>
<footer class="bar">Home Search Me</footer>`, starter: '', test: 'return sheet(".bars i {\\n  width: calc(sibling-index() * 40px + 60px);\\n}");', solution: `.bars i {
  width: calc(sibling-index() * 40px + 60px);
}` } },
    { exercise: { task: { en: 'The bars become lighter from the last to the first: `opacity: calc(sibling-index() / sibling-count())`.', hi: 'Bars pehle se aakhri tak gehre: `opacity: calc(sibling-index() / sibling-count())`.' }, html: `<style data-cs>
@layer base {
  .bars i { display: block; margin: 6px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; box-sizing: border-box; }
  .bar { background: #eef4ff; padding: 12px; }
}
</style>
<div class="bars"><i data-w="120">Mon</i><i data-w="200">Tue</i><i data-w="90">Wed</i></div>
<footer class="bar">Home Search Me</footer>`, starter: '', test: 'return sheet(".bars i {\\n  opacity: calc(sibling-index() / sibling-count());\\n}");', solution: `.bars i {
  opacity: calc(sibling-index() / sibling-count());
}` } },
    { exercise: { task: { en: '`if()`: the background of `.bar` is `black` if the variable `--mode` is `dark`, otherwise `white`: `if(style(--mode: dark): black; else: white)`. Set `--mode: dark` in the same rule.', hi: '`if()`: `.bar` ka background `black` agar variable `--mode` `dark` ho, warna `white`: `if(style(--mode: dark): black; else: white)`. Usi rule mein `--mode: dark` rakho.' }, html: `<style data-cs>
@layer base {
  .bars i { display: block; margin: 6px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; box-sizing: border-box; }
  .bar { background: #eef4ff; padding: 12px; }
}
</style>
<div class="bars"><i data-w="120">Mon</i><i data-w="200">Tue</i><i data-w="90">Wed</i></div>
<footer class="bar">Home Search Me</footer>`, starter: '', test: 'return sheet(".bar {\\n  --mode: dark;\\n  background: if(style(--mode: dark): black; else: white);\\n}");', solution: `.bar {
  --mode: dark;
  background: if(style(--mode: dark): black; else: white);
}` } },
    { exercise: { task: { en: 'Every bar is somewhere between 80 and 240 pixels wide, by chance: `random(80px, 240px)`.', hi: 'Har bar 80 se 240 pixel ke beech, kismat se: `random(80px, 240px)`.' }, html: `<style data-cs>
@layer base {
  .bars i { display: block; margin: 6px 0; padding: 8px; background: #1d6fd1; color: white; font-style: normal; box-sizing: border-box; }
  .bar { background: #eef4ff; padding: 12px; }
}
</style>
<div class="bars"><i data-w="120">Mon</i><i data-w="200">Tue</i><i data-w="90">Wed</i></div>
<footer class="bar">Home Search Me</footer>`, starter: '', test: 'return ck(["loose",["src:/width:\\\\s*random\\\\(\\\\s*80px\\\\s*,\\\\s*240px\\\\s*\\\\)/","Use width: random(80px, 240px)","width: random(80px, 240px) use karo"],["src:/\\\\.bars i\\\\s*\\\\{|\\\\bi\\\\s*\\\\{/","The rule is for the i in .bars","Rule .bars ke i ke liye"]]);', solution: `.bars i {
  width: random(80px, 240px);
}` } },
  ],
};
