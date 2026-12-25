export default {
  id: 'phone-powers',
  title: { en: 'Share, copy, vibrate, stay awake, full screen', hi: 'Share, copy, vibrate, jaagte raho, full screen' },
  blocks: [
    { en: `Small functions that make a page feel like an app. Always ask first whether the browser has it (\`if (navigator.share)\`), and keep a way for the others:

| Power | Line |
|---|---|
| Share menu | \`navigator.share({ title, text, url })\` |
| Copy | \`navigator.clipboard.writeText('…')\` |
| Vibrate (Android) | \`navigator.vibrate([100, 50, 100])\` |
| Screen stays on (recipes) | \`await navigator.wakeLock.request('screen')\` |
| Full screen | \`element.requestFullscreen()\` |
| Small floating film | \`video.requestPictureInPicture()\` |
| Take a colour from the screen (computer) | \`await new EyeDropper().open()\` |
| Online or not | \`navigator.onLine\` |
| Dark mode, less motion | \`matchMedia('(prefers-color-scheme: dark)').matches\` |
| Turning of the phone | event \`deviceorientation\` (iPhones ask first) |
| Number on the app icon | \`navigator.setAppBadge(3)\` |

Nearly all need \`https\` and a click before.`, hi: `Chhote functions jinse page app jaisa lagta hai. Hamesha pehle poochho browser mein hai ya nahi (\`if (navigator.share)\`), aur baaki ke liye raasta rakho:

| Power | Line |
|---|---|
| Share menu | \`navigator.share({ title, text, url })\` |
| Copy | \`navigator.clipboard.writeText('…')\` |
| Vibrate (Android) | \`navigator.vibrate([100, 50, 100])\` |
| Screen jaagti rahe (recipe) | \`await navigator.wakeLock.request('screen')\` |
| Full screen | \`element.requestFullscreen()\` |
| Chhoti tairti film | \`video.requestPictureInPicture()\` |
| Screen se rang uthao (computer) | \`await new EyeDropper().open()\` |
| Online ya nahi | \`navigator.onLine\` |
| Dark mode, kam motion | \`matchMedia('(prefers-color-scheme: dark)').matches\` |
| Phone ka ghumna | event \`deviceorientation\` (iPhone pehle poochhta hai) |
| App icon par number | \`navigator.setAppBadge(3)\` |

Lagbhag sabko \`https\` aur pehle ek click chahiye.` },
    { title: { en: 'What can this device do?', hi: 'Ye device kya-kya kar sakta hai?' }, code: `<style>
  body { font-family: system-ui, sans-serif; padding: 16px; }
  ul { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
  li { padding: 12px; border-radius: 10px; background: #fde8e4; }
  li.yes { background: #def5e7; }
  button { font: inherit; padding: 12px 18px; }
</style>
<ul id="list"></ul>
<button id="full">Full screen</button> <button id="copy">Copy the address</button> <button onclick="navigator.vibrate?.([80, 40, 80])">Vibrate</button>
<script>
  const powers = { Share: navigator.share, Copy: navigator.clipboard, Vibrate: navigator.vibrate, 'Stay awake': navigator.wakeLock, 'Full screen': document.fullscreenEnabled, 'Floating film': document.pictureInPictureEnabled, 'Colour from screen': window.EyeDropper, Speak: window.speechSynthesis, Listen: window.SpeechRecognition || window.webkitSpeechRecognition, Camera: navigator.mediaDevices, Bluetooth: navigator.bluetooth, Gamepad: navigator.getGamepads };
  list.innerHTML = Object.entries(powers).map(([name, has]) => \`<li class="\${has ? 'yes' : ''}">\${name}: \${has ? 'yes' : 'no'}</li>\`).join('');
  full.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  copy.onclick = async () => { await navigator.clipboard.writeText(location.href); copy.textContent = 'Copied'; };
</script>` },
    { how: { en: `1. \`powers\` holds for each name the thing itself or \`undefined\`. What exists counts as yes.
2. \`vibrate?.(…)\`: with \`?.\` the function is only called when it exists.
3. The full screen button works both ways: when something is in full screen, it leaves it.`, hi: `1. \`powers\` mein har naam ke saath cheez khud ya \`undefined\`. Jo hai woh yes.
2. \`vibrate?.(…)\`: \`?.\` se function tabhi chalta hai jab ho.
3. Full screen button dono taraf chalta hai: full screen ho to bahar aata hai.` } },
    { exercise: { task: { en: 'A copy button that says so: a click on `#c` copies the text of `#code` and then shows `Copied` on the button.', hi: 'Copy button jo bataye: `#c` par click `#code` ka text copy kare, phir button par `Copied`.' }, starter: `<code id="code">DIWALI20</code> <button id="c">Copy</button>
<script>

</script>`, test: `return ck([["src:/clipboard\\\\.writeText\\\\(\\\\s*(code|document\\\\.(getElementById|querySelector)\\\\([^)]*\\\\))\\\\.(textContent|innerText)/","Copy with navigator.clipboard.writeText(code.textContent)","navigator.clipboard.writeText(code.textContent) se copy karo"],["src:/await|\\\\.then\\\\(/","Wait with await until it is copied.","await se ruko jab tak copy ho."],["src:/textContent\\\\s*=\\\\s*['\\"\`]Copied['\\"\`]|innerText\\\\s*=\\\\s*['\\"\`]Copied/","Then write Copied on the button.","Phir button par Copied likho."]]);`, solution: `<code id="code">DIWALI20</code> <button id="c">Copy</button>
<script>
  c.onclick = async () => {
    await navigator.clipboard.writeText(code.textContent);
    c.textContent = 'Copied';
  };
</script>` } },
    { exercise: { task: { en: 'A full screen button that works both ways, on `#f`.', hi: 'Dono taraf chalne wala full screen button, `#f` par.' }, starter: `<button id="f">Full screen</button>
<script>

</script>`, test: `return ck([["js:(() => { const e = Element.prototype.requestFullscreen; let n = 0; Element.prototype.requestFullscreen = () => { n++; return Promise.resolve(); }; $('#f').click(); Element.prototype.requestFullscreen = e; return n === 1; })()","A click should call requestFullscreen().","Click par requestFullscreen() chale."],["src:/exitFullscreen\\\\(/","When it is already full, call document.exitFullscreen().","Pehle se full ho to document.exitFullscreen() chalao."]]);`, solution: `<button id="f">Full screen</button>
<script>
  f.onclick = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  };
</script>` } },
    { exercise: { task: { en: 'A recipe page keeps the screen on: write `awake()`. When `navigator.wakeLock` exists, it asks for `screen` and gives `true`, otherwise `false`.', hi: 'Recipe page screen jaagti rakhe: `awake()` likho. `navigator.wakeLock` ho to `screen` maange aur `true` de, warna `false`.' }, starter: `<p>Stir for ten minutes.</p>
<script>
  async function awake() {

  }
</script>`, test: `return ck([["src:/navigator\\\\.wakeLock|'wakeLock' in navigator/","First ask whether navigator.wakeLock exists.","Pehle dekho navigator.wakeLock hai ya nahi."],["src:/wakeLock\\\\.request\\\\(\\\\s*['\\"]screen['\\"]\\\\s*\\\\)/","Ask with navigator.wakeLock.request('screen')","navigator.wakeLock.request('screen') se maango"],["src:/return\\\\s+true/","Give back true.","true wapas do."],["src:/return\\\\s+false/","Give back false without this power.","Ye power na ho to false do."]]);`, solution: `<p>Stir for ten minutes.</p>
<script>
  async function awake() {
    if (!navigator.wakeLock) return false;
    await navigator.wakeLock.request('screen');
    return true;
  }
</script>` } },
  ],
};
