export default {
  id: 'js-br-sound',
  title: { en: 'Sound, speech, camera', hi: 'Awaaz, bolna, camera' },
  blocks: [
    { en: `- Simple: \`new Audio('ding.mp3').play()\` (only after a click of the user)
- **Web Audio**: make sounds yourself. A source → effects → loudspeaker:

\`\`\`
const audio = new AudioContext();
const tone = new OscillatorNode(audio, { frequency: 440, type: 'sine' });
const volume = new GainNode(audio, { gain: 0.2 });
tone.connect(volume).connect(audio.destination);
tone.start();
tone.stop(audio.currentTime + 0.5);
\`\`\`

- \`AnalyserNode\` gives the frequencies for a dancing picture
- \`OfflineAudioContext\` calculates a sound without playing it
- **Speaking**: \`speechSynthesis\`; **listening**: \`SpeechRecognition\` (Chrome, Safari; asks first)
- **Camera**: \`video.srcObject = await navigator.mediaDevices.getUserMedia({ video: true })\`; recording with \`MediaRecorder\`; the screen with \`getDisplayMedia()\``, hi: `- Simple: \`new Audio('ding.mp3').play()\` (sirf user ke click ke baad)
- **Web Audio**: khud awaaz banao. Source → effects → speaker:

\`\`\`
const audio = new AudioContext();
const tone = new OscillatorNode(audio, { frequency: 440, type: 'sine' });
const volume = new GainNode(audio, { gain: 0.2 });
tone.connect(volume).connect(audio.destination);
tone.start();
tone.stop(audio.currentTime + 0.5);
\`\`\`

- \`AnalyserNode\` nachti tasveer ke liye frequencies deta hai
- \`OfflineAudioContext\` bina bajaye awaaz calculate karta hai
- **Bolna**: \`speechSynthesis\`; **sunna**: \`SpeechRecognition\` (Chrome, Safari; pehle poochta hai)
- **Camera**: \`video.srcObject = await navigator.mediaDevices.getUserMedia({ video: true })\`; record \`MediaRecorder\` se; screen \`getDisplayMedia()\` se` },
    { title: { en: 'A small piano', hi: 'Chhota piano' }, code: `const names = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'c'];
const steps = [0, 2, 4, 5, 7, 9, 11, 12];
let audio;
names.forEach((name, i) => {
  const key = document.createElement('button');
  key.textContent = name;
  key.addEventListener('pointerdown', () => {
    audio ??= new AudioContext();
    const f = 261.63 * 2 ** (steps[i] / 12);
    const tone = new OscillatorNode(audio, { frequency: f, type: 'triangle' });
    const volume = new GainNode(audio, { gain: 0.3 });
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.8);
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.8);
    document.querySelector('#info').textContent = \`\${name}: \${Math.round(f)} Hz\`;
  });
  document.querySelector('#keys').append(key);
});`, html: `<style data-cs>
@layer base {
  #keys { display: flex; gap: 3px; } #keys button { width: 40px; height: 130px; border: 1px solid #333; border-radius: 0 0 8px 8px; background: white; display: flex; align-items: end; justify-content: center; padding-bottom: 10px; } #keys button:active { background: #dbeafe; }
}
</style>
<div id="keys"></div><p id="info">Press a key</p>` },
    { exercise: { task: { en: `Write the function \`frequencyOf\`. The frequency of a MIDI note: 69 is 440 Hz, each step multiplies by 2^(1/12). Two digits.

- \`frequencyOf(69)\` → \`440\`
- \`frequencyOf(60)\` → \`261.63\``, hi: `Function \`frequencyOf\` likho. MIDI note ki frequency: 69 = 440 Hz, har step 2^(1/12) guna. Do digits.

- \`frequencyOf(69)\` → \`440\`
- \`frequencyOf(60)\` → \`261.63\`` }, html: `<style data-cs>
@layer base {
  #keys { display: flex; gap: 3px; } #keys button { width: 40px; height: 130px; border: 1px solid #333; border-radius: 0 0 8px 8px; background: white; display: flex; align-items: end; justify-content: center; padding-bottom: 10px; } #keys button:active { background: #dbeafe; }
}
</style>
<div id="keys"></div><p id="info">Press a key</p>`, starter: `function frequencyOf(note) {
  
}`, solution: `function frequencyOf(note) {
  return Math.round(440 * 2 ** ((note - 69) / 12) * 100) / 100;
}`, test: 'return jsx({"f":"frequencyOf","args":["69","60","81"]},["440","261.63","880"]);' } },
    { exercise: { task: { en: `Write the function \`noteName\`. The name of a MIDI note: 60 → \`'C4'\`, 61 → \`'C#4'\`, 69 → \`'A4'\`.

- \`noteName(60)\` → \`"C4"\`
- \`noteName(61)\` → \`"C#4"\``, hi: `Function \`noteName\` likho. MIDI note ka naam: 60 → \`'C4'\`, 61 → \`'C#4'\`, 69 → \`'A4'\`.

- \`noteName(60)\` → \`"C4"\`
- \`noteName(61)\` → \`"C#4"\`` }, html: `<style data-cs>
@layer base {
  #keys { display: flex; gap: 3px; } #keys button { width: 40px; height: 130px; border: 1px solid #333; border-radius: 0 0 8px 8px; background: white; display: flex; align-items: end; justify-content: center; padding-bottom: 10px; } #keys button:active { background: #dbeafe; }
}
</style>
<div id="keys"></div><p id="info">Press a key</p>`, starter: `function noteName(note) {
  
}`, solution: `function noteName(note) {
  return (
    ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'][
      note % 12
    ] +
    (Math.floor(note / 12) - 1)
  );
}`, test: 'return jsx({"f":"noteName","args":["60","61","69","0"]},["\\"C4\\"","\\"C#4\\"","\\"A4\\"","\\"C-1\\""]);' } },
    { exercise: { task: { en: `Write the function \`makeBeat\`. A text such as \`'x--x-'\` as the list of start times in seconds, for a speed of \`bpm\` with 4 steps per beat. Three digits.

- \`makeBeat('x-x-', 120)\` → \`[0, 0.25]\`
- \`makeBeat('----', 100)\` → \`[]\``, hi: `Function \`makeBeat\` likho. \`'x--x-'\` jaisa text, \`bpm\` speed aur har beat 4 steps par start times (seconds). Teen digits.

- \`makeBeat('x-x-', 120)\` → \`[0, 0.25]\`
- \`makeBeat('----', 100)\` → \`[]\`` }, html: `<style data-cs>
@layer base {
  #keys { display: flex; gap: 3px; } #keys button { width: 40px; height: 130px; border: 1px solid #333; border-radius: 0 0 8px 8px; background: white; display: flex; align-items: end; justify-content: center; padding-bottom: 10px; } #keys button:active { background: #dbeafe; }
}
</style>
<div id="keys"></div><p id="info">Press a key</p>`, starter: `function makeBeat(pattern, bpm) {
  
}`, solution: `function makeBeat(pattern, bpm) {
  return [...pattern].flatMap((c, i) =>
    c === 'x' ? [Math.round(((i * 60) / bpm / 4) * 1000) / 1000] : [],
  );
}`, test: `return jsx({"f":"makeBeat","args":["'x-x-', 120","'----', 100","'xx-x', 60"]},["[0, 0.25]","[]","[0, 0.25, 0.75]"]);` } },
    { exercise: { task: { en: 'Write `renderTone(frequency, seconds)`: calculates a sine tone with an `OfflineAudioContext` (1 channel, 8000 samples per second) and gives the `AudioBuffer`.', hi: '`renderTone(frequency, seconds)` likho: `OfflineAudioContext` (1 channel, 8000 samples per second) se sine tone calculate karke `AudioBuffer` de.' }, html: `<style data-cs>
@layer base {
  #keys { display: flex; gap: 3px; } #keys button { width: 40px; height: 130px; border: 1px solid #333; border-radius: 0 0 8px 8px; background: white; display: flex; align-items: end; justify-content: center; padding-bottom: 10px; } #keys button:active { background: #dbeafe; }
}
</style>
<div id="keys"></div><p id="info">Press a key</p>`, starter: '', solution: `function renderTone(frequency, seconds) {
  const audio = new OfflineAudioContext(1, 8000 * seconds, 8000);
  const tone = new OscillatorNode(audio, { frequency });
  tone.connect(audio.destination);
  tone.start();
  return audio.startRendering();
}`, test: 'return jsx({"do":[["x","renderTone(440, 1).then((b) => { const d = b.getChannelData(0); let ups = 0; for (let i = 1; i < d.length; i++) if (d[i - 1] < 0 && d[i] >= 0) ups++; return [b.length, Math.abs(ups - 440) <= 2]; })"]]},["[8000, true]"]);' } },
    { quiz: [{ q: { en: 'Your page plays music as soon as it opens, but nothing is heard. Why?', hi: 'Page khulte hi music, par kuch sunai nahi deta. Kyun?' }, options: [{ en: 'The file is broken', hi: 'File kharab' }, { en: 'Browsers only allow sound after the user has clicked or tapped', hi: 'Browser user ke click ya tap ke baad hi awaaz allow karta hai' }, { en: 'JavaScript has no sound', hi: 'JavaScript mein awaaz nahi' }], answer: 1, why: { en: 'Start the `AudioContext` in a click listener or call `audio.resume()` there.', hi: '`AudioContext` click listener mein shuru karo ya wahan `audio.resume()`.' } }] },
  ],
};
