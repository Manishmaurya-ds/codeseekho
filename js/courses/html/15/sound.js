export default {
  id: 'sound',
  title: { en: 'Make sound with code: piano, drums, beep', hi: 'Code se awaaz: piano, drum, beep' },
  blocks: [
    { en: `\`AudioContext\` is a small studio in the browser. Boxes are connected with cables:

\`oscillator\` (makes a tone) → \`gain\` (volume) → \`destination\` (loudspeaker)

The number of swings per second is the pitch: 440 is the note A. One half tone higher means times 1.0595 (that is 2 to the power of 1/12), twelve of them are an octave: double.

Browsers allow sound only after a click or a key.`, hi: `\`AudioContext\` browser mein chhota studio hai. Dibbe taar se jude hote hain:

\`oscillator\` (sur banata hai) → \`gain\` (volume) → \`destination\` (speaker)

Ek second mein kitni baar hilta hai, wahi sur hai: 440 note A hai. Aadha sur upar yaani 1.0595 se guna (2 ki power 1/12), baarah milkar octave: dugna.

Browser sirf click ya key ke baad awaaz dete hain.` },
    { title: { en: 'A piano for keys and fingers', hi: 'Keys aur ungli ke liye piano' }, code: `<style>
  #piano { display: flex; user-select: none; touch-action: none; font-family: system-ui, sans-serif; }
  #piano button { flex: 1; height: 190px; border: 1px solid #999; border-radius: 0 0 10px 10px; background: white; font: inherit; padding-top: 140px; }
  #piano button.black { flex: 0 0 28px; margin: 0 -14px; height: 120px; background: #15131c; color: white; z-index: 1; padding-top: 80px; }
  #piano button.on { background: #ffcf5c; color: black; }
</style>
<div id="piano"></div>
<script>
  const keys = 'awsedftgyhujk';
  let studio;
  function play(n) {
    studio ??= new AudioContext();
    const tone = studio.createOscillator(), loud = studio.createGain(), now = studio.currentTime;
    tone.type = 'triangle';
    tone.frequency.value = 261.63 * 2 ** (n / 12);
    loud.gain.setValueAtTime(0.4, now);
    loud.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    tone.connect(loud).connect(studio.destination);
    tone.start(now);
    tone.stop(now + 1.2);
    const b = piano.children[n];
    b.classList.add('on');
    setTimeout(() => b.classList.remove('on'), 200);
  }
  piano.innerHTML = [...keys].map((k, i) => \`<button class="\${[1, 3, 6, 8, 10].includes(i) ? 'black' : ''}">\${k}</button>\`).join('');
  [...piano.children].forEach((b, i) => { b.onpointerdown = () => play(i); });
  document.onkeydown = (e) => { const i = keys.indexOf(e.key); if (i >= 0 && !e.repeat) play(i); };
</script>` },
    { how: { en: `1. \`studio ??= new AudioContext()\` makes the studio at the first key and keeps it.
2. \`261.63\` is the note C. \`2 ** (n / 12)\` goes up \`n\` half tones.
3. The volume starts at 0.4 and falls to nearly 0 in 1.2 seconds, like a real string.
4. The keys a w s e d f … lie on the keyboard like white and black piano keys.`, hi: `1. \`studio ??= new AudioContext()\` pehli key par studio banata hai aur rakhta hai.
2. \`261.63\` note C hai. \`2 ** (n / 12)\` \`n\` aadhe sur upar jaata hai.
3. Volume 0.4 se shuru, 1.2 second mein lagbhag 0, asli taar jaisa.
4. Keys a w s e d f … keyboard par piano ki safed-kaali keys jaisi hain.` } },
    { exercise: { task: { en: '`note(n)` gives the frequency `n` half tones above A (440), rounded: `note(0)` is 440, `note(12)` is 880, `note(3)` is 523.', hi: '`note(n)` A (440) se `n` aadhe sur upar ki frequency de, round karke: `note(0)` 440, `note(12)` 880, `note(3)` 523.' }, starter: `<p>Tuning</p>
<script>
  function note(n) {

  }
</script>`, test: 'return ck([["js:note(0) === 440 && note(12) === 880 && note(-12) === 220","note(0) is 440, note(12) is 880, note(-12) is 220.","note(0) 440, note(12) 880, note(-12) 220."],["js:note(3) === 523 && note(7) === 659","note(3) is 523, note(7) is 659.","note(3) 523, note(7) 659."]]);', solution: `<p>Tuning</p>
<script>
  function note(n) {
    return Math.round(440 * 2 ** (n / 12));
  }
</script>` } },
    { exercise: { task: { en: 'A beep: `beep(studio, hz, seconds)` makes an oscillator with this frequency, connects it to the loudspeaker, starts it now and stops it after `seconds`.', hi: 'Beep: `beep(studio, hz, seconds)` is frequency ka oscillator banaye, speaker se jode, abhi shuru kare, `seconds` baad band.' }, starter: `<button onclick="beep(new AudioContext(), 880, 0.2)">Beep</button>
<script>
  function beep(studio, hz, seconds) {

  }
</script>`, test: `return ck([["js:(() => { const log = {}; const t = { frequency: { value: 0 }, connect(x) { log.to = x; return x; }, start(x) { log.start = x || 5; }, stop(x) { log.stop = x; } }; beep({ createOscillator: () => t, destination: 'speaker', currentTime: 5, createGain: () => t }, 700, 2); return t.frequency.value === 700 && log.to === 'speaker' && log.start === 5 && log.stop === 7; })()","frequency 700, connected to destination, started now, stopped 2 seconds later.","frequency 700, destination se juda, abhi shuru, 2 second baad band."]]);`, solution: `<button onclick="beep(new AudioContext(), 880, 0.2)">Beep</button>
<script>
  function beep(studio, hz, seconds) {
    const tone = studio.createOscillator();
    tone.frequency.value = hz;
    tone.connect(studio.destination);
    tone.start(studio.currentTime);
    tone.stop(studio.currentTime + seconds);
  }
</script>` } },
    { exercise: { task: { en: 'Drum pads: every `button` in `#pads` plays the sound file in its `data-sound` on a click. Always from the beginning, also when tapped quickly.', hi: 'Drum pads: `#pads` ka har `button` click par `data-sound` wali file bajaye. Har baar shuru se, jaldi tap karne par bhi.' }, starter: `<div id="pads">
  <button data-sound="media/bell.mp3">Bell</button>
  <button data-sound="media/tune.mp3">Tune</button>
</div>
<script>

</script>`, test: `return ck([["js:(() => { const old = HTMLMediaElement.prototype.play; const log = []; HTMLMediaElement.prototype.play = function () { log.push(this.src.split('/').pop() + this.currentTime); return Promise.resolve(); }; $$('#pads button')[0].click(); $$('#pads button')[1].click(); $$('#pads button')[0].click(); HTMLMediaElement.prototype.play = old; return log.join() === 'bell.mp30,tune.mp30,bell.mp30'; })()","Each click should play the file of its button from the start.","Har click apne button ki file shuru se bajaye."]]);`, solution: `<div id="pads">
  <button data-sound="media/bell.mp3">Bell</button>
  <button data-sound="media/tune.mp3">Tune</button>
</div>
<script>
  pads.onclick = (e) => {
    if (e.target.dataset.sound) new Audio(e.target.dataset.sound).play();
  };
</script>` } },
    { exercise: { task: { en: `A melody: \`melody(text)\` turns note names into numbers of half tones: \`melody('C E G')\` gives \`[0, 4, 7]\`. C 0, D 2, E 4, F 5, G 7, A 9, B 11.`, hi: `Dhun: \`melody(text)\` notes ke naam ko aadhe suron ke number mein badle: \`melody('C E G')\` de \`[0, 4, 7]\`. C 0, D 2, E 4, F 5, G 7, A 9, B 11.` }, starter: `<p>La la</p>
<script>
  function melody(text) {

  }
</script>`, test: `return ck([["js:melody('C E G').join() === '0,4,7' && melody('B A F D').join() === '11,9,5,2'","C E G is 0, 4, 7.","C E G hai 0, 4, 7."]]);`, solution: `<p>La la</p>
<script>
  function melody(text) {
    const steps = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    return text.split(' ').map((n) => steps[n]);
  }
</script>` } },
  ],
};
