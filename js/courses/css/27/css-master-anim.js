export default {
  id: 'css-master-anim',
  title: { en: 'Master: Animations', hi: 'Master: Animations' },
  blocks: [
    { en: 'First the script: `@keyframes name { from { … } to { … } }`. Then the order: `animation: name 2s ease-in-out infinite alternate`. For people who do not like movement switch it off.', hi: 'Pehle script: `@keyframes naam { from { … } to { … } }`. Phir order: `animation: naam 2s ease-in-out infinite alternate`. Jinhe hilna pasand nahi unke liye band.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.m {
  animation: float 2s ease-in-out infinite;
}
@keyframes float {
  50% {
    translate: 0 -31px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #5fd3a2;
    color: #06231a;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Altitude</div>` },
    { how: { en: `- **\`.m\`**: animation \`float 2s ease-in-out infinite\`
- \`@keyframes float\`: \`50%\` moved by \`0 -31px\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `- **\`.m\`**: animation \`float 2s ease-in-out infinite\`
- \`@keyframes float\`: \`50%\` \`0 -31px\` khiska
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.m\`**: animation \`swing 1.2s ease-in-out infinite alternate\`
- \`@keyframes swing\`: \`from\` turned by \`-3deg\`; \`to\` turned by \`3deg\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.m\`**: animation \`swing 1.2s ease-in-out infinite alternate\`
- \`@keyframes swing\`: \`from\` \`-3deg\` ghooma; \`to\` \`3deg\` ghooma
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #c92a5f;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Red Thread</div>`, starter: `.m {
  animation: swing 1.2s ease-in-out infinite alternate;
}
@keyframes swing {
  from {
    ___: -3deg;
  }
  to {
    rotate: ___;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    ___: none;
  }
}`, test: 'return sheet(".m {\\n  animation: swing 1.2s ease-in-out infinite alternate;\\n}\\n@keyframes swing {\\n  from {\\n    rotate: -3deg;\\n  }\\n  to {\\n    rotate: 3deg;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: swing 1.2s ease-in-out infinite alternate;
}
@keyframes swing {
  from {
    rotate: -3deg;
  }
  to {
    rotate: 3deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `rotate`', hi: 'Ye properties lagengi: `animation`, `rotate`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.m\`**: animation \`float 2s linear infinite\`
- \`@keyframes float\`: \`50%\` moved by \`0 -11px\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.m\`**: animation \`float 2s linear infinite\`
- \`@keyframes float\`: \`50%\` \`0 -11px\` khiska
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #d7261b;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Night Run</div>`, starter: `.m {
  animation: ___;
}
@keyframes float {
  50% {
    ___: 0 -11px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: ___;
  }
}`, test: 'return sheet(".m {\\n  animation: float 2s linear infinite;\\n}\\n@keyframes float {\\n  50% {\\n    translate: 0 -11px;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: float 2s linear infinite;
}
@keyframes float {
  50% {
    translate: 0 -11px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `translate`', hi: 'Ye properties lagengi: `animation`, `translate`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.m\`**: animation \`pulse 0.8s ease-out infinite alternate\`
- \`@keyframes pulse\`: \`50%\` size times \`1.12\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.m\`**: animation \`pulse 0.8s ease-out infinite alternate\`
- \`@keyframes pulse\`: \`50%\` size \`1.12\` guna
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #2459d6;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Second Life</div>`, starter: `.m {
  animation: ___;
}
@keyframes pulse {
  50% {
    ___: 1.12;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    ___: none;
  }
}`, test: 'return sheet(".m {\\n  animation: pulse 0.8s ease-out infinite alternate;\\n}\\n@keyframes pulse {\\n  50% {\\n    scale: 1.12;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: pulse 0.8s ease-out infinite alternate;
}
@keyframes pulse {
  50% {
    scale: 1.12;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `scale`', hi: 'Ye properties lagengi: `animation`, `scale`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.m\`**: animation \`slide 3s ease-in-out infinite\`
- \`@keyframes slide\`: \`from\` moved by \`-33px 0\`, opacity \`0\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.m\`**: animation \`slide 3s ease-in-out infinite\`
- \`@keyframes slide\`: \`from\` \`-33px 0\` khiska, opacity \`0\`
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #0f7ea8;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Low Tide</div>`, starter: `.m {
  ___: slide 3s ease-in-out infinite;
}
@keyframes slide {
  from {
    translate: ___;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: ___;
  }
}`, test: 'return sheet(".m {\\n  animation: slide 3s ease-in-out infinite;\\n}\\n@keyframes slide {\\n  from {\\n    translate: -33px 0;\\n    opacity: 0;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: slide 3s ease-in-out infinite;
}
@keyframes slide {
  from {
    translate: -33px 0;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `translate`, `opacity`', hi: 'Ye properties lagengi: `animation`, `translate`, `opacity`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- \`@keyframes blink\`: \`50%\` opacity \`0.6\``, hi: `Ye lines abhi baaki hain:

- \`@keyframes blink\`: \`50%\` opacity \`0.6\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #b34a25;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Slow Kitchen</div>`, starter: `.m {
  animation: blink 1.5s linear infinite alternate 0.5s;
}
@keyframes blink {
  50% {
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, test: 'return sheet(".m {\\n  animation: blink 1.5s linear infinite alternate 0.5s;\\n}\\n@keyframes blink {\\n  50% {\\n    opacity: 0.6;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: blink 1.5s linear infinite alternate 0.5s;
}
@keyframes blink {
  50% {
    opacity: 0.6;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `opacity`', hi: 'Ye properties lagengi: `animation`, `opacity`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.m\`**: animation \`swing 1.2s ease-out infinite\`
- \`@keyframes swing\`: \`to\` turned by \`8deg\``, hi: `Ye lines abhi baaki hain:

- **\`.m\`**: animation \`swing 1.2s ease-out infinite\`
- \`@keyframes swing\`: \`to\` \`8deg\` ghooma` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #d7261b;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">City on Foot</div>`, starter: `.m {
}
@keyframes swing {
  from {
    rotate: -8deg;
  }
  to {
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, test: 'return sheet(".m {\\n  animation: swing 1.2s ease-out infinite;\\n}\\n@keyframes swing {\\n  from {\\n    rotate: -8deg;\\n  }\\n  to {\\n    rotate: 8deg;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: swing 1.2s ease-out infinite;
}
@keyframes swing {
  from {
    rotate: -8deg;
  }
  to {
    rotate: 8deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `rotate`', hi: 'Ye properties lagengi: `animation`, `rotate`' } } },
    { exercise: { task: { en: `These lines are still missing:

- \`@keyframes float\`: \`50%\` moved by \`0 -16px\``, hi: `Ye lines abhi baaki hain:

- \`@keyframes float\`: \`50%\` \`0 -16px\` khiska` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #4a5f7d;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Weather House</div>`, starter: `.m {
  animation: float 2s ease-in-out infinite alternate;
}
@keyframes float {
  50% {
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, test: 'return sheet(".m {\\n  animation: float 2s ease-in-out infinite alternate;\\n}\\n@keyframes float {\\n  50% {\\n    translate: 0 -16px;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: float 2s ease-in-out infinite alternate;
}
@keyframes float {
  50% {
    translate: 0 -16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `translate`', hi: 'Ye properties lagengi: `animation`, `translate`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.m\`**: animation \`pulse 0.8s linear infinite\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Ye lines abhi baaki hain:

- **\`.m\`**: animation \`pulse 0.8s linear infinite\`
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #4a5f7d;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Hold the Line</div>`, starter: `.m {
}
@keyframes pulse {
  50% {
    scale: 1.17;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
  }
}`, test: 'return sheet(".m {\\n  animation: pulse 0.8s linear infinite;\\n}\\n@keyframes pulse {\\n  50% {\\n    scale: 1.17;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: pulse 0.8s linear infinite;
}
@keyframes pulse {
  50% {
    scale: 1.17;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `scale`', hi: 'Ye properties lagengi: `animation`, `scale`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.m\`**: animation \`slide 3s ease-out infinite alternate\`
- \`@keyframes slide\`: \`from\` moved by \`-38px 0\`, opacity \`0\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.m\`**: animation \`slide 3s ease-out infinite alternate\`
- \`@keyframes slide\`: \`from\` \`-38px 0\` khiska, opacity \`0\`
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #0f7f69;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Pantry</div>`, starter: `.m {
  animation slide 3s ease-out infinite alternate;
}
@keyframes slide {
  from {
    translate: -38px 0;
    opaity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, test: 'return sheet(".m {\\n  animation: slide 3s ease-out infinite alternate;\\n}\\n@keyframes slide {\\n  from {\\n    translate: -38px 0;\\n    opacity: 0;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: slide 3s ease-out infinite alternate;
}
@keyframes slide {
  from {
    translate: -38px 0;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `translate`, `opacity`', hi: 'Ye properties lagengi: `animation`, `translate`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.m\`**: animation \`blink 1.5s ease-in-out infinite 0.2s\`
- \`@keyframes blink\`: \`50%\` opacity \`0.6\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.m\`**: animation \`blink 1.5s ease-in-out infinite 0.2s\`
- \`@keyframes blink\`: \`50%\` opacity \`0.6\`
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #8ea2ff;
    color: #0d1030;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Launchpad</div>`, starter: `.m {
  animation = blink 1.5s ease-in-out infinite 0.2s;
}
@keyframes blink {
  50% {
    opacity: "0.6";
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, test: 'return sheet(".m {\\n  animation: blink 1.5s ease-in-out infinite 0.2s;\\n}\\n@keyframes blink {\\n  50% {\\n    opacity: 0.6;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: blink 1.5s ease-in-out infinite 0.2s;
}
@keyframes blink {
  50% {
    opacity: 0.6;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `opacity`', hi: 'Ye properties lagengi: `animation`, `opacity`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.m\`**: animation \`swing 1.2s linear infinite alternate\`
- \`@keyframes swing\`: \`from\` turned by \`-13deg\`; \`to\` turned by \`13deg\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.m\`**: animation \`swing 1.2s linear infinite alternate\`
- \`@keyframes swing\`: \`from\` \`-13deg\` ghooma; \`to\` \`13deg\` ghooma
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #3c7a45;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">RICE NOT NICE</div>`, starter: `.m {
  animation swing 1.2s linear infinite alternate;
}
@keyframes swing {
  from {
    rotate: -13deg;
  }
  to {
    rotates: 13deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, test: 'return sheet(".m {\\n  animation: swing 1.2s linear infinite alternate;\\n}\\n@keyframes swing {\\n  from {\\n    rotate: -13deg;\\n  }\\n  to {\\n    rotate: 13deg;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: swing 1.2s linear infinite alternate;
}
@keyframes swing {
  from {
    rotate: -13deg;
  }
  to {
    rotate: 13deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `rotate`', hi: 'Ye properties lagengi: `animation`, `rotate`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.m\`**: animation \`float 2s ease-out infinite\`
- \`@keyframes float\`: \`50%\` moved by \`0 -21px\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.m\`**: animation \`float 2s ease-out infinite\`
- \`@keyframes float\`: \`50%\` \`0 -21px\` khiska
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #8ea2ff;
    color: #0d1030;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Orbit</div>`, starter: `.m {
  animation = float 2s ease-out infinite;
}
@keyframes float {
  50% {
    translate: 0 -21px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: "none";
  }
}`, test: 'return sheet(".m {\\n  animation: float 2s ease-out infinite;\\n}\\n@keyframes float {\\n  50% {\\n    translate: 0 -21px;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: float 2s ease-out infinite;
}
@keyframes float {
  50% {
    translate: 0 -21px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `translate`', hi: 'Ye properties lagengi: `animation`, `translate`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.m\`**: animation \`pulse 0.8s ease-in-out infinite alternate\`
- \`@keyframes pulse\`: \`50%\` size times \`1.22\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Sab likho:

- **\`.m\`**: animation \`pulse 0.8s ease-in-out infinite alternate\`
- \`@keyframes pulse\`: \`50%\` size \`1.22\` guna
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #5fd3a2;
    color: #06231a;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Altitude</div>`, starter: '', test: 'return sheet(".m {\\n  animation: pulse 0.8s ease-in-out infinite alternate;\\n}\\n@keyframes pulse {\\n  50% {\\n    scale: 1.22;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: pulse 0.8s ease-in-out infinite alternate;
}
@keyframes pulse {
  50% {
    scale: 1.22;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `scale`', hi: 'Ye properties lagengi: `animation`, `scale`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.m\`**: animation \`slide 3s linear infinite\`
- \`@keyframes slide\`: \`from\` moved by \`-43px 0\`, opacity \`0\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Sab likho:

- **\`.m\`**: animation \`slide 3s linear infinite\`
- \`@keyframes slide\`: \`from\` \`-43px 0\` khiska, opacity \`0\`
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #c92a5f;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Studio Fern</div>`, starter: '', test: 'return sheet(".m {\\n  animation: slide 3s linear infinite;\\n}\\n@keyframes slide {\\n  from {\\n    translate: -43px 0;\\n    opacity: 0;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: slide 3s linear infinite;
}
@keyframes slide {
  from {
    translate: -43px 0;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `translate`, `opacity`', hi: 'Ye properties lagengi: `animation`, `translate`, `opacity`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.m\`**: animation \`blink 1.5s ease-out infinite alternate 0.7s\`
- \`@keyframes blink\`: \`50%\` opacity \`0.6\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Sab likho:

- **\`.m\`**: animation \`blink 1.5s ease-out infinite alternate 0.7s\`
- \`@keyframes blink\`: \`50%\` opacity \`0.6\`
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #d7261b;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Quiet Desk</div>`, starter: '', test: 'return sheet(".m {\\n  animation: blink 1.5s ease-out infinite alternate 0.7s;\\n}\\n@keyframes blink {\\n  50% {\\n    opacity: 0.6;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: blink 1.5s ease-out infinite alternate 0.7s;
}
@keyframes blink {
  50% {
    opacity: 0.6;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `opacity`', hi: 'Ye properties lagengi: `animation`, `opacity`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.m\`**: animation \`swing 1.2s ease-in-out infinite\`
- \`@keyframes swing\`: \`from\` turned by \`-18deg\`; \`to\` turned by \`18deg\`
- For people who do not like movement: **\`.m\`**: animation \`none\``, hi: `Sab likho:

- **\`.m\`**: animation \`swing 1.2s ease-in-out infinite\`
- \`@keyframes swing\`: \`from\` \`-18deg\` ghooma; \`to\` \`18deg\` ghooma
- Jinhe hilna pasand nahi: **\`.m\`**: animation \`none\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #0f7f69;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Hack the Drain</div>`, starter: '', test: 'return sheet(".m {\\n  animation: swing 1.2s ease-in-out infinite;\\n}\\n@keyframes swing {\\n  from {\\n    rotate: -18deg;\\n  }\\n  to {\\n    rotate: 18deg;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: swing 1.2s ease-in-out infinite;
}
@keyframes swing {
  from {
    rotate: -18deg;
  }
  to {
    rotate: 18deg;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'Properties: `animation`, `rotate`', hi: 'Ye properties lagengi: `animation`, `rotate`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.m\`, \`@keyframes float\`, \`@media (prefers-reduced-motion: reduce)\`

The numbers and colours, not in order: \`0 -26px\`, \`float 2s linear infinite alternate\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.m\`, \`@keyframes float\`, \`@media (prefers-reduced-motion: reduce)\`

Number aur rang, bina kram ke: \`0 -26px\`, \`float 2s linear infinite alternate\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #4a5f7d;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Meridian</div>`, starter: '', test: 'return sheet(".m {\\n  animation: float 2s linear infinite alternate;\\n}\\n@keyframes float {\\n  50% {\\n    translate: 0 -26px;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: float 2s linear infinite alternate;
}
@keyframes float {
  50% {
    translate: 0 -26px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'First step: **`.m`**: animation `float 2s linear infinite alternate`', hi: 'Pehla kadam: **`.m`**: animation `float 2s linear infinite alternate`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.m\`, \`@keyframes pulse\`, \`@media (prefers-reduced-motion: reduce)\`

The numbers and colours, not in order: \`1.27\`, \`pulse 0.8s ease-out infinite\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.m\`, \`@keyframes pulse\`, \`@media (prefers-reduced-motion: reduce)\`

Number aur rang, bina kram ke: \`1.27\`, \`pulse 0.8s ease-out infinite\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #b34a25;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Morning Box</div>`, starter: '', test: 'return sheet(".m {\\n  animation: pulse 0.8s ease-out infinite;\\n}\\n@keyframes pulse {\\n  50% {\\n    scale: 1.27;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: pulse 0.8s ease-out infinite;
}
@keyframes pulse {
  50% {
    scale: 1.27;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'First step: **`.m`**: animation `pulse 0.8s ease-out infinite`', hi: 'Pehla kadam: **`.m`**: animation `pulse 0.8s ease-out infinite`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.m\`, \`@keyframes slide\`, \`@media (prefers-reduced-motion: reduce)\`

The numbers and colours, not in order: \`-48px 0\`, \`0\`, \`slide 3s ease-in-out infinite alternate\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.m\`, \`@keyframes slide\`, \`@media (prefers-reduced-motion: reduce)\`

Number aur rang, bina kram ke: \`-48px 0\`, \`0\`, \`slide 3s ease-in-out infinite alternate\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #8a35a8;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">Maison Dusk</div>`, starter: '', test: 'return sheet(".m {\\n  animation: slide 3s ease-in-out infinite alternate;\\n}\\n@keyframes slide {\\n  from {\\n    translate: -48px 0;\\n    opacity: 0;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: slide 3s ease-in-out infinite alternate;
}
@keyframes slide {
  from {
    translate: -48px 0;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'First step: **`.m`**: animation `slide 3s ease-in-out infinite alternate`', hi: 'Pehla kadam: **`.m`**: animation `slide 3s ease-in-out infinite alternate`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.m\`, \`@keyframes blink\`, \`@media (prefers-reduced-motion: reduce)\`

The numbers and colours, not in order: \`0.6\`, \`blink 1.5s linear infinite 0.4s\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.m\`, \`@keyframes blink\`, \`@media (prefers-reduced-motion: reduce)\`

Number aur rang, bina kram ke: \`0.6\`, \`blink 1.5s linear infinite 0.4s\`` }, html: `<style data-cs>
@layer base {
  .m {
    width: fit-content;
    margin: 40px;
    padding: 20px 30px;
    border-radius: 16px;
    background: #0f7ea8;
    color: #ffffff;
    font: 800 20px system-ui, sans-serif;
  }
}
</style>
<div class="m">House Tidewater</div>`, starter: '', test: 'return sheet(".m {\\n  animation: blink 1.5s linear infinite 0.4s;\\n}\\n@keyframes blink {\\n  50% {\\n    opacity: 0.6;\\n  }\\n}\\n@media (prefers-reduced-motion: reduce) {\\n  .m {\\n    animation: none;\\n  }\\n}");', solution: `.m {
  animation: blink 1.5s linear infinite 0.4s;
}
@keyframes blink {
  50% {
    opacity: 0.6;
  }
}
@media (prefers-reduced-motion: reduce) {
  .m {
    animation: none;
  }
}`, hint: { en: 'First step: **`.m`**: animation `blink 1.5s linear infinite 0.4s`', hi: 'Pehla kadam: **`.m`**: animation `blink 1.5s linear infinite 0.4s`' } } },
  ],
};
