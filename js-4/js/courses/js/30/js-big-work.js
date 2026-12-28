export default {
  id: 'js-big-work',
  title: { en: 'A network for work (like LinkedIn)', hi: 'Kaam ka network (LinkedIn jaisa)' },
  blocks: [
    { exercise: { task: { en: `Write the function \`degree\`. "2nd", "3rd": how far is somebody away? \`links\` = \`{ me: ['a'], a: ['me', 'b'] … }\`. Breadth-first search from \`from\` to \`to\`: number of steps; no way: \`-1\`.

- \`degree({ me: ['a', 'c'], a: ['me', 'b'], b: ['a', 'd'], c: ['me'], d: ['b'] }, 'me', 'd')\` → \`3\`
- \`degree({ me: ['a'], a: ['me'] }, 'me', 'x')\` → \`-1\``, hi: `Function \`degree\` likho. "2nd", "3rd": koi kitna door? \`links\` = \`{ me: ['a'], a: ['me', 'b'] … }\`. \`from\` se \`to\` tak breadth-first search: steps; raasta nahi: \`-1\`.

- \`degree({ me: ['a', 'c'], a: ['me', 'b'], b: ['a', 'd'], c: ['me'], d: ['b'] }, 'me', 'd')\` → \`3\`
- \`degree({ me: ['a'], a: ['me'] }, 'me', 'x')\` → \`-1\`` }, starter: `function degree(links, from, to) {
  
}`, solution: `function degree(links, from, to) {
  let ring = [from];
  const seen = new Set(ring);
  for (let d = 0; ring.length; d++) {
    if (ring.includes(to)) return d;
    ring = [...new Set(ring.flatMap((p) => links[p] ?? []))].filter(
      (p) => !seen.has(p),
    );
    for (const p of ring) seen.add(p);
  }
  return -1;
}`, test: `return jsx({"f":"degree","args":["{ me: ['a', 'c'], a: ['me', 'b'], b: ['a', 'd'], c: ['me'], d: ['b'] }, 'me', 'd'","{ me: ['a'], a: ['me'] }, 'me', 'x'","{ me: [] }, 'me', 'me'"]},["3","-1","0"]);` } },
    { exercise: { task: { en: `Write the function \`fitForJob\`. How well does a person fit? \`job\` = \`{ must: [], nice: [], years }\`, \`me\` = \`{ skills: [], years }\` (any case). 60 points for the share of \`must\`, 25 for the share of \`nice\` (empty list: all points), 15 for the years (\`me.years / job.years\`, at most 1; \`0\` years wanted: all). Rounded.

- \`fitForJob({ must: ['JS', 'CSS'], nice: ['SQL'], years: 2 }, { skills: ['js', 'css'], years: 1 })\` → \`68\`
- \`fitForJob({ must: ['Java'], nice: [], years: 0 }, { skills: [], years: 3 })\` → \`40\``, hi: `Function \`fitForJob\` likho. Insaan kitna fit? \`job\` = \`{ must: [], nice: [], years }\`, \`me\` = \`{ skills: [], years }\` (koi bhi case). \`must\` ke hisse par 60 points, \`nice\` par 25 (khaali list: poore), years par 15 (\`me.years / job.years\`, max 1; \`0\` years: poore). Round.

- \`fitForJob({ must: ['JS', 'CSS'], nice: ['SQL'], years: 2 }, { skills: ['js', 'css'], years: 1 })\` → \`68\`
- \`fitForJob({ must: ['Java'], nice: [], years: 0 }, { skills: [], years: 3 })\` → \`40\`` }, starter: `function fitForJob(job, me) {
  
}`, solution: `function fitForJob(job, me) {
  const mine = new Set(me.skills.map((s) => s.toLowerCase()));
  const share = (list) =>
    list.length
      ? list.filter((s) => mine.has(s.toLowerCase())).length / list.length
      : 1;
  return Math.round(
    60 * share(job.must) +
      25 * share(job.nice) +
      15 * (job.years ? Math.min(1, me.years / job.years) : 1),
  );
}`, test: `return jsx({"f":"fitForJob","args":["{ must: ['JS', 'CSS'], nice: ['SQL'], years: 2 }, { skills: ['js', 'css'], years: 1 }","{ must: ['Java'], nice: [], years: 0 }, { skills: [], years: 3 }","{ must: ['js'], nice: ['node', 'react'], years: 4 }, { skills: ['JS', 'React'], years: 9 }"]},["68","40","88"]);` } },
    { exercise: { task: { en: `Write the function \`profileTips\`. The profile meter: photo 20, headline 20, about (at least 40 signs) 20, 3 skills 20, one job 20. Give \`{ percent, next }\`: \`next\` is the first missing one of \`photo\`, \`headline\`, \`about\`, \`skills\`, \`jobs\`, or \`''\`.

- \`profileTips({ photo: 'a.jpg', headline: '', about: '', skills: ['a', 'b', 'c'], jobs: [] })\` → \`{ percent: 40, next: "headline" }\`
- \`profileTips({ photo: 'a', headline: 'Dev', about: 'x'.repeat(40), skills: ['a', 'b', 'c'], jobs: [1] })\` → \`{ percent: 100, next: "" }\``, hi: `Function \`profileTips\` likho. Profile meter: photo 20, headline 20, about (kam se kam 40 signs) 20, 3 skills 20, ek job 20. \`{ percent, next }\` do: \`next\` pehla missing: \`photo\`, \`headline\`, \`about\`, \`skills\`, \`jobs\`, ya \`''\`.

- \`profileTips({ photo: 'a.jpg', headline: '', about: '', skills: ['a', 'b', 'c'], jobs: [] })\` → \`{ percent: 40, next: "headline" }\`
- \`profileTips({ photo: 'a', headline: 'Dev', about: 'x'.repeat(40), skills: ['a', 'b', 'c'], jobs: [1] })\` → \`{ percent: 100, next: "" }\`` }, starter: `function profileTips(p) {
  
}`, solution: `function profileTips(p) {
  const ok = {
    photo: Boolean(p.photo),
    headline: Boolean(p.headline),
    about: (p.about ?? '').length >= 40,
    skills: (p.skills ?? []).length >= 3,
    jobs: (p.jobs ?? []).length > 0,
  };
  const list = Object.keys(ok);
  return {
    percent: list.filter((k) => ok[k]).length * 20,
    next: list.find((k) => !ok[k]) ?? '',
  };
}`, test: `return jsx({"f":"profileTips","args":["{ photo: 'a.jpg', headline: '', about: '', skills: ['a', 'b', 'c'], jobs: [] }","{ photo: 'a', headline: 'Dev', about: 'x'.repeat(40), skills: ['a', 'b', 'c'], jobs: [1] }","{}"]},[["{ percent: 40, next: \\"headline\\" }","{ next: \\"headline\\", percent: 40 }"],["{ percent: 100, next: \\"\\" }","{ next: \\"\\", percent: 100 }"],["{ percent: 0, next: \\"photo\\" }","{ next: \\"photo\\", percent: 0 }"]]);` } },
    { exercise: { task: { en: `Write the function \`workTime\`. Text for a job in a CV: \`(from, to)\` as \`'2023-04'\`, \`to\` may be \`null\` = today is \`'2026-12'\`; both months count: \`1 yr 3 mos\`, \`2 yrs\`, \`5 mos\`, \`1 mo\`.

- \`workTime('2023-04', '2024-06')\` → \`"1 yr 3 mos"\`
- \`workTime('2024-01', '2025-12')\` → \`"2 yrs"\``, hi: `Function \`workTime\` likho. CV mein job ka text: \`(from, to)\` \`'2023-04'\` jaisa, \`to\` \`null\` = aaj \`'2026-12'\`; dono mahine ginte hain: \`1 yr 3 mos\`, \`2 yrs\`, \`5 mos\`, \`1 mo\`.

- \`workTime('2023-04', '2024-06')\` → \`"1 yr 3 mos"\`
- \`workTime('2024-01', '2025-12')\` → \`"2 yrs"\`` }, starter: `function workTime(from, to) {
  
}`, solution: `function workTime(from, to) {
  const months = (t) => {
    const [y, m] = t.split('-').map(Number);
    return y * 12 + m;
  };
  const n = months(to ?? '2026-12') - months(from) + 1;
  const y = Math.floor(n / 12);
  const m = n % 12;
  return [
    y && \`\${y} yr\${y > 1 ? 's' : ''}\`,
    m && \`\${m} mo\${m > 1 ? 's' : ''}\`,
  ]
    .filter(Boolean)
    .join(' ');
}`, test: `return jsx({"f":"workTime","args":["'2023-04', '2024-06'","'2024-01', '2025-12'","'2026-12', null","'2026-08', null"]},["\\"1 yr 3 mos\\"","\\"2 yrs\\"","\\"1 mo\\"","\\"5 mos\\""]);` } },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** The meter: width of `.meter i` from `me.percent`, `#tip` says `60 %: add jobs next`.', hi: '**Step 1.** Meter: `.meter i` ki width `me.percent` se, `#tip` `60 %: add jobs next`.' }, html: `<style data-cs>
@layer base {
  html { background: #f2efe9; } body { max-width: 440px; margin: auto; padding: 14px; color: #22302b; font-family: 'Segoe UI', system-ui, sans-serif; }
  #me { padding: 90px 18px 18px; border-radius: 18px; background: linear-gradient(#0000 64px, white 0), url(photos/workspace.jpg) top / 100% 90px no-repeat, white; } h2 { margin: 0; } #me p { margin: 4px 0 14px; color: #5f6f69; } .meter { height: 9px; border-radius: 9px; background: #e6e2da; overflow: hidden; } .meter i { display: block; height: 100%; width: 0; background: #1d7a5f; transition: width .4s; } #tip { color: #1d7a5f; }
  h3 { margin: 22px 0 10px; font-size: 17px; } #people { display: flex; gap: 10px; overflow-x: auto; } #people article { flex: 0 0 140px; padding: 14px; border-radius: 16px; background: white; text-align: center; } #people b { display: block; } #people small { display: block; min-height: 34px; color: #5f6f69; } button { padding: 9px 16px; border: 1.5px solid #1d7a5f; border-radius: 99px; background: none; color: #1d7a5f; font: inherit; font-weight: 600; } button:disabled { border-color: #cfc9bd; color: #8a8678; }
  #jobs article { display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 14px 16px; margin-bottom: 9px; border-radius: 14px; background: white; } #jobs b { display: block; } #jobs strong { color: #1d7a5f; font-size: 21px; } .easy { display: block; margin-bottom: 10px; }
}
</style>
<section id="me"><h2>Mia Sharma</h2><p>Learns JavaScript in Pune</p><div class="meter"><i></i></div><small id="tip"></small></section>
<h3>People for you</h3>
<div id="people"></div>
<h3>Jobs</h3>
<label class="easy"><input type="checkbox" id="good"> Only good matches</label>
<div id="jobs"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const me = { skills: ['js', 'css', 'html'], percent: 60, next: 'jobs' };
const people = [
  { name: 'Dev', text: 'Designer', state: 'none' },
  { name: 'Asha', text: 'Wants to connect', state: 'asked me' },
  { name: 'Ravi', text: 'Writes Python', state: 'none' },
];
const jobs = [
  {
    title: 'Junior web developer',
    firm: 'Pixel & Co',
    skills: ['js', 'css'],
  },
  {
    title: 'Data analyst',
    firm: 'Numbers Ltd',
    skills: ['sql', 'python', 'js'],
  },
  {
    title: 'Frontend intern',
    firm: 'Tea Labs',
    skills: ['html', 'css', 'js'],
  },
];

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const me = { skills: ['js', 'css', 'html'], percent: 60, next: 'jobs' };
const people = [
  { name: 'Dev', text: 'Designer', state: 'none' },
  { name: 'Asha', text: 'Wants to connect', state: 'asked me' },
  { name: 'Ravi', text: 'Writes Python', state: 'none' },
];
const jobs = [
  {
    title: 'Junior web developer',
    firm: 'Pixel & Co',
    skills: ['js', 'css'],
  },
  {
    title: 'Data analyst',
    firm: 'Numbers Ltd',
    skills: ['sql', 'python', 'js'],
  },
  {
    title: 'Frontend intern',
    firm: 'Tea Labs',
    skills: ['html', 'css', 'js'],
  },
];

$('.meter i').style.width = \`\${me.percent}%\`;
$('#tip').textContent = \`\${me.percent} %: add \${me.next} next\`;`, test: `return jsx({"do":[["x","[document.querySelector('.meter i').style.width, see('#tip')]"]]},["[\\"60%\\", \\"60 %: add jobs next\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `#people`: `<article><b>Dev</b><small>Designer</small><button>Connect</button></article>`. The states of a request: `none` → button `Connect` → `sent` (button `Pending`, `disabled`); `asked me` → button `Accept` → `friends` (button `Message`). Draw anew after each click.', hi: '**Step 2.** `#people`: `<article><b>Dev</b><small>Designer</small><button>Connect</button></article>`. Request ke states: `none` → button `Connect` → `sent` (button `Pending`, `disabled`); `asked me` → button `Accept` → `friends` (button `Message`). Har click ke baad dobara draw.' }, html: `<style data-cs>
@layer base {
  html { background: #f2efe9; } body { max-width: 440px; margin: auto; padding: 14px; color: #22302b; font-family: 'Segoe UI', system-ui, sans-serif; }
  #me { padding: 90px 18px 18px; border-radius: 18px; background: linear-gradient(#0000 64px, white 0), url(photos/workspace.jpg) top / 100% 90px no-repeat, white; } h2 { margin: 0; } #me p { margin: 4px 0 14px; color: #5f6f69; } .meter { height: 9px; border-radius: 9px; background: #e6e2da; overflow: hidden; } .meter i { display: block; height: 100%; width: 0; background: #1d7a5f; transition: width .4s; } #tip { color: #1d7a5f; }
  h3 { margin: 22px 0 10px; font-size: 17px; } #people { display: flex; gap: 10px; overflow-x: auto; } #people article { flex: 0 0 140px; padding: 14px; border-radius: 16px; background: white; text-align: center; } #people b { display: block; } #people small { display: block; min-height: 34px; color: #5f6f69; } button { padding: 9px 16px; border: 1.5px solid #1d7a5f; border-radius: 99px; background: none; color: #1d7a5f; font: inherit; font-weight: 600; } button:disabled { border-color: #cfc9bd; color: #8a8678; }
  #jobs article { display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 14px 16px; margin-bottom: 9px; border-radius: 14px; background: white; } #jobs b { display: block; } #jobs strong { color: #1d7a5f; font-size: 21px; } .easy { display: block; margin-bottom: 10px; }
}
</style>
<section id="me"><h2>Mia Sharma</h2><p>Learns JavaScript in Pune</p><div class="meter"><i></i></div><small id="tip"></small></section>
<h3>People for you</h3>
<div id="people"></div>
<h3>Jobs</h3>
<label class="easy"><input type="checkbox" id="good"> Only good matches</label>
<div id="jobs"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const me = { skills: ['js', 'css', 'html'], percent: 60, next: 'jobs' };
const people = [
  { name: 'Dev', text: 'Designer', state: 'none' },
  { name: 'Asha', text: 'Wants to connect', state: 'asked me' },
  { name: 'Ravi', text: 'Writes Python', state: 'none' },
];
const jobs = [
  {
    title: 'Junior web developer',
    firm: 'Pixel & Co',
    skills: ['js', 'css'],
  },
  {
    title: 'Data analyst',
    firm: 'Numbers Ltd',
    skills: ['sql', 'python', 'js'],
  },
  {
    title: 'Frontend intern',
    firm: 'Tea Labs',
    skills: ['html', 'css', 'js'],
  },
];

$('.meter i').style.width = \`\${me.percent}%\`;
$('#tip').textContent = \`\${me.percent} %: add \${me.next} next\`;

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const me = { skills: ['js', 'css', 'html'], percent: 60, next: 'jobs' };
const people = [
  { name: 'Dev', text: 'Designer', state: 'none' },
  { name: 'Asha', text: 'Wants to connect', state: 'asked me' },
  { name: 'Ravi', text: 'Writes Python', state: 'none' },
];
const jobs = [
  {
    title: 'Junior web developer',
    firm: 'Pixel & Co',
    skills: ['js', 'css'],
  },
  {
    title: 'Data analyst',
    firm: 'Numbers Ltd',
    skills: ['sql', 'python', 'js'],
  },
  {
    title: 'Frontend intern',
    firm: 'Tea Labs',
    skills: ['html', 'css', 'js'],
  },
];

$('.meter i').style.width = \`\${me.percent}%\`;
$('#tip').textContent = \`\${me.percent} %: add \${me.next} next\`;

const LABEL = {
  none: 'Connect',
  sent: 'Pending',
  'asked me': 'Accept',
  friends: 'Message',
};
const NEXT = { none: 'sent', 'asked me': 'friends' };
function showPeople() {
  $('#people').innerHTML = people
    .map(
      (p) =>
        \`<article><b>\${p.name}</b><small>\${p.text}</small><button \${p.state === 'sent' ? 'disabled' : ''}>\${LABEL[p.state]}</button></article>\`,
    )
    .join('');
}
$('#people').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const p =
    people[
      [...$('#people').children].indexOf(event.target.closest('article'))
    ];
  p.state = NEXT[p.state] ?? p.state;
  showPeople();
});
showPeople();`, test: `return jsx({"do":[["see","#people button"],["click","#people article:nth-child(1) button"],["click","#people article:nth-child(2) button"],["click","#people article:nth-child(2) button"],["x","[see('#people button'), document.querySelectorAll('#people button:disabled').length]"]]},["[\\"Connect\\", \\"Accept\\", \\"Connect\\"]","[[\\"Pending\\", \\"Message\\", \\"Connect\\"], 1]"]);` } },
    { exercise: { task: { en: '**Step 3.** `#jobs`: `<article><div><b>title</b><span>firm</span></div><strong>67%</strong></article>`, best match first (share of the skills that I have, rounded). `#good` hides everything below 70 %.', hi: '**Step 3.** `#jobs`: `<article><div><b>title</b><span>firm</span></div><strong>67%</strong></article>`, sabse achha match pehle (mere paas wali skills ka hissa, round). `#good` 70 % se neeche sab chhupaye.' }, html: `<style data-cs>
@layer base {
  html { background: #f2efe9; } body { max-width: 440px; margin: auto; padding: 14px; color: #22302b; font-family: 'Segoe UI', system-ui, sans-serif; }
  #me { padding: 90px 18px 18px; border-radius: 18px; background: linear-gradient(#0000 64px, white 0), url(photos/workspace.jpg) top / 100% 90px no-repeat, white; } h2 { margin: 0; } #me p { margin: 4px 0 14px; color: #5f6f69; } .meter { height: 9px; border-radius: 9px; background: #e6e2da; overflow: hidden; } .meter i { display: block; height: 100%; width: 0; background: #1d7a5f; transition: width .4s; } #tip { color: #1d7a5f; }
  h3 { margin: 22px 0 10px; font-size: 17px; } #people { display: flex; gap: 10px; overflow-x: auto; } #people article { flex: 0 0 140px; padding: 14px; border-radius: 16px; background: white; text-align: center; } #people b { display: block; } #people small { display: block; min-height: 34px; color: #5f6f69; } button { padding: 9px 16px; border: 1.5px solid #1d7a5f; border-radius: 99px; background: none; color: #1d7a5f; font: inherit; font-weight: 600; } button:disabled { border-color: #cfc9bd; color: #8a8678; }
  #jobs article { display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 14px 16px; margin-bottom: 9px; border-radius: 14px; background: white; } #jobs b { display: block; } #jobs strong { color: #1d7a5f; font-size: 21px; } .easy { display: block; margin-bottom: 10px; }
}
</style>
<section id="me"><h2>Mia Sharma</h2><p>Learns JavaScript in Pune</p><div class="meter"><i></i></div><small id="tip"></small></section>
<h3>People for you</h3>
<div id="people"></div>
<h3>Jobs</h3>
<label class="easy"><input type="checkbox" id="good"> Only good matches</label>
<div id="jobs"></div>`, starter: `const $ = (selector) => document.querySelector(selector);
const me = { skills: ['js', 'css', 'html'], percent: 60, next: 'jobs' };
const people = [
  { name: 'Dev', text: 'Designer', state: 'none' },
  { name: 'Asha', text: 'Wants to connect', state: 'asked me' },
  { name: 'Ravi', text: 'Writes Python', state: 'none' },
];
const jobs = [
  {
    title: 'Junior web developer',
    firm: 'Pixel & Co',
    skills: ['js', 'css'],
  },
  {
    title: 'Data analyst',
    firm: 'Numbers Ltd',
    skills: ['sql', 'python', 'js'],
  },
  {
    title: 'Frontend intern',
    firm: 'Tea Labs',
    skills: ['html', 'css', 'js'],
  },
];

$('.meter i').style.width = \`\${me.percent}%\`;
$('#tip').textContent = \`\${me.percent} %: add \${me.next} next\`;

const LABEL = {
  none: 'Connect',
  sent: 'Pending',
  'asked me': 'Accept',
  friends: 'Message',
};
const NEXT = { none: 'sent', 'asked me': 'friends' };
function showPeople() {
  $('#people').innerHTML = people
    .map(
      (p) =>
        \`<article><b>\${p.name}</b><small>\${p.text}</small><button \${p.state === 'sent' ? 'disabled' : ''}>\${LABEL[p.state]}</button></article>\`,
    )
    .join('');
}
$('#people').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const p =
    people[
      [...$('#people').children].indexOf(event.target.closest('article'))
    ];
  p.state = NEXT[p.state] ?? p.state;
  showPeople();
});
showPeople();

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const me = { skills: ['js', 'css', 'html'], percent: 60, next: 'jobs' };
const people = [
  { name: 'Dev', text: 'Designer', state: 'none' },
  { name: 'Asha', text: 'Wants to connect', state: 'asked me' },
  { name: 'Ravi', text: 'Writes Python', state: 'none' },
];
const jobs = [
  {
    title: 'Junior web developer',
    firm: 'Pixel & Co',
    skills: ['js', 'css'],
  },
  {
    title: 'Data analyst',
    firm: 'Numbers Ltd',
    skills: ['sql', 'python', 'js'],
  },
  {
    title: 'Frontend intern',
    firm: 'Tea Labs',
    skills: ['html', 'css', 'js'],
  },
];

$('.meter i').style.width = \`\${me.percent}%\`;
$('#tip').textContent = \`\${me.percent} %: add \${me.next} next\`;

const LABEL = {
  none: 'Connect',
  sent: 'Pending',
  'asked me': 'Accept',
  friends: 'Message',
};
const NEXT = { none: 'sent', 'asked me': 'friends' };
function showPeople() {
  $('#people').innerHTML = people
    .map(
      (p) =>
        \`<article><b>\${p.name}</b><small>\${p.text}</small><button \${p.state === 'sent' ? 'disabled' : ''}>\${LABEL[p.state]}</button></article>\`,
    )
    .join('');
}
$('#people').addEventListener('click', (event) => {
  if (!event.target.matches('button')) return;
  const p =
    people[
      [...$('#people').children].indexOf(event.target.closest('article'))
    ];
  p.state = NEXT[p.state] ?? p.state;
  showPeople();
});
showPeople();

function showJobs() {
  const list = jobs
    .map((j) => ({
      ...j,
      match: Math.round(
        (j.skills.filter((s) => me.skills.includes(s)).length /
          j.skills.length) *
          100,
      ),
    }))
    .filter((j) => !$('#good').checked || j.match >= 70)
    .sort((a, b) => b.match - a.match);
  $('#jobs').innerHTML = list
    .map(
      (j) =>
        \`<article><div><b>\${j.title}</b><span>\${j.firm.replace('&', '&amp;')}</span></div><strong>\${j.match}%</strong></article>\`,
    )
    .join('');
}
$('#good').addEventListener('change', showJobs);
showJobs();`, test: `return jsx({"do":[["x","[see('#jobs b'), see('#jobs strong'), see('#jobs span')]"],["click","#good"],["see","#jobs b"]]},["[[\\"Junior web developer\\", \\"Frontend intern\\", \\"Data analyst\\"], [\\"100%\\", \\"100%\\", \\"33%\\"], [\\"Pixel & Co\\", \\"Tea Labs\\", \\"Numbers Ltd\\"]]","[\\"Junior web developer\\", \\"Frontend intern\\"]"]);` } },
    { quiz: [{ q: { en: 'A request is `none → sent → friends`. What is such a list of states and allowed steps called?', hi: 'Request `none → sent → friends` hai. States aur allowed steps ki aisi list ko kya kehte hain?' }, options: [{ en: 'A state machine', hi: 'State machine' }, { en: 'A stack', hi: 'Stack' }, { en: 'A promise', hi: 'Promise' }], answer: 0, why: { en: 'Write down the states first; then the page cannot get into a state that nobody thought of.', hi: 'Pehle states likho; phir page aisi haalat mein nahi jaata jo kisi ne sochi nahi.' } }] },
  ],
};
