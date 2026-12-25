export default {
  id: 'loaders',
  title: { en: 'Six loaders', hi: 'Chhe loader' },
  blocks: [
    { en: 'Small animations while something is loading. Each is one element.', hi: 'Load hote waqt ki chhoti animation. Har ek sirf ek element.' },
    { exercise: { task: { en: '**Ring**: `50px`, round, border `6px solid #dbe3f0`, upper edge `#3a5bd9`, turning in `1s linear infinite` (`turn` to `rotate: 1turn`).', hi: '**Ring**: `50px`, gol, border `6px solid #dbe3f0`, upar ka kinara `#3a5bd9`, `1s linear infinite` ghoome (`turn`, `rotate: 1turn` tak).' }, html: '<div class="load" role="status" aria-label="Loading"></div>', starter: '', test: 'return sheet(".load {\\n  width: 50px;\\n  height: 50px;\\n  border: 6px solid #dbe3f0;\\n  border-top-color: #3a5bd9;\\n  border-radius: 50%;\\n  animation: turn 1s linear infinite;\\n}\\n@keyframes turn {\\n  to { rotate: 1turn; }\\n}");', solution: `.load {
  width: 50px;
  height: 50px;
  border: 6px solid #dbe3f0;
  border-top-color: #3a5bd9;
  border-radius: 50%;
  animation: turn 1s linear infinite;
}
@keyframes turn {
  to { rotate: 1turn; }
}` } },
    { exercise: { task: { en: '**Breathing dot**: `40px`, round, `crimson`, in `0.8s infinite alternate` to `scale: 0.4` and `opacity: 0.4` (`breathe`).', hi: '**Saans leta dot**: `40px`, gol, `crimson`, `0.8s infinite alternate`, `scale: 0.4`, `opacity: 0.4` tak (`breathe`).' }, html: '<div class="load" role="status" aria-label="Loading"></div>', starter: '', test: 'return sheet(".load {\\n  width: 40px;\\n  height: 40px;\\n  border-radius: 50%;\\n  background: crimson;\\n  animation: breathe 0.8s infinite alternate;\\n}\\n@keyframes breathe {\\n  to { scale: 0.4; opacity: 0.4; }\\n}");', solution: `.load {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: crimson;
  animation: breathe 0.8s infinite alternate;
}
@keyframes breathe {
  to { scale: 0.4; opacity: 0.4; }
}` } },
    { exercise: { task: { en: '**Bar that fills**: `240px` by `10px`, `#e6e9f2` with a moving light: `linear-gradient(teal, teal)` as background, `0% 100%` big, without repeat, on `#e6e9f2`; `fill` in `2s infinite` to `background-size: 100% 100%`.', hi: '**Bharti bar**: `240px` × `10px`; background `linear-gradient(teal, teal)`, size `0% 100%`, bina dohraaye, `#e6e9f2` par; `fill` `2s infinite`, `background-size: 100% 100%` tak.' }, html: '<div class="load" role="status" aria-label="Loading"></div>', starter: '', test: 'return sheet(".load {\\n  width: 240px;\\n  height: 10px;\\n  background: linear-gradient(teal, teal) no-repeat #e6e9f2;\\n  background-size: 0% 100%;\\n  animation: fill 2s infinite;\\n}\\n@keyframes fill {\\n  to { background-size: 100% 100%; }\\n}");', solution: `.load {
  width: 240px;
  height: 10px;
  background: linear-gradient(teal, teal) no-repeat #e6e9f2;
  background-size: 0% 100%;
  animation: fill 2s infinite;
}
@keyframes fill {
  to { background-size: 100% 100%; }
}` } },
    { exercise: { task: { en: '**Shimmer**: `260px` by `20px`, corners `10px`, `linear-gradient(90deg, #e6e9f2 30%, #ffffff 50%, #e6e9f2 70%)` with the size `300% 100%`; `shine` in `1.5s infinite linear` from `background-position: 100% 0` to `0 0`.', hi: '**Chamak**: `260px` × `20px`, kone `10px`, `linear-gradient(90deg, #e6e9f2 30%, #ffffff 50%, #e6e9f2 70%)`, size `300% 100%`; `shine` `1.5s infinite linear`, `background-position: 100% 0` se `0 0`.' }, html: '<div class="load" role="status" aria-label="Loading"></div>', starter: '', test: 'return sheet(".load {\\n  width: 260px;\\n  height: 20px;\\n  border-radius: 10px;\\n  background: linear-gradient(90deg, #e6e9f2 30%, #ffffff 50%, #e6e9f2 70%);\\n  background-size: 300% 100%;\\n  animation: shine 1.5s infinite linear;\\n}\\n@keyframes shine {\\n  from { background-position: 100% 0; }\\n  to { background-position: 0 0; }\\n}");', solution: `.load {
  width: 260px;
  height: 20px;
  border-radius: 10px;
  background: linear-gradient(90deg, #e6e9f2 30%, #ffffff 50%, #e6e9f2 70%);
  background-size: 300% 100%;
  animation: shine 1.5s infinite linear;
}
@keyframes shine {
  from { background-position: 100% 0; }
  to { background-position: 0 0; }
}` } },
    { exercise: { task: { en: '**Dots from shadows**: `14px`, round, `navy`, margin `30px`; `jump` in `0.9s infinite`: 0% `box-shadow: 24px 0 navy, 48px 0 lightgray`, 50% `24px 0 lightgray, 48px 0 navy`.', hi: '**Shadow se dots**: `14px`, gol, `navy`, margin `30px`; `jump` `0.9s infinite`: 0% `box-shadow: 24px 0 navy, 48px 0 lightgray`, 50% `24px 0 lightgray, 48px 0 navy`.' }, html: '<div class="load" role="status" aria-label="Loading"></div>', starter: '', test: 'return sheet(".load {\\n  width: 14px;\\n  height: 14px;\\n  margin: 30px;\\n  border-radius: 50%;\\n  background: navy;\\n  animation: jump 0.9s infinite;\\n}\\n@keyframes jump {\\n  0% { box-shadow: 24px 0 navy, 48px 0 lightgray; }\\n  50% { box-shadow: 24px 0 lightgray, 48px 0 navy; }\\n}");', solution: `.load {
  width: 14px;
  height: 14px;
  margin: 30px;
  border-radius: 50%;
  background: navy;
  animation: jump 0.9s infinite;
}
@keyframes jump {
  0% { box-shadow: 24px 0 navy, 48px 0 lightgray; }
  50% { box-shadow: 24px 0 lightgray, 48px 0 navy; }
}` } },
    { exercise: { task: { en: '**Clock hand in jumps**: a pie `conic-gradient(orange 30deg, transparent 0)`, `60px`, round, border `3px solid orange`, turning in `2s steps(12) infinite` (`tick` to `rotate: 1turn`).', hi: '**Jhatkon wali sui**: `conic-gradient(orange 30deg, transparent 0)`, `60px`, gol, border `3px solid orange`, `2s steps(12) infinite` ghoome (`tick`, `rotate: 1turn`).' }, html: '<div class="load" role="status" aria-label="Loading"></div>', starter: '', test: 'return sheet(".load {\\n  width: 60px;\\n  height: 60px;\\n  border: 3px solid orange;\\n  border-radius: 50%;\\n  background: conic-gradient(orange 30deg, transparent 0);\\n  animation: tick 2s steps(12) infinite;\\n}\\n@keyframes tick {\\n  to { rotate: 1turn; }\\n}");', solution: `.load {
  width: 60px;
  height: 60px;
  border: 3px solid orange;
  border-radius: 50%;
  background: conic-gradient(orange 30deg, transparent 0);
  animation: tick 2s steps(12) infinite;
}
@keyframes tick {
  to { rotate: 1turn; }
}` } },
  ],
};
