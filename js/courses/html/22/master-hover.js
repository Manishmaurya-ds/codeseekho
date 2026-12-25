export default {
  id: 'master-hover',
  title: { en: 'Master: Soft changes under the mouse', hi: 'Master: Mouse ke neeche naram badlaav' },
  blocks: [
    { en: `One skill, twenty times: **Soft changes under the mouse**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

\`transition\` stands on the element itself and says what changes slowly and how long. The new value stands in \`:hover\`.`, hi: `Ek skill, bees baar: **Mouse ke neeche naram badlaav**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

\`transition\` element par hi hota hai: kya dheere badle, kitni der. Nayi value \`:hover\` mein.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<style>
  .tile { transition: scale 0.3s; }
  .tile:hover { scale: 1.1; }
</style>
<div class="tile">Touch me</div>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`tile\` and the text \`Lift me\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#1d6fd1\`, letters \`white\`
- under the mouse \`translate: 0 -10px\`, and the change takes \`0.3s\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`tile\`, text \`Lift me\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#1d6fd1\`, akshar \`white\`
- mouse ke neeche \`translate: 0 -10px\`, aur badlaav \`0.3s\` le` }, starter: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #1d6fd1;
    color: white;
    ___: translate ___;
  }
  .tile___ { ___: 0 -10px; }
</style>
<div class="tile">Lift me</div>`, test: `return ck([".tile=Lift me",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #1d6fd1; color: white; transition-duration: 0.3s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'translate' || x === 'all')","The transition should be for translate.","Transition translate ke liye ho."],"rule:.tile:hover{translate: 0 -10px}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #1d6fd1;
    color: white;
    transition: translate 0.3s;
  }
  .tile:hover { translate: 0 -10px; }
</style>
<div class="tile">Lift me</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`tile\` and the text \`Grow\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#5c7f2e\`, letters \`white\`
- under the mouse \`scale: 1.15\`, and the change takes \`0.4s\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`tile\`, text \`Grow\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#5c7f2e\`, akshar \`white\`
- mouse ke neeche \`scale: 1.15\`, aur badlaav \`0.4s\` le` }, starter: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #5c7f2e;
    color: white;
    ___: scale ___;
  }
  .tile___ { ___: 1.15; }
</style>
<div class="tile">Grow</div>`, test: `return ck([".tile=Grow",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #5c7f2e; color: white; transition-duration: 0.4s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'scale' || x === 'all')","The transition should be for scale.","Transition scale ke liye ho."],"rule:.tile:hover{scale: 1.15}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #5c7f2e;
    color: white;
    transition: scale 0.4s;
  }
  .tile:hover { scale: 1.15; }
</style>
<div class="tile">Grow</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`tile\` and the text \`Turn\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#c1121f\`, letters \`white\`
- under the mouse \`rotate: 8deg\`, and the change takes \`0.25s\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`tile\`, text \`Turn\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#c1121f\`, akshar \`white\`
- mouse ke neeche \`rotate: 8deg\`, aur badlaav \`0.25s\` le` }, starter: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #c1121f;
    color: white;
    ___: rotate ___;
  }
  .tile___ { ___: 8deg; }
</style>
<div class="tile">Turn</div>`, test: `return ck([".tile=Turn",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #c1121f; color: white; transition-duration: 0.25s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'rotate' || x === 'all')","The transition should be for rotate.","Transition rotate ke liye ho."],"rule:.tile:hover{rotate: 8deg}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #c1121f;
    color: white;
    transition: rotate 0.25s;
  }
  .tile:hover { rotate: 8deg; }
</style>
<div class="tile">Turn</div>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- a \`div\` with the class \`tile\` and the text \`Fade\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#d02f66\`, letters \`white\`
- under the mouse \`opacity: 0.4\`, and the change takes \`0.6s\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`div\`, class \`tile\`, text \`Fade\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#d02f66\`, akshar \`white\`
- mouse ke neeche \`opacity: 0.4\`, aur badlaav \`0.6s\` le` }, starter: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #d02f66;
    color: white;
    ___: opacity ___;
  }
  .tile___ { ___: 0.4; }
</style>
<div class="tile">Fade</div>`, test: `return ck([".tile=Fade",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #d02f66; color: white; transition-duration: 0.6s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'opacity' || x === 'all')","The transition should be for opacity.","Transition opacity ke liye ho."],"rule:.tile:hover{opacity: 0.4}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #d02f66;
    color: white;
    transition: opacity 0.6s;
  }
  .tile:hover { opacity: 0.4; }
</style>
<div class="tile">Fade</div>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`tile\` and the text \`Slide\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#a02f7a\`, letters \`white\`
- under the mouse \`translate: 20px 0\`, and the change takes \`0.35s\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`tile\`, text \`Slide\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#a02f7a\`, akshar \`white\`
- mouse ke neeche \`translate: 20px 0\`, aur badlaav \`0.35s\` le` }, starter: `<style>

</style>
<div class="tile">Slide</div>`, test: `return ck([".tile=Slide",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #a02f7a; color: white; transition-duration: 0.35s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'translate' || x === 'all')","The transition should be for translate.","Transition translate ke liye ho."],"rule:.tile:hover{translate: 20px 0}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #a02f7a;
    color: white;
    transition: translate 0.35s;
  }
  .tile:hover { translate: 20px 0; }
</style>
<div class="tile">Slide</div>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`tile\` and the text \`Shrink\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#b77900\`, letters \`white\`
- under the mouse \`scale: 0.9\`, and the change takes \`0.2s\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`tile\`, text \`Shrink\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#b77900\`, akshar \`white\`
- mouse ke neeche \`scale: 0.9\`, aur badlaav \`0.2s\` le` }, starter: `<style>

</style>
<div class="tile">Shrink</div>`, test: `return ck([".tile=Shrink",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #b77900; color: white; transition-duration: 0.2s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'scale' || x === 'all')","The transition should be for scale.","Transition scale ke liye ho."],"rule:.tile:hover{scale: 0.9}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #b77900;
    color: white;
    transition: scale 0.2s;
  }
  .tile:hover { scale: 0.9; }
</style>
<div class="tile">Shrink</div>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`tile\` and the text \`Lean\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#e2512f\`, letters \`white\`
- under the mouse \`rotate: -12deg\`, and the change takes \`0.5s\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`tile\`, text \`Lean\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#e2512f\`, akshar \`white\`
- mouse ke neeche \`rotate: -12deg\`, aur badlaav \`0.5s\` le` }, starter: `<style>

</style>
<div class="tile">Lean</div>`, test: `return ck([".tile=Lean",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #e2512f; color: white; transition-duration: 0.5s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'rotate' || x === 'all')","The transition should be for rotate.","Transition rotate ke liye ho."],"rule:.tile:hover{rotate: -12deg}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #e2512f;
    color: white;
    transition: rotate 0.5s;
  }
  .tile:hover { rotate: -12deg; }
</style>
<div class="tile">Lean</div>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- a \`div\` with the class \`tile\` and the text \`Hide a little\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#007c91\`, letters \`white\`
- under the mouse \`opacity: 0.7\`, and the change takes \`0.3s\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`div\`, class \`tile\`, text \`Hide a little\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#007c91\`, akshar \`white\`
- mouse ke neeche \`opacity: 0.7\`, aur badlaav \`0.3s\` le` }, starter: `<style>

</style>
<div class="tile">Hide a little</div>`, test: `return ck([".tile=Hide a little",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #007c91; color: white; transition-duration: 0.3s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'opacity' || x === 'all')","The transition should be for opacity.","Transition opacity ke liye ho."],"rule:.tile:hover{opacity: 0.7}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #007c91;
    color: white;
    transition: opacity 0.3s;
  }
  .tile:hover { opacity: 0.7; }
</style>
<div class="tile">Hide a little</div>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`tile\` and the text \`Drop\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#12866a\`, letters \`white\`
- under the mouse \`translate: 0 14px\`, and the change takes \`0.45s\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`tile\`, text \`Drop\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#12866a\`, akshar \`white\`
- mouse ke neeche \`translate: 0 14px\`, aur badlaav \`0.45s\` le` }, starter: `<style>
  .tiles {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #12866a;
    color: white;
    transition: translate 0.45;
  }
  .tile :hover { translate: 0 14px; }
</style>
<div class="tile">Drop</div>`, test: `return ck([".tile=Drop",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #12866a; color: white; transition-duration: 0.45s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'translate' || x === 'all')","The transition should be for translate.","Transition translate ke liye ho."],"rule:.tile:hover{translate: 0 14px}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #12866a;
    color: white;
    transition: translate 0.45s;
  }
  .tile:hover { translate: 0 14px; }
</style>
<div class="tile">Drop</div>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`tile\` and the text \`Jump out\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#3d617d\`, letters \`white\`
- under the mouse \`scale: 1.3\`, and the change takes \`0.15s\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`tile\`, text \`Jump out\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#3d617d\`, akshar \`white\`
- mouse ke neeche \`scale: 1.3\`, aur badlaav \`0.15s\` le` }, starter: `<style>
  .tiles {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #3d617d;
    color: white;
    transistion: scale 0.15s;
  }
  .tile:hover { scale = 1.3; }
</style>
<div class="tile">Jump out</div>`, test: `return ck([".tile=Jump out",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #3d617d; color: white; transition-duration: 0.15s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'scale' || x === 'all')","The transition should be for scale.","Transition scale ke liye ho."],"rule:.tile:hover{scale: 1.3}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #3d617d;
    color: white;
    transition: scale 0.15s;
  }
  .tile:hover { scale: 1.3; }
</style>
<div class="tile">Jump out</div>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`tile\` and the text \`Half turn\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#2f8f2f\`, letters \`white\`
- under the mouse \`rotate: 180deg\`, and the change takes \`0.8s\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`tile\`, text \`Half turn\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#2f8f2f\`, akshar \`white\`
- mouse ke neeche \`rotate: 180deg\`, aur badlaav \`0.8s\` le` }, starter: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #2f8f2f;
    color: white;
    transistion: rotate 0.8;
  }
  .tile :hover { rotate: 180deg; }
</style>
<div class="tile">Half turn</div>`, test: `return ck([".tile=Half turn",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #2f8f2f; color: white; transition-duration: 0.8s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'rotate' || x === 'all')","The transition should be for rotate.","Transition rotate ke liye ho."],"rule:.tile:hover{rotate: 180deg}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #2f8f2f;
    color: white;
    transition: rotate 0.8s;
  }
  .tile:hover { rotate: 180deg; }
</style>
<div class="tile">Half turn</div>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- a \`div\` with the class \`tile\` and the text \`Ghost\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#7044e0\`, letters \`white\`
- under the mouse \`opacity: 0.15\`, and the change takes \`1s\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`div\`, class \`tile\`, text \`Ghost\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#7044e0\`, akshar \`white\`
- mouse ke neeche \`opacity: 0.15\`, aur badlaav \`1s\` le` }, starter: `<style>
  .tiles {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #7044e0;
    color: white;
    transition: opacity 1;
  }
  .tile:hover { opacity = 0.15; }
</style>
<div class="tile">Ghost</div>`, test: `return ck([".tile=Ghost",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #7044e0; color: white; transition-duration: 1s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'opacity' || x === 'all')","The transition should be for opacity.","Transition opacity ke liye ho."],"rule:.tile:hover{opacity: 0.15}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #7044e0;
    color: white;
    transition: opacity 1s;
  }
  .tile:hover { opacity: 0.15; }
</style>
<div class="tile">Ghost</div>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`tile\` and the text \`Go left\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#7a6a00\`, letters \`white\`
- under the mouse \`translate: -30px 0\`, and the change takes \`0.4s\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`tile\`, text \`Go left\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#7a6a00\`, akshar \`white\`
- mouse ke neeche \`translate: -30px 0\`, aur badlaav \`0.4s\` le` }, starter: '', test: `return ck([".tile=Go left",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #7a6a00; color: white; transition-duration: 0.4s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'translate' || x === 'all')","The transition should be for translate.","Transition translate ke liye ho."],"rule:.tile:hover{translate: -30px 0}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #7a6a00;
    color: white;
    transition: translate 0.4s;
  }
  .tile:hover { translate: -30px 0; }
</style>
<div class="tile">Go left</div>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`tile\` and the text \`Breathe\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#1d6fd1\`, letters \`white\`
- under the mouse \`scale: 1.05\`, and the change takes \`0.7s\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`tile\`, text \`Breathe\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#1d6fd1\`, akshar \`white\`
- mouse ke neeche \`scale: 1.05\`, aur badlaav \`0.7s\` le` }, starter: '', test: `return ck([".tile=Breathe",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #1d6fd1; color: white; transition-duration: 0.7s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'scale' || x === 'all')","The transition should be for scale.","Transition scale ke liye ho."],"rule:.tile:hover{scale: 1.05}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #1d6fd1;
    color: white;
    transition: scale 0.7s;
  }
  .tile:hover { scale: 1.05; }
</style>
<div class="tile">Breathe</div>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`tile\` and the text \`Tilt\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#5c7f2e\`, letters \`white\`
- under the mouse \`rotate: 3deg\`, and the change takes \`0.2s\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`tile\`, text \`Tilt\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#5c7f2e\`, akshar \`white\`
- mouse ke neeche \`rotate: 3deg\`, aur badlaav \`0.2s\` le` }, starter: '', test: `return ck([".tile=Tilt",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #5c7f2e; color: white; transition-duration: 0.2s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'rotate' || x === 'all')","The transition should be for rotate.","Transition rotate ke liye ho."],"rule:.tile:hover{rotate: 3deg}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #5c7f2e;
    color: white;
    transition: rotate 0.2s;
  }
  .tile:hover { rotate: 3deg; }
</style>
<div class="tile">Tilt</div>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- a \`div\` with the class \`tile\` and the text \`Dim\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text in the middle
- ground \`#c1121f\`, letters \`white\`
- under the mouse \`opacity: 0.5\`, and the change takes \`0.25s\``, hi: `Page khaali hai. Ye banao:

- \`div\`, class \`tile\`, text \`Dim\`: width \`160px\`, margin \`60px\`, padding \`40px 0\`, text beech mein
- zameen \`#c1121f\`, akshar \`white\`
- mouse ke neeche \`opacity: 0.5\`, aur badlaav \`0.25s\` le` }, starter: '', test: `return ck([".tile=Dim",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #c1121f; color: white; transition-duration: 0.25s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'opacity' || x === 'all')","The transition should be for opacity.","Transition opacity ke liye ho."],"rule:.tile:hover{opacity: 0.5}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #c1121f;
    color: white;
    transition: opacity 0.25s;
  }
  .tile:hover { opacity: 0.5; }
</style>
<div class="tile">Dim</div>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from the captain of the night boat):** A tile (`div`, class `tile`) with `Up and right` in the middle: `160px` wide, margin `60px`, padding `40px 0`, `#d02f66` with `white` letters. When the mouse comes: `translate: 12px -12px`, softly, in `0.3s`.', hi: '**Message (raat ki naav ka captain):** Tile (`div`, class `tile`), beech mein `Up and right`: `160px` chaudi, margin `60px`, padding `40px 0`, `#d02f66`, akshar `white`. Mouse aaye to `translate: 12px -12px`, naram se, `0.3s` mein.' }, starter: '', test: `return ck([".tile=Up and right",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #d02f66; color: white; transition-duration: 0.3s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'translate' || x === 'all')","The transition should be for translate.","Transition translate ke liye ho."],"rule:.tile:hover{translate: 12px -12px}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #d02f66;
    color: white;
    transition: translate 0.3s;
  }
  .tile:hover { translate: 12px -12px; }
</style>
<div class="tile">Up and right</div>` } },
    { exercise: { task: { en: '**Message (from a shop that opens tomorrow):** A tile (`div`, class `tile`) with `Double` in the middle: `160px` wide, margin `60px`, padding `40px 0`, `#a02f7a` with `white` letters. When the mouse comes: `scale: 2`, softly, in `0.5s`.', hi: '**Message (dukaan jo kal khul rahi hai):** Tile (`div`, class `tile`), beech mein `Double`: `160px` chaudi, margin `60px`, padding `40px 0`, `#a02f7a`, akshar `white`. Mouse aaye to `scale: 2`, naram se, `0.5s` mein.' }, starter: '', test: `return ck([".tile=Double",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #a02f7a; color: white; transition-duration: 0.5s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'scale' || x === 'all')","The transition should be for scale.","Transition scale ke liye ho."],"rule:.tile:hover{scale: 2}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #a02f7a;
    color: white;
    transition: scale 0.5s;
  }
  .tile:hover { scale: 2; }
</style>
<div class="tile">Double</div>` } },
    { exercise: { task: { en: '**Message (from Omar, at the last minute):** A tile (`div`, class `tile`) with `Spin` in the middle: `160px` wide, margin `60px`, padding `40px 0`, `#b77900` with `white` letters. When the mouse comes: `rotate: 360deg`, softly, in `1.2s`.', hi: '**Message (Omar, aakhri minute par):** Tile (`div`, class `tile`), beech mein `Spin`: `160px` chaudi, margin `60px`, padding `40px 0`, `#b77900`, akshar `white`. Mouse aaye to `rotate: 360deg`, naram se, `1.2s` mein.' }, starter: '', test: `return ck([".tile=Spin",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #b77900; color: white; transition-duration: 1.2s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'rotate' || x === 'all')","The transition should be for rotate.","Transition rotate ke liye ho."],"rule:.tile:hover{rotate: 360deg}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #b77900;
    color: white;
    transition: rotate 1.2s;
  }
  .tile:hover { rotate: 360deg; }
</style>
<div class="tile">Spin</div>` } },
    { exercise: { task: { en: '**Message (from a teacher with forty children):** A tile (`div`, class `tile`) with `Almost gone` in the middle: `160px` wide, margin `60px`, padding `40px 0`, `#e2512f` with `white` letters. When the mouse comes: `opacity: 0.05`, softly, in `0.9s`.', hi: '**Message (chaalis bachchon wali teacher):** Tile (`div`, class `tile`), beech mein `Almost gone`: `160px` chaudi, margin `60px`, padding `40px 0`, `#e2512f`, akshar `white`. Mouse aaye to `opacity: 0.05`, naram se, `0.9s` mein.' }, starter: '', test: `return ck([".tile=Almost gone",".tile{width: 160px; margin: 60px; padding: 40px 0; text-align: center; background-color: #e2512f; color: white; transition-duration: 0.9s}",["js:getComputedStyle($('.tile')).transitionProperty.split(', ').some((x) => x === 'opacity' || x === 'all')","The transition should be for opacity.","Transition opacity ke liye ho."],"rule:.tile:hover{opacity: 0.05}"]);`, solution: `<style>
  .tile {
    width: 160px;
    margin: 60px;
    padding: 40px 0;
    text-align: center;
    background: #e2512f;
    color: white;
    transition: opacity 0.9s;
  }
  .tile:hover { opacity: 0.05; }
</style>
<div class="tile">Almost gone</div>` } },
  ],
};
