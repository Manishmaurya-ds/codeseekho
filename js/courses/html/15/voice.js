export default {
  id: 'voice',
  title: { en: 'A page that speaks and listens', hi: 'Page jo bolta aur sunta hai' },
  blocks: [
    { en: `Every browser has a voice built in. Two lines are enough:

\`const u = new SpeechSynthesisUtterance('Namaste'); speechSynthesis.speak(u);\`

| Setting | Values |
|---|---|
| \`u.lang\` | \`'hi-IN'\`, \`'en-IN'\`, \`'bn-IN'\`, \`'ta-IN'\` … |
| \`u.rate\` | speed, 0.5 slow, 1 normal, 2 fast |
| \`u.pitch\` | 0 low to 2 high |
| \`u.voice\` | one of \`speechSynthesis.getVoices()\` |

Listening (\`SpeechRecognition\`) works in Chrome, Edge and Safari and asks for the microphone. The sound may be sent to a server of the browser maker, so tell your visitors.`, hi: `Har browser mein awaaz pehle se hoti hai. Do line kaafi hain:

\`const u = new SpeechSynthesisUtterance('Namaste'); speechSynthesis.speak(u);\`

| Setting | Values |
|---|---|
| \`u.lang\` | \`'hi-IN'\`, \`'en-IN'\`, \`'bn-IN'\`, \`'ta-IN'\` … |
| \`u.rate\` | speed, 0.5 dheere, 1 normal, 2 tez |
| \`u.pitch\` | 0 neecha se 2 ooncha |
| \`u.voice\` | \`speechSynthesis.getVoices()\` mein se ek |

Sunna (\`SpeechRecognition\`) Chrome, Edge aur Safari mein chalta hai aur microphone maangta hai. Awaaz browser banane wale ke server par ja sakti hai, isliye visitor ko batao.` },
    { title: { en: 'A reader for any text', hi: 'Kisi bhi text ka reader' }, code: `<style>
  body { font-family: system-ui, sans-serif; padding: 16px; }
  textarea { width: 100%; box-sizing: border-box; height: 110px; font: inherit; padding: 12px; }
  .bar { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; align-items: center; }
  button, select { font: inherit; padding: 10px 16px; border-radius: 10px; border: 1px solid #99a; }
</style>
<textarea id="text" aria-label="Text">Namaste! Main ek web page hoon, aur main bol sakta hoon.</textarea>
<div class="bar">
  <select id="lang" aria-label="Language"><option value="hi-IN">Hindi</option><option value="en-IN">English</option></select>
  <label>Speed <input type="range" id="speed" min="0.5" max="2" step="0.1" value="1"></label>
  <button id="say">Speak</button> <button id="stop">Stop</button>
</div>
<script>
  say.onclick = () => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.value);
    u.lang = lang.value;
    u.rate = Number(speed.value);
    speechSynthesis.speak(u);
  };
  document.getElementById('stop').onclick = () => speechSynthesis.cancel();
</script>` },
    { how: { en: `1. \`cancel()\` first: otherwise a second click would wait until the first text is finished.
2. The utterance holds text, language and speed. \`speak\` puts it into the queue.
3. \`stop\` is already a function of the window (it stops loading), so this button is fetched with \`getElementById\`.`, hi: `1. Pehle \`cancel()\`: warna doosra click pehle text ke khatam hone ka intezaar karta.
2. Utterance mein text, bhasha aur speed. \`speak\` use line mein lagata hai.
3. \`stop\` pehle se window ka function hai (loading rokta hai), isliye ye button \`getElementById\` se liya.` } },
    { title: { en: 'Listen to the visitor', hi: 'Visitor ko suno' }, code: `<button id="mic">Speak now</button>
<p id="heard"></p>
<script>
  const Listen = window.SpeechRecognition || window.webkitSpeechRecognition;
  mic.onclick = () => {
    const ear = new Listen();
    ear.lang = 'hi-IN';
    ear.onresult = (e) => { heard.textContent = e.results[0][0].transcript; };
    ear.start();
  };
</script>`, run: false },
    { exercise: { task: { en: 'Write `speak(text, lang)`: it stops what is being said, makes an utterance with this text and language and speaks it.', hi: '`speak(text, lang)` likho: jo bola ja raha hai roko, is text aur bhasha ka utterance banao, bolo.' }, starter: `<button onclick="speak('Good morning', 'en-IN')">Hello</button>
<script>
  function speak(text, lang) {

  }
</script>`, test: `return ck([["js:(() => { const s = speechSynthesis, log = []; s.speak = (u) => log.push(u.text + '/' + u.lang); s.cancel = () => log.push('stop'); speak('Vanakkam', 'ta-IN'); delete s.speak; delete s.cancel; return log.join() === 'stop,Vanakkam/ta-IN'; })()","First cancel(), then speak the text with the right language.","Pehle cancel(), phir sahi bhasha mein text bolo."]]);`, solution: `<button onclick="speak('Good morning', 'en-IN')">Hello</button>
<script>
  function speak(text, lang) {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    speechSynthesis.speak(u);
  }
</script>` } },
    { exercise: { task: { en: `A clock that speaks: \`timeText(h, m)\` gives \`It is 3 o'clock\` when \`m\` is 0, otherwise \`It is 3 45\`.`, hi: `Bolne wali ghadi: \`m\` 0 ho to \`timeText(h, m)\` de \`It is 3 o'clock\`, warna \`It is 3 45\`.` }, starter: `<p>Tick</p>
<script>
  function timeText(h, m) {

  }
</script>`, test: `return ck([["js:timeText(3, 0) === \\"It is 3 o'clock\\" && timeText(3, 45) === 'It is 3 45'","timeText(3, 0) is It is 3 o'clock, timeText(3, 45) is It is 3 45.","timeText(3, 0) hai It is 3 o'clock, timeText(3, 45) hai It is 3 45."]]);`, solution: `<p>Tick</p>
<script>
  function timeText(h, m) {
    return m === 0 ? \`It is \${h} o'clock\` : \`It is \${h} \${m}\`;
  }
</script>` } },
    { exercise: { task: { en: 'Read a whole article paragraph by paragraph: `parts()` gives the texts of all `p` in `article` as a list, without empty ones.', hi: 'Poora article paragraph-paragraph padho: `parts()` `article` ke saare `p` ke text ki list de, khaali chhod ke.' }, starter: `<article><p>One.</p><p> </p><p>Two.</p></article>
<script>
  function parts() {

  }
</script>`, test: `return ck([["js:parts().join('|') === 'One.|Two.'","It should give ['One.', 'Two.']","['One.', 'Two.'] dena chahiye"]]);`, solution: `<article><p>One.</p><p> </p><p>Two.</p></article>
<script>
  function parts() {
    return [...document.querySelectorAll('article p')].map((p) => p.textContent.trim()).filter(Boolean);
  }
</script>` } },
  ],
};
