export default {
  id: 'kit-people',
  title: { en: 'People and lists: avatar, chat, timeline, stepper', hi: 'Log aur lists: avatar, chat, timeline, stepper' },
  blocks: [
    { exercise: { task: { en: '**Faces.** `.faces`: flex. Each `i`: `46px` by `46px`, round, a grid with everything in the middle, ground `var(--c)`, `white`, not italic, weight 700, border `3px solid white`; from the second on they overlap: `margin-left: -14px`.', hi: '**Chehre.** `.faces`: flex. Har `i`: `46px` × `46px`, gol, grid, sab beech, zameen `var(--c)`, `white`, italic nahi, motai 700, border `3px solid white`; doosre se ek doosre par: `margin-left: -14px`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; }
}
</style>
<div class="faces"><i style="--c: #e76f51">A</i><i style="--c: #2a9d8f">O</i><i style="--c: #6a4c93">I</i><i style="--c: #264653">+4</i></div>
<div class="chat"><p>Is the lift working?</p><p class="me">Only upwards.</p></div>
<ol class="line"><li><b>1998</b> One wheel, one oven</li><li><b>2010</b> The second oven</li><li><b>2027</b> Still no lift</li></ol>
<ol class="steps"><li class="done">Bag</li><li class="now">Address</li><li>Pay</li></ol>`, starter: '', test: 'return sheet(".faces {\\n  display: flex;\\n}\\n.faces i {\\n  width: 46px;\\n  height: 46px;\\n  border-radius: 50%;\\n  display: grid;\\n  place-items: center;\\n  background: var(--c);\\n  color: white;\\n  font-style: normal;\\n  font-weight: 700;\\n  border: 3px solid white;\\n}\\n.faces i + i {\\n  margin-left: -14px;\\n}");', solution: `.faces {
  display: flex;
}
.faces i {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--c);
  color: white;
  font-style: normal;
  font-weight: 700;
  border: 3px solid white;
}
.faces i + i {
  margin-left: -14px;
}` } },
    { exercise: { task: { en: '**Chat.** `.chat`: flex column, `8px`. `p`: no margin, padding `10px 16px`, at most `75%`, `#eef0f5`, corners `18px 18px 18px 4px`, at the left (`align-self: flex-start`). `.me`: right (`flex-end`), `#3a49d8`, `white`, corners `18px 18px 4px 18px`.', hi: '**Chat.** `.chat`: flex column, `8px`. `p`: bina margin, padding `10px 16px`, zyada se zyada `75%`, `#eef0f5`, kone `18px 18px 18px 4px`, left (`align-self: flex-start`). `.me`: right (`flex-end`), `#3a49d8`, `white`, kone `18px 18px 4px 18px`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; }
}
</style>
<div class="faces"><i style="--c: #e76f51">A</i><i style="--c: #2a9d8f">O</i><i style="--c: #6a4c93">I</i><i style="--c: #264653">+4</i></div>
<div class="chat"><p>Is the lift working?</p><p class="me">Only upwards.</p></div>
<ol class="line"><li><b>1998</b> One wheel, one oven</li><li><b>2010</b> The second oven</li><li><b>2027</b> Still no lift</li></ol>
<ol class="steps"><li class="done">Bag</li><li class="now">Address</li><li>Pay</li></ol>`, starter: '', test: 'return sheet(".chat {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 8px;\\n}\\n.chat p {\\n  margin: 0;\\n  padding: 10px 16px;\\n  max-width: 75%;\\n  background: #eef0f5;\\n  border-radius: 18px 18px 18px 4px;\\n  align-self: flex-start;\\n}\\n.chat .me {\\n  align-self: flex-end;\\n  background: #3a49d8;\\n  color: white;\\n  border-radius: 18px 18px 4px 18px;\\n}");', solution: `.chat {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.chat p {
  margin: 0;
  padding: 10px 16px;
  max-width: 75%;
  background: #eef0f5;
  border-radius: 18px 18px 18px 4px;
  align-self: flex-start;
}
.chat .me {
  align-self: flex-end;
  background: #3a49d8;
  color: white;
  border-radius: 18px 18px 4px 18px;
}` } },
    { exercise: { task: { en: '**Timeline.** `.line`: no points, no margin, `padding-left: 0`, a line at the left `border-left: 3px solid #cfd5e3`. `li`: relative, padding `0 0 24px 24px`. A dot on the line: `li::before`, absolute, `left: -9px`, `top: 4px`, `15px` by `15px`, round, `#3a49d8`. `b`: block.', hi: '**Timeline.** `.line`: bina point, margin, `padding-left: 0`, left mein line `border-left: 3px solid #cfd5e3`. `li`: relative, padding `0 0 24px 24px`. Line par dot: `li::before`, absolute, `left: -9px`, `top: 4px`, `15px` × `15px`, gol, `#3a49d8`. `b`: block.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; }
}
</style>
<div class="faces"><i style="--c: #e76f51">A</i><i style="--c: #2a9d8f">O</i><i style="--c: #6a4c93">I</i><i style="--c: #264653">+4</i></div>
<div class="chat"><p>Is the lift working?</p><p class="me">Only upwards.</p></div>
<ol class="line"><li><b>1998</b> One wheel, one oven</li><li><b>2010</b> The second oven</li><li><b>2027</b> Still no lift</li></ol>
<ol class="steps"><li class="done">Bag</li><li class="now">Address</li><li>Pay</li></ol>`, starter: '', test: 'return sheet(".line {\\n  list-style: none;\\n  margin: 0;\\n  padding-left: 0;\\n  border-left: 3px solid #cfd5e3;\\n}\\n.line li {\\n  position: relative;\\n  padding: 0 0 24px 24px;\\n}\\n.line li::before {\\n  content: \\"\\";\\n  position: absolute;\\n  left: -9px;\\n  top: 4px;\\n  width: 15px;\\n  height: 15px;\\n  border-radius: 50%;\\n  background: #3a49d8;\\n}\\n.line b {\\n  display: block;\\n}");', solution: `.line {
  list-style: none;
  margin: 0;
  padding-left: 0;
  border-left: 3px solid #cfd5e3;
}
.line li {
  position: relative;
  padding: 0 0 24px 24px;
}
.line li::before {
  content: "";
  position: absolute;
  left: -9px;
  top: 4px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #3a49d8;
}
.line b {
  display: block;
}` } },
    { exercise: { task: { en: '**Stepper.** `.steps`: no points, no padding, flex, counts `s`. `li`: `flex: 1`, middle (`text-align`), counts up. Before it a circle: `li::before` with the number, `32px` by `32px`, a grid with everything in the middle, `margin: 0 auto 6px`, round, `#e1e5ee`. `.done::before`: `"✓"`, `#0f7b4f`, `white`. `.now::before`: `#3a49d8`, `white`.', hi: '**Stepper.** `.steps`: bina point, padding, flex, `s` gine. `li`: `flex: 1`, beech (`text-align`), ginti badhe. Pehle gola: `li::before` number ke saath, `32px` × `32px`, grid, sab beech, `margin: 0 auto 6px`, gol, `#e1e5ee`. `.done::before`: `"✓"`, `#0f7b4f`, `white`. `.now::before`: `#3a49d8`, `white`.' }, html: `<style data-cs>
@layer base {
  body { font: 16px/1.4 system-ui; }
}
</style>
<div class="faces"><i style="--c: #e76f51">A</i><i style="--c: #2a9d8f">O</i><i style="--c: #6a4c93">I</i><i style="--c: #264653">+4</i></div>
<div class="chat"><p>Is the lift working?</p><p class="me">Only upwards.</p></div>
<ol class="line"><li><b>1998</b> One wheel, one oven</li><li><b>2010</b> The second oven</li><li><b>2027</b> Still no lift</li></ol>
<ol class="steps"><li class="done">Bag</li><li class="now">Address</li><li>Pay</li></ol>`, starter: '', test: 'return sheet(".steps {\\n  list-style: none;\\n  padding: 0;\\n  display: flex;\\n  counter-reset: s;\\n}\\n.steps li {\\n  flex: 1;\\n  text-align: center;\\n  counter-increment: s;\\n}\\n.steps li::before {\\n  content: counter(s);\\n  width: 32px;\\n  height: 32px;\\n  display: grid;\\n  place-items: center;\\n  margin: 0 auto 6px;\\n  border-radius: 50%;\\n  background: #e1e5ee;\\n}\\n.steps .done::before {\\n  content: \\"✓\\";\\n  background: #0f7b4f;\\n  color: white;\\n}\\n.steps .now::before {\\n  background: #3a49d8;\\n  color: white;\\n}");', solution: `.steps {
  list-style: none;
  padding: 0;
  display: flex;
  counter-reset: s;
}
.steps li {
  flex: 1;
  text-align: center;
  counter-increment: s;
}
.steps li::before {
  content: counter(s);
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  margin: 0 auto 6px;
  border-radius: 50%;
  background: #e1e5ee;
}
.steps .done::before {
  content: "✓";
  background: #0f7b4f;
  color: white;
}
.steps .now::before {
  background: #3a49d8;
  color: white;
}` } },
  ],
};
