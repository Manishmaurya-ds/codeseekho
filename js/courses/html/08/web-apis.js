export default {
  id: 'web-apis',
  title: { en: 'Browser powers: storage, location, drag and drop, workers', hi: 'Browser ki taakat: storage, location, drag and drop, workers' },
  blocks: [
    { en: `HTML pages can use abilities of the browser through JavaScript. You don't need them on day one, but you should know they exist:

| API | For | Main call |
|---|---|---|
| Web Storage | remember values | \`localStorage.setItem('name', 'Ira')\`, \`getItem\` |
| Session Storage | the same, until the tab is closed | \`sessionStorage\` |
| Geolocation | where is the visitor? | \`navigator.geolocation.getCurrentPosition(f)\` |
| Drag and drop | move things with the mouse | \`draggable="true"\`, \`ondragstart\`, \`ondragover\`, \`ondrop\` |
| Web Workers | heavy work without freezing the page | \`new Worker('work.js')\`, \`postMessage\` |
| Server-sent events | the server sends news by itself | \`new EventSource('/news')\` |
| Fullscreen, Clipboard, Share | full screen, copy, share | \`el.requestFullscreen()\`, \`navigator.clipboard.writeText()\`, \`navigator.share()\` |

Location, camera and notifications work only on \`https\` pages, and only if the visitor agrees.`, hi: `HTML pages JavaScript se browser ki shaktiyan use kar sakte hain. Pehle din zaroorat nahi, par pata hona chahiye:

| API | Kis liye | Main call |
|---|---|---|
| Web Storage | values yaad rakhna | \`localStorage.setItem('name', 'Ira')\`, \`getItem\` |
| Session Storage | wahi, tab band hone tak | \`sessionStorage\` |
| Geolocation | visitor kahan hai? | \`navigator.geolocation.getCurrentPosition(f)\` |
| Drag and drop | mouse se cheezein hilana | \`draggable="true"\`, \`ondragstart\`, \`ondragover\`, \`ondrop\` |
| Web Workers | bhaari kaam bina page roke | \`new Worker('work.js')\`, \`postMessage\` |
| Server-sent events | server khud khabar bheje | \`new EventSource('/news')\` |
| Fullscreen, Clipboard, Share | full screen, copy, share | \`el.requestFullscreen()\`, \`navigator.clipboard.writeText()\`, \`navigator.share()\` |

Location, camera aur notification sirf \`https\` pages par, aur sirf visitor ki haan se.` },
    { title: { en: 'Remember the visitor', hi: 'Visitor ko yaad rakho' }, code: `<p id="hello"></p>
<input id="name" placeholder="Your name"> <button id="save">Save</button>
<script>
  function greet() {
    hello.textContent = 'Hello ' + (localStorage.getItem('name') || 'stranger');
  }
  save.onclick = () => {
    localStorage.setItem('name', document.getElementById('name').value);
    greet();
  };
  greet();
</script>` },
    { how: { en: `1. \`localStorage\` keeps texts in this browser, also after it was closed. (In this preview it is forgotten after each run.)
2. \`|| 'stranger'\` is used when nothing is stored yet.
3. It stores only text. For lists use \`JSON.stringify\` and \`JSON.parse\`. Never store passwords there.`, hi: `1. \`localStorage\` is browser mein text rakhta hai, band hone ke baad bhi. (Is preview mein har run ke baad bhool jaata hai.)
2. Kuch store na ho toh \`|| 'stranger'\`.
3. Sirf text rakhta hai. List ke liye \`JSON.stringify\` aur \`JSON.parse\`. Password kabhi mat rakho.` } },
    { title: { en: 'Drag the fruit into the basket', hi: 'Fruit ko tokri mein daalo' }, code: `<style>
  #basket { border: 3px dashed #9a6b16; border-radius: 16px; min-height: 90px; padding: 12px; }
  .fruit { font-size: 40px; cursor: grab; }
</style>
<p><span class="fruit" draggable="true" id="mango">🥭</span> <span class="fruit" draggable="true" id="grape">🍇</span></p>
<div id="basket">Basket</div>
<script>
  document.querySelectorAll('.fruit').forEach((f) => {
    f.ondragstart = (e) => e.dataTransfer.setData('text', f.id);
  });
  basket.ondragover = (e) => e.preventDefault();
  basket.ondrop = (e) => {
    e.preventDefault();
    basket.append(document.getElementById(e.dataTransfer.getData('text')));
  };
</script>` },
    { how: { en: `1. \`draggable="true"\` lets the element be dragged.
2. \`ondragstart\` packs the id into the "suitcase" \`dataTransfer\`.
3. \`ondragover\` with \`preventDefault()\` allows dropping here.
4. \`ondrop\` takes the id out and moves the element. Phones often need a long press first.`, hi: `1. \`draggable="true"\` se element ghaseet sakte ho.
2. \`ondragstart\` id ko "suitcase" \`dataTransfer\` mein rakhta hai.
3. \`preventDefault()\` wala \`ondragover\` yahan chhodna allow karta hai.
4. \`ondrop\` id nikaal kar element hilata hai. Phone par pehle lamba dabana padta hai.` } },
    { title: { en: 'Location, worker and server-sent events', hi: 'Location, worker aur server-sent events' }, code: `// Where am I? Needs https and a yes from the visitor.
navigator.geolocation.getCurrentPosition(
  (p) => console.log(p.coords.latitude, p.coords.longitude),
  (error) => console.log('No position: ' + error.message)
);

// main page: give heavy work to a second thread
const worker = new Worker('primes.js');
worker.onmessage = (e) => console.log('Found ' + e.data);
worker.postMessage(1000000);

// primes.js: the worker, without access to the page
onmessage = (e) => { let n = 0; /* … count primes up to e.data … */ postMessage(n); };

// news from the server, without asking again and again
const news = new EventSource('/scores');
news.onmessage = (e) => console.log(e.data);`, run: false, lang: 'js' },
    { how: { en: `1. Geolocation has two functions: one for the position, one for a refusal.
2. A worker talks with the page only through messages.
3. An \`EventSource\` stays connected, and the server writes lines such as \`data: India 212/3\`.`, hi: `1. Geolocation mein do functions: ek position ke liye, ek mana hone par.
2. Worker page se sirf messages se baat karta hai.
3. \`EventSource\` juda rehta hai, server \`data: India 212/3\` jaisi lines bhejta hai.` } },
    { quiz: [{ q: { en: '? Where does `localStorage` keep its data?', hi: '`localStorage` data kahan rakhta hai?' }, options: [{ en: 'On the server', hi: 'Server par' }, { en: 'In the browser of the visitor', hi: 'Visitor ke browser mein' }, { en: 'In the HTML file', hi: 'HTML file mein' }, { en: 'In the cloud', hi: 'Cloud mein' }], answer: 1, why: { en: 'So another device does not know it.', hi: 'Isliye doosre device ko pata nahi hota.' } }, { q: { en: '? Which event must be stopped so that dropping works?', hi: 'Drop chale iske liye kaunsa event rokna padta hai?' }, options: ['`ondragstart`', '`ondragover`', '`onclick`', '`onload`'], answer: 1, why: { en: 'Normally the browser forbids dropping.', hi: 'Normally browser chhodna mana karta hai.' } }, { q: { en: '? Why a Web Worker?', hi: 'Web Worker kyun?' }, options: [{ en: 'To load pictures', hi: 'Pictures load karne' }, { en: 'So that the page does not freeze during long work', hi: 'Lambe kaam mein page na ruke' }, { en: 'To store data', hi: 'Data rakhne' }, { en: 'To change colours', hi: 'Rang badalne' }], answer: 1, why: { en: 'It runs in a second thread.', hi: 'Woh doosre thread mein chalta hai.' } }] },
    { exercise: { task: { en: 'The button stores the text `hi` under the key `lang` in `localStorage`.', hi: 'Button `localStorage` mein key `lang` ke neeche text `hi` rakhe.' }, starter: `<button id="b">हिन्दी</button>
<script>

</script>`, test: `return ck([["js:($('#b').click(), localStorage.getItem('lang') === 'hi')","After a click localStorage should hold lang = hi.","Click ke baad localStorage mein lang = hi ho."]]);`, solution: `<button id="b">हिन्दी</button>
<script>
  b.onclick = () => localStorage.setItem('lang', 'hi');
</script>` } },
    { exercise: { task: { en: 'Count visits: each click on `visit` adds 1 to the number stored as `visits` and shows it in `out`. Nothing stored means 0.', hi: 'Visits gino: `visit` par har click `visits` mein rakhe number mein 1 jode aur `out` mein dikhaye. Kuch na ho toh 0.' }, starter: `<button id="visit">Visit</button> <b id="out">0</b>
<script>
  visit.onclick = () => {

  };
</script>`, test: `return ck([["js:($('#visit').click(), $('#visit').click(), $('#out').textContent.trim() === '2' && localStorage.getItem('visits') === '2')","After two clicks 2 should be shown and stored.","Do click ke baad 2 dikhe aur store ho."],["js:(localStorage.setItem('visits', '41'), $('#visit').click(), $('#out').textContent.trim() === '42')","The number must come from localStorage.","Number localStorage se aana chahiye."]]);`, solution: `<button id="visit">Visit</button> <b id="out">0</b>
<script>
  visit.onclick = () => {
    const n = Number(localStorage.getItem('visits') || 0) + 1;
    localStorage.setItem('visits', n);
    out.textContent = n;
  };
</script>` } },
    { exercise: { task: { en: 'Dropping does not work. Add the line that allows it on `zone`.', hi: 'Drop kaam nahi karta. `zone` par allow karne wali line jodo.' }, starter: `<b id="item" draggable="true">Ball</b>
<div id="zone" style="border: 2px dashed; min-height: 60px"></div>
<script>
  item.ondragstart = (e) => e.dataTransfer.setData('text', 'item');

  zone.ondrop = (e) => { e.preventDefault(); zone.append(item); };
</script>`, test: `return ck([["js:(() => { const e = new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: new DataTransfer() }); $('#zone').dispatchEvent(e); return e.defaultPrevented; })()","dragover on the zone must call preventDefault().","Zone ke dragover mein preventDefault() ho."],["js:(() => { $('#zone').dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: new DataTransfer() })); return $('#zone').contains($('#item')); })()","Dropping should move the ball into the zone.","Drop se ball zone mein jaaye."]]);`, solution: `<b id="item" draggable="true">Ball</b>
<div id="zone" style="border: 2px dashed; min-height: 60px"></div>
<script>
  item.ondragstart = (e) => e.dataTransfer.setData('text', 'item');
  zone.ondragover = (e) => e.preventDefault();
  zone.ondrop = (e) => { e.preventDefault(); zone.append(item); };
</script>` } },
    { exercise: { task: { en: `Store a list: the button saves the array \`['tea', 'rice']\` under \`cart\` as JSON text.`, hi: `List rakho: button array \`['tea', 'rice']\` ko \`cart\` ke neeche JSON text mein save kare.` }, starter: `<button id="b">Save cart</button>
<script>
  const cart = ['tea', 'rice'];

</script>`, test: `return ck([["js:($('#b').click(), (localStorage.getItem('cart') || '').replace(/\\\\s/g, '') === '[\\"tea\\",\\"rice\\"]')","Stored should be [\\"tea\\",\\"rice\\"] (JSON.stringify).","Store ho [\\"tea\\",\\"rice\\"] (JSON.stringify)."]]);`, solution: `<button id="b">Save cart</button>
<script>
  const cart = ['tea', 'rice'];
  b.onclick = () => localStorage.setItem('cart', JSON.stringify(cart));
</script>` } },
  ],
};
