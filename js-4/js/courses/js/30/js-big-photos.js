export default {
  id: 'js-big-photos',
  title: { en: 'A photo network (like Instagram)', hi: 'Photo network (Instagram jaisa)' },
  blocks: [
    { en: '**What the user can do**: scroll through photos, like with a double tap, look at stories, comment, follow. The difficult part is behind it: who sees which photo first? You build both.', hi: '**User kya kar sakta hai**: photos scroll, double tap se like, stories dekhna, comment, follow. Mushkil hissa peeche: kaun kaunsi photo pehle dekhe? Dono banaoge.' },
    { result: 6 },
    { exercise: { task: { en: '**Step 1.** **Numbers.** `short(n)`: up to 999 as it is, then `1.2K`, `15.8K`, `2.1M`: one digit, rounded **down**, no `.0` (`2K`).', hi: '**Step 1.** **Numbers.** `short(n)`: 999 tak waisa hi, phir `1.2K`, `15.8K`, `2.1M`: ek digit, **neeche** round, `.0` nahi (`2K`).' }, html: `<style data-cs>
@layer base {
  html { background: #fbfaf8; }
  body { max-width: 430px; margin: auto; color: #1d1b22; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; } header b { font: 700 27px Georgia, serif; letter-spacing: -.5px; } #add { width: 36px; height: 36px; border: 2px solid; border-radius: 11px; background: none; font-size: 20px; line-height: 1; }
  #stories { display: flex; gap: 14px; padding: 6px 16px 14px; overflow-x: auto; } #stories button { flex: none; width: 66px; padding: 0; border: 0; background: none; font-size: 12px; } #stories img { width: 58px; height: 58px; padding: 3px; border: 3px solid #0d9488; border-radius: 24px; object-fit: cover; } #stories .seen img { border-color: #d9d5cf; }
  .post { margin-bottom: 20px; background: white; } .post h3 { margin: 0; padding: 12px 16px; font-size: 15px; } .pic { position: relative; } .pic img { display: block; width: 100%; height: 330px; object-fit: cover; } .pic .pop { position: absolute; inset: 0; display: grid; place-items: center; color: white; font-size: 110px; text-shadow: 0 6px 30px #0008; animation: pop .7s forwards; pointer-events: none; } @keyframes pop { 0% { opacity: 0; scale: .4; } 30% { opacity: 1; scale: 1.1; } 100% { opacity: 0; scale: 1; } }
  .acts { display: flex; gap: 14px; padding: 10px 14px 0; } .acts button { padding: 4px; border: 0; background: none; font-size: 24px; line-height: 1; } .acts [aria-pressed="true"] { color: #e11d48; } .post p { margin: 6px 16px; font-size: 15px; line-height: 1.45; } .post a { color: #0d9488; text-decoration: none; } .post form { display: flex; margin: 8px 16px 0; padding-bottom: 14px; } .post input { flex: 1; min-width: 0; border: 0; border-bottom: 1px solid #ddd8d0; background: none; font: inherit; padding: 8px 0; } .post form button { border: 0; background: none; color: #0d9488; font-weight: 700; }
  dialog { width: min(330px, 86vw); padding: 0; border: 0; border-radius: 20px; overflow: hidden; background: black; color: white; } dialog::backdrop { background: #000c; } #shot { display: block; width: 100%; height: 430px; object-fit: cover; } #line { position: absolute; top: 8px; left: 10px; right: 10px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, white var(--p, 0%), #fff5 0); } #who { position: absolute; top: 18px; left: 14px; }
  #end { height: 30px; }
}
</style>
<header><b>jhalak</b><button id="add">+</button></header>
<div id="stories"></div>
<main id="feed"></main>
<div id="end"></div>
<dialog id="story"><i id="line"></i><b id="who"></b><img id="shot" alt=""></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

// Step 1: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}`, test: 'return jsx({"do":[["x","[999, 1000, 1299, 15800, 999999, 2100000].map(short)"]]},["[\\"999\\", \\"1K\\", \\"1.2K\\", \\"15.8K\\", \\"999.9K\\", \\"2.1M\\"]"]);' } },
    { exercise: { task: { en: '**Step 2.** **Text with links.** `rich(text)` first makes the text safe (`&`, `<`, `>`), then `#word` and `@name` become `<a href="#tag/word">#word</a>` and `<a href="#user/name">@name</a>`.', hi: '**Step 2.** **Links wala text.** `rich(text)` pehle text safe kare (`&`, `<`, `>`), phir `#word` aur `@name` ko `<a href="#tag/word">#word</a>` aur `<a href="#user/name">@name</a>`.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfaf8; }
  body { max-width: 430px; margin: auto; color: #1d1b22; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; } header b { font: 700 27px Georgia, serif; letter-spacing: -.5px; } #add { width: 36px; height: 36px; border: 2px solid; border-radius: 11px; background: none; font-size: 20px; line-height: 1; }
  #stories { display: flex; gap: 14px; padding: 6px 16px 14px; overflow-x: auto; } #stories button { flex: none; width: 66px; padding: 0; border: 0; background: none; font-size: 12px; } #stories img { width: 58px; height: 58px; padding: 3px; border: 3px solid #0d9488; border-radius: 24px; object-fit: cover; } #stories .seen img { border-color: #d9d5cf; }
  .post { margin-bottom: 20px; background: white; } .post h3 { margin: 0; padding: 12px 16px; font-size: 15px; } .pic { position: relative; } .pic img { display: block; width: 100%; height: 330px; object-fit: cover; } .pic .pop { position: absolute; inset: 0; display: grid; place-items: center; color: white; font-size: 110px; text-shadow: 0 6px 30px #0008; animation: pop .7s forwards; pointer-events: none; } @keyframes pop { 0% { opacity: 0; scale: .4; } 30% { opacity: 1; scale: 1.1; } 100% { opacity: 0; scale: 1; } }
  .acts { display: flex; gap: 14px; padding: 10px 14px 0; } .acts button { padding: 4px; border: 0; background: none; font-size: 24px; line-height: 1; } .acts [aria-pressed="true"] { color: #e11d48; } .post p { margin: 6px 16px; font-size: 15px; line-height: 1.45; } .post a { color: #0d9488; text-decoration: none; } .post form { display: flex; margin: 8px 16px 0; padding-bottom: 14px; } .post input { flex: 1; min-width: 0; border: 0; border-bottom: 1px solid #ddd8d0; background: none; font: inherit; padding: 8px 0; } .post form button { border: 0; background: none; color: #0d9488; font-weight: 700; }
  dialog { width: min(330px, 86vw); padding: 0; border: 0; border-radius: 20px; overflow: hidden; background: black; color: white; } dialog::backdrop { background: #000c; } #shot { display: block; width: 100%; height: 430px; object-fit: cover; } #line { position: absolute; top: 8px; left: 10px; right: 10px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, white var(--p, 0%), #fff5 0); } #who { position: absolute; top: 18px; left: 14px; }
  #end { height: 30px; }
}
</style>
<header><b>jhalak</b><button id="add">+</button></header>
<div id="stories"></div>
<main id="feed"></main>
<div id="end"></div>
<dialog id="story"><i id="line"></i><b id="who"></b><img id="shot" alt=""></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

// Step 2: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}`, test: `return jsx({"do":[["x","[rich('Hi @dev #goa'), rich('<b>no</b> & yes')]"]]},["[\\"Hi <a href=\\\\\\"#user/dev\\\\\\">@dev</a> <a href=\\\\\\"#tag/goa\\\\\\">#goa</a>\\", \\"&lt;b&gt;no&lt;/b&gt; &amp; yes\\"]"]);` } },
    { exercise: { task: { en: '**Step 3.** **The feed.** `post(p)` returns an element `<article class="post" data-id>` with `h3` (name), `<div class="pic"><img src="photos/….jpg" alt="Photo by asha"></div>`, `<div class="acts"><button class="like" aria-pressed="false">♡</button></div>`, `<p class="n">1.2K likes</p>` (1: `1 like`) and `<p class="text">` with the bold name and `rich(text)`. `more()` appends the next 3 posts to `#feed`. Call it once.', hi: '**Step 3.** **Feed.** `post(p)` element `<article class="post" data-id>` de: `h3` (naam), `<div class="pic"><img src="photos/….jpg" alt="Photo by asha"></div>`, `<div class="acts"><button class="like" aria-pressed="false">♡</button></div>`, `<p class="n">1.2K likes</p>` (1: `1 like`), `<p class="text">` bold naam aur `rich(text)` ke saath. `more()` agle 3 posts `#feed` mein jode. Ek baar call.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfaf8; }
  body { max-width: 430px; margin: auto; color: #1d1b22; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; } header b { font: 700 27px Georgia, serif; letter-spacing: -.5px; } #add { width: 36px; height: 36px; border: 2px solid; border-radius: 11px; background: none; font-size: 20px; line-height: 1; }
  #stories { display: flex; gap: 14px; padding: 6px 16px 14px; overflow-x: auto; } #stories button { flex: none; width: 66px; padding: 0; border: 0; background: none; font-size: 12px; } #stories img { width: 58px; height: 58px; padding: 3px; border: 3px solid #0d9488; border-radius: 24px; object-fit: cover; } #stories .seen img { border-color: #d9d5cf; }
  .post { margin-bottom: 20px; background: white; } .post h3 { margin: 0; padding: 12px 16px; font-size: 15px; } .pic { position: relative; } .pic img { display: block; width: 100%; height: 330px; object-fit: cover; } .pic .pop { position: absolute; inset: 0; display: grid; place-items: center; color: white; font-size: 110px; text-shadow: 0 6px 30px #0008; animation: pop .7s forwards; pointer-events: none; } @keyframes pop { 0% { opacity: 0; scale: .4; } 30% { opacity: 1; scale: 1.1; } 100% { opacity: 0; scale: 1; } }
  .acts { display: flex; gap: 14px; padding: 10px 14px 0; } .acts button { padding: 4px; border: 0; background: none; font-size: 24px; line-height: 1; } .acts [aria-pressed="true"] { color: #e11d48; } .post p { margin: 6px 16px; font-size: 15px; line-height: 1.45; } .post a { color: #0d9488; text-decoration: none; } .post form { display: flex; margin: 8px 16px 0; padding-bottom: 14px; } .post input { flex: 1; min-width: 0; border: 0; border-bottom: 1px solid #ddd8d0; background: none; font: inherit; padding: 8px 0; } .post form button { border: 0; background: none; color: #0d9488; font-weight: 700; }
  dialog { width: min(330px, 86vw); padding: 0; border: 0; border-radius: 20px; overflow: hidden; background: black; color: white; } dialog::backdrop { background: #000c; } #shot { display: block; width: 100%; height: 430px; object-fit: cover; } #line { position: absolute; top: 8px; left: 10px; right: 10px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, white var(--p, 0%), #fff5 0); } #who { position: absolute; top: 18px; left: 14px; }
  #end { height: 30px; }
}
</style>
<header><b>jhalak</b><button id="add">+</button></header>
<div id="stories"></div>
<main id="feed"></main>
<div id="end"></div>
<dialog id="story"><i id="line"></i><b id="who"></b><img id="shot" alt=""></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

// Step 3: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();`, test: `return jsx({"do":[["x","[document.querySelectorAll('.post').length, see('.n'), see('.post a'), document.querySelector('.pic img').alt]"]]},["[3, [\\"999 likes\\", \\"1.2K likes\\", \\"34 likes\\"], [\\"#hills\\", \\"@dev\\", \\"#cat\\", \\"#home\\"], \\"Photo by asha\\"]"]);` } },
    { exercise: { task: { en: '**Step 4.** **Like.** `like(id, on)` changes `liked` and `likes` (nothing if it is already so) and draws the button (`♥`/`♡`, `aria-pressed`) and the number. The button switches; a double click on the picture always likes and shows `<span class="pop">♥</span>` in `.pic` for 100 ms.', hi: '**Step 4.** **Like.** `like(id, on)` `liked` aur `likes` badle (pehle se waisa ho toh kuch nahi), button (`♥`/`♡`, `aria-pressed`) aur number draw kare. Button palte; photo par double click hamesha like kare aur `.pic` mein 100 ms `<span class="pop">♥</span>`.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfaf8; }
  body { max-width: 430px; margin: auto; color: #1d1b22; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; } header b { font: 700 27px Georgia, serif; letter-spacing: -.5px; } #add { width: 36px; height: 36px; border: 2px solid; border-radius: 11px; background: none; font-size: 20px; line-height: 1; }
  #stories { display: flex; gap: 14px; padding: 6px 16px 14px; overflow-x: auto; } #stories button { flex: none; width: 66px; padding: 0; border: 0; background: none; font-size: 12px; } #stories img { width: 58px; height: 58px; padding: 3px; border: 3px solid #0d9488; border-radius: 24px; object-fit: cover; } #stories .seen img { border-color: #d9d5cf; }
  .post { margin-bottom: 20px; background: white; } .post h3 { margin: 0; padding: 12px 16px; font-size: 15px; } .pic { position: relative; } .pic img { display: block; width: 100%; height: 330px; object-fit: cover; } .pic .pop { position: absolute; inset: 0; display: grid; place-items: center; color: white; font-size: 110px; text-shadow: 0 6px 30px #0008; animation: pop .7s forwards; pointer-events: none; } @keyframes pop { 0% { opacity: 0; scale: .4; } 30% { opacity: 1; scale: 1.1; } 100% { opacity: 0; scale: 1; } }
  .acts { display: flex; gap: 14px; padding: 10px 14px 0; } .acts button { padding: 4px; border: 0; background: none; font-size: 24px; line-height: 1; } .acts [aria-pressed="true"] { color: #e11d48; } .post p { margin: 6px 16px; font-size: 15px; line-height: 1.45; } .post a { color: #0d9488; text-decoration: none; } .post form { display: flex; margin: 8px 16px 0; padding-bottom: 14px; } .post input { flex: 1; min-width: 0; border: 0; border-bottom: 1px solid #ddd8d0; background: none; font: inherit; padding: 8px 0; } .post form button { border: 0; background: none; color: #0d9488; font-weight: 700; }
  dialog { width: min(330px, 86vw); padding: 0; border: 0; border-radius: 20px; overflow: hidden; background: black; color: white; } dialog::backdrop { background: #000c; } #shot { display: block; width: 100%; height: 430px; object-fit: cover; } #line { position: absolute; top: 8px; left: 10px; right: 10px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, white var(--p, 0%), #fff5 0); } #who { position: absolute; top: 18px; left: 14px; }
  #end { height: 30px; }
}
</style>
<header><b>jhalak</b><button id="add">+</button></header>
<div id="stories"></div>
<main id="feed"></main>
<div id="end"></div>
<dialog id="story"><i id="line"></i><b id="who"></b><img id="shot" alt=""></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();

// Step 4: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();

function like(id, on) {
  const p = posts.find((x) => x.id === id);
  if (p.liked === on) return;
  p.liked = on;
  p.likes += on ? 1 : -1;
  const e = $(\`.post[data-id="\${id}"]\`);
  const button = e.querySelector('.like');
  button.textContent = on ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(on));
  e.querySelector('.n').textContent = likesText(p.likes);
}
$('#feed').addEventListener('click', (event) => {
  if (!event.target.matches('.like')) return;
  const id = Number(event.target.closest('.post').dataset.id);
  like(id, !posts.find((x) => x.id === id).liked);
});
$('#feed').addEventListener('dblclick', (event) => {
  const pic = event.target.closest('.pic');
  if (!pic) return;
  like(Number(pic.closest('.post').dataset.id), true);
  const pop = Object.assign(document.createElement('span'), {
    className: 'pop',
    textContent: '♥',
  });
  pic.append(pop);
  setTimeout(() => pop.remove(), 100);
});`, test: `return jsx({"do":[["click",".post:nth-child(1) .like"],["x","[see('.post:nth-child(1) .like'), see('.post:nth-child(1) .n'), posts[0].liked]"],["click",".post:nth-child(1) .like"],["see",".post:nth-child(1) .n"],["fire",".post:nth-child(3) .pic img","dblclick"],["fire",".post:nth-child(3) .pic img","dblclick"],["x","[see('.post:nth-child(3) .n'), document.querySelectorAll('.pop').length > 0]"],["wait","200"],["x","document.querySelectorAll('.pop').length"]]},["[\\"♥\\", \\"1K likes\\", true]","\\"999 likes\\"","[\\"35 likes\\", true]","0"]);` } },
    { exercise: { task: { en: '**Step 5.** **Endless scrolling.** An `IntersectionObserver` watches `#end`: as soon as it is visible, `more()` runs. When all posts are there, stop watching and write `You have seen everything` into `#end`.', hi: '**Step 5.** **Endless scrolling.** `IntersectionObserver` `#end` ko dekhe: dikhte hi `more()`. Sab posts aa gaye toh dekhna band aur `#end` mein `You have seen everything`.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfaf8; }
  body { max-width: 430px; margin: auto; color: #1d1b22; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; } header b { font: 700 27px Georgia, serif; letter-spacing: -.5px; } #add { width: 36px; height: 36px; border: 2px solid; border-radius: 11px; background: none; font-size: 20px; line-height: 1; }
  #stories { display: flex; gap: 14px; padding: 6px 16px 14px; overflow-x: auto; } #stories button { flex: none; width: 66px; padding: 0; border: 0; background: none; font-size: 12px; } #stories img { width: 58px; height: 58px; padding: 3px; border: 3px solid #0d9488; border-radius: 24px; object-fit: cover; } #stories .seen img { border-color: #d9d5cf; }
  .post { margin-bottom: 20px; background: white; } .post h3 { margin: 0; padding: 12px 16px; font-size: 15px; } .pic { position: relative; } .pic img { display: block; width: 100%; height: 330px; object-fit: cover; } .pic .pop { position: absolute; inset: 0; display: grid; place-items: center; color: white; font-size: 110px; text-shadow: 0 6px 30px #0008; animation: pop .7s forwards; pointer-events: none; } @keyframes pop { 0% { opacity: 0; scale: .4; } 30% { opacity: 1; scale: 1.1; } 100% { opacity: 0; scale: 1; } }
  .acts { display: flex; gap: 14px; padding: 10px 14px 0; } .acts button { padding: 4px; border: 0; background: none; font-size: 24px; line-height: 1; } .acts [aria-pressed="true"] { color: #e11d48; } .post p { margin: 6px 16px; font-size: 15px; line-height: 1.45; } .post a { color: #0d9488; text-decoration: none; } .post form { display: flex; margin: 8px 16px 0; padding-bottom: 14px; } .post input { flex: 1; min-width: 0; border: 0; border-bottom: 1px solid #ddd8d0; background: none; font: inherit; padding: 8px 0; } .post form button { border: 0; background: none; color: #0d9488; font-weight: 700; }
  dialog { width: min(330px, 86vw); padding: 0; border: 0; border-radius: 20px; overflow: hidden; background: black; color: white; } dialog::backdrop { background: #000c; } #shot { display: block; width: 100%; height: 430px; object-fit: cover; } #line { position: absolute; top: 8px; left: 10px; right: 10px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, white var(--p, 0%), #fff5 0); } #who { position: absolute; top: 18px; left: 14px; }
  #end { height: 30px; }
}
</style>
<header><b>jhalak</b><button id="add">+</button></header>
<div id="stories"></div>
<main id="feed"></main>
<div id="end"></div>
<dialog id="story"><i id="line"></i><b id="who"></b><img id="shot" alt=""></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();

function like(id, on) {
  const p = posts.find((x) => x.id === id);
  if (p.liked === on) return;
  p.liked = on;
  p.likes += on ? 1 : -1;
  const e = $(\`.post[data-id="\${id}"]\`);
  const button = e.querySelector('.like');
  button.textContent = on ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(on));
  e.querySelector('.n').textContent = likesText(p.likes);
}
$('#feed').addEventListener('click', (event) => {
  if (!event.target.matches('.like')) return;
  const id = Number(event.target.closest('.post').dataset.id);
  like(id, !posts.find((x) => x.id === id).liked);
});
$('#feed').addEventListener('dblclick', (event) => {
  const pic = event.target.closest('.pic');
  if (!pic) return;
  like(Number(pic.closest('.post').dataset.id), true);
  const pop = Object.assign(document.createElement('span'), {
    className: 'pop',
    textContent: '♥',
  });
  pic.append(pop);
  setTimeout(() => pop.remove(), 100);
});

// Step 5: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();

function like(id, on) {
  const p = posts.find((x) => x.id === id);
  if (p.liked === on) return;
  p.liked = on;
  p.likes += on ? 1 : -1;
  const e = $(\`.post[data-id="\${id}"]\`);
  const button = e.querySelector('.like');
  button.textContent = on ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(on));
  e.querySelector('.n').textContent = likesText(p.likes);
}
$('#feed').addEventListener('click', (event) => {
  if (!event.target.matches('.like')) return;
  const id = Number(event.target.closest('.post').dataset.id);
  like(id, !posts.find((x) => x.id === id).liked);
});
$('#feed').addEventListener('dblclick', (event) => {
  const pic = event.target.closest('.pic');
  if (!pic) return;
  like(Number(pic.closest('.post').dataset.id), true);
  const pop = Object.assign(document.createElement('span'), {
    className: 'pop',
    textContent: '♥',
  });
  pic.append(pop);
  setTimeout(() => pop.remove(), 100);
});

const watcher = new IntersectionObserver((entries) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  more();
  if (shown < posts.length) return;
  watcher.disconnect();
  $('#end').textContent = 'You have seen everything';
});
watcher.observe($('#end'));`, test: `return jsx({"do":[["x","(async () => { for (let i = 0; i < 12 && document.querySelectorAll('.post').length < 12; i++) { document.querySelector('#end').scrollIntoView(); await new Promise((r) => setTimeout(r, 60)); } return [document.querySelectorAll('.post').length, new Set([...document.querySelectorAll('.post')].map((p) => p.dataset.id)).size, see('#end')]; })()"]],"src":[["/IntersectionObserver/","Use an IntersectionObserver","IntersectionObserver use karo"]]},["[12, 12, \\"You have seen everything\\"]"]);` } },
    { exercise: { task: { en: '**Step 6.** **Stories.** For each name a button `<button><img src="photos/….jpg" alt="">asha</button>` in `#stories` (the first four `PICS`). A click opens `#story` with name and picture; `--p` of `#line` grows to `100%` in 10 steps of 20 ms, then the next story follows; after the last one the window closes. Seen buttons get the class `seen`.', hi: '**Step 6.** **Stories.** Har naam ka button `<button><img src="photos/….jpg" alt="">asha</button>` `#stories` mein (pehli chaar `PICS`). Click `#story` naam aur photo ke saath khole; `#line` ka `--p` 20 ms ke 10 steps mein `100%`, phir agli story; aakhri ke baad window band. Dekhe hue buttons par class `seen`.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfaf8; }
  body { max-width: 430px; margin: auto; color: #1d1b22; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; } header b { font: 700 27px Georgia, serif; letter-spacing: -.5px; } #add { width: 36px; height: 36px; border: 2px solid; border-radius: 11px; background: none; font-size: 20px; line-height: 1; }
  #stories { display: flex; gap: 14px; padding: 6px 16px 14px; overflow-x: auto; } #stories button { flex: none; width: 66px; padding: 0; border: 0; background: none; font-size: 12px; } #stories img { width: 58px; height: 58px; padding: 3px; border: 3px solid #0d9488; border-radius: 24px; object-fit: cover; } #stories .seen img { border-color: #d9d5cf; }
  .post { margin-bottom: 20px; background: white; } .post h3 { margin: 0; padding: 12px 16px; font-size: 15px; } .pic { position: relative; } .pic img { display: block; width: 100%; height: 330px; object-fit: cover; } .pic .pop { position: absolute; inset: 0; display: grid; place-items: center; color: white; font-size: 110px; text-shadow: 0 6px 30px #0008; animation: pop .7s forwards; pointer-events: none; } @keyframes pop { 0% { opacity: 0; scale: .4; } 30% { opacity: 1; scale: 1.1; } 100% { opacity: 0; scale: 1; } }
  .acts { display: flex; gap: 14px; padding: 10px 14px 0; } .acts button { padding: 4px; border: 0; background: none; font-size: 24px; line-height: 1; } .acts [aria-pressed="true"] { color: #e11d48; } .post p { margin: 6px 16px; font-size: 15px; line-height: 1.45; } .post a { color: #0d9488; text-decoration: none; } .post form { display: flex; margin: 8px 16px 0; padding-bottom: 14px; } .post input { flex: 1; min-width: 0; border: 0; border-bottom: 1px solid #ddd8d0; background: none; font: inherit; padding: 8px 0; } .post form button { border: 0; background: none; color: #0d9488; font-weight: 700; }
  dialog { width: min(330px, 86vw); padding: 0; border: 0; border-radius: 20px; overflow: hidden; background: black; color: white; } dialog::backdrop { background: #000c; } #shot { display: block; width: 100%; height: 430px; object-fit: cover; } #line { position: absolute; top: 8px; left: 10px; right: 10px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, white var(--p, 0%), #fff5 0); } #who { position: absolute; top: 18px; left: 14px; }
  #end { height: 30px; }
}
</style>
<header><b>jhalak</b><button id="add">+</button></header>
<div id="stories"></div>
<main id="feed"></main>
<div id="end"></div>
<dialog id="story"><i id="line"></i><b id="who"></b><img id="shot" alt=""></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();

function like(id, on) {
  const p = posts.find((x) => x.id === id);
  if (p.liked === on) return;
  p.liked = on;
  p.likes += on ? 1 : -1;
  const e = $(\`.post[data-id="\${id}"]\`);
  const button = e.querySelector('.like');
  button.textContent = on ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(on));
  e.querySelector('.n').textContent = likesText(p.likes);
}
$('#feed').addEventListener('click', (event) => {
  if (!event.target.matches('.like')) return;
  const id = Number(event.target.closest('.post').dataset.id);
  like(id, !posts.find((x) => x.id === id).liked);
});
$('#feed').addEventListener('dblclick', (event) => {
  const pic = event.target.closest('.pic');
  if (!pic) return;
  like(Number(pic.closest('.post').dataset.id), true);
  const pop = Object.assign(document.createElement('span'), {
    className: 'pop',
    textContent: '♥',
  });
  pic.append(pop);
  setTimeout(() => pop.remove(), 100);
});

const watcher = new IntersectionObserver((entries) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  more();
  if (shown < posts.length) return;
  watcher.disconnect();
  $('#end').textContent = 'You have seen everything';
});
watcher.observe($('#end'));

// Step 6: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();

function like(id, on) {
  const p = posts.find((x) => x.id === id);
  if (p.liked === on) return;
  p.liked = on;
  p.likes += on ? 1 : -1;
  const e = $(\`.post[data-id="\${id}"]\`);
  const button = e.querySelector('.like');
  button.textContent = on ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(on));
  e.querySelector('.n').textContent = likesText(p.likes);
}
$('#feed').addEventListener('click', (event) => {
  if (!event.target.matches('.like')) return;
  const id = Number(event.target.closest('.post').dataset.id);
  like(id, !posts.find((x) => x.id === id).liked);
});
$('#feed').addEventListener('dblclick', (event) => {
  const pic = event.target.closest('.pic');
  if (!pic) return;
  like(Number(pic.closest('.post').dataset.id), true);
  const pop = Object.assign(document.createElement('span'), {
    className: 'pop',
    textContent: '♥',
  });
  pic.append(pop);
  setTimeout(() => pop.remove(), 100);
});

const watcher = new IntersectionObserver((entries) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  more();
  if (shown < posts.length) return;
  watcher.disconnect();
  $('#end').textContent = 'You have seen everything';
});
watcher.observe($('#end'));

$('#stories').innerHTML = NAMES.map(
  (n, i) => \`<button><img src="photos/\${PICS[i]}.jpg" alt="">\${n}</button>\`,
).join('');
let run = null;
function play(i) {
  clearInterval(run);
  if (i >= NAMES.length) return $('#story').close();
  $('#who').textContent = NAMES[i];
  $('#shot').src = \`photos/\${PICS[i]}.jpg\`;
  $('#stories').children[i].classList.add('seen');
  if (!$('#story').open) $('#story').showModal();
  let step = 0;
  run = setInterval(() => {
    step++;
    $('#line').style.setProperty('--p', \`\${step * 10}%\`);
    if (step === 10) play(i + 1);
  }, 20);
}
[...$('#stories').children].forEach((b, i) =>
  b.addEventListener('click', () => play(i)),
);
$('#story').addEventListener('close', () => clearInterval(run));`, test: `return jsx({"do":[["see","#stories button"],["click","#stories button:nth-child(3)"],["x","[document.querySelector('#story').open, see('#who')]"],["wait","900"],["x","[document.querySelector('#story').open, document.querySelectorAll('.seen').length]"]]},["[\\"asha\\", \\"dev\\", \\"mia\\", \\"ravi\\"]","[true, \\"mia\\"]","[false, 2]"]);` } },
    { exercise: { task: { en: '**Step 7.** **Comments.** Each post gets a form (`<input placeholder="Add a comment …"><button>Post</button>`) at its end, also those that come later (extend `post`: keep the old function as `plain`). A sent comment stands above the form as `<p class="c"><b>you</b> text</p>` (safe, with links) and in `comments`; empty ones are ignored.', hi: '**Step 7.** **Comments.** Har post ke ant mein form (`<input placeholder="Add a comment …"><button>Post</button>`), baad mein aane walon mein bhi (naya function `withForm`). Comment form ke upar `<p class="c"><b>you</b> text</p>` (safe, links ke saath) aur `comments` mein; khaali nahi.' }, html: `<style data-cs>
@layer base {
  html { background: #fbfaf8; }
  body { max-width: 430px; margin: auto; color: #1d1b22; font-family: 'Avenir Next', 'Segoe UI', sans-serif; }
  header { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; } header b { font: 700 27px Georgia, serif; letter-spacing: -.5px; } #add { width: 36px; height: 36px; border: 2px solid; border-radius: 11px; background: none; font-size: 20px; line-height: 1; }
  #stories { display: flex; gap: 14px; padding: 6px 16px 14px; overflow-x: auto; } #stories button { flex: none; width: 66px; padding: 0; border: 0; background: none; font-size: 12px; } #stories img { width: 58px; height: 58px; padding: 3px; border: 3px solid #0d9488; border-radius: 24px; object-fit: cover; } #stories .seen img { border-color: #d9d5cf; }
  .post { margin-bottom: 20px; background: white; } .post h3 { margin: 0; padding: 12px 16px; font-size: 15px; } .pic { position: relative; } .pic img { display: block; width: 100%; height: 330px; object-fit: cover; } .pic .pop { position: absolute; inset: 0; display: grid; place-items: center; color: white; font-size: 110px; text-shadow: 0 6px 30px #0008; animation: pop .7s forwards; pointer-events: none; } @keyframes pop { 0% { opacity: 0; scale: .4; } 30% { opacity: 1; scale: 1.1; } 100% { opacity: 0; scale: 1; } }
  .acts { display: flex; gap: 14px; padding: 10px 14px 0; } .acts button { padding: 4px; border: 0; background: none; font-size: 24px; line-height: 1; } .acts [aria-pressed="true"] { color: #e11d48; } .post p { margin: 6px 16px; font-size: 15px; line-height: 1.45; } .post a { color: #0d9488; text-decoration: none; } .post form { display: flex; margin: 8px 16px 0; padding-bottom: 14px; } .post input { flex: 1; min-width: 0; border: 0; border-bottom: 1px solid #ddd8d0; background: none; font: inherit; padding: 8px 0; } .post form button { border: 0; background: none; color: #0d9488; font-weight: 700; }
  dialog { width: min(330px, 86vw); padding: 0; border: 0; border-radius: 20px; overflow: hidden; background: black; color: white; } dialog::backdrop { background: #000c; } #shot { display: block; width: 100%; height: 430px; object-fit: cover; } #line { position: absolute; top: 8px; left: 10px; right: 10px; height: 3px; border-radius: 3px; background: linear-gradient(90deg, white var(--p, 0%), #fff5 0); } #who { position: absolute; top: 18px; left: 14px; }
  #end { height: 30px; }
}
</style>
<header><b>jhalak</b><button id="add">+</button></header>
<div id="stories"></div>
<main id="feed"></main>
<div id="end"></div>
<dialog id="story"><i id="line"></i><b id="who"></b><img id="shot" alt=""></dialog>`, starter: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();

function like(id, on) {
  const p = posts.find((x) => x.id === id);
  if (p.liked === on) return;
  p.liked = on;
  p.likes += on ? 1 : -1;
  const e = $(\`.post[data-id="\${id}"]\`);
  const button = e.querySelector('.like');
  button.textContent = on ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(on));
  e.querySelector('.n').textContent = likesText(p.likes);
}
$('#feed').addEventListener('click', (event) => {
  if (!event.target.matches('.like')) return;
  const id = Number(event.target.closest('.post').dataset.id);
  like(id, !posts.find((x) => x.id === id).liked);
});
$('#feed').addEventListener('dblclick', (event) => {
  const pic = event.target.closest('.pic');
  if (!pic) return;
  like(Number(pic.closest('.post').dataset.id), true);
  const pop = Object.assign(document.createElement('span'), {
    className: 'pop',
    textContent: '♥',
  });
  pic.append(pop);
  setTimeout(() => pop.remove(), 100);
});

const watcher = new IntersectionObserver((entries) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  more();
  if (shown < posts.length) return;
  watcher.disconnect();
  $('#end').textContent = 'You have seen everything';
});
watcher.observe($('#end'));

$('#stories').innerHTML = NAMES.map(
  (n, i) => \`<button><img src="photos/\${PICS[i]}.jpg" alt="">\${n}</button>\`,
).join('');
let run = null;
function play(i) {
  clearInterval(run);
  if (i >= NAMES.length) return $('#story').close();
  $('#who').textContent = NAMES[i];
  $('#shot').src = \`photos/\${PICS[i]}.jpg\`;
  $('#stories').children[i].classList.add('seen');
  if (!$('#story').open) $('#story').showModal();
  let step = 0;
  run = setInterval(() => {
    step++;
    $('#line').style.setProperty('--p', \`\${step * 10}%\`);
    if (step === 10) play(i + 1);
  }, 20);
}
[...$('#stories').children].forEach((b, i) =>
  b.addEventListener('click', () => play(i)),
);
$('#story').addEventListener('close', () => clearInterval(run));

// Step 7: write here`, solution: `const $ = (selector) => document.querySelector(selector);
const PICS = [
  'hills',
  'cat',
  'coffee',
  'city',
  'sea',
  'guitar',
  'stars',
  'forest',
  'cup',
  'car',
  'moon',
  'peaks',
];
const NAMES = ['asha', 'dev', 'mia', 'ravi'];
const posts = PICS.map((pic, i) => ({
  id: i + 1,
  who: NAMES[i % 4],
  pic,
  likes: [999, 1200, 34, 15800, 1, 2100000][i % 6],
  liked: false,
  text: [
    'Sunday walk #hills with @dev',
    'He sleeps #cat #home',
    'Good morning',
    'Home at last <3 #pune',
  ][i % 4],
  comments: [],
}));

function short(n) {
  if (n < 1000) return String(n);
  const [size, sign] = n < 1e6 ? [1e3, 'K'] : [1e6, 'M'];
  return \`\${Math.floor(n / (size / 10)) / 10}\${sign}\`;
}

function rich(text) {
  const safe = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return safe
    .replace(/#(\\w+)/g, '<a href="#tag/$1">#$1</a>')
    .replace(/@(\\w+)/g, '<a href="#user/$1">@$1</a>');
}

const likesText = (n) => (n === 1 ? '1 like' : \`\${short(n)} likes\`);
function post(p) {
  const e = document.createElement('article');
  e.className = 'post';
  e.dataset.id = p.id;
  e.innerHTML = \`<h3>\${p.who}</h3>
    <div class="pic"><img src="photos/\${p.pic}.jpg" alt="Photo by \${p.who}"></div>
    <div class="acts"><button class="like" aria-pressed="\${p.liked}">\${p.liked ? '♥' : '♡'}</button></div>
    <p class="n">\${likesText(p.likes)}</p>
    <p class="text"><b>\${p.who}</b> \${rich(p.text)}</p>\`;
  return e;
}
let shown = 0;
function more() {
  $('#feed').append(...posts.slice(shown, shown + 3).map(post));
  shown = Math.min(posts.length, shown + 3);
}
more();

function like(id, on) {
  const p = posts.find((x) => x.id === id);
  if (p.liked === on) return;
  p.liked = on;
  p.likes += on ? 1 : -1;
  const e = $(\`.post[data-id="\${id}"]\`);
  const button = e.querySelector('.like');
  button.textContent = on ? '♥' : '♡';
  button.setAttribute('aria-pressed', String(on));
  e.querySelector('.n').textContent = likesText(p.likes);
}
$('#feed').addEventListener('click', (event) => {
  if (!event.target.matches('.like')) return;
  const id = Number(event.target.closest('.post').dataset.id);
  like(id, !posts.find((x) => x.id === id).liked);
});
$('#feed').addEventListener('dblclick', (event) => {
  const pic = event.target.closest('.pic');
  if (!pic) return;
  like(Number(pic.closest('.post').dataset.id), true);
  const pop = Object.assign(document.createElement('span'), {
    className: 'pop',
    textContent: '♥',
  });
  pic.append(pop);
  setTimeout(() => pop.remove(), 100);
});

const watcher = new IntersectionObserver((entries) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  more();
  if (shown < posts.length) return;
  watcher.disconnect();
  $('#end').textContent = 'You have seen everything';
});
watcher.observe($('#end'));

$('#stories').innerHTML = NAMES.map(
  (n, i) => \`<button><img src="photos/\${PICS[i]}.jpg" alt="">\${n}</button>\`,
).join('');
let run = null;
function play(i) {
  clearInterval(run);
  if (i >= NAMES.length) return $('#story').close();
  $('#who').textContent = NAMES[i];
  $('#shot').src = \`photos/\${PICS[i]}.jpg\`;
  $('#stories').children[i].classList.add('seen');
  if (!$('#story').open) $('#story').showModal();
  let step = 0;
  run = setInterval(() => {
    step++;
    $('#line').style.setProperty('--p', \`\${step * 10}%\`);
    if (step === 10) play(i + 1);
  }, 20);
}
[...$('#stories').children].forEach((b, i) =>
  b.addEventListener('click', () => play(i)),
);
$('#story').addEventListener('close', () => clearInterval(run));

function addForm(e) {
  if (e.querySelector('form')) return;
  const form = document.createElement('form');
  form.innerHTML =
    '<input placeholder="Add a comment …"><button>Post</button>';
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = form.firstElementChild.value.trim();
    if (!text) return;
    posts.find((p) => p.id === Number(e.dataset.id)).comments.push(text);
    const line = Object.assign(document.createElement('p'), {
      className: 'c',
      innerHTML: \`<b>you</b> \${rich(text)}\`,
    });
    form.before(line);
    form.reset();
  });
  e.append(form);
}
const forms = () => document.querySelectorAll('.post').forEach(addForm);
forms();
new MutationObserver(forms).observe($('#feed'), { childList: true });`, test: `return jsx({"do":[["input",".post:nth-child(1) input","Nice @mia <b>"],["submit",".post:nth-child(1) form"],["submit",".post:nth-child(1) form"],["x","[see('.c'), document.querySelectorAll('.c a').length, posts[0].comments, document.querySelector('.post input').value]"],["x","(async () => { more(); await new Promise((r) => setTimeout(r, 30)); return document.querySelectorAll('.post form').length === document.querySelectorAll('.post').length; })()"]]},["[\\"you Nice @mia <b>\\", 1, [\\"Nice @mia <b>\\"], \\"\\"]","true"]);` } },
    { h: { en: 'Who sees what first?', hi: 'Kaun kya pehle dekhe?' } },
    { exercise: { task: { en: `Write the function \`closeScore\`. Points of a post for the order of the feed. \`p\` = \`{ likes, comments, hours, close }\` (\`close\`: how often I talk to this person, 0–1): \`(likes + 3 × comments) × (1 + 4 × close) / (hours + 2)^1.5\`, one digit. New and from friends = further up.

- \`closeScore({ likes: 100, comments: 10, hours: 2, close: 0 })\` → \`16.3\`
- \`closeScore({ likes: 100, comments: 10, hours: 2, close: 1 })\` → \`81.3\``, hi: `Function \`closeScore\` likho. Feed ke order ke liye post ke points. \`p\` = \`{ likes, comments, hours, close }\` (\`close\`: is insaan se kitni baat, 0–1): \`(likes + 3 × comments) × (1 + 4 × close) / (hours + 2)^1.5\`, ek digit. Naya aur dost ka = upar.

- \`closeScore({ likes: 100, comments: 10, hours: 2, close: 0 })\` → \`16.3\`
- \`closeScore({ likes: 100, comments: 10, hours: 2, close: 1 })\` → \`81.3\`` }, starter: `function closeScore(p) {
  
}`, solution: `function closeScore(p) {
  return Number(
    (
      ((p.likes + 3 * p.comments) * (1 + 4 * p.close)) /
      (p.hours + 2) ** 1.5
    ).toFixed(1),
  );
}`, test: 'return jsx({"f":"closeScore","args":["{ likes: 100, comments: 10, hours: 2, close: 0 }","{ likes: 100, comments: 10, hours: 2, close: 1 }","{ likes: 100, comments: 10, hours: 48, close: 1 }"]},["16.3","81.3","1.8"]);' } },
    { exercise: { task: { en: `Write the function \`noTwice\`. Nobody wants five posts of the same person in a row. \`posts\` is a list of names in the order of the points. Take always the first post that is from somebody else than the one before; if there is none, take the first that is left.

- \`noTwice(['a', 'a', 'a', 'b', 'c'])\` → \`["a", "b", "a", "c", "a"]\`
- \`noTwice(['a', 'a'])\` → \`["a", "a"]\``, hi: `Function \`noTwice\` likho. Ek hi insaan ke paanch posts lagataar kisi ko nahi chahiye. \`posts\` points ke order mein naam. Hamesha pehla post lo jo pichle wale se alag insaan ka ho; na ho toh bacha hua pehla.

- \`noTwice(['a', 'a', 'a', 'b', 'c'])\` → \`["a", "b", "a", "c", "a"]\`
- \`noTwice(['a', 'a'])\` → \`["a", "a"]\`` }, starter: `function noTwice(posts) {
  
}`, solution: `function noTwice(posts) {
  const left = [...posts];
  const out = [];
  while (left.length) {
    const i = Math.max(
      0,
      left.findIndex((p) => p !== out.at(-1)),
    );
    out.push(...left.splice(i, 1));
  }
  return out;
}`, test: `return jsx({"f":"noTwice","args":["['a', 'a', 'a', 'b', 'c']","['a', 'a']","['a', 'b', 'a']"]},["[\\"a\\", \\"b\\", \\"a\\", \\"c\\", \\"a\\"]","[\\"a\\", \\"a\\"]","[\\"a\\", \\"b\\", \\"a\\"]"]);` } },
    { title: { en: 'The feed with SQL', hi: 'Feed SQL se' }, code: `CREATE TABLE follows (me TEXT, them TEXT, PRIMARY KEY (me, them));
CREATE TABLE posts (id INTEGER PRIMARY KEY, who TEXT, pic TEXT);
CREATE TABLE likes (who TEXT, post_id INTEGER, PRIMARY KEY (who, post_id));
INSERT INTO follows VALUES ('mia', 'asha'), ('mia', 'dev'), ('dev', 'asha');
INSERT INTO posts VALUES (1, 'asha', 'hills.jpg'), (2, 'ravi', 'cup.jpg'), (3, 'dev', 'cat.jpg'), (4, 'asha', 'sea.jpg');
INSERT INTO likes VALUES ('dev', 1), ('mia', 1), ('dev', 4);

SELECT p.id, p.who, p.pic, COUNT(l.who) AS likes,
       EXISTS (SELECT 1 FROM likes WHERE post_id = p.id AND who = 'mia') AS mine
FROM follows f
JOIN posts p ON p.who = f.them
LEFT JOIN likes l ON l.post_id = p.id
WHERE f.me = 'mia'
GROUP BY p.id
ORDER BY p.id DESC
LIMIT 20;`, lang: 'sql' },
    { how: { en: '`PRIMARY KEY (who, post_id)` makes it impossible to like twice, even with two clicks at the same moment.', hi: '`PRIMARY KEY (who, post_id)` do baar like namumkin banata hai, ek saath do clicks par bhi.' } },
    { en: '**When it gets big**: this query is too slow for a person who follows 5,000 others. So the work is done when somebody **writes**: the id of a new post is put into the ready-made feed list of each follower (*fan-out on write*). Only for stars with millions of followers it is done when somebody **reads**. Exactly this mixture is asked in job interviews.', hi: '**Jab bada ho**: 5,000 logon ko follow karne wale ke liye ye query slow. Isliye kaam **likhte waqt**: naye post ki id har follower ki taiyaar feed list mein (*fan-out on write*). Sirf lakhon followers wale stars ke liye **padhte waqt**. Yahi mixture job interviews mein poocha jaata hai.' },
    { exercise: { task: { en: `Write the function \`fanOut\`. \`followers\` is \`{ asha: ['mia', 'dev'] }\`, \`posts\` a list \`{ id, who }\` (oldest first), \`star\` a number. Build the feed lists: each new post goes to the front of the list of each follower; people with \`star\` followers or more are left out. Lists only for those who got something.

- \`fanOut({}, [{ id: 1, who: 'x' }], 3)\` → \`{}\``, hi: `Function \`fanOut\` likho. \`followers\` \`{ asha: ['mia', 'dev'] }\`, \`posts\` list \`{ id, who }\` (purane pehle), \`star\` number. Feed lists banao: naya post har follower ki list ke aage; \`star\` ya zyada followers wale chhodo. List sirf unki jinhe kuch mila.

- \`fanOut({}, [{ id: 1, who: 'x' }], 3)\` → \`{}\`` }, starter: `function fanOut(followers, posts, star) {
  
}`, solution: `function fanOut(followers, posts, star) {
  const feeds = {};
  for (const { id, who } of posts) {
    const list = followers[who] ?? [];
    if (list.length >= star) continue;
    for (const f of list) (feeds[f] ??= []).unshift(id);
  }
  return feeds;
}`, test: `return jsx({"f":"fanOut","args":["{ asha: ['mia', 'dev'], dev: ['mia'], ravi: ['a', 'b', 'c'] }, [{ id: 1, who: 'asha' }, { id: 2, who: 'dev' }, { id: 3, who: 'ravi' }], 3","{}, [{ id: 1, who: 'x' }], 3"]},[["{ mia: [2, 1], dev: [1] }","{ dev: [1], mia: [2, 1] }"],"{}"]);` } },
  ],
};
