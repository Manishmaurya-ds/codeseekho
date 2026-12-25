export default {
  id: 'keyframe-story',
  title: { en: 'A whole story: @keyframes', hi: 'Poori kahani: @keyframes' },
  blocks: [
    { en: `A transition knows only start and end and needs somebody who triggers it. An **animation** runs by itself and can have many stations. \`@keyframes name { … }\` tells the story in percent, \`animation: name 2s\` plays it.

\`from\` is 0%, \`to\` is 100%. If you leave out one of them, the normal look is taken.`, hi: `Transition sirf shuru aur ant jaanta hai aur koi use chalu kare. **Animation** khud chalti hai aur kai padaav ho sakte hain. \`@keyframes naam { … }\` percent mein kahani batata hai, \`animation: naam 2s\` chalata hai.

\`from\` 0% hai, \`to\` 100%. Ek chhod do to normal look liya jaata hai.` },
    { title: { en: 'A beating heart', hi: 'Dhadakta dil' }, code: `.heart { animation: beat 1.2s infinite; }

@keyframes beat {
  0% { scale: 1; }
  15% { scale: 1.25; }
  30% { scale: 1; }
  45% { scale: 1.15; }
  60% { scale: 1; }
}`, html: `<style data-cs>
@layer base {
  .heart { display: inline-block; font-size: 70px; color: crimson; } .ball { width: 50px; height: 50px; border-radius: 50%; background: teal; } .hello { font: 700 30px system-ui; }
}
</style>
<div class="heart">♥</div> <div class="ball"></div> <p class="hello">Hello there</p>` },
    { how: { en: 'Two beats in the first 60 percent, then a pause until 100%. The pause makes it real.', hi: 'Pehle 60 percent mein do dhadkan, phir 100% tak rukna. Rukna hi use asli banata hai.' } },
    { exercise: { task: { en: '`.ball` moves in `2s` from its place to `translate: 200px 0`. Name of the story: `drive`.', hi: '`.ball` `2s` mein apni jagah se `translate: 200px 0` tak. Kahani ka naam: `drive`.' }, html: `<style data-cs>
@layer base {
  .heart { display: inline-block; font-size: 70px; color: crimson; } .ball { width: 50px; height: 50px; border-radius: 50%; background: teal; } .hello { font: 700 30px system-ui; }
}
</style>
<div class="heart">♥</div> <div class="ball"></div> <p class="hello">Hello there</p>`, starter: '', test: 'return sheet(".ball {\\n  animation: drive 2s;\\n}\\n@keyframes drive {\\n  to { translate: 200px 0; }\\n}");', solution: `.ball {
  animation: drive 2s;
}
@keyframes drive {
  to { translate: 200px 0; }
}` } },
    { exercise: { task: { en: '`.hello` appears in `1s`: from `opacity: 0` and `translate: 0 20px`. Name: `rise`.', hi: '`.hello` `1s` mein aaye: `opacity: 0` aur `translate: 0 20px` se. Naam: `rise`.' }, html: `<style data-cs>
@layer base {
  .heart { display: inline-block; font-size: 70px; color: crimson; } .ball { width: 50px; height: 50px; border-radius: 50%; background: teal; } .hello { font: 700 30px system-ui; }
}
</style>
<div class="heart">♥</div> <div class="ball"></div> <p class="hello">Hello there</p>`, starter: '', test: 'return sheet(".hello {\\n  animation: rise 1s;\\n}\\n@keyframes rise {\\n  from { opacity: 0; translate: 0 20px; }\\n}");', solution: `.hello {
  animation: rise 1s;
}
@keyframes rise {
  from { opacity: 0; translate: 0 20px; }
}` } },
    { exercise: { task: { en: '`.ball` changes its background without end in `4s`: `teal` at 0%, `orange` at 33%, `crimson` at 66%, `teal` at 100%. Name: `lights`.', hi: '`.ball` ka background `4s` mein bina ant: 0% `teal`, 33% `orange`, 66% `crimson`, 100% `teal`. Naam: `lights`.' }, html: `<style data-cs>
@layer base {
  .heart { display: inline-block; font-size: 70px; color: crimson; } .ball { width: 50px; height: 50px; border-radius: 50%; background: teal; } .hello { font: 700 30px system-ui; }
}
</style>
<div class="heart">♥</div> <div class="ball"></div> <p class="hello">Hello there</p>`, starter: '', test: 'return sheet(".ball {\\n  animation: lights 4s infinite;\\n}\\n@keyframes lights {\\n  0% { background: teal; }\\n  33% { background: orange; }\\n  66% { background: crimson; }\\n  100% { background: teal; }\\n}");', solution: `.ball {
  animation: lights 4s infinite;
}
@keyframes lights {
  0% { background: teal; }
  33% { background: orange; }
  66% { background: crimson; }
  100% { background: teal; }
}` } },
    { exercise: { task: { en: 'The same look at two stations can share a block: `shake` with `25%, 75%` at `rotate: 8deg` and `50%` at `rotate: -8deg`; `.heart` plays it in `0.5s`, without end.', hi: 'Do padaav ek block: `shake`, `25%, 75%` par `rotate: 8deg`, `50%` par `rotate: -8deg`; `.heart` `0.5s` mein bina ant.' }, html: `<style data-cs>
@layer base {
  .heart { display: inline-block; font-size: 70px; color: crimson; } .ball { width: 50px; height: 50px; border-radius: 50%; background: teal; } .hello { font: 700 30px system-ui; }
}
</style>
<div class="heart">♥</div> <div class="ball"></div> <p class="hello">Hello there</p>`, starter: '', test: 'return sheet(".heart {\\n  animation: shake 0.5s infinite;\\n}\\n@keyframes shake {\\n  25%, 75% { rotate: 8deg; }\\n  50% { rotate: -8deg; }\\n}");', solution: `.heart {
  animation: shake 0.5s infinite;
}
@keyframes shake {
  25%, 75% { rotate: 8deg; }
  50% { rotate: -8deg; }
}` } },
    { quiz: [{ q: { en: 'What is missing? `.box { animation: 2s spin }` and nothing moves.', hi: 'Kya nahi hai? `.box { animation: 2s spin }`, kuch nahi hilta.' }, options: [{ en: 'The time must stand last', hi: 'Samay ant mein' }, { en: 'The block `@keyframes spin { … }`', hi: 'Block `@keyframes spin { … }`' }, '`infinite`'], answer: 1, why: { en: 'The name alone tells nothing.', hi: 'Sirf naam se kuch nahi pata.' } }] },
  ],
};
