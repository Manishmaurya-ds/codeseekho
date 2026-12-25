export default {
  id: 'master-svg',
  title: { en: 'Master: Drawing with SVG', hi: 'Master: SVG se drawing' },
  blocks: [
    { en: `One skill, twenty times: **Drawing with SVG**. The things change, the skill stays. At the start you get a lot of help, at the end none.

**What you need to know**

The sheet is 100 by 100. \`<circle cx cy r>\`, \`<rect x y width height>\`, \`<line x1 y1 x2 y2 stroke>\`. What comes later lies on top.`, hi: `Ek skill, bees baar: **SVG se drawing**. Cheezein badalti hain, skill wahi rehti hai. Shuru mein bahut madad, ant mein koi nahi.

**Kya pata hona chahiye**

Sheet 100 × 100. \`<circle cx cy r>\`, \`<rect x y width height>\`, \`<line x1 y1 x2 y2 stroke>\`. Jo baad mein aata hai wo upar hota hai.` },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `<svg viewBox="0 0 100 100" width="260">
  <rect width="100" height="100" fill="#ffcf5c"/>
  <circle cx="50" cy="50" r="30" fill="#e2512f"/>
</svg>` },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Everything is there, only some places are empty: `___`. Read the whole code first. Replace every `___`.', hi: 'Sab kuch hai, bas kuch jagah khaali: `___`. Pehle poora code padho. Har `___` ko badlo.' },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Morning sun"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#cfefff\`
- a circle \`#ffb703\`: middle at \`50, 50\`, radius \`25\`
- a rectangle \`#5c7f2e\`: corner at \`0, 75\`, \`100\` wide, \`25\` high`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Morning sun"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#cfefff\`
- gola \`#ffb703\`: beech \`50, 50\`, radius \`25\`
- rect \`#5c7f2e\`: kona \`0, 75\`, \`100\` chauda, \`25\` ooncha` }, starter: `<svg ___="0 0 100 100" width="260" role="img" aria-label="Morning sun">
  <rect width="100" height="100" ___="#cfefff"/>
  <___ cx="50" cy="50" ___="25" fill="#ffb703"/>
  <rect x="0" y="75" width="100" height="25" fill="#5c7f2e"/>
</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Morning sun\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#cfefff\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"25\\"][fill=\\"#ffb703\\"]","svg rect[x=\\"0\\"][y=\\"75\\"][width=\\"100\\"][height=\\"25\\"][fill=\\"#5c7f2e\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Morning sun">
  <rect width="100" height="100" fill="#cfefff"/>
  <circle cx="50" cy="50" r="25" fill="#ffb703"/>
  <rect x="0" y="75" width="100" height="25" fill="#5c7f2e"/>
</svg>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Traffic light"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#1b2333\`
- a circle \`#e63946\`: middle at \`50, 22\`, radius \`13\`
- a circle \`#2a9d8f\`: middle at \`50, 78\`, radius \`13\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Traffic light"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#1b2333\`
- gola \`#e63946\`: beech \`50, 22\`, radius \`13\`
- gola \`#2a9d8f\`: beech \`50, 78\`, radius \`13\`` }, starter: `<svg ___="0 0 100 100" width="260" role="img" aria-label="Traffic light">
  <rect width="100" height="100" ___="#1b2333"/>
  <___ cx="50" cy="22" ___="13" fill="#e63946"/>
  <circle cx="50" cy="78" r="13" fill="#2a9d8f"/>
</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Traffic light\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#1b2333\\"]","svg circle[cx=\\"50\\"][cy=\\"22\\"][r=\\"13\\"][fill=\\"#e63946\\"]","svg circle[cx=\\"50\\"][cy=\\"78\\"][r=\\"13\\"][fill=\\"#2a9d8f\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Traffic light">
  <rect width="100" height="100" fill="#1b2333"/>
  <circle cx="50" cy="22" r="13" fill="#e63946"/>
  <circle cx="50" cy="78" r="13" fill="#2a9d8f"/>
</svg>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Fried egg"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#e2512f\`
- a circle \`#ffffff\`: middle at \`48, 52\`, radius \`38\`
- a circle \`#ffb703\`: middle at \`52, 48\`, radius \`15\``, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Fried egg"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#e2512f\`
- gola \`#ffffff\`: beech \`48, 52\`, radius \`38\`
- gola \`#ffb703\`: beech \`52, 48\`, radius \`15\`` }, starter: `<svg ___="0 0 100 100" width="260" role="img" aria-label="Fried egg">
  <rect width="100" height="100" ___="#e2512f"/>
  <___ cx="48" cy="52" ___="38" fill="#ffffff"/>
  <circle cx="52" cy="48" r="15" fill="#ffb703"/>
</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Fried egg\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#e2512f\\"]","svg circle[cx=\\"48\\"][cy=\\"52\\"][r=\\"38\\"][fill=\\"#ffffff\\"]","svg circle[cx=\\"52\\"][cy=\\"48\\"][r=\\"15\\"][fill=\\"#ffb703\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Fried egg">
  <rect width="100" height="100" fill="#e2512f"/>
  <circle cx="48" cy="52" r="38" fill="#ffffff"/>
  <circle cx="52" cy="48" r="15" fill="#ffb703"/>
</svg>` } },
    { exercise: { task: { en: `Fill the 4 gaps. When you are done, there is:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Small house"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#eaf3fd\`
- a rectangle \`#b5651d\`: corner at \`25, 45\`, \`50\` wide, \`45\` high
- a rectangle \`#3b2a20\`: corner at \`43, 62\`, \`14\` wide, \`28\` high`, hi: `4 khaali jagah bharo. Ho jaaye to page par:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Small house"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#eaf3fd\`
- rect \`#b5651d\`: kona \`25, 45\`, \`50\` chauda, \`45\` ooncha
- rect \`#3b2a20\`: kona \`43, 62\`, \`14\` chauda, \`28\` ooncha` }, starter: `<svg ___="0 0 100 100" width="260" role="img" aria-label="Small house">
  <rect width="100" height="100" ___="#eaf3fd"/>
  <___ x="25" y="45" width="50" ___="45" fill="#b5651d"/>
  <rect x="43" y="62" width="14" height="28" fill="#3b2a20"/>
</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Small house\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#eaf3fd\\"]","svg rect[x=\\"25\\"][y=\\"45\\"][width=\\"50\\"][height=\\"45\\"][fill=\\"#b5651d\\"]","svg rect[x=\\"43\\"][y=\\"62\\"][width=\\"14\\"][height=\\"28\\"][fill=\\"#3b2a20\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Small house">
  <rect width="100" height="100" fill="#eaf3fd"/>
  <rect x="25" y="45" width="50" height="45" fill="#b5651d"/>
  <rect x="43" y="62" width="14" height="28" fill="#3b2a20"/>
</svg>` } },
    { h: { en: 'Level 2: half is there', hi: 'Level 2: aadha hai' } },
    { en: 'One part is written, the other is missing. The finished page shows where you are going.', hi: 'Ek hissa likha hai, doosra nahi. Taiyaar page dikhata hai kahan jaana hai.' },
    { result: 4, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Night moon"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#12121d\`
- a circle \`#ffe9a8\`: middle at \`55, 45\`, radius \`28\`
- a circle \`#12121d\`: middle at \`67, 38\`, radius \`25\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Night moon"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#12121d\`
- gola \`#ffe9a8\`: beech \`55, 45\`, radius \`28\`
- gola \`#12121d\`: beech \`67, 38\`, radius \`25\`` }, starter: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Night moon">
  <rect width="100" height="100" fill="#12121d"/>

</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Night moon\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#12121d\\"]","svg circle[cx=\\"55\\"][cy=\\"45\\"][r=\\"28\\"][fill=\\"#ffe9a8\\"]","svg circle[cx=\\"67\\"][cy=\\"38\\"][r=\\"25\\"][fill=\\"#12121d\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Night moon">
  <rect width="100" height="100" fill="#12121d"/>
  <circle cx="55" cy="45" r="28" fill="#ffe9a8"/>
  <circle cx="67" cy="38" r="25" fill="#12121d"/>
</svg>` } },
    { result: 5, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Target"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#ffffff\`
- a circle \`#d02f66\`: middle at \`50, 50\`, radius \`44\`
- a circle \`#ffffff\`: middle at \`50, 50\`, radius \`26\`
- a circle \`#d02f66\`: middle at \`50, 50\`, radius \`10\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Target"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#ffffff\`
- gola \`#d02f66\`: beech \`50, 50\`, radius \`44\`
- gola \`#ffffff\`: beech \`50, 50\`, radius \`26\`
- gola \`#d02f66\`: beech \`50, 50\`, radius \`10\`` }, starter: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Target">
  <rect width="100" height="100" fill="#ffffff"/>

</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Target\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#ffffff\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"44\\"][fill=\\"#d02f66\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"26\\"][fill=\\"#ffffff\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"10\\"][fill=\\"#d02f66\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Target">
  <rect width="100" height="100" fill="#ffffff"/>
  <circle cx="50" cy="50" r="44" fill="#d02f66"/>
  <circle cx="50" cy="50" r="26" fill="#ffffff"/>
  <circle cx="50" cy="50" r="10" fill="#d02f66"/>
</svg>` } },
    { result: 6, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Battery"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#e9f7f1\`
- a rectangle \`#1e2a35\`: corner at \`15, 35\`, \`65\` wide, \`30\` high
- a rectangle \`#1e2a35\`: corner at \`80, 43\`, \`6\` wide, \`14\` high
- a rectangle \`#2f8f2f\`: corner at \`20, 40\`, \`40\` wide, \`20\` high`, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Battery"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#e9f7f1\`
- rect \`#1e2a35\`: kona \`15, 35\`, \`65\` chauda, \`30\` ooncha
- rect \`#1e2a35\`: kona \`80, 43\`, \`6\` chauda, \`14\` ooncha
- rect \`#2f8f2f\`: kona \`20, 40\`, \`40\` chauda, \`20\` ooncha` }, starter: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Battery">
  <rect width="100" height="100" fill="#e9f7f1"/>

</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Battery\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#e9f7f1\\"]","svg rect[x=\\"15\\"][y=\\"35\\"][width=\\"65\\"][height=\\"30\\"][fill=\\"#1e2a35\\"]","svg rect[x=\\"80\\"][y=\\"43\\"][width=\\"6\\"][height=\\"14\\"][fill=\\"#1e2a35\\"]","svg rect[x=\\"20\\"][y=\\"40\\"][width=\\"40\\"][height=\\"20\\"][fill=\\"#2f8f2f\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Battery">
  <rect width="100" height="100" fill="#e9f7f1"/>
  <rect x="15" y="35" width="65" height="30" fill="#1e2a35"/>
  <rect x="80" y="43" width="6" height="14" fill="#1e2a35"/>
  <rect x="20" y="40" width="40" height="20" fill="#2f8f2f"/>
</svg>` } },
    { result: 7, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `Write what is missing. At the end there is:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Snowman"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#4b79a1\`
- a circle \`#ffffff\`: middle at \`50, 70\`, radius \`24\`
- a circle \`#ffffff\`: middle at \`50, 32\`, radius \`16\``, hi: `Jo nahi hai wo likho. Ant mein page par:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Snowman"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#4b79a1\`
- gola \`#ffffff\`: beech \`50, 70\`, radius \`24\`
- gola \`#ffffff\`: beech \`50, 32\`, radius \`16\`` }, starter: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Snowman">
  <rect width="100" height="100" fill="#4b79a1"/>

</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Snowman\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#4b79a1\\"]","svg circle[cx=\\"50\\"][cy=\\"70\\"][r=\\"24\\"][fill=\\"#ffffff\\"]","svg circle[cx=\\"50\\"][cy=\\"32\\"][r=\\"16\\"][fill=\\"#ffffff\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Snowman">
  <rect width="100" height="100" fill="#4b79a1"/>
  <circle cx="50" cy="70" r="24" fill="#ffffff"/>
  <circle cx="50" cy="32" r="16" fill="#ffffff"/>
</svg>` } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Somebody was in a hurry. The code is wrong in a few places. Read it aloud, sign by sign.', hi: 'Koi jaldi mein tha. Code kuch jagah galat hai. Zor se padho, ek-ek nishaan.' },
    { result: 8, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Eye"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#ffe3d3\`
- a circle \`#ffffff\`: middle at \`50, 50\`, radius \`36\`
- a circle \`#1d6fd1\`: middle at \`50, 50\`, radius \`18\`
- a circle \`#111111\`: middle at \`50, 50\`, radius \`8\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Eye"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#ffe3d3\`
- gola \`#ffffff\`: beech \`50, 50\`, radius \`36\`
- gola \`#1d6fd1\`: beech \`50, 50\`, radius \`18\`
- gola \`#111111\`: beech \`50, 50\`, radius \`8\`` }, starter: `<svg viewBox="100 100" width="260" role="img" aria-label="Eye">
  <rect width="100" height="100" color="#ffe3d3"/>
  <circle x="50" cy="50" r="36" fill="#ffffff"/>
  <circle cx="50" cy="50" r="18" fill="#1d6fd1"/>
  <circle cx="50" cy="50" r="8" fill="#111111"/>
</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Eye\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#ffe3d3\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"36\\"][fill=\\"#ffffff\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"18\\"][fill=\\"#1d6fd1\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"8\\"][fill=\\"#111111\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Eye">
  <rect width="100" height="100" fill="#ffe3d3"/>
  <circle cx="50" cy="50" r="36" fill="#ffffff"/>
  <circle cx="50" cy="50" r="18" fill="#1d6fd1"/>
  <circle cx="50" cy="50" r="8" fill="#111111"/>
</svg>` } },
    { result: 9, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Bus"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#dff5d8\`
- a rectangle \`#ffb703\`: corner at \`10, 30\`, \`80\` wide, \`40\` high
- a circle \`#1e2a35\`: middle at \`28, 72\`, radius \`9\`
- a circle \`#1e2a35\`: middle at \`72, 72\`, radius \`9\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Bus"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#dff5d8\`
- rect \`#ffb703\`: kona \`10, 30\`, \`80\` chauda, \`40\` ooncha
- gola \`#1e2a35\`: beech \`28, 72\`, radius \`9\`
- gola \`#1e2a35\`: beech \`72, 72\`, radius \`9\`` }, starter: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Bus">
  <rectangle width="100" height="100" color="#dff5d8"/>
  <rect x="10" y="30" width="80" height="40" fill="#ffb703"/>
  <circle cx="28" cy="72" radius="9" fill="#1e2a35"/>
  <circle cx="72" cy="72" r="9" fill="#1e2a35"/>
</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Bus\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#dff5d8\\"]","svg rect[x=\\"10\\"][y=\\"30\\"][width=\\"80\\"][height=\\"40\\"][fill=\\"#ffb703\\"]","svg circle[cx=\\"28\\"][cy=\\"72\\"][r=\\"9\\"][fill=\\"#1e2a35\\"]","svg circle[cx=\\"72\\"][cy=\\"72\\"][r=\\"9\\"][fill=\\"#1e2a35\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Bus">
  <rect width="100" height="100" fill="#dff5d8"/>
  <rect x="10" y="30" width="80" height="40" fill="#ffb703"/>
  <circle cx="28" cy="72" r="9" fill="#1e2a35"/>
  <circle cx="72" cy="72" r="9" fill="#1e2a35"/>
</svg>` } },
    { result: 10, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Sunset at sea"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#ff7e5f\`
- a circle \`#fff3b0\`: middle at \`50, 60\`, radius \`22\`
- a rectangle \`#0f6fa8\`: corner at \`0, 62\`, \`100\` wide, \`38\` high`, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Sunset at sea"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#ff7e5f\`
- gola \`#fff3b0\`: beech \`50, 60\`, radius \`22\`
- rect \`#0f6fa8\`: kona \`0, 62\`, \`100\` chauda, \`38\` ooncha` }, starter: `<svg viewBox="100 100" width="260" role="img" aria-label="Sunset at sea">
  <rectangle width="100" height="100" fill="#ff7e5f"/>
  <circle x="50" cy="60" r="22" fill="#fff3b0"/>
  <rect x="0" y="62" width="100" height="38" fill="#0f6fa8"/>
</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Sunset at sea\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#ff7e5f\\"]","svg circle[cx=\\"50\\"][cy=\\"60\\"][r=\\"22\\"][fill=\\"#fff3b0\\"]","svg rect[x=\\"0\\"][y=\\"62\\"][width=\\"100\\"][height=\\"38\\"][fill=\\"#0f6fa8\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Sunset at sea">
  <rect width="100" height="100" fill="#ff7e5f"/>
  <circle cx="50" cy="60" r="22" fill="#fff3b0"/>
  <rect x="0" y="62" width="100" height="38" fill="#0f6fa8"/>
</svg>` } },
    { result: 11, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `There are 3 mistakes in this code. Find and repair them. It should be:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Record"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#f4effe\`
- a circle \`#111111\`: middle at \`50, 50\`, radius \`45\`
- a circle \`#e2512f\`: middle at \`50, 50\`, radius \`15\`
- a circle \`#f4effe\`: middle at \`50, 50\`, radius \`3\``, hi: `Is code mein 3 galtiyan hain. Dhoondho aur theek karo. Hona ye chahiye:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Record"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#f4effe\`
- gola \`#111111\`: beech \`50, 50\`, radius \`45\`
- gola \`#e2512f\`: beech \`50, 50\`, radius \`15\`
- gola \`#f4effe\`: beech \`50, 50\`, radius \`3\`` }, starter: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Record">
  <rect width="100" height="100" color="#f4effe"/>
  <circle x="50" cy="50" radius="45" fill="#111111"/>
  <circle cx="50" cy="50" r="15" fill="#e2512f"/>
  <circle cx="50" cy="50" r="3" fill="#f4effe"/>
</svg>`, test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Record\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#f4effe\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"45\\"][fill=\\"#111111\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"15\\"][fill=\\"#e2512f\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"3\\"][fill=\\"#f4effe\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Record">
  <rect width="100" height="100" fill="#f4effe"/>
  <circle cx="50" cy="50" r="45" fill="#111111"/>
  <circle cx="50" cy="50" r="15" fill="#e2512f"/>
  <circle cx="50" cy="50" r="3" fill="#f4effe"/>
</svg>` } },
    { h: { en: 'Level 4: an empty page', hi: 'Level 4: khaali page' } },
    { en: 'You know what it should look like. Now you write all of it. First the HTML, then the rest.', hi: 'Pata hai kaisa dikhna hai. Ab sab tum likho. Pehle HTML, phir baaki.' },
    { result: 12, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Flag with a stripe"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#1d6fd1\`
- a rectangle \`#ffffff\`: corner at \`0, 40\`, \`100\` wide, \`20\` high
- a circle \`#ffb703\`: middle at \`25, 50\`, radius \`8\``, hi: `Page khaali hai. Ye banao:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Flag with a stripe"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#1d6fd1\`
- rect \`#ffffff\`: kona \`0, 40\`, \`100\` chauda, \`20\` ooncha
- gola \`#ffb703\`: beech \`25, 50\`, radius \`8\`` }, starter: '', test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Flag with a stripe\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#1d6fd1\\"]","svg rect[x=\\"0\\"][y=\\"40\\"][width=\\"100\\"][height=\\"20\\"][fill=\\"#ffffff\\"]","svg circle[cx=\\"25\\"][cy=\\"50\\"][r=\\"8\\"][fill=\\"#ffb703\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Flag with a stripe">
  <rect width="100" height="100" fill="#1d6fd1"/>
  <rect x="0" y="40" width="100" height="20" fill="#ffffff"/>
  <circle cx="25" cy="50" r="8" fill="#ffb703"/>
</svg>` } },
    { result: 13, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Tree"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#fff7e0\`
- a rectangle \`#6b4423\`: corner at \`45, 55\`, \`10\` wide, \`35\` high
- a circle \`#2f8f2f\`: middle at \`50, 40\`, radius \`26\``, hi: `Page khaali hai. Ye banao:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Tree"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#fff7e0\`
- rect \`#6b4423\`: kona \`45, 55\`, \`10\` chauda, \`35\` ooncha
- gola \`#2f8f2f\`: beech \`50, 40\`, radius \`26\`` }, starter: '', test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Tree\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#fff7e0\\"]","svg rect[x=\\"45\\"][y=\\"55\\"][width=\\"10\\"][height=\\"35\\"][fill=\\"#6b4423\\"]","svg circle[cx=\\"50\\"][cy=\\"40\\"][r=\\"26\\"][fill=\\"#2f8f2f\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Tree">
  <rect width="100" height="100" fill="#fff7e0"/>
  <rect x="45" y="55" width="10" height="35" fill="#6b4423"/>
  <circle cx="50" cy="40" r="26" fill="#2f8f2f"/>
</svg>` } },
    { result: 14, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Camera"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#fdf6b2\`
- a rectangle \`#26331d\`: corner at \`12, 30\`, \`76\` wide, \`46\` high
- a circle \`#eceaf6\`: middle at \`50, 53\`, radius \`17\`
- a circle \`#26331d\`: middle at \`50, 53\`, radius \`9\``, hi: `Page khaali hai. Ye banao:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Camera"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#fdf6b2\`
- rect \`#26331d\`: kona \`12, 30\`, \`76\` chauda, \`46\` ooncha
- gola \`#eceaf6\`: beech \`50, 53\`, radius \`17\`
- gola \`#26331d\`: beech \`50, 53\`, radius \`9\`` }, starter: '', test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Camera\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#fdf6b2\\"]","svg rect[x=\\"12\\"][y=\\"30\\"][width=\\"76\\"][height=\\"46\\"][fill=\\"#26331d\\"]","svg circle[cx=\\"50\\"][cy=\\"53\\"][r=\\"17\\"][fill=\\"#eceaf6\\"]","svg circle[cx=\\"50\\"][cy=\\"53\\"][r=\\"9\\"][fill=\\"#26331d\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Camera">
  <rect width="100" height="100" fill="#fdf6b2"/>
  <rect x="12" y="30" width="76" height="46" fill="#26331d"/>
  <circle cx="50" cy="53" r="17" fill="#eceaf6"/>
  <circle cx="50" cy="53" r="9" fill="#26331d"/>
</svg>` } },
    { result: 15, text: { en: 'The next task: build exactly this.', hi: 'Agla task: bilkul yahi banao.' } },
    { exercise: { task: { en: `The page is empty. Build this:

- an \`svg\` with \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` and \`aria-label="Planet"\`
- the ground: a rectangle over the whole sheet (width and height \`100\`) in \`#2d132c\`
- a circle \`#ff9f5a\`: middle at \`50, 50\`, radius \`26\`
- a rectangle \`#ffe8f0\`: corner at \`8, 47\`, \`84\` wide, \`6\` high`, hi: `Page khaali hai. Ye banao:

- \`svg\`: \`viewBox="0 0 100 100"\`, width \`260\`, \`role="img"\` aur \`aria-label="Planet"\`
- zameen: poori sheet par rect (width aur height \`100\`), \`#2d132c\`
- gola \`#ff9f5a\`: beech \`50, 50\`, radius \`26\`
- rect \`#ffe8f0\`: kona \`8, 47\`, \`84\` chauda, \`6\` ooncha` }, starter: '', test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Planet\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#2d132c\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"26\\"][fill=\\"#ff9f5a\\"]","svg rect[x=\\"8\\"][y=\\"47\\"][width=\\"84\\"][height=\\"6\\"][fill=\\"#ffe8f0\\"]",["js:$('svg').children.length === 3","There should be 3 shapes.","3 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Planet">
  <rect width="100" height="100" fill="#2d132c"/>
  <circle cx="50" cy="50" r="26" fill="#ff9f5a"/>
  <rect x="8" y="47" width="84" height="6" fill="#ffe8f0"/>
</svg>` } },
    { h: { en: 'Level 5: an order', hi: 'Level 5: order' } },
    { en: 'No picture, no list, only a message from a customer. That is how it is in real life. Can you do these four without looking back? Then you have mastered this skill.', hi: 'Na picture, na list, bas customer ka message. Asli zindagi aisi hi hai. Ye chaaron bina peeche dekhe ho gaye? To ye skill tumhari.' },
    { exercise: { task: { en: '**Message (from Asha, who bakes bread):** Draw me a picture (`svg`, `viewBox="0 0 100 100"`, width `260`, role `img`, aria-label `Button`). The whole sheet (a rectangle, 100 by 100) is `#ffeff4`. On it, in this order: a circle `#7044e0`: middle at `50, 50`, radius `40`; a circle `#ffeff4`: middle at `40, 50`, radius `5`; a circle `#ffeff4`: middle at `60, 50`, radius `5`.', hi: '**Message (Asha, jo bread banati hai):** Drawing banao (`svg`, `viewBox="0 0 100 100"`, width `260`, role `img`, aria-label `Button`). Poori sheet (rect, 100 × 100) `#ffeff4`. Uspar isi order mein: gola `#7044e0`: beech `50, 50`, radius `40`; gola `#ffeff4`: beech `40, 50`, radius `5`; gola `#ffeff4`: beech `60, 50`, radius `5`.' }, starter: '', test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Button\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#ffeff4\\"]","svg circle[cx=\\"50\\"][cy=\\"50\\"][r=\\"40\\"][fill=\\"#7044e0\\"]","svg circle[cx=\\"40\\"][cy=\\"50\\"][r=\\"5\\"][fill=\\"#ffeff4\\"]","svg circle[cx=\\"60\\"][cy=\\"50\\"][r=\\"5\\"][fill=\\"#ffeff4\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Button">
  <rect width="100" height="100" fill="#ffeff4"/>
  <circle cx="50" cy="50" r="40" fill="#7044e0"/>
  <circle cx="40" cy="50" r="5" fill="#ffeff4"/>
  <circle cx="60" cy="50" r="5" fill="#ffeff4"/>
</svg>` } },
    { exercise: { task: { en: '**Message (from Mr Bose at the museum):** Draw me a picture (`svg`, `viewBox="0 0 100 100"`, width `260`, role `img`, aria-label `Lighthouse`). The whole sheet (a rectangle, 100 by 100) is `#102a43`. On it, in this order: a rectangle `#ffffff`: corner at `40, 30`, `20` wide, `60` high; a rectangle `#e63946`: corner at `40, 50`, `20` wide, `12` high; a circle `#ffcf5c`: middle at `50, 24`, radius `9`.', hi: '**Message (museum wale Mr Bose):** Drawing banao (`svg`, `viewBox="0 0 100 100"`, width `260`, role `img`, aria-label `Lighthouse`). Poori sheet (rect, 100 × 100) `#102a43`. Uspar isi order mein: rect `#ffffff`: kona `40, 30`, `20` chauda, `60` ooncha; rect `#e63946`: kona `40, 50`, `20` chauda, `12` ooncha; gola `#ffcf5c`: beech `50, 24`, radius `9`.' }, starter: '', test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Lighthouse\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#102a43\\"]","svg rect[x=\\"40\\"][y=\\"30\\"][width=\\"20\\"][height=\\"60\\"][fill=\\"#ffffff\\"]","svg rect[x=\\"40\\"][y=\\"50\\"][width=\\"20\\"][height=\\"12\\"][fill=\\"#e63946\\"]","svg circle[cx=\\"50\\"][cy=\\"24\\"][r=\\"9\\"][fill=\\"#ffcf5c\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Lighthouse">
  <rect width="100" height="100" fill="#102a43"/>
  <rect x="40" y="30" width="20" height="60" fill="#ffffff"/>
  <rect x="40" y="50" width="20" height="12" fill="#e63946"/>
  <circle cx="50" cy="24" r="9" fill="#ffcf5c"/>
</svg>` } },
    { exercise: { task: { en: '**Message (from Farida, football coach):** Draw me a picture (`svg`, `viewBox="0 0 100 100"`, width `260`, role `img`, aria-label `Cherry`). The whole sheet (a rectangle, 100 by 100) is `#e6fbff`. On it, in this order: a circle `#c1121f`: middle at `34, 68`, radius `17`; a circle `#c1121f`: middle at `66, 68`, radius `17`; a rectangle `#2f8f2f`: corner at `48, 15`, `4` wide, `48` high.', hi: '**Message (Farida, football coach):** Drawing banao (`svg`, `viewBox="0 0 100 100"`, width `260`, role `img`, aria-label `Cherry`). Poori sheet (rect, 100 × 100) `#e6fbff`. Uspar isi order mein: gola `#c1121f`: beech `34, 68`, radius `17`; gola `#c1121f`: beech `66, 68`, radius `17`; rect `#2f8f2f`: kona `48, 15`, `4` chauda, `48` ooncha.' }, starter: '', test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Cherry\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#e6fbff\\"]","svg circle[cx=\\"34\\"][cy=\\"68\\"][r=\\"17\\"][fill=\\"#c1121f\\"]","svg circle[cx=\\"66\\"][cy=\\"68\\"][r=\\"17\\"][fill=\\"#c1121f\\"]","svg rect[x=\\"48\\"][y=\\"15\\"][width=\\"4\\"][height=\\"48\\"][fill=\\"#2f8f2f\\"]",["js:$('svg').children.length === 4","There should be 4 shapes.","4 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Cherry">
  <rect width="100" height="100" fill="#e6fbff"/>
  <circle cx="34" cy="68" r="17" fill="#c1121f"/>
  <circle cx="66" cy="68" r="17" fill="#c1121f"/>
  <rect x="48" y="15" width="4" height="48" fill="#2f8f2f"/>
</svg>` } },
    { exercise: { task: { en: '**Message (from your little brother):** Draw me a picture (`svg`, `viewBox="0 0 100 100"`, width `260`, role `img`, aria-label `Robot`). The whole sheet (a rectangle, 100 by 100) is `#eef1f4`. On it, in this order: a rectangle `#3d617d`: corner at `25, 30`, `50` wide, `45` high; a circle `#5fe0c0`: middle at `40, 48`, radius `6`; a circle `#5fe0c0`: middle at `60, 48`, radius `6`; a rectangle `#3d617d`: corner at `47, 12`, `6` wide, `18` high.', hi: '**Message (Tumhara chhota bhai):** Drawing banao (`svg`, `viewBox="0 0 100 100"`, width `260`, role `img`, aria-label `Robot`). Poori sheet (rect, 100 × 100) `#eef1f4`. Uspar isi order mein: rect `#3d617d`: kona `25, 30`, `50` chauda, `45` ooncha; gola `#5fe0c0`: beech `40, 48`, radius `6`; gola `#5fe0c0`: beech `60, 48`, radius `6`; rect `#3d617d`: kona `47, 12`, `6` chauda, `18` ooncha.' }, starter: '', test: `return ck(["svg[viewBox=\\"0 0 100 100\\"][width=\\"260\\"][aria-label=\\"Robot\\"]","svg rect[width=\\"100\\"][height=\\"100\\"][fill=\\"#eef1f4\\"]","svg rect[x=\\"25\\"][y=\\"30\\"][width=\\"50\\"][height=\\"45\\"][fill=\\"#3d617d\\"]","svg circle[cx=\\"40\\"][cy=\\"48\\"][r=\\"6\\"][fill=\\"#5fe0c0\\"]","svg circle[cx=\\"60\\"][cy=\\"48\\"][r=\\"6\\"][fill=\\"#5fe0c0\\"]","svg rect[x=\\"47\\"][y=\\"12\\"][width=\\"6\\"][height=\\"18\\"][fill=\\"#3d617d\\"]",["js:$('svg').children.length === 5","There should be 5 shapes.","5 shapes hone chahiye."]]);`, solution: `<svg viewBox="0 0 100 100" width="260" role="img" aria-label="Robot">
  <rect width="100" height="100" fill="#eef1f4"/>
  <rect x="25" y="30" width="50" height="45" fill="#3d617d"/>
  <circle cx="40" cy="48" r="6" fill="#5fe0c0"/>
  <circle cx="60" cy="48" r="6" fill="#5fe0c0"/>
  <rect x="47" y="12" width="6" height="18" fill="#3d617d"/>
</svg>` } },
  ],
};
