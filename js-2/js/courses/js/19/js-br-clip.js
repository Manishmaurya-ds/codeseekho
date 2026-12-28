export default {
  id: 'js-br-clip',
  title: { en: 'Clipboard, share, full screen, vibration …', hi: 'Clipboard, share, full screen, vibration …' },
  blocks: [
    { en: `Small things that make a website feel like an app. Many need a **click** of the user before, some ask for permission, and all need \`https\`. Always ask first whether they exist: \`if (navigator.share) …\`

| | |
|---|---|
| \`navigator.clipboard.writeText(text)\` | copy |
| \`navigator.share({ title, url })\` | the share menu of the phone |
| \`element.requestFullscreen()\` | full screen |
| \`navigator.vibrate(100)\` | vibrate (Android) |
| \`navigator.wakeLock.request('screen')\` | the screen stays on (recipes!) |
| \`navigator.geolocation.getCurrentPosition(ok, no)\` | where am I? asks first |
| \`Notification.requestPermission()\` | messages of the system |
| \`navigator.onLine\`, \`navigator.connection\` | network |
| \`navigator.setAppBadge(3)\` | a number on the app icon |
| \`new EyeDropper().open()\` | pick a colour from the screen |
| \`matchMedia('(prefers-color-scheme: dark)').matches\` | does the device use dark mode? |
| \`navigator.language\` | language of the user |
| \`speechSynthesis.speak(new SpeechSynthesisUtterance('Hi'))\` | read aloud |
| \`navigator.mediaDevices.getUserMedia({ video: true })\` | camera, microphone |
| \`document.startViewTransition(change)\` | soft change between two states |
| \`print()\` | print, save as PDF |`, hi: `Chhoti cheezein jo website ko app jaisa banati hain. Kai ko pehle user ka **click** chahiye, kuch permission maangte hain, sab ko \`https\`. Pehle poocho hai ya nahi: \`if (navigator.share) …\`

| | |
|---|---|
| \`navigator.clipboard.writeText(text)\` | copy |
| \`navigator.share({ title, url })\` | phone ka share menu |
| \`element.requestFullscreen()\` | full screen |
| \`navigator.vibrate(100)\` | vibrate (Android) |
| \`navigator.wakeLock.request('screen')\` | screen on rahe (recipes!) |
| \`navigator.geolocation.getCurrentPosition(ok, no)\` | main kahan? pehle poochta hai |
| \`Notification.requestPermission()\` | system messages |
| \`navigator.onLine\`, \`navigator.connection\` | network |
| \`navigator.setAppBadge(3)\` | app icon par number |
| \`new EyeDropper().open()\` | screen se rang chuno |
| \`matchMedia('(prefers-color-scheme: dark)').matches\` | device dark mode mein? |
| \`navigator.language\` | user ki language |
| \`speechSynthesis.speak(new SpeechSynthesisUtterance('Hi'))\` | bolkar padho |
| \`navigator.mediaDevices.getUserMedia({ video: true })\` | camera, mic |
| \`document.startViewTransition(change)\` | do haalat ke beech naram badlaav |
| \`print()\` | print, PDF mein save |` },
    { title: { en: 'What can this device do?', hi: 'Ye device kya kar sakta hai?' }, code: `const can = {
  copy: !!navigator.clipboard,
  share: !!navigator.share,
  vibrate: !!navigator.vibrate,
  speak: 'speechSynthesis' in window,
  fullscreen: document.fullscreenEnabled,
};
console.log(Object.keys(can).length, 'features checked');
document.querySelector('#info').textContent = Object.entries(can).map(([k, v]) => \`\${k}: \${v ? 'yes' : 'no'}\`).join(', ');
document.querySelector('#speak').addEventListener('click', () => {
  speechSynthesis.speak(new SpeechSynthesisUtterance('Hello from your browser'));
});
document.querySelector('#full').addEventListener('click', () => document.documentElement.requestFullscreen());`, html: `<style data-cs>
@layer base {
  code { padding: 8px 12px; border-radius: 8px; background: #111827; color: #a7f3d0; } button { padding: 8px 12px; border: 1px solid #99a; border-radius: 8px; background: white; font: inherit; }
}
</style>
<code id="code">npm start</code> <button id="copy">Copy</button> <button id="share">Share</button> <button id="full">Full screen</button> <button id="speak">Speak</button><p id="info"></p>` },
    { exercise: { task: { en: '`#copy` copies the text of `#code` with `navigator.clipboard`. The button then says `Copied!` and after 100 ms `Copy` again.', hi: '`#copy` `#code` ka text `navigator.clipboard` se copy kare. Button `Copied!` bole, 100 ms baad phir `Copy`.' }, html: `<style data-cs>
@layer base {
  code { padding: 8px 12px; border-radius: 8px; background: #111827; color: #a7f3d0; } button { padding: 8px 12px; border: 1px solid #99a; border-radius: 8px; background: white; font: inherit; }
}
</style>
<code id="code">npm start</code> <button id="copy">Copy</button> <button id="share">Share</button> <button id="full">Full screen</button> <button id="speak">Speak</button><p id="info"></p>`, starter: '', solution: `const button = document.querySelector('#copy');
button.addEventListener('click', async () => {
  await navigator.clipboard.writeText(
    document.querySelector('#code').textContent,
  );
  button.textContent = 'Copied!';
  setTimeout(() => {
    button.textContent = 'Copy';
  }, 100);
});`, test: `return jsx({"do":[["x","(() => { window.__copied = []; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied.push(t); } } }); return 'ready'; })()"],["click","#copy"],["wait","20"],["x","[window.__copied, see('#copy')]"],["wait","160"],["see","#copy"]]},["\\"ready\\"","[[\\"npm start\\"], \\"Copied!\\"]","\\"Copy\\""]);` } },
    { exercise: { task: { en: `Write \`shareOrCopy(data, nav)\`: if \`nav.share\` exists, use it and give \`'shared'\`; otherwise copy \`data.url\` with \`nav.clipboard.writeText\` and give \`'copied'\`; if the user cancels sharing (an error with the name \`AbortError\`), give \`'cancelled'\`.`, hi: `\`shareOrCopy(data, nav)\` likho: \`nav.share\` ho toh use karo, \`'shared'\`; warna \`data.url\` ko \`nav.clipboard.writeText\` se copy, \`'copied'\`; user cancel kare (error naam \`AbortError\`) toh \`'cancelled'\`.` }, html: `<style data-cs>
@layer base {
  code { padding: 8px 12px; border-radius: 8px; background: #111827; color: #a7f3d0; } button { padding: 8px 12px; border: 1px solid #99a; border-radius: 8px; background: white; font: inherit; }
}
</style>
<code id="code">npm start</code> <button id="copy">Copy</button> <button id="share">Share</button> <button id="full">Full screen</button> <button id="speak">Speak</button><p id="info"></p>`, starter: '', solution: `async function shareOrCopy(data, nav) {
  if (!nav.share) {
    await nav.clipboard.writeText(data.url);
    return 'copied';
  }
  try {
    await nav.share(data);
    return 'shared';
  } catch (error) {
    if (error.name === 'AbortError') return 'cancelled';
    throw error;
  }
}`, test: `return jsx({"do":[["x","shareOrCopy({ url: 'a' }, { share: async () => {} })"],["x","(async () => { let t; const r = await shareOrCopy({ url: 'a' }, { clipboard: { writeText: async (x) => { t = x; } } }); return [r, t]; })()"],["x","shareOrCopy({ url: 'a' }, { share: async () => { throw new DOMException('x', 'AbortError'); } })"]]},["\\"shared\\"","[\\"copied\\", \\"a\\"]","\\"cancelled\\""]);` } },
    { exercise: { task: { en: `Write \`whereAmI(geo)\`: a promise around \`geo.getCurrentPosition(ok, no)\` that gives \`'18.52, 73.86'\` (two digits), or \`'no permission'\` for an error with code 1, otherwise \`'unknown'\`.`, hi: `\`whereAmI(geo)\` likho: \`geo.getCurrentPosition(ok, no)\` ke gird promise, jo \`'18.52, 73.86'\` (do digits) de, code 1 wale error par \`'no permission'\`, warna \`'unknown'\`.` }, html: `<style data-cs>
@layer base {
  code { padding: 8px 12px; border-radius: 8px; background: #111827; color: #a7f3d0; } button { padding: 8px 12px; border: 1px solid #99a; border-radius: 8px; background: white; font: inherit; }
}
</style>
<code id="code">npm start</code> <button id="copy">Copy</button> <button id="share">Share</button> <button id="full">Full screen</button> <button id="speak">Speak</button><p id="info"></p>`, starter: '', solution: `function whereAmI(geo) {
  return new Promise((resolve) => {
    geo.getCurrentPosition(
      ({ coords }) =>
        resolve(
          \`\${coords.latitude.toFixed(2)}, \${coords.longitude.toFixed(2)}\`,
        ),
      (error) => resolve(error.code === 1 ? 'no permission' : 'unknown'),
    );
  });
}`, test: 'return jsx({"do":[["x","whereAmI({ getCurrentPosition: (ok) => ok({ coords: { latitude: 18.5204, longitude: 73.8567 } }) })"],["x","whereAmI({ getCurrentPosition: (ok, no) => no({ code: 1 }) })"],["x","whereAmI({ getCurrentPosition: (ok, no) => no({ code: 3 }) })"]]},["\\"18.52, 73.86\\"","\\"no permission\\"","\\"unknown\\""]);' } },
    { exercise: { task: { en: `Write the function \`distanceKm\`. Distance in km between two places on the earth (haversine formula, radius 6371), rounded to whole km.

- \`distanceKm(18.52, 73.86, 19.08, 72.88)\` → \`120\`
- \`distanceKm(28.61, 77.21, 12.97, 77.59)\` → \`1740\``, hi: `Function \`distanceKm\` likho. Dharti par do jagahon ki doori km mein (haversine, radius 6371), poore km.

- \`distanceKm(18.52, 73.86, 19.08, 72.88)\` → \`120\`
- \`distanceKm(28.61, 77.21, 12.97, 77.59)\` → \`1740\`` }, html: `<style data-cs>
@layer base {
  code { padding: 8px 12px; border-radius: 8px; background: #111827; color: #a7f3d0; } button { padding: 8px 12px; border: 1px solid #99a; border-radius: 8px; background: white; font: inherit; }
}
</style>
<code id="code">npm start</code> <button id="copy">Copy</button> <button id="share">Share</button> <button id="full">Full screen</button> <button id="speak">Speak</button><p id="info"></p>`, starter: `function distanceKm(lat1, lon1, lat2, lon2) {
  
}`, solution: `function distanceKm(lat1, lon1, lat2, lon2) {
  const rad = (d) => (d * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) *
      Math.cos(rad(lat2)) *
      Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(a)));
}`, test: 'return jsx({"f":"distanceKm","args":["18.52, 73.86, 19.08, 72.88","28.61, 77.21, 12.97, 77.59","1, 1, 1, 1"]},["120","1740","0"]);' } },
    { quiz: [{ q: { en: 'Why ask `if (navigator.share)` first?', hi: 'Pehle `if (navigator.share)` kyun?' }, options: [{ en: 'Not every browser has it, and calling it would be an error', hi: 'Har browser mein nahi, bulane par error' }, { en: 'It is faster', hi: 'Tez hai' }, { en: 'It asks for permission', hi: 'Permission maangta hai' }], answer: 0, why: { en: 'This is called feature detection. Never ask for the name of the browser.', hi: 'Ise feature detection kehte hain. Browser ka naam kabhi mat poocho.' } }] },
  ],
};
