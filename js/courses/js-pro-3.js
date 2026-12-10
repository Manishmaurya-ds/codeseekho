// JavaScript, part 3: the browser platform and professional practice. Original lessons.
// Code is written with String.raw. Inside it, ‹ stands for a backtick and ¤{ for ${.
const c = (s, ...v) => String.raw(s, ...v).replaceAll('‹', '`').replaceAll('¤{', '${');

export const browser = {
  title: { en: 'The browser platform', hi: 'Browser platform' },
  lessons: [
    {
      id: 'dom-deep',
      title: { en: 'The DOM in depth: find, create, change, data attributes', hi: 'DOM gehraai se: dhundho, banao, badlo, data attributes' },
      blocks: [
        { en: `The **DOM** (Document Object Model) is the page as a tree of objects that JavaScript can read and change.

**Finding elements**
- \`document.querySelector(".card")\` (first match), \`querySelectorAll("li")\` (all, as a list you can \`forEach\`), \`getElementById("menu")\`.
- From an element: \`el.closest(".card")\` (nearest ancestor that matches), \`el.matches(".active")\`, \`el.parentElement\`, \`el.children\`, \`el.nextElementSibling\`.

**Reading and writing**
- \`textContent\` (plain text, safe), \`innerHTML\` (parses HTML; **never** put user input in it: that is how XSS attacks happen), \`value\` for inputs.
- Attributes: \`getAttribute\`, \`setAttribute\`, \`removeAttribute\`, \`hasAttribute\`. Many are also properties: \`img.src\`, \`a.href\`, \`input.checked\`.
- Classes: \`classList.add / remove / toggle / contains\`. Inline styles: \`el.style.color = "red"\`.
- **Data attributes**: \`<li data-product-id="42">\` is read as \`li.dataset.productId\` (dashes become camelCase). They store small bits of data on elements for your scripts.`,
          hi: `**DOM** (Document Object Model) page ko objects ke ped ki tarah dikhata hai jise JavaScript padh aur badal sakti hai.

**Elements dhundhna**
- \`document.querySelector(".card")\` (pehla match), \`querySelectorAll("li")\` (saare, ek list jispar \`forEach\` chale), \`getElementById("menu")\`.
- Element se: \`el.closest(".card")\` (sabse paas ka match hone wala ancestor), \`el.matches(".active")\`, \`el.parentElement\`, \`el.children\`, \`el.nextElementSibling\`.

**Padhna aur likhna**
- \`textContent\` (saada text, surakshit), \`innerHTML\` (HTML parse karta hai; isme user ka input **kabhi** mat daalo: XSS attacks aise hi hote hain), inputs ke liye \`value\`.
- Attributes: \`getAttribute\`, \`setAttribute\`, \`removeAttribute\`, \`hasAttribute\`. Kai properties bhi hain: \`img.src\`, \`a.href\`, \`input.checked\`.
- Classes: \`classList.add / remove / toggle / contains\`. Inline styles: \`el.style.color = "red"\`.
- **Data attributes**: \`<li data-product-id="42">\` ko \`li.dataset.productId\` se padhte hain (dash camelCase ban jaata hai). Ye elements par scripts ke liye chhota data rakhte hain.` },
        { lang: 'js', html: '<style>li{padding:6px 10px;margin:4px 0;border-radius:8px;background:#F4F4F6;list-style:none} li.done{text-decoration:line-through;color:#999} ul{padding:0}</style>\n<h3 id="title">Tasks</h3>\n<ul id="list"></ul>\n<p class="hint">Click a task to tick it.</p>', code: c`const tasks = [
  { id: 1, text: "Revise loops", done: false },
  { id: 2, text: "Practise SQL joins", done: true },
  { id: 3, text: "Build a to-do app", done: false },
];
const list = document.getElementById("list");

const frag = document.createDocumentFragment();       // build off-screen, add once
for (const t of tasks) {
  const li = document.createElement("li");
  li.textContent = t.text;                              // safe text
  li.dataset.taskId = t.id;                             // → data-task-id="1"
  li.classList.toggle("done", t.done);
  frag.append(li);
}
list.append(frag);

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  li.classList.toggle("done");
  console.log("task", li.dataset.taskId, "done?", li.classList.contains("done"));
});

const title = document.querySelector("#title");
title.textContent += " (" + tasks.length + ")";
title.insertAdjacentHTML("afterend", "<small>made with insertAdjacentHTML</small>");
console.log(list.children.length, list.firstElementChild.textContent, list.lastElementChild.getAttribute("data-task-id"));
document.querySelector(".hint").remove();` },
        { en: `**Moving and copying**: \`append\`, \`prepend\`, \`before\`, \`after\`, \`replaceWith\`, \`remove\`, \`el.cloneNode(true)\` (deep copy). Adding many elements? Build them in a \`DocumentFragment\` or a \`<template>\` and insert once: one page update instead of hundreds.

**Editable content and selections**: \`contenteditable="true"\` makes any element editable like a text box. The **Selection API** (\`window.getSelection()\`) tells you what text is selected and can wrap it. The old \`document.execCommand("bold")\` still works in browsers but is deprecated; new editors handle the selection themselves.`,
          hi: `**Khiskana aur copy**: \`append\`, \`prepend\`, \`before\`, \`after\`, \`replaceWith\`, \`remove\`, \`el.cloneNode(true)\` (poori copy). Bahut saare elements jodne hain? Unhe \`DocumentFragment\` ya \`<template>\` mein banao aur ek baar daalo: sau updates ki jagah ek.

**Editable content aur selection**: \`contenteditable="true"\` kisi bhi element ko text box jaisa editable bana deta hai. **Selection API** (\`window.getSelection()\`) batata hai kaunsa text select hai aur use lapet bhi sakta hai. Purana \`document.execCommand("bold")\` browsers mein ab bhi chalta hai lekin deprecated hai; naye editors selection khud sambhalte hain.` },
        { lang: 'js', html: '<div id="editor" contenteditable="true" style="border:1px solid #ccc;border-radius:10px;padding:10px;min-height:60px">Select some words in this box, then press the button.</div>\n<button id="hl">Highlight selection</button> <button id="count">Count words</button>', code: c`document.getElementById("hl").addEventListener("click", () => {
  const sel = window.getSelection();
  if (!sel.rangeCount || sel.isCollapsed) return console.log("Select some text first");
  const range = sel.getRangeAt(0);
  const mark = document.createElement("mark");
  try { range.surroundContents(mark); console.log("highlighted:", mark.textContent); }
  catch { console.log("Select text inside one line"); }
  sel.removeAllRanges();
});
document.getElementById("count").addEventListener("click", () => {
  const words = document.getElementById("editor").textContent.trim().split(/\s+/);
  console.log("words:", words.length);
});
console.log("The box is editable:", document.getElementById("editor").isContentEditable);` },
        {
          exercise: {
            task: { en: 'For each fruit, create an `<li>` inside `#list` with the fruit as its text and a `data-index` attribute holding its position (0, 1, 2…). Use `textContent` and `dataset`.', hi: 'Har fruit ke liye `#list` mein ek `<li>` banao jiska text fruit ho aur `data-index` attribute mein uski position (0, 1, 2…). `textContent` aur `dataset` use karo.' },
            html: '<ul id="list"></ul>',
            starter: 'const fruits = ["Mango", "Banana", "Guava"];\nconst list = document.getElementById("list");\n',
            test: "const li = [...document.querySelectorAll('#list li')]; return li.length === 3 && li.map((x) => x.textContent).join() === 'Mango,Banana,Guava' && li.every((x, i) => x.dataset.index === String(i));",
            solution: 'const fruits = ["Mango", "Banana", "Guava"];\nconst list = document.getElementById("list");\nfruits.forEach((fruit, i) => {\n  const li = document.createElement("li");\n  li.textContent = fruit;\n  li.dataset.index = i;\n  list.append(li);\n});',
          },
        },
      ],
    },
    {
      id: 'events-deep',
      title: { en: 'Events in depth: bubbling, delegation, custom events', hi: 'Events gehraai se: bubbling, delegation, custom events' },
      blocks: [
        { en: `\`el.addEventListener(type, handler, options)\`:
- Options: \`{ once: true }\` (remove after the first time), \`{ passive: true }\` (promise not to call \`preventDefault\`, smoother scrolling), \`{ capture: true }\`.
- To remove a listener later you need the **same function**: keep it in a variable and call \`removeEventListener(type, handler)\`.

**The event object** \`e\`: \`e.type\`, \`e.target\` (where it happened), \`e.currentTarget\` (the element whose listener is running), \`e.key\` for keyboard, \`e.clientX/Y\` for the pointer.
- \`e.preventDefault()\` stops the browser's default action: following a link, submitting a form, typing a key.
- \`e.stopPropagation()\` stops the event travelling further.

**Propagation**: an event first travels down from \`window\` to the target (**capturing**), then back up through every ancestor (**bubbling**). Because events bubble, one listener on a parent can handle clicks on all its children, even ones added later. That is **event delegation**: use \`e.target.closest(selector)\` to find which child was clicked.`,
          hi: `\`el.addEventListener(type, handler, options)\`:
- Options: \`{ once: true }\` (pehli baar ke baad hat jaaye), \`{ passive: true }\` (wada ki \`preventDefault\` call nahi hoga, smooth scrolling), \`{ capture: true }\`.
- Listener baad mein hatane ke liye **wahi function** chahiye: use variable mein rakho aur \`removeEventListener(type, handler)\` call karo.

**Event object** \`e\`: \`e.type\`, \`e.target\` (jahan hua), \`e.currentTarget\` (jiska listener chal raha hai), keyboard ke liye \`e.key\`, pointer ke liye \`e.clientX/Y\`.
- \`e.preventDefault()\` browser ka default kaam rokta hai: link kholna, form submit, key type hona.
- \`e.stopPropagation()\` event ko aage jaane se rokta hai.

**Propagation**: event pehle \`window\` se target tak neeche aata hai (**capturing**), phir har ancestor se hote hue upar jaata hai (**bubbling**). Events bubble hote hain, isliye parent par ek listener saare bachchon ke clicks sambhal sakta hai, baad mein jude bachchon ke bhi. Yahi **event delegation** hai: kaunsa bachcha click hua ye \`e.target.closest(selector)\` se dhundho.` },
        { lang: 'js', html: '<style>.tag{display:inline-block;margin:3px;padding:4px 10px;border-radius:99px;background:#E8EEFA;cursor:pointer} form{margin-top:10px} #box{margin-top:10px;padding:10px;border:1px dashed #aaa}</style>\n<div id="tags"><span class="tag">js</span><span class="tag">css</span></div>\n<form id="f"><input id="t" placeholder="new tag, press Enter"> <button>Add</button></form>\n<div id="box"><button id="inner">Inner button</button></div>\n<a id="link" href="https://example.com">A link that will not open</a>', code: c`const tags = document.getElementById("tags");
tags.addEventListener("click", (e) => {                     // delegation: one listener for all tags
  const tag = e.target.closest(".tag");
  if (tag) { console.log("removed", tag.textContent); tag.remove(); }
});

document.getElementById("f").addEventListener("submit", (e) => {
  e.preventDefault();                                         // stay on the page
  const input = document.getElementById("t");
  if (!input.value.trim()) return;
  tags.insertAdjacentHTML("beforeend", ‹<span class="tag"></span>‹);
  tags.lastElementChild.textContent = input.value.trim();    // works for new tags too
  input.value = "";
});

document.getElementById("t").addEventListener("keydown", (e) => {
  if (e.key === "Escape") e.target.value = "";
});

document.getElementById("box").addEventListener("click", (e) => console.log("box heard click from", e.target.id || e.target.tagName, "| currentTarget:", e.currentTarget.id));
document.getElementById("inner").addEventListener("click", () => console.log("inner clicked (then it bubbles up)"));
document.getElementById("link").addEventListener("click", (e) => { e.preventDefault(); console.log("link blocked"); });

const once = () => console.log("this runs only once");
document.body.addEventListener("dblclick", once, { once: true });

// Custom events carry your own data
document.addEventListener("cart:add", (e) => console.log("cart got", e.detail.item, "×", e.detail.qty));
document.dispatchEvent(new CustomEvent("cart:add", { detail: { item: "Notebook", qty: 2 } }));
document.getElementById("inner").click();                     // events can be triggered from code` },
        { en: `Common events: \`click\`, \`dblclick\`, \`input\` (every keystroke in a field), \`change\` (when a field is committed), \`submit\`, \`keydown\`/\`keyup\`, \`focus\`/\`blur\` (and bubbling \`focusin\`/\`focusout\`), \`pointerdown\`/\`pointermove\`/\`pointerup\` (mouse, pen and touch in one), \`mouseenter\`/\`mouseleave\`, \`scroll\`, \`resize\`, \`DOMContentLoaded\` (HTML ready) and \`load\` (images too).`,
          hi: `Aam events: \`click\`, \`dblclick\`, \`input\` (field mein har key), \`change\` (field pakka hone par), \`submit\`, \`keydown\`/\`keyup\`, \`focus\`/\`blur\` (aur bubble hone wale \`focusin\`/\`focusout\`), \`pointerdown\`/\`pointermove\`/\`pointerup\` (mouse, pen aur touch ek saath), \`mouseenter\`/\`mouseleave\`, \`scroll\`, \`resize\`, \`DOMContentLoaded\` (HTML taiyaar) aur \`load\` (images bhi).` },
        {
          exercise: {
            task: { en: 'Make the `#plus` button add 1 to the number in `#count` every time it is clicked.', hi: '`#plus` button ko aisa banao ki har click par `#count` ka number 1 badhe.' },
            html: '<button id="plus">+1</button> <span id="count">0</span>',
            starter: 'const plus = document.getElementById("plus");\nconst count = document.getElementById("count");\n',
            test: "const p = document.getElementById('plus'); p.click(); p.click(); p.click(); return document.getElementById('count').textContent === '3';",
            solution: 'const plus = document.getElementById("plus");\nconst count = document.getElementById("count");\nplus.addEventListener("click", () => {\n  count.textContent = Number(count.textContent) + 1;\n});',
          },
        },
      ],
    },
    {
      id: 'storage-cookies',
      title: { en: 'Web Storage, cookies and IndexedDB', hi: 'Web Storage, cookies aur IndexedDB' },
      blocks: [
        { en: `Ways to remember things in the browser:

| | localStorage | sessionStorage | Cookies | IndexedDB |
|---|---|---|---|---|
| Lasts | until cleared | until the tab closes | until it expires | until cleared |
| Size | ~5 MB | ~5 MB | ~4 KB each | hundreds of MB |
| Sent to the server | no | no | **yes, with every request** | no |
| API | simple, synchronous | simple, synchronous | one awkward string | async, transactions |
| Good for | settings, drafts | one-visit state | login sessions (set by the server) | offline apps, big data |

Web Storage stores **strings only**: save objects with \`JSON.stringify\` and read them with \`JSON.parse\`. Methods: \`setItem\`, \`getItem\` (returns \`null\` if missing), \`removeItem\`, \`clear\`, \`key(i)\`, \`length\`. Other tabs of the same site hear changes through the \`storage\` event.

Each site (origin) has its own storage; never keep passwords or tokens there, since any script on the page can read it.`,
          hi: `Browser mein cheezein yaad rakhne ke tareeke:

| | localStorage | sessionStorage | Cookies | IndexedDB |
|---|---|---|---|---|
| Kab tak | mitane tak | tab band hone tak | expire hone tak | mitane tak |
| Size | ~5 MB | ~5 MB | har ek ~4 KB | sau MB tak |
| Server ko jaata hai | nahi | nahi | **haan, har request ke saath** | nahi |
| API | aasaan, synchronous | aasaan, synchronous | ek bekaar si string | async, transactions |
| Kiske liye | settings, drafts | ek visit ki state | login sessions (server set karta hai) | offline apps, bada data |

Web Storage **sirf strings** rakhta hai: objects \`JSON.stringify\` se save karo aur \`JSON.parse\` se padho. Methods: \`setItem\`, \`getItem\` (na ho to \`null\`), \`removeItem\`, \`clear\`, \`key(i)\`, \`length\`. Usi site ke doosre tabs ko badlaav \`storage\` event se pata chalta hai.

Har site (origin) ka apna storage hota hai; passwords ya tokens wahan kabhi mat rakho, page ki koi bhi script unhe padh sakti hai.` },
        { tip: { en: 'In this practice sandbox, storage and cookies start empty on every Run. On a real website they stay.', hi: 'Is practice sandbox mein har Run par storage aur cookies khaali shuru hote hain. Asli website par ye bane rehte hain.' } },
        { code: c`const settings = { theme: "dark", fontSize: 18, lang: "hi" };
localStorage.setItem("settings", JSON.stringify(settings));
localStorage.setItem("visits", "1");

const saved = JSON.parse(localStorage.getItem("settings") ?? "{}");
console.log(saved.theme, saved.fontSize, typeof localStorage.getItem("visits"));
localStorage.setItem("visits", Number(localStorage.getItem("visits")) + 1);
console.log("visits:", localStorage.getItem("visits"), "| missing key:", localStorage.getItem("nope"));
for (let i = 0; i < localStorage.length; i++) console.log("key", i, localStorage.key(i));
localStorage.removeItem("visits");
sessionStorage.setItem("step", "3");
console.log("session step:", sessionStorage.getItem("step"));

// Cookies: one string of "name=value" pairs
function setCookie(name, value, days = 7) {
  document.cookie = ‹¤{encodeURIComponent(name)}=¤{encodeURIComponent(value)}; max-age=¤{days * 86400}; path=/; SameSite=Lax‹;
}
function getCookie(name) {
  return document.cookie.split("; ").map((p) => p.split("=")).find(([k]) => decodeURIComponent(k) === name)?.[1];
}
setCookie("city", "New Delhi");
setCookie("lang", "hi");
console.log(document.cookie, "| city =", decodeURIComponent(getCookie("city")));
document.cookie = "lang=; max-age=0";              // delete by expiring
console.log(document.cookie);` },
        { en: `Cookie attributes: \`max-age\` or \`expires\` (otherwise it disappears when the browser closes), \`path\`, \`domain\`, \`Secure\` (HTTPS only), \`SameSite=Lax|Strict|None\` (protects against cross-site request forgery). Cookies the server marks \`HttpOnly\` can't be read by JavaScript at all, which is how login cookies should be set.

**IndexedDB** is a real database in the browser: object stores, indexes and transactions, all asynchronous. Its raw API is wordy (below), so most apps use a small wrapper library like \`idb\`.`,
          hi: `Cookie attributes: \`max-age\` ya \`expires\` (warna browser band hote hi gayab), \`path\`, \`domain\`, \`Secure\` (sirf HTTPS), \`SameSite=Lax|Strict|None\` (cross-site request forgery se bachata hai). Server jin cookies ko \`HttpOnly\` mark karta hai unhe JavaScript padh hi nahi sakti, login cookies aise hi set honi chahiye.

**IndexedDB** browser ke andar asli database hai: object stores, indexes aur transactions, sab asynchronous. Iska seedha API lamba hai (neeche), isliye zyaadatar apps \`idb\` jaisi chhoti wrapper library use karti hain.` },
        { run: false, code: c`// IndexedDB: open a database, create a store, add and read records
const request = indexedDB.open("school", 1);

request.onupgradeneeded = () => {                       // first time, or a new version
  const db = request.result;
  const store = db.createObjectStore("students", { keyPath: "id", autoIncrement: true });
  store.createIndex("byCity", "city");
};

request.onsuccess = () => {
  const db = request.result;
  const tx = db.transaction("students", "readwrite");
  const store = tx.objectStore("students");
  store.add({ name: "Asha", city: "Delhi" });
  store.add({ name: "Ravi", city: "Pune" });

  tx.oncomplete = () => {
    const read = db.transaction("students").objectStore("students").index("byCity").getAll("Delhi");
    read.onsuccess = () => console.log("Delhi students:", read.result);
  };
};
request.onerror = () => console.error("Could not open DB", request.error);

// Listen for changes made in another tab
window.addEventListener("storage", (e) => console.log(e.key, "changed from", e.oldValue, "to", e.newValue));` },
        {
          exercise: {
            task: { en: 'Save the object `{ theme: "dark", size: 18 }` in `localStorage` under the key `"prefs"` (as JSON). Then read it back and print `theme` and `size` on one line: `dark 18`.', hi: 'Object `{ theme: "dark", size: 18 }` ko `localStorage` mein key `"prefs"` par (JSON ki tarah) save karo. Phir wapas padho aur `theme` va `size` ek line mein print karo: `dark 18`.' },
            starter: 'const prefs = { theme: "dark", size: 18 };\n',
            expect: 'dark 18',
            solution: 'const prefs = { theme: "dark", size: 18 };\nlocalStorage.setItem("prefs", JSON.stringify(prefs));\nconst back = JSON.parse(localStorage.getItem("prefs"));\nconsole.log(back.theme, back.size);',
          },
        },
      ],
    },
    {
      id: 'bom-apis',
      title: { en: 'Window, location, history, navigator and device APIs', hi: 'Window, location, history, navigator aur device APIs' },
      blocks: [
        { en: `The **BOM** (Browser Object Model) is everything around the page:

- **\`window\`**: the global object. \`innerWidth\`/\`innerHeight\` (viewport), \`devicePixelRatio\`, \`scrollY\`, \`scrollTo({ top: 0, behavior: "smooth" })\`, \`open\`, timers.
- **\`screen\`**: the physical screen: \`screen.width\`, \`screen.height\`, \`screen.orientation.type\`.
- **\`location\`**: the current URL: \`href\`, \`pathname\`, \`search\`, \`hash\`; \`location.assign(url)\` navigates, \`location.reload()\` refreshes. Parse any address with \`new URL(text)\` and read query values with \`url.searchParams.get("q")\`.
- **\`history\`**: \`back()\`, \`forward()\`, and \`pushState(state, "", "/new-url")\`, which changes the address **without** reloading. Single-page apps use it, then listen for \`popstate\` when the user presses Back.
- **\`navigator\`**: \`language\`, \`onLine\`, \`clipboard.writeText()\`, \`share()\`, \`geolocation\`, \`userAgent\`.
- **Dialogs**: \`alert\`, \`confirm\`, \`prompt\` freeze the whole page until answered; build your own dialogs (\`<dialog>\`) instead.

**Detect features, not browsers.** Reading \`userAgent\` to guess the browser breaks constantly. Ask directly: \`if ("share" in navigator)\`, \`if (CSS.supports("display: grid"))\`.`,
          hi: `**BOM** (Browser Object Model) page ke aas-paas ka sab kuch hai:

- **\`window\`**: global object. \`innerWidth\`/\`innerHeight\` (viewport), \`devicePixelRatio\`, \`scrollY\`, \`scrollTo({ top: 0, behavior: "smooth" })\`, \`open\`, timers.
- **\`screen\`**: asli screen: \`screen.width\`, \`screen.height\`, \`screen.orientation.type\`.
- **\`location\`**: abhi ka URL: \`href\`, \`pathname\`, \`search\`, \`hash\`; \`location.assign(url)\` doosre page par le jaata hai, \`location.reload()\` refresh karta hai. Koi bhi address \`new URL(text)\` se parse karo aur query values \`url.searchParams.get("q")\` se padho.
- **\`history\`**: \`back()\`, \`forward()\`, aur \`pushState(state, "", "/new-url")\`, jo **bina** reload ke address badalta hai. Single-page apps ise use karti hain, phir user ke Back dabane par \`popstate\` sunti hain.
- **\`navigator\`**: \`language\`, \`onLine\`, \`clipboard.writeText()\`, \`share()\`, \`geolocation\`, \`userAgent\`.
- **Dialogs**: \`alert\`, \`confirm\`, \`prompt\` jawab milne tak poora page jama dete hain; inki jagah apne dialogs (\`<dialog>\`) banao.

**Browser nahi, feature check karo.** \`userAgent\` padh kar browser ka andaaza baar-baar tootta hai. Seedha poocho: \`if ("share" in navigator)\`, \`if (CSS.supports("display: grid"))\`.` },
        { code: c`console.log("viewport:", innerWidth, "x", innerHeight, "| pixel ratio:", devicePixelRatio);
console.log("screen:", screen.width, "x", screen.height, "| orientation:", screen.orientation?.type);
console.log("language:", navigator.language, "| online:", navigator.onLine);
console.log("this page's URL:", location.href);

const url = new URL("https://codeseekho.in/learn/python?level=advanced&page=3#loops");
console.log(url.hostname, url.pathname, url.hash);
console.log("level =", url.searchParams.get("level"), "| page + 1 =", Number(url.searchParams.get("page")) + 1);
url.searchParams.set("page", "4");
url.searchParams.append("lang", "hi");
console.log(url.toString());
console.log(Object.fromEntries(new URLSearchParams("q=sql+joins&sort=new")));

history.pushState({ tab: "practice" }, "", "#practice");
console.log("history state:", JSON.stringify(history.state));
window.addEventListener("popstate", (e) => console.log("user went back to", e.state));

const features = { share: "share" in navigator, clipboard: "clipboard" in navigator, geolocation: "geolocation" in navigator,
  notifications: "Notification" in window, vibrate: "vibrate" in navigator, serviceWorker: "serviceWorker" in navigator };
console.log(features);` },
        { en: `**requestAnimationFrame(callback)** asks the browser to call you right before the next screen refresh (usually 60 times a second). It is the right tool for animation loops: it stays in sync with the display, receives a precise timestamp, and pauses in background tabs. \`cancelAnimationFrame(id)\` stops it.`,
          hi: `**requestAnimationFrame(callback)** browser se kehta hai ki agle screen refresh se theek pehle aapko call kare (aam taur par second mein 60 baar). Animation loops ke liye yahi sahi tool hai: display ke saath sync rehta hai, sahi timestamp deta hai, aur background tabs mein ruk jaata hai. \`cancelAnimationFrame(id)\` ise rokta hai.` },
        { lang: 'js', html: '<canvas id="c" width="300" height="120" style="background:#111;border-radius:12px;width:100%;max-width:300px"></canvas>', code: c`const ctx = document.getElementById("c").getContext("2d");
let x = 20, speed = 150;                     // pixels per second
let last = performance.now(), frameCount = 0;

function frame(now) {
  const dt = (now - last) / 1000;            // seconds since the last frame
  last = now;
  x += speed * dt;
  if (x > 280 || x < 20) speed = -speed;     // bounce
  ctx.clearRect(0, 0, 300, 120);
  ctx.fillStyle = "#FF9F0A";
  ctx.beginPath(); ctx.arc(x, 60, 18, 0, Math.PI * 2); ctx.fill();
  if (++frameCount < 600) requestAnimationFrame(frame);   // about 10 seconds
}
requestAnimationFrame(frame);
setTimeout(() => console.log("frames drawn in 1 second:", frameCount), 1000);` },
        { en: `**Device APIs** need the user's permission and a secure (HTTPS) page, so they can't run inside this practice box. This is how each one is used on a real site:`,
          hi: `**Device APIs** ko user ki ijaazat aur surakshit (HTTPS) page chahiye, isliye ye is practice box mein nahi chal sakti. Asli site par har ek aise use hoti hai:` },
        { run: false, code: c`// Location (asks for permission)
navigator.geolocation.getCurrentPosition(
  (pos) => console.log("You are at", pos.coords.latitude, pos.coords.longitude, "±", pos.coords.accuracy, "m"),
  (err) => console.log("No location:", err.message),
  { enableHighAccuracy: true, timeout: 10000 }
);

// Notifications
const permission = await Notification.requestPermission();
if (permission === "granted") new Notification("CodeSeekho", { body: "Your daily lesson is ready!" });

// Vibration (phones): vibrate 200 ms, pause 100 ms, vibrate 200 ms
navigator.vibrate?.([200, 100, 200]);

// Battery (Chrome on Android/desktop only)
const battery = await navigator.getBattery?.();
if (battery) console.log("Battery", battery.level * 100 + "%", battery.charging ? "charging" : "on battery");

// Share sheet and clipboard
await navigator.share?.({ title: "CodeSeekho", url: "https://codeseekho.in" });
await navigator.clipboard.writeText("Copied from JavaScript");

// Native dialogs block the page; prefer <dialog>
if (confirm("Delete this note?")) console.log("deleted");
const city = prompt("Your city?", "Pune");` },
        {
          exercise: {
            task: { en: 'Parse the address with `new URL`, then print the `q` value, the `page` value **plus 1** as a number, and the hash, on one line: `python 3 #results`.', hi: 'Address ko `new URL` se parse karo, phir `q` ki value, `page` ki value **plus 1** (number), aur hash ek line mein print karo: `python 3 #results`.' },
            starter: 'const address = "https://codeseekho.in/search?q=python&page=2#results";\n',
            expect: 'python 3 #results',
            solution: 'const address = "https://codeseekho.in/search?q=python&page=2#results";\nconst url = new URL(address);\nconsole.log(url.searchParams.get("q"), Number(url.searchParams.get("page")) + 1, url.hash);',
          },
        },
      ],
    },
    {
      id: 'web-components',
      title: { en: 'Web Components: custom elements and Shadow DOM', hi: 'Web Components: custom elements aur Shadow DOM' },
      blocks: [
        { en: `**Web Components** let you invent your own HTML tags that work in any page or framework.

1. **Custom element**: a class that \`extends HTMLElement\`, registered with \`customElements.define("star-rating", StarRating)\`. The name **must contain a hyphen**.
2. **Lifecycle callbacks**: \`connectedCallback()\` (added to the page: render here), \`disconnectedCallback()\` (removed: clean up), \`attributeChangedCallback(name, old, value)\` for attributes listed in \`static observedAttributes\`.
3. **Shadow DOM**: \`this.attachShadow({ mode: "open" })\` gives the element a private DOM tree. CSS inside it doesn't leak out, and page CSS doesn't leak in.
4. **\`<template>\`** holds inert markup to clone, and **\`<slot>\`** marks where the user's own content goes inside your component.`,
          hi: `**Web Components** se apne khud ke HTML tags bana sakte ho jo kisi bhi page ya framework mein chalein.

1. **Custom element**: ek class jo \`extends HTMLElement\` kare, \`customElements.define("star-rating", StarRating)\` se register. Naam mein **hyphen zaroori** hai.
2. **Lifecycle callbacks**: \`connectedCallback()\` (page mein juda: yahan render karo), \`disconnectedCallback()\` (hata: saaf karo), \`static observedAttributes\` mein likhe attributes ke liye \`attributeChangedCallback(name, old, value)\`.
3. **Shadow DOM**: \`this.attachShadow({ mode: "open" })\` element ko ek private DOM tree deta hai. Andar ki CSS bahar nahi jaati, aur page ki CSS andar nahi aati.
4. **\`<template>\`** clone karne ke liye bekaar pada markup rakhta hai, aur **\`<slot>\`** batata hai ki user ka apna content component ke andar kahan jaayega.` },
        { lang: 'js', html: '<p>Rating: <star-rating value="3"></star-rating></p>\n<p>Rating: <star-rating value="5"></star-rating></p>\n<info-card><b slot="title">Tip of the day</b>Practise for 20 minutes daily.</info-card>\n<button id="up">Increase first rating</button>\n<template id="card-tpl"><style>.card{border:2px solid #7B4FE0;border-radius:12px;padding:10px;margin-top:10px} h4{margin:0 0 6px;color:#7B4FE0}</style><div class="card"><h4><slot name="title">Untitled</slot></h4><slot></slot></div></template>', code: c`class StarRating extends HTMLElement {
  static observedAttributes = ["value"];
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { this.render(); }
  render() {
    const v = Number(this.getAttribute("value") ?? 0);
    this.shadowRoot.innerHTML = ‹
      <style> span { color: gold; font-size: 22px; letter-spacing: 2px; } .off { color: #ccc; } </style>
      ¤{[1, 2, 3, 4, 5].map((i) => ‹<span class="¤{i <= v ? "" : "off"}">★</span>‹).join("")}‹;
  }
}
customElements.define("star-rating", StarRating);

class InfoCard extends HTMLElement {
  connectedCallback() {
    const tpl = document.getElementById("card-tpl");
    this.attachShadow({ mode: "open" }).append(tpl.content.cloneNode(true));
  }
}
customElements.define("info-card", InfoCard);

document.getElementById("up").addEventListener("click", () => {
  const first = document.querySelector("star-rating");
  first.setAttribute("value", Math.min(5, Number(first.getAttribute("value")) + 1));
  console.log("value is now", first.getAttribute("value"));
});
console.log("defined?", !!customElements.get("star-rating"));` },
        {
          exercise: {
            task: { en: 'Define a custom element `<hello-name>` that shows `Hello, <name>!` using its `name` attribute. Put the text in a shadow root.', hi: 'Custom element `<hello-name>` banao jo apne `name` attribute se `Hello, <name>!` dikhaye. Text shadow root mein rakho.' },
            html: '<hello-name name="Asha"></hello-name>',
            starter: 'class HelloName extends HTMLElement {\n\n}\n',
            test: "const el = document.querySelector('hello-name'); return !!customElements.get('hello-name') && !!el.shadowRoot && el.shadowRoot.textContent.trim() === 'Hello, Asha!';",
            solution: 'class HelloName extends HTMLElement {\n  connectedCallback() {\n    this.attachShadow({ mode: "open" }).textContent = `Hello, ${this.getAttribute("name")}!`;\n  }\n}\ncustomElements.define("hello-name", HelloName);',
          },
        },
      ],
    },
    {
      id: 'files-binary',
      title: { en: 'Files, Blobs, binary data and Web Crypto', hi: 'Files, Blobs, binary data aur Web Crypto' },
      blocks: [
        { en: `**Binary data**
- An \`ArrayBuffer\` is a block of raw bytes. You read and write it through **typed arrays** like \`Uint8Array\` (0–255), \`Int16Array\`, \`Float32Array\`, or a \`DataView\` for mixed types.
- \`new TextEncoder().encode("नमस्ते")\` turns text into UTF-8 bytes; \`TextDecoder\` does the reverse.
- **Base64** writes bytes as plain letters (for data URLs, emails): \`btoa\` and \`atob\` (ASCII only; encode Unicode to bytes first).

**Files**
- A \`Blob\` is binary data with a MIME type; a \`File\` is a Blob with a name and date. Read either with \`await blob.text()\`, \`await blob.arrayBuffer()\`, or the older \`FileReader\`.
- \`<input type="file">\` gives \`input.files\`. \`URL.createObjectURL(blob)\` makes a temporary link to show or download it (free it later with \`revokeObjectURL\`).
- **Downloading** generated content: make a Blob, link to it with an \`<a download="name.txt">\` and click it.

**Web Crypto**: \`crypto.getRandomValues(new Uint8Array(16))\` and \`crypto.randomUUID()\` give secure randomness; \`crypto.subtle.digest("SHA-256", bytes)\` hashes; \`subtle\` can also encrypt, decrypt and sign.`,
          hi: `**Binary data**
- \`ArrayBuffer\` kachche bytes ka ek block hai. Ise **typed arrays** jaise \`Uint8Array\` (0–255), \`Int16Array\`, \`Float32Array\`, ya mixed types ke liye \`DataView\` se padhte-likhte hain.
- \`new TextEncoder().encode("नमस्ते")\` text ko UTF-8 bytes banata hai; \`TextDecoder\` ulta.
- **Base64** bytes ko saade letters mein likhta hai (data URLs, emails ke liye): \`btoa\` aur \`atob\` (sirf ASCII; Unicode ko pehle bytes mein badlo).

**Files**
- \`Blob\` MIME type wala binary data hai; \`File\` naam aur date wala Blob. Dono \`await blob.text()\`, \`await blob.arrayBuffer()\`, ya purane \`FileReader\` se padho.
- \`<input type="file">\` \`input.files\` deta hai. \`URL.createObjectURL(blob)\` use dikhane ya download karne ke liye ek temporary link banata hai (baad mein \`revokeObjectURL\` se chhodo).
- Bane hue content ko **download** karna: Blob banao, \`<a download="name.txt">\` se link karo aur click karo.

**Web Crypto**: \`crypto.getRandomValues(new Uint8Array(16))\` aur \`crypto.randomUUID()\` surakshit randomness dete hain; \`crypto.subtle.digest("SHA-256", bytes)\` hash banata hai; \`subtle\` encrypt, decrypt aur sign bhi kar sakta hai.` },
        { code: c`const buf = new ArrayBuffer(8);
const bytes = new Uint8Array(buf);
bytes.set([72, 105, 33]);
console.log(bytes, "| as text:", new TextDecoder().decode(bytes.slice(0, 3)));

const view = new DataView(buf);
view.setUint16(4, 2026);
console.log("read back:", view.getUint16(4), "| bytes now:", [...bytes].join(" "));

const hindi = new TextEncoder().encode("नमस्ते");
console.log("नमस्ते is", hindi.length, "UTF-8 bytes:", [...hindi].map((b) => b.toString(16)).join(" "));

console.log(btoa("CodeSeekho"), atob("Q29kZVNlZWtobw=="));
const toBase64 = (text) => btoa(String.fromCharCode(...new TextEncoder().encode(text)));
console.log("Unicode-safe base64:", toBase64("₹ 500"));

console.log("UUID:", crypto.randomUUID());
console.log("random bytes:", [...crypto.getRandomValues(new Uint8Array(6))]);
const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("hello"));
console.log("SHA-256(hello):", [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join(""));` },
        { lang: 'js', html: '<p><input type="file" id="file"></p>\n<p id="info">Pick a text file or an image.</p>\n<img id="preview" style="max-width:200px;border-radius:10px" alt="">\n<p><a id="dl">Download a generated file</a></p>', code: c`const notes = "My notes\n- Loops\n- Functions\n";
const blob = new Blob([notes], { type: "text/plain" });
const link = document.getElementById("dl");
link.href = URL.createObjectURL(blob);
link.download = "notes.txt";
console.log("generated blob:", blob.size, "bytes,", blob.type);
blob.text().then((t) => console.log("blob says:", t.split("\n")[0]));

document.getElementById("file").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  document.getElementById("info").textContent = ‹¤{file.name} · ¤{file.type || "unknown"} · ¤{(file.size / 1024).toFixed(1)} KB‹;
  if (file.type.startsWith("image/")) {
    document.getElementById("preview").src = URL.createObjectURL(file);
  } else {
    const text = await file.text();
    console.log("first line:", text.split("\n")[0]);
    const reader = new FileReader();                       // the older event-based way
    reader.onload = () => console.log("FileReader got", reader.result.length, "characters");
    reader.readAsText(file);
  }
});` },
        {
          exercise: {
            task: { en: 'Write `async function sha256Hex(text)` that returns the SHA-256 hash of `text` as a lowercase hex string. The last line prints the hash of `"codeseekho"`.', hi: '`async function sha256Hex(text)` likho jo `text` ka SHA-256 hash lowercase hex string ki tarah lautaye. Aakhri line `"codeseekho"` ka hash print karti hai.' },
            starter: 'async function sha256Hex(text) {\n\n}\nsha256Hex("codeseekho").then((h) => console.log(h));\n',
            expect: 'c2b8dd612c619072b3e616856edeffe60d67d69029513351233b432eb938c307',
            solution: 'async function sha256Hex(text) {\n  const bytes = new TextEncoder().encode(text);\n  const hash = await crypto.subtle.digest("SHA-256", bytes);\n  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");\n}\nsha256Hex("codeseekho").then((h) => console.log(h));',
          },
        },
      ],
    },
    {
      id: 'messaging-workers',
      title: { en: 'Same-origin, postMessage, Web Workers, WebSockets, SSE', hi: 'Same-origin, postMessage, Web Workers, WebSockets, SSE' },
      blocks: [
        { en: `**The same-origin policy**: a page's **origin** is its scheme + host + port (\`https://codeseekho.in:443\`). Scripts can freely read data only from their own origin. Talking to another origin needs that server's permission through **CORS** headers (\`Access-Control-Allow-Origin\`), or a safe messaging channel.

**\`postMessage\`** sends data between windows, tabs, iframes and workers even across origins: \`otherWindow.postMessage(data, "https://their-site.com")\`. The receiver listens for \`message\` events and **must check \`event.origin\`** before trusting the data. A \`MessageChannel\` gives two connected ports for private two-way chat.

**Web Workers** run JavaScript on a **separate thread**, so heavy work (big calculations, parsing large files) doesn't freeze the page. Workers can't touch the DOM; they talk to the page only by \`postMessage\` and the \`message\` event.`,
          hi: `**Same-origin policy**: page ka **origin** uska scheme + host + port hai (\`https://codeseekho.in:443\`). Scripts sirf apne origin ka data bina rok-tok padh sakti hain. Doosre origin se baat karne ke liye us server ki **CORS** headers (\`Access-Control-Allow-Origin\`) se ijaazat chahiye, ya ek surakshit messaging channel.

**\`postMessage\`** windows, tabs, iframes aur workers ke beech data bhejta hai, alag origins mein bhi: \`otherWindow.postMessage(data, "https://their-site.com")\`. Paane wala \`message\` events sunta hai aur data par bharosa karne se pehle **\`event.origin\` zaroor check kare**. \`MessageChannel\` private do-taraf baat ke liye do jude ports deta hai.

**Web Workers** JavaScript ko **alag thread** par chalate hain, taaki bhaari kaam (badi calculations, badi files parse karna) page ko jama na de. Workers DOM chhoo nahi sakte; page se sirf \`postMessage\` aur \`message\` event se baat karte hain.` },
        { code: c`// A worker built from a string (normally it is its own file: new Worker("primes.js"))
const workerCode = ‹
  self.onmessage = (e) => {
    const limit = e.data;
    let count = 0;
    for (let n = 2; n <= limit; n++) {
      let prime = true;
      for (let d = 2; d * d <= n; d++) if (n % d === 0) { prime = false; break; }
      if (prime) count++;
    }
    self.postMessage({ limit, count });
  };‹;
const worker = new Worker(URL.createObjectURL(new Blob([workerCode], { type: "text/javascript" })));
worker.onmessage = (e) => {
  console.log(‹worker: there are ¤{e.data.count} primes up to ¤{e.data.limit}‹);
  worker.terminate();
};
worker.postMessage(200000);
console.log("page is still free while the worker counts…");

// Two connected ports
const { port1, port2 } = new MessageChannel();
port2.onmessage = (e) => { console.log("port2 got:", e.data); port2.postMessage("pong"); };
port1.onmessage = (e) => console.log("port1 got:", e.data);
port1.postMessage("ping");

// A window can message itself (or an iframe, popup, parent)
window.addEventListener("message", (e) => {
  if (e.data?.type === "greeting") console.log("message event:", e.data.text, "| origin:", e.origin);
});
window.postMessage({ type: "greeting", text: "namaste" }, "*");` },
        { en: `**Live updates from a server**
- **WebSocket**: a two-way connection that stays open. Both sides can send at any time. Use it for chat, multiplayer games and live collaboration.
- **Server-Sent Events** (\`EventSource\`): a one-way stream from server to browser over normal HTTP, with automatic reconnection. Perfect for notifications, live scores, progress bars.

Both need a server, so here is the browser side and a tiny server side to read (no Run button):`,
          hi: `**Server se live updates**
- **WebSocket**: do-taraf connection jo khula rehta hai. Dono taraf kabhi bhi bhej sakte hain. Chat, multiplayer games aur live collaboration ke liye.
- **Server-Sent Events** (\`EventSource\`): normal HTTP par server se browser tak ek-taraf stream, apne aap dobara jud-ta hai. Notifications, live scores, progress bars ke liye perfect.

Dono ko server chahiye, isliye yahan browser wala hissa aur padhne ke liye chhota server wala hissa hai (Run button nahi):` },
        { run: false, code: c`// Browser: WebSocket
const socket = new WebSocket("wss://chat.example.com/room/42");
socket.addEventListener("open", () => socket.send(JSON.stringify({ type: "join", user: "Asha" })));
socket.addEventListener("message", (e) => console.log("server says", JSON.parse(e.data)));
socket.addEventListener("close", () => console.log("disconnected"));

// Browser: Server-Sent Events
const events = new EventSource("/scores");
events.addEventListener("message", (e) => console.log("score update:", e.data));
events.addEventListener("goal", (e) => console.log("GOAL!", e.data));   // named events

// Server (Node.js with Express) sending SSE
app.get("/scores", (req, res) => {
  res.set({ "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
  const timer = setInterval(() => res.write(‹data: India 245/3\n\n‹), 2000);
  req.on("close", () => clearInterval(timer));
});

// Server: allow another origin to call this API (CORS)
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "https://codeseekho.in");
  next();
});` },
        {
          exercise: {
            task: { en: 'Create a worker (from a Blob) that replies with the **square** of any number it receives. Send it `7` and print `Square: 49` when the answer comes back.', hi: 'Ek worker (Blob se) banao jo mile hue number ka **square** wapas bheje. Use `7` bhejo aur jawab aane par `Square: 49` print karo.' },
            starter: 'const code = "self.onmessage = (e) => { /* reply here */ };";\n',
            expect: 'Square: 49',
            solution: 'const code = "self.onmessage = (e) => { self.postMessage(e.data * e.data); };";\nconst worker = new Worker(URL.createObjectURL(new Blob([code], { type: "text/javascript" })));\nworker.onmessage = (e) => console.log("Square: " + e.data);\nworker.postMessage(7);',
          },
        },
      ],
    },
  ],
};

export const proJs = {
  title: { en: 'Professional JavaScript', hi: 'Professional JavaScript' },
  lessons: [
    {
      id: 'modules',
      title: { en: 'Modules: from namespaces to import/export', hi: 'Modules: namespaces se import/export tak' },
      blocks: [
        { en: `Big programs are split into files that share only what they choose. JavaScript got there in steps:

1. **Global variables**: every script shares one global scope, so names clash.
2. **Namespacing**: put everything in one object, \`const App = { utils: {…}, ui: {…} }\`.
3. **The module pattern**: an IIFE returns only a public API; everything else stays private in the closure.
4. **CommonJS** (Node.js): \`const fs = require("fs")\` and \`module.exports = …\`.
5. **ES modules** (the standard today, in browsers and Node):
   - \`export function add() {}\`, \`export const PI = 3.14\` (named), \`export default class App {}\` (one default).
   - \`import { add, PI } from "./math.js"\`, \`import App from "./app.js"\`, \`import * as math from "./math.js"\`, rename with \`as\`.
   - Load with \`<script type="module" src="main.js">\`. Modules are deferred, always strict, have their own scope, run once even if imported many times, and allow top-level \`await\`.
   - \`await import("./big-feature.js")\` loads code only when it's needed.

**Bundlers and transpilers** (Vite, webpack, esbuild, Babel, TypeScript) combine many modules into a few files, shrink them, and convert new syntax for older browsers.`,
          hi: `Bade programs files mein bante hain jo sirf wahi share karti hain jo chunti hain. JavaScript yahan kadam-kadam pahunchi:

1. **Global variables**: har script ek hi global scope share karti hai, isliye naam takraate hain.
2. **Namespacing**: sab kuch ek object mein, \`const App = { utils: {…}, ui: {…} }\`.
3. **Module pattern**: IIFE sirf public API lautata hai; baaki sab closure mein private.
4. **CommonJS** (Node.js): \`const fs = require("fs")\` aur \`module.exports = …\`.
5. **ES modules** (aaj ka standard, browsers aur Node dono mein):
   - \`export function add() {}\`, \`export const PI = 3.14\` (named), \`export default class App {}\` (ek default).
   - \`import { add, PI } from "./math.js"\`, \`import App from "./app.js"\`, \`import * as math from "./math.js"\`, \`as\` se naam badlo.
   - \`<script type="module" src="main.js">\` se load karo. Modules deferred hote hain, hamesha strict, apna scope, kitni bhi baar import ho ek hi baar chalte hain, aur top-level \`await\` chalta hai.
   - \`await import("./big-feature.js")\` code tabhi load karta hai jab zaroorat ho.

**Bundlers aur transpilers** (Vite, webpack, esbuild, Babel, TypeScript) kai modules ko kuch files mein jodte hain, chhota karte hain, aur purane browsers ke liye naya syntax badalte hain.` },
        { code: c`// The module pattern: private state, public API
const Cart = (() => {
  const items = [];                                // private
  const format = (n) => "₹" + n.toFixed(2);        // private helper
  return {
    add(name, price) { items.push({ name, price }); return this; },
    total() { return format(items.reduce((s, i) => s + i.price, 0)); },
    get count() { return items.length; },
  };
})();
Cart.add("Pen", 20).add("Notebook", 65.5);
console.log(Cart.count, Cart.total(), "| items visible?", Cart.items);

// Namespacing
const CodeSeekho = { version: "2.0", utils: { slug: (s) => s.toLowerCase().replace(/\s+/g, "-") } };
console.log(CodeSeekho.utils.slug("Learn Python Fast"));` },
        { en: `Real ES modules need separate files. Here we create two module files in memory with Blob URLs and import them, so you can watch \`export\` and \`import\` work:`,
          hi: `Asli ES modules ko alag files chahiye. Yahan hum memory mein Blob URLs se do module files banate hain aur import karte hain, taaki \`export\` aur \`import\` ko kaam karte dekh sako:` },
        { code: c`const file = (code) => URL.createObjectURL(new Blob([code], { type: "text/javascript" }));

const mathUrl = file(‹
  export const PI = 3.14159;
  export function area(r) { return PI * r * r; }
  export default function greet(name) { return "Namaste, " + name; }
‹);
const math = await import(mathUrl);               // dynamic import
console.log(math.PI, math.area(2).toFixed(2), math.default("Riya"));

const appUrl = file(‹
  import greet, { area as circleArea } from "¤{mathUrl}";
  export const report = greet("Arjun") + " | area(1) = " + circleArea(1);
‹);
const { report } = await import(appUrl);
console.log(report);
console.log("module namespace keys:", Object.keys(math));` },
        { run: false, code: c`// math.js
export const PI = 3.14159;
export function area(r) { return PI * r * r; }
export default function greet(name) { return ‹Namaste, ¤{name}‹; }

// main.js
import greet, { area, PI } from "./math.js";
import * as utils from "./utils.js";
console.log(greet("Asha"), area(2), PI);
document.querySelector("#chart-btn").addEventListener("click", async () => {
  const { drawChart } = await import("./chart.js");     // loaded only when needed
  drawChart();
});

// index.html
// <script type="module" src="main.js"></script>

// Node.js CommonJS (older style)
const fs = require("fs");
module.exports = { readConfig: () => JSON.parse(fs.readFileSync("config.json", "utf8")) };` },
        {
          exercise: {
            task: { en: 'Write a module-pattern `Counter` (an IIFE) with `increment()` and `value()`. The count itself must stay private.', hi: 'Module-pattern wala `Counter` (IIFE) likho jisme `increment()` aur `value()` hon. Count khud private rahe.' },
            starter: 'const Counter = (() => {\n\n})();\n',
            test: "Counter.increment(); Counter.increment(); return Counter.value() === 2 && Object.keys(Counter).every((k) => typeof Counter[k] === 'function');",
            solution: 'const Counter = (() => {\n  let count = 0;\n  return {\n    increment() { count++; },\n    value() { return count; },\n  };\n})();',
          },
        },
      ],
    },
    {
      id: 'design-patterns',
      title: { en: 'Design patterns in JavaScript', hi: 'JavaScript mein design patterns' },
      blocks: [
        { en: `Design patterns are named, proven solutions to problems that keep coming up.

**Creational** (how objects get made)
- **Singleton**: exactly one shared instance (a settings store, a logger). In modules, simply exporting one object is a singleton.
- **Factory**: a function that decides which object to create, so callers don't use \`new\` with many classes.
- **Builder / fluent API**: set options step by step with chained calls, then \`build()\`.

**Structural and behavioural** (how objects work together)
- **Observer / pub-sub**: objects subscribe to events and are notified when something happens (DOM events, \`EventEmitter\`).
- **Strategy**: swap an algorithm at run time by passing a different function or object.
- **Decorator**: wrap a function to add behaviour (logging, caching, timing) without changing it.
- **Command**: wrap actions as objects so they can be queued or undone.`,
          hi: `Design patterns baar-baar aane wali problems ke naam wale, aazmaaye hue hal hain.

**Creational** (objects kaise bante hain)
- **Singleton**: bilkul ek shared instance (settings store, logger). Modules mein ek object export karna hi singleton hai.
- **Factory**: function jo tay kare kaunsa object banana hai, taaki call karne wale kai classes par \`new\` na lagayein.
- **Builder / fluent API**: chained calls se options ek-ek karke set karo, phir \`build()\`.

**Structural aur behavioural** (objects saath kaise kaam karte hain)
- **Observer / pub-sub**: objects events ko subscribe karte hain aur kuch hone par unhe khabar milti hai (DOM events, \`EventEmitter\`).
- **Strategy**: alag function ya object dekar run time par algorithm badlo.
- **Decorator**: function ko lapet kar behaviour jodo (logging, caching, timing), use badle bina.
- **Command**: actions ko objects bana do taaki queue ya undo ho sakein.` },
        { code: c`// Singleton
class Settings {
  static #instance;
  static get() { return (Settings.#instance ??= new Settings()); }
  theme = "light";
}
Settings.get().theme = "dark";
console.log("same object:", Settings.get() === Settings.get(), Settings.get().theme);

// Factory
class Car { describe() { return "a car with " + this.wheels + " wheels"; } wheels = 4; }
class Bike { describe() { return "a bike"; } }
const vehicleFactory = (type) => ({ car: Car, bike: Bike })[type] ? new ({ car: Car, bike: Bike })[type]() : null;
console.log(vehicleFactory("car").describe(), "|", vehicleFactory("bike").describe());

// Builder with a fluent API
class QueryBuilder {
  #parts = { table: "", where: [], limit: null };
  from(t) { this.#parts.table = t; return this; }
  where(cond) { this.#parts.where.push(cond); return this; }
  limit(n) { this.#parts.limit = n; return this; }
  build() {
    const { table, where, limit } = this.#parts;
    return ‹SELECT * FROM ¤{table}¤{where.length ? " WHERE " + where.join(" AND ") : ""}¤{limit ? " LIMIT " + limit : ""};‹;
  }
}
console.log(new QueryBuilder().from("students").where("marks > 80").where("city = 'Delhi'").limit(5).build());

// Decorator
const timed = (fn) => (...args) => { const t = performance.now(); const r = fn(...args); console.log(fn.name, "took", (performance.now() - t).toFixed(2), "ms"); return r; };
const slowSquare = function slowSquare(n) { for (let i = 0; i < 1e6; i++); return n * n; };
console.log(timed(slowSquare)(12));` },
        { code: c`// Observer: a tiny event emitter
class Emitter {
  #handlers = {};
  on(evt, fn) { (this.#handlers[evt] ??= []).push(fn); return () => this.off(evt, fn); }
  off(evt, fn) { this.#handlers[evt] = (this.#handlers[evt] ?? []).filter((h) => h !== fn); }
  emit(evt, ...args) { (this.#handlers[evt] ?? []).forEach((h) => h(...args)); }
}
const shop = new Emitter();
const stop = shop.on("sale", (item) => console.log("SMS: sale on", item));
shop.on("sale", (item) => console.log("Email: sale on", item));
shop.emit("sale", "laptops");
stop();
shop.emit("sale", "phones");

// Strategy: choose the algorithm at run time
const shipping = { standard: (kg) => 40 + kg * 10, express: (kg) => 90 + kg * 15, free: () => 0 };
for (const plan of Object.keys(shipping)) console.log(plan, "₹" + shipping[plan](2));

// Command with undo
const doc = { text: "" }, undoStack = [];
const typeCmd = (s) => ({ run: () => (doc.text += s), undo: () => (doc.text = doc.text.slice(0, -s.length)) });
for (const s of ["Hello", ", ", "world"]) { const cmd = typeCmd(s); cmd.run(); undoStack.push(cmd); }
console.log(doc.text);
undoStack.pop().undo();
console.log("after undo:", doc.text);` },
        {
          exercise: {
            task: { en: 'Write `class EventEmitter` with `on(event, fn)`, `off(event, fn)` and `emit(event, ...args)` that calls every handler with the arguments.', hi: '`class EventEmitter` likho jisme `on(event, fn)`, `off(event, fn)` aur `emit(event, ...args)` ho jo har handler ko arguments ke saath call kare.' },
            starter: 'class EventEmitter {\n\n}\n',
            test: "const e = new EventEmitter(); const got = []; const a = (x, y) => got.push('a' + x + y); const b = (x) => got.push('b' + x); e.on('hi', a); e.on('hi', b); e.emit('hi', 1, 2); e.off('hi', a); e.emit('hi', 3); e.emit('nothing'); return got.join() === 'a12,b1,b3';",
            solution: 'class EventEmitter {\n  #handlers = {};\n  on(event, fn) {\n    (this.#handlers[event] ??= []).push(fn);\n  }\n  off(event, fn) {\n    this.#handlers[event] = (this.#handlers[event] ?? []).filter((h) => h !== fn);\n  }\n  emit(event, ...args) {\n    for (const h of this.#handlers[event] ?? []) h(...args);\n  }\n}',
          },
        },
      ],
    },
    {
      id: 'proxy-reflect',
      title: { en: 'Proxy and Reflect', hi: 'Proxy aur Reflect' },
      blocks: [
        { en: `A **Proxy** wraps an object and lets you intercept basic operations on it with **traps**:

| Trap | Runs on |
|---|---|
| \`get(target, key)\` | reading \`p.key\` |
| \`set(target, key, value)\` | writing \`p.key = value\` (return \`true\` if it worked) |
| \`has(target, key)\` | \`key in p\` |
| \`deleteProperty(target, key)\` | \`delete p.key\` |
| \`apply(target, thisArg, args)\` | calling a proxied function |

**Reflect** has a method for each operation (\`Reflect.get\`, \`Reflect.set\`, \`Reflect.has\`…) that does the normal thing, so traps can add behaviour and then forward to the default.

Uses: validation, default values, logging and change tracking (Vue's reactivity is built on Proxy), read-only views, negative array indexes.`,
          hi: `**Proxy** ek object ko lapet-ta hai aur **traps** se uske basic operations ko beech mein pakadne deta hai:

| Trap | Kab chalta hai |
|---|---|
| \`get(target, key)\` | \`p.key\` padhna |
| \`set(target, key, value)\` | \`p.key = value\` likhna (kaam hua to \`true\` lautao) |
| \`has(target, key)\` | \`key in p\` |
| \`deleteProperty(target, key)\` | \`delete p.key\` |
| \`apply(target, thisArg, args)\` | proxy kiye function ko call karna |

**Reflect** mein har operation ke liye ek method hai (\`Reflect.get\`, \`Reflect.set\`, \`Reflect.has\`…) jo normal kaam karta hai, isliye traps behaviour jod kar default ko aage bhej sakte hain.

Use: validation, default values, logging aur change tracking (Vue ki reactivity Proxy par bani hai), read-only views, negative array indexes.` },
        { code: c`// Validation
const student = new Proxy({}, {
  set(target, key, value) {
    if (key === "age" && (!Number.isInteger(value) || value < 0)) throw new TypeError("age must be a positive whole number");
    return Reflect.set(target, key, value);
  },
});
student.name = "Kabir";
student.age = 20;
try { student.age = -5; } catch (e) { console.log(e.message); }
console.log(student);

// Logging every read and write
const watched = new Proxy({ score: 0 }, {
  get(t, k) { console.log("read", String(k)); return Reflect.get(t, k); },
  set(t, k, v) { console.log("write", k, "=", v); return Reflect.set(t, k, v); },
});
watched.score += 10;

// Negative indexes for arrays
const arr = new Proxy([10, 20, 30, 40], { get: (t, k) => Reflect.get(t, typeof k === "string" && /^-\d+$/.test(k) ? t.length + Number(k) : k) });
console.log(arr[-1], arr[-2], arr[0], arr.length);

// Read-only view
const config = new Proxy({ api: "https://api.example.com" }, { set: () => false, deleteProperty: () => false });
config.api = "hacked";
console.log(config.api, "has api?", "api" in config);` },
        {
          exercise: {
            task: { en: 'Write `withDefault(obj, fallback)` that returns a Proxy: reading a key that `obj` has gives its value, reading a missing key gives `fallback`.', hi: '`withDefault(obj, fallback)` likho jo Proxy lautaye: `obj` mein jo key hai uski value mile, jo key nahi hai uske liye `fallback`.' },
            starter: 'function withDefault(obj, fallback) {\n\n}\n',
            test: "const p = withDefault({ a: 1, z: 0 }, 'none'); return p.a === 1 && p.z === 0 && p.b === 'none' && p.anything === 'none';",
            solution: 'function withDefault(obj, fallback) {\n  return new Proxy(obj, {\n    get(target, key) {\n      return key in target ? Reflect.get(target, key) : fallback;\n    },\n  });\n}',
          },
        },
      ],
    },
    {
      id: 'functional-js',
      title: { en: 'Functional programming: pure functions, compose, curry, memoise', hi: 'Functional programming: pure functions, compose, curry, memoise' },
      blocks: [
        { en: `Functional programming builds programs from small, predictable functions.

- **Pure functions** give the same output for the same input and change nothing outside themselves. They are easy to test and safe to reuse.
- **Immutability**: instead of changing data, return a changed copy (\`[...list, item]\`, \`{ ...obj, key: v }\`, \`map\`, \`filter\`).
- **Higher-order functions** take or return functions (\`map\`, \`filter\`, \`reduce\`, your own helpers).
- **Composition**: combine small functions into a pipeline. \`pipe(f, g, h)(x)\` means \`h(g(f(x)))\`.
- **Currying**: turn \`add(a, b)\` into \`add(a)(b)\`, so you can pre-fill arguments (\`const addGst = multiply(1.18)\`). **Partial application** pre-fills some arguments with \`bind\` or a wrapper.
- **Memoisation**: cache results of an expensive pure function by its arguments.
- **Recursion and tail calls**: a call in the last position is a "tail call". The standard allows reusing the stack frame for it, but most engines don't, so very deep recursion can still overflow. Use loops (or a trampoline) for deep recursion.`,
          hi: `Functional programming chhote, andaaza lagane layak functions se programs banata hai.

- **Pure functions** same input par same output dete hain aur apne bahar kuch nahi badalte. Test karna aasaan aur dobara use karna surakshit.
- **Immutability**: data badalne ki jagah badli hui copy lautao (\`[...list, item]\`, \`{ ...obj, key: v }\`, \`map\`, \`filter\`).
- **Higher-order functions** functions lete ya lautate hain (\`map\`, \`filter\`, \`reduce\`, aapke apne helpers).
- **Composition**: chhote functions ko pipeline mein jodo. \`pipe(f, g, h)(x)\` matlab \`h(g(f(x)))\`.
- **Currying**: \`add(a, b)\` ko \`add(a)(b)\` banao, taaki arguments pehle se bhar sako (\`const addGst = multiply(1.18)\`). **Partial application** \`bind\` ya wrapper se kuch arguments pehle bhar deta hai.
- **Memoisation**: mehenge pure function ke results ko arguments ke hisaab se cache karo.
- **Recursion aur tail calls**: aakhri jagah wali call "tail call" hai. Standard uske liye stack frame dobara use karne deta hai, lekin zyaadatar engines nahi karte, isliye bahut gehra recursion ab bhi overflow ho sakta hai. Gehre recursion ke liye loops (ya trampoline) use karo.` },
        { code: c`// Impure vs pure
let total = 0;
const addImpure = (n) => (total += n);             // changes outside state
const addPure = (sum, n) => sum + n;               // depends only on inputs
console.log([1, 2, 3].reduce(addPure, 0), addImpure(5), addImpure(5));

// Immutable updates
const cart = Object.freeze([{ item: "pen", qty: 1 }]);
const updated = [...cart, { item: "book", qty: 2 }].map((l) => (l.item === "pen" ? { ...l, qty: l.qty + 1 } : l));
console.log(cart, updated);

// Compose and pipe
const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x);
const compose = (...fns) => (x) => fns.reduceRight((v, f) => f(v), x);
const slugify = pipe((s) => s.trim(), (s) => s.toLowerCase(), (s) => s.replace(/[^a-z0-9]+/g, "-"));
console.log(slugify("  Learn JavaScript: Fast & Free! "));
console.log(compose((x) => x + 1, (x) => x * 2)(5));    // (5 * 2) + 1

// Currying and partial application
const multiply = (a) => (b) => a * b;
const addGst = multiply(1.18);
console.log([100, 250].map(addGst));
const greet = (greeting, name) => ‹¤{greeting}, ¤{name}!‹;
const namaste = greet.bind(null, "Namaste");
console.log(namaste("Ira"));` },
        { code: c`// Memoisation
function memoize(fn) {
  const cache = new Map();
  return (n) => {
    if (!cache.has(n)) cache.set(n, fn(n));
    return cache.get(n);
  };
}
let calls = 0;
const fib = memoize((n) => { calls++; return n < 2 ? n : fib(n - 1) + fib(n - 2); });
console.log("fib(80) =", fib(80), "with only", calls, "real calls");

// Deep recursion overflows; a loop doesn't
const sumTo = (n) => (n === 0 ? 0 : n + sumTo(n - 1));
try { sumTo(1e6); } catch (e) { console.log("recursion:", e.name); }
let s = 0; for (let i = 1; i <= 1e6; i++) s += i;
console.log("loop:", s);

// A trampoline turns tail calls into a loop
const trampoline = (f) => (...args) => { let r = f(...args); while (typeof r === "function") r = r(); return r; };
const sumTail = trampoline(function go(n, acc = 0) { return n === 0 ? acc : () => go(n - 1, acc + n); });
console.log("trampoline:", sumTail(1e6));` },
        {
          exercise: {
            task: { en: 'Write `pipe(...fns)` that returns a function applying the functions **left to right**. `pipe(double, addOne)(5)` is `11`.', hi: '`pipe(...fns)` likho jo ek function lautaye jo functions ko **left se right** lagaye. `pipe(double, addOne)(5)` = `11`.' },
            starter: 'function pipe(...fns) {\n\n}\n',
            test: "const d = (x) => x * 2, a = (x) => x + 1; return pipe(d, a)(5) === 11 && pipe(a, d)(5) === 12 && pipe()(7) === 7 && pipe((s) => s.trim(), (s) => s.toUpperCase())(' hi ') === 'HI';",
            solution: 'function pipe(...fns) {\n  return (x) => fns.reduce((value, fn) => fn(value), x);\n}',
          },
        },
      ],
    },
    {
      id: 'security-quality',
      title: { en: 'Security, eval, linting, ASI and anti-patterns', hi: 'Security, eval, linting, ASI aur anti-patterns' },
      blocks: [
        { en: `**Security basics for front-end code**
- **XSS (cross-site scripting)**: if user text reaches \`innerHTML\`, an attacker can inject \`<img src=x onerror="steal()">\`. Use \`textContent\`, build elements with \`createElement\`, or sanitise with a trusted library. A **Content Security Policy** header adds a second wall.
- **\`eval(code)\` and \`new Function(code)\`** run strings as code: slow, hard to debug, and dangerous with any outside input. There is almost always a better way (\`JSON.parse\`, lookup objects).
- **Never trust the browser**: anyone can change your JavaScript or send their own requests. Validate and check permissions **on the server**. Keep secrets (API keys) off the front end.
- Use HTTPS, \`rel="noopener"\` on \`target="_blank"\` links, \`SameSite\` and \`HttpOnly\` cookies, and keep dependencies updated.

**Code quality**
- **Linters** (ESLint) catch bugs before you run code: unused variables, \`==\`, missing \`await\`. **Formatters** (Prettier) keep style consistent. **TypeScript** adds types that catch mistakes early.
- **ASI (automatic semicolon insertion)**: JavaScript adds missing semicolons, but not always where you expect. \`return\` followed by a new line returns \`undefined\`. A line starting with \`(\`, \`[\` or a backtick joins the previous line. Write semicolons, or let a formatter do it.`,
          hi: `**Front-end code ki security basics**
- **XSS (cross-site scripting)**: user ka text \`innerHTML\` tak pahunche to attacker \`<img src=x onerror="steal()">\` daal sakta hai. \`textContent\` use karo, \`createElement\` se elements banao, ya bharosemand library se sanitise karo. **Content Security Policy** header ek doosri deewar jodta hai.
- **\`eval(code)\` aur \`new Function(code)\`** strings ko code ki tarah chalate hain: dheere, debug mein mushkil, aur bahar ke input ke saath khatarnaak. Lagbhag hamesha behtar tareeka hota hai (\`JSON.parse\`, lookup objects).
- **Browser par bharosa mat karo**: koi bhi aapki JavaScript badal sakta hai ya apni requests bhej sakta hai. Validation aur permissions **server par** check karo. Secrets (API keys) front end par mat rakho.
- HTTPS, \`target="_blank"\` links par \`rel="noopener"\`, \`SameSite\` aur \`HttpOnly\` cookies use karo, aur dependencies update rakho.

**Code quality**
- **Linters** (ESLint) chalane se pehle bugs pakadte hain: unused variables, \`==\`, missing \`await\`. **Formatters** (Prettier) style ek jaisa rakhte hain. **TypeScript** types jodta hai jo galtiyan jaldi pakadte hain.
- **ASI (automatic semicolon insertion)**: JavaScript chhoote semicolons jodti hai, lekin hamesha wahan nahi jahan aap sochte ho. \`return\` ke baad nayi line \`undefined\` lautati hai. \`(\`, \`[\` ya backtick se shuru hone wali line pichhli line se jud jaati hai. Semicolons likho, ya formatter se likhwao.` },
        { lang: 'js', html: '<div id="unsafe"></div><div id="safe"></div>', code: c`const userInput = '<img src=x onerror="console.log(\'XSS ran! An attacker could steal data here.\')">Nice photo';

document.getElementById("unsafe").innerHTML = userInput;     // dangerous: the onerror code runs
document.getElementById("safe").textContent = userInput;     // safe: shown as plain text

function escapeHTML(s) {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}
console.log(escapeHTML(userInput));

// eval vs a lookup table
const op = "+";
console.log("eval:", eval("2 " + op + " 3"), "| safer:", ({ "+": (a, b) => a + b, "-": (a, b) => a - b })[op](2, 3));

// ASI traps
function broken() {
  return
  { ok: true };
}
console.log("return on its own line gives:", broken());
const a = 1
const b = a
;[1, 2].forEach((n) => console.log("leading semicolon saves this line", n))` },
        { en: `**Anti-patterns** to avoid: global variables; \`==\`; modifying built-in prototypes; deeply nested callbacks; huge functions that do many things; "magic numbers" with no name; copy-pasted code; swallowing errors with an empty \`catch {}\`; detecting browsers by \`userAgent\` instead of detecting features; adding listeners or timers and never removing them.

**Testing**: automated tests run your functions with known inputs and check the outputs, so you can change code without fear. Tools like **Jest** and **Vitest** provide \`test()\` and \`expect()\`. Here is the idea in a few lines:`,
          hi: `In **anti-patterns** se bacho: global variables; \`==\`; built-in prototypes badalna; gehre nested callbacks; bahut bade functions jo kai kaam karein; bina naam ke "magic numbers"; copy-paste code; khaali \`catch {}\` se errors dabana; features check karne ki jagah \`userAgent\` se browser pehchanna; listeners ya timers jodna aur kabhi na hatana.

**Testing**: automated tests aapke functions ko jaane-pehchane inputs ke saath chala ke outputs check karte hain, taaki code bina dar ke badal sako. **Jest** aur **Vitest** jaise tools \`test()\` aur \`expect()\` dete hain. Idea kuch lines mein:` },
        { code: c`const results = [];
function test(name, fn) {
  try { fn(); results.push("✅ " + name); } catch (e) { results.push("❌ " + name + " → " + e.message); }
}
function expect(actual) {
  return {
    toBe(expected) { if (actual !== expected) throw new Error(‹expected ¤{JSON.stringify(expected)}, got ¤{JSON.stringify(actual)}‹); },
    toThrow() { try { actual(); } catch { return; } throw new Error("expected an error"); },
  };
}

const slugify = (s) => s.trim().toLowerCase().replace(/\s+/g, "-");
const divide = (a, b) => { if (b === 0) throw new RangeError("divide by zero"); return a / b; };

test("slugify lowercases and joins words", () => expect(slugify(" Hello World ")).toBe("hello-world"));
test("divide works", () => expect(divide(10, 4)).toBe(2.5));
test("divide by zero throws", () => expect(() => divide(1, 0)).toThrow());
test("a failing test shows the difference", () => expect(slugify("A  B")).toBe("a-b"));
results.forEach((r) => console.log(r));` },
        {
          exercise: {
            task: { en: 'Write `escapeHTML(s)` that replaces `&` `<` `>` `"` `\'` with `&amp;` `&lt;` `&gt;` `&quot;` `&#39;`.', hi: '`escapeHTML(s)` likho jo `&` `<` `>` `"` `\'` ko `&amp;` `&lt;` `&gt;` `&quot;` `&#39;` se badle.' },
            starter: 'function escapeHTML(s) {\n  return s;\n}\n',
            test: "return escapeHTML('<b>\"Tom\" & \\'Jerry\\'</b>') === '&lt;b&gt;&quot;Tom&quot; &amp; &#39;Jerry&#39;&lt;/b&gt;' && escapeHTML('a&&b') === 'a&amp;&amp;b';",
            solution: 'function escapeHTML(s) {\n  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", \'"\': "&quot;", "\'": "&#39;" };\n  return s.replace(/[&<>"\']/g, (ch) => map[ch]);\n}',
          },
        },
      ],
    },
    {
      id: 'performance-memory',
      title: { en: 'Performance and memory: debounce, throttle, leaks', hi: 'Performance aur memory: debounce, throttle, leaks' },
      blocks: [
        { en: `**Measure first**: \`performance.now()\` for timing code, the browser's Performance panel and Lighthouse for whole pages. Then fix the slow part.

**Common speed-ups**
- **Debounce**: wait until events stop for a moment before acting (search-as-you-type: query after the user pauses).
- **Throttle**: act at most once every N milliseconds (scroll and resize handlers).
- **Batch DOM changes**: build in a fragment and insert once; change classes instead of many inline styles.
- **Avoid layout thrashing**: don't alternate reading sizes (\`offsetHeight\`) and writing styles in a loop. Read everything, then write everything.
- Animate with \`requestAnimationFrame\` and CSS \`transform\`/\`opacity\`.
- Load less: lazy-load images (\`loading="lazy"\`), split code with \`import()\`, cache with \`Map\`, move heavy work to a Web Worker.
- Choose the right structure: \`Set.has\` and \`Map.get\` are instant, \`array.includes\` scans the whole array.`,
          hi: `**Pehle naapo**: code ka samay \`performance.now()\` se, poore page ke liye browser ka Performance panel aur Lighthouse. Phir dheema hissa theek karo.

**Aam speed-ups**
- **Debounce**: events ek pal ruk jaayein tab kaam karo (type karte-karte search: user ruke tab query).
- **Throttle**: har N milliseconds mein zyada se zyada ek baar kaam (scroll aur resize handlers).
- **DOM changes ek saath**: fragment mein banao aur ek baar daalo; bahut saari inline styles ki jagah classes badlo.
- **Layout thrashing se bacho**: loop mein sizes padhna (\`offsetHeight\`) aur styles likhna baari-baari mat karo. Pehle sab padho, phir sab likho.
- \`requestAnimationFrame\` aur CSS \`transform\`/\`opacity\` se animate karo.
- Kam load karo: images lazy-load (\`loading="lazy"\`), \`import()\` se code baanto, \`Map\` se cache, bhaari kaam Web Worker ko do.
- Sahi structure chuno: \`Set.has\` aur \`Map.get\` turant hote hain, \`array.includes\` poora array scan karta hai.` },
        { code: c`function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
function throttle(fn, ms) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= ms) { last = now; fn(...args); }
  };
}
const search = debounce((q) => console.log("searching for:", q), 100);
for (const q of ["p", "py", "pyt", "pyth", "python"]) search(q);      // only the last one runs

const onScroll = throttle((i) => console.log("scroll handled at event", i), 50);
let i = 0;
const fake = setInterval(() => { onScroll(++i); if (i === 30) clearInterval(fake); }, 5);

const list = Array.from({ length: 100000 }, (_, k) => "user" + k);
const set = new Set(list);
let t = performance.now();
for (let k = 0; k < 200; k++) list.includes("user99999");
console.log("array.includes x200:", (performance.now() - t).toFixed(1), "ms");
t = performance.now();
for (let k = 0; k < 200; k++) set.has("user99999");
console.log("set.has x200:", (performance.now() - t).toFixed(3), "ms");` },
        { en: `**Memory**: JavaScript frees memory automatically (garbage collection) once nothing refers to an object any more. **Leaks** happen when something keeps a reference you forgot about:

- event listeners and \`setInterval\` timers that are never removed;
- elements removed from the page but still stored in a variable or array (detached DOM);
- caches and arrays that only ever grow;
- closures that keep a huge object alive.

Fixes: remove listeners (\`{ once: true }\`, \`removeEventListener\`, or an \`AbortController\` signal), clear intervals, cap cache sizes, and use \`WeakMap\`/\`WeakRef\` for data tied to objects. The Memory panel in DevTools takes heap snapshots to find what's holding on.`,
          hi: `**Memory**: jab kisi object ko koi refer nahi karta, JavaScript memory apne aap khaali karti hai (garbage collection). **Leaks** tab hote hain jab koi cheez aisa reference pakde rakhti hai jo aap bhool gaye:

- event listeners aur \`setInterval\` timers jo kabhi hataye nahi;
- page se hataye elements jo ab bhi kisi variable ya array mein hain (detached DOM);
- caches aur arrays jo bas badhte hi rehte hain;
- closures jo bahut bade object ko zinda rakhte hain.

Ilaaj: listeners hatao (\`{ once: true }\`, \`removeEventListener\`, ya \`AbortController\` signal), intervals clear karo, cache ka size seemit karo, aur objects se jude data ke liye \`WeakMap\`/\`WeakRef\` use karo. DevTools ka Memory panel heap snapshots se dhundh leta hai ki kya pakde hue hai.` },
        { code: c`// One AbortController removes many listeners at once
const controller = new AbortController();
const { signal } = controller;
window.addEventListener("resize", () => console.log("resize"), { signal });
window.addEventListener("scroll", () => console.log("scroll"), { signal });
controller.abort();                                // both listeners are gone
console.log("listeners removed:", signal.aborted);

// A cache with a size limit (keeps the newest 3)
class LimitedCache {
  #map = new Map();
  constructor(limit) { this.limit = limit; }
  set(k, v) {
    this.#map.delete(k);
    this.#map.set(k, v);
    if (this.#map.size > this.limit) this.#map.delete(this.#map.keys().next().value);   // drop the oldest
  }
  keys() { return [...this.#map.keys()]; }
}
const cache = new LimitedCache(3);
["a", "b", "c", "d", "e"].forEach((k, i) => cache.set(k, i));
console.log("cache keeps:", cache.keys());

let big = { data: new Array(1e6).fill("x") };
const ref = new WeakRef(big);
big = null;                                        // now it can be collected whenever the engine likes
console.log("WeakRef still has it (for now)?", ref.deref() !== undefined);` },
        {
          exercise: {
            task: { en: 'Write `debounce(fn, ms)`. The code below calls the debounced function 5 times quickly; only the **last** call should run, printing `called with e`.', hi: '`debounce(fn, ms)` likho. Neeche ka code debounced function ko jaldi-jaldi 5 baar call karta hai; sirf **aakhri** call chalni chahiye, jo `called with e` print kare.' },
            starter: 'function debounce(fn, ms) {\n  return fn;\n}\nconst log = debounce((x) => console.log("called with " + x), 50);\nfor (const x of ["a", "b", "c", "d", "e"]) log(x);\n',
            expect: 'called with e',
            solution: 'function debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\nconst log = debounce((x) => console.log("called with " + x), 50);\nfor (const x of ["a", "b", "c", "d", "e"]) log(x);',
          },
        },
      ],
    },
    {
      id: 'js-interview',
      title: { en: 'JavaScript cheat sheet and interview questions', hi: 'JavaScript cheat sheet aur interview questions' },
      blocks: [
        { en: `**Cheat sheet**

| Topic | Remember |
|---|---|
| Adding JS to HTML | \`<script src="app.js" defer></script>\` in the head, or \`type="module"\`; inline \`<script>\` before \`</body>\` |
| Variables | \`const\` by default, \`let\` when it changes, avoid \`var\` |
| Types | string, number, bigint, boolean, undefined, null, symbol, object |
| Equality | always \`===\` / \`!==\` |
| Conditions | \`if / else if / else\`, \`switch\`, ternary \`a ? b : c\`, \`??\`, \`?.\` |
| Loops | \`for\`, \`while\`, \`do…while\`, \`for…of\` (values), \`for…in\` (keys) |
| Functions | declaration, expression, arrow; default and rest parameters |
| Arrays | \`map\` \`filter\` \`reduce\` \`find\` \`some\` \`every\` \`includes\` \`sort((a, b) => a - b)\` |
| Objects | \`Object.keys/values/entries\`, spread, destructuring, \`JSON\` |
| DOM | \`querySelector\`, \`textContent\`, \`classList\`, \`addEventListener\`, \`createElement\` |
| Async | callbacks → promises → \`async/await\`; \`fetch\` |

**Questions interviewers love**

| Question | Short answer |
|---|---|
| \`let\` vs \`const\` vs \`var\`? | \`let\`/\`const\` are block-scoped and not usable before their line; \`const\` can't be reassigned (its object can still change); \`var\` is function-scoped and hoisted as \`undefined\`. |
| What is hoisting? | Declarations are registered before code runs: functions fully, \`var\` as \`undefined\`, \`let\`/\`const\` in the temporal dead zone. |
| What is a closure? | A function that remembers variables from where it was created, even after that scope finished. Used for private state. |
| \`==\` vs \`===\`? | \`==\` converts types first; \`===\` compares value and type. |
| \`null\` vs \`undefined\`? | \`undefined\`: not assigned yet. \`null\`: deliberately empty. |
| How does \`this\` work? | It depends on the call: method → the object, plain call → undefined (strict), \`new\` → new object, arrow → outer \`this\`, \`bind/call/apply\` → chosen. |
| What is the event loop? | One thread runs code; finished async jobs queue up; microtasks (promises) run before tasks (timers). |
| Promise vs callback? | Promises chain flatly, handle errors in one \`.catch\`, and work with \`async/await\`. |
| What is event delegation? | One listener on a parent handles events from its children thanks to bubbling. |
| Prototype inheritance? | Objects link to a prototype object; missing properties are looked up along the chain. \`class\` is syntax on top. |
| Shallow vs deep copy? | Spread copies one level; \`structuredClone\` copies everything. |
| \`map\` vs \`forEach\`? | \`map\` returns a new array; \`forEach\` returns nothing. |
| Debounce vs throttle? | Debounce runs after calls stop; throttle runs at most once per interval. |
| What are pure functions? | Same input → same output, no side effects. |
| \`localStorage\` vs cookies? | Storage stays in the browser (~5 MB); cookies are small and sent to the server with every request. |
| What is CORS? | Browser rules that let a server allow other origins to read its responses. |`,
          hi: `**Cheat sheet**

| Topic | Yaad rakho |
|---|---|
| HTML mein JS jodna | head mein \`<script src="app.js" defer></script>\`, ya \`type="module"\`; inline \`<script>\` \`</body>\` se pehle |
| Variables | default \`const\`, badalna ho to \`let\`, \`var\` se bacho |
| Types | string, number, bigint, boolean, undefined, null, symbol, object |
| Barabari | hamesha \`===\` / \`!==\` |
| Conditions | \`if / else if / else\`, \`switch\`, ternary \`a ? b : c\`, \`??\`, \`?.\` |
| Loops | \`for\`, \`while\`, \`do…while\`, \`for…of\` (values), \`for…in\` (keys) |
| Functions | declaration, expression, arrow; default aur rest parameters |
| Arrays | \`map\` \`filter\` \`reduce\` \`find\` \`some\` \`every\` \`includes\` \`sort((a, b) => a - b)\` |
| Objects | \`Object.keys/values/entries\`, spread, destructuring, \`JSON\` |
| DOM | \`querySelector\`, \`textContent\`, \`classList\`, \`addEventListener\`, \`createElement\` |
| Async | callbacks → promises → \`async/await\`; \`fetch\` |

**Interview ke pasandeeda sawaal**

| Sawaal | Chhota jawab |
|---|---|
| \`let\` vs \`const\` vs \`var\`? | \`let\`/\`const\` block-scoped aur apni line se pehle use nahi ho sakte; \`const\` dobara assign nahi hota (uska object badal sakta hai); \`var\` function-scoped aur \`undefined\` ke saath hoisted. |
| Hoisting kya hai? | Code chalne se pehle declarations register hote hain: functions poore, \`var\` \`undefined\` ki tarah, \`let\`/\`const\` temporal dead zone mein. |
| Closure kya hai? | Function jo apne bante waqt ke variables yaad rakhta hai, wo scope khatam hone ke baad bhi. Private state ke liye. |
| \`==\` vs \`===\`? | \`==\` pehle type badalta hai; \`===\` value aur type dono compare karta hai. |
| \`null\` vs \`undefined\`? | \`undefined\`: abhi assign nahi hua. \`null\`: jaan-boojh kar khaali. |
| \`this\` kaise kaam karta hai? | Call par nirbhar: method → object, saadi call → undefined (strict), \`new\` → naya object, arrow → bahar ka \`this\`, \`bind/call/apply\` → chuna hua. |
| Event loop kya hai? | Ek thread code chalata hai; khatam hue async kaam line mein lagte hain; microtasks (promises) tasks (timers) se pehle chalte hain. |
| Promise vs callback? | Promises seedhe chain hote hain, ek \`.catch\` mein errors sambhalte hain, aur \`async/await\` ke saath chalte hain. |
| Event delegation kya hai? | Bubbling ki wajah se parent par ek listener bachchon ke events sambhal leta hai. |
| Prototype inheritance? | Objects ek prototype object se jude hote hain; na mili properties chain par dhundhi jaati hain. \`class\` iske upar ka syntax hai. |
| Shallow vs deep copy? | Spread ek level copy karta hai; \`structuredClone\` sab kuch. |
| \`map\` vs \`forEach\`? | \`map\` naya array lautata hai; \`forEach\` kuch nahi. |
| Debounce vs throttle? | Debounce calls rukne ke baad chalta hai; throttle har interval mein zyada se zyada ek baar. |
| Pure functions kya hain? | Same input → same output, koi side effect nahi. |
| \`localStorage\` vs cookies? | Storage browser mein rehta hai (~5 MB); cookies chhoti hoti hain aur har request ke saath server ko jaati hain. |
| CORS kya hai? | Browser ke niyam jinse server doosre origins ko apne responses padhne ki ijaazat deta hai. |` },
        { en: `**Classic output puzzles**: predict each line before you run it.`, hi: `**Classic output puzzles**: Run se pehle har line ka andaaza lagao.` },
        { code: c`console.log(typeof null, typeof NaN, typeof [], typeof function () {});
console.log(0.1 + 0.2 === 0.3, [] == false, null ?? "default", 0 || "fallback");
console.log([1, 2, 3] + [4], "3" * "4", "3" + 4 + 5, 3 + 4 + "5");
console.log([10, 1, 2].sort(), [..."hello"].reverse().join(""));
for (var i = 0; i < 3; i++) setTimeout(() => console.log("var:", i));
setTimeout(() => console.log("timeout"));
Promise.resolve().then(() => console.log("promise"));
console.log("sync");` },
        {
          exercise: {
            task: { en: 'Interview classic: write `flatten(arr)` that flattens nested arrays of **any** depth **without** using `.flat()`. `flatten([1, [2, [3, [4]]], 5])` gives `[1, 2, 3, 4, 5]`.', hi: 'Interview classic: `flatten(arr)` likho jo **kitni bhi** gehri nested arrays ko `.flat()` **ke bina** seedha kare. `flatten([1, [2, [3, [4]]], 5])` = `[1, 2, 3, 4, 5]`.' },
            starter: 'function flatten(arr) {\n\n}\n',
            test: "const src = flatten.toString(); return JSON.stringify(flatten([1, [2, [3, [4]]], 5])) === '[1,2,3,4,5]' && JSON.stringify(flatten([])) === '[]' && JSON.stringify(flatten([[[]], ['a', ['b']]])) === '[\"a\",\"b\"]' && !/\\.flat\\s*\\(/.test(src);",
            solution: 'function flatten(arr) {\n  return arr.reduce((out, item) => (Array.isArray(item) ? out.concat(flatten(item)) : out.concat([item])), []);\n}',
          },
        },
      ],
    },
  ],
};
