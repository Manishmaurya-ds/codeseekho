export default {
  id: 'style-and-state-questions',
  title: { en: 'Ask for a style or a state', hi: 'Style ya haalat poochho' },
  blocks: [
    { en: `Containers can answer more than size:

- \`@container style(--mood: dark)\`: does the parent have this variable with this value? Every element can answer, without \`container-type\`.
- \`@container scroll-state(stuck: top)\`: is it sticking right now? Needs \`container-type: scroll-state\`. Also \`snapped: x\`, \`scrollable: bottom\`, \`scrolled: bottom\`.`, hi: `Container size ke alawa bhi batate hain:

- \`@container style(--mood: dark)\`: kya parent ke paas ye variable is value ke saath hai? Har element bata sakta hai, bina \`container-type\`.
- \`@container scroll-state(stuck: top)\`: kya abhi chipka hai? \`container-type: scroll-state\` chahiye. \`snapped: x\`, \`scrollable: bottom\`, \`scrolled: bottom\` bhi.` },
    { exercise: { task: { en: '`.room` has `--mood: dark`. If the parent has this value, `.note` is `black` with `white` letters.', hi: '`.room` par `--mood: dark`. Parent ki ye value ho to `.note` `black`, akshar `white`.' }, html: `<style data-cs>
@layer base {
  .room { padding: 14px; background: #eef4ff; } .scroller { height: 140px; overflow: auto; } .head { position: sticky; top: 0; background: white; }
}
</style>
<section class="room"><p class="note">How is the light?</p></section>
<div class="scroller"><header class="head"><b>Bar</b></header><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>`, starter: '', test: 'return sheet(".room {\\n  --mood: dark;\\n}\\n@container style(--mood: dark) {\\n  .note {\\n    background: black;\\n    color: white;\\n  }\\n}");', solution: `.room {
  --mood: dark;
}
@container style(--mood: dark) {
  .note {
    background: black;
    color: white;
  }
}` } },
    { exercise: { task: { en: 'When the head sticks at the top (`.head` is a container for `scroll-state`), the `b` in it is `crimson`.', hi: 'Head upar chipke (`.head` `scroll-state` ka container) to andar ka `b` `crimson`.' }, html: `<style data-cs>
@layer base {
  .room { padding: 14px; background: #eef4ff; } .scroller { height: 140px; overflow: auto; } .head { position: sticky; top: 0; background: white; }
}
</style>
<section class="room"><p class="note">How is the light?</p></section>
<div class="scroller"><header class="head"><b>Bar</b></header><p>One</p><p>Two</p><p>Three</p><p>Four</p></div>`, starter: '', test: 'return sheet(".head {\\n  container-type: scroll-state;\\n}\\n@container scroll-state(stuck: top) {\\n  b {\\n    color: crimson;\\n  }\\n}");', solution: `.head {
  container-type: scroll-state;
}
@container scroll-state(stuck: top) {
  b {
    color: crimson;
  }
}` } },
  ],
};
