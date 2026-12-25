export default {
  id: 'scroll-triggers',
  title: { en: 'Start it when it is seen: animation triggers', hi: 'Dikhte hi shuru: animation trigger' },
  blocks: [
    { en: 'The newest member: a normal animation with seconds, but it **starts** when something is scrolled into view, and can play backwards when it leaves. `timeline-trigger` describes the moment, `animation-trigger` connects it.', hi: 'Sabse naya: second wali normal animation, par **shuru** tab jab kuch scroll hokar dikhe, aur jaate waqt ulti chal sakti hai. `timeline-trigger` pal batata hai, `animation-trigger` jodta hai.' },
    { exercise: { task: { en: '`.card`: `animation: rise 0.6s both`; the trigger has the name `--seen`, watches `view()` and is active while the card is in the range `entry 50% exit 0%`: `timeline-trigger: --seen view() entry 50% exit 0%`; connected with `animation-trigger: --seen play-forwards play-backwards`.', hi: '`.card`: `animation: rise 0.6s both`; trigger ka naam `--seen`, `view()` dekhe, range `entry 50% exit 0%`: `timeline-trigger: --seen view() entry 50% exit 0%`; jodo `animation-trigger: --seen play-forwards play-backwards`.' }, html: `<style data-cs>
@layer base {
  p { margin: 300px 0; } .card { padding: 30px; background: #ffe08a; } @keyframes rise { from { opacity: 0; translate: 0 60px; } }
}
</style>
<p>Scroll down.</p><div class="card">Here I am</div><p>And up again.</p>`, starter: '', test: 'return sheet(".card {\\n  animation: rise 0.6s both;\\n  timeline-trigger: --seen view() entry 50% exit 0%;\\n  animation-trigger: --seen play-forwards play-backwards;\\n}");', solution: `.card {
  animation: rise 0.6s both;
  timeline-trigger: --seen view() entry 50% exit 0%;
  animation-trigger: --seen play-forwards play-backwards;
}` } },
    { exercise: { task: { en: 'In single properties: `timeline-trigger-name: --seen`, `timeline-trigger-source: view()`, `timeline-trigger-activation-range: entry 100%`, `timeline-trigger-active-range: cover`.', hi: 'Alag property: `timeline-trigger-name: --seen`, `timeline-trigger-source: view()`, `timeline-trigger-activation-range: entry 100%`, `timeline-trigger-active-range: cover`.' }, html: `<style data-cs>
@layer base {
  p { margin: 300px 0; } .card { padding: 30px; background: #ffe08a; } @keyframes rise { from { opacity: 0; translate: 0 60px; } }
}
</style>
<p>Scroll down.</p><div class="card">Here I am</div><p>And up again.</p>`, starter: '', test: 'return sheet(".card {\\n  timeline-trigger-name: --seen;\\n  timeline-trigger-source: view();\\n  timeline-trigger-activation-range: entry 100%;\\n  timeline-trigger-active-range: cover;\\n}");', solution: `.card {
  timeline-trigger-name: --seen;
  timeline-trigger-source: view();
  timeline-trigger-activation-range: entry 100%;
  timeline-trigger-active-range: cover;
}` } },
    { exercise: { task: { en: 'Both ranges with start and end: `timeline-trigger-activation-range-start: entry 20%`, `-end: exit 0%`, `timeline-trigger-active-range-start: cover 0%`, `-end: cover 100%`; and the name stays inside of `body`: `trigger-scope: --seen`.', hi: 'Dono range shuru aur ant ke saath: `timeline-trigger-activation-range-start: entry 20%`, `-end: exit 0%`, `timeline-trigger-active-range-start: cover 0%`, `-end: cover 100%`; naam `body` ke andar rahe: `trigger-scope: --seen`.' }, html: `<style data-cs>
@layer base {
  p { margin: 300px 0; } .card { padding: 30px; background: #ffe08a; } @keyframes rise { from { opacity: 0; translate: 0 60px; } }
}
</style>
<p>Scroll down.</p><div class="card">Here I am</div><p>And up again.</p>`, starter: '', test: 'return sheet(".card {\\n  timeline-trigger-activation-range-start: entry 20%;\\n  timeline-trigger-activation-range-end: exit 0%;\\n  timeline-trigger-active-range-start: cover 0%;\\n  timeline-trigger-active-range-end: cover 100%;\\n}\\nbody {\\n  trigger-scope: --seen;\\n}");', solution: `.card {
  timeline-trigger-activation-range-start: entry 20%;
  timeline-trigger-activation-range-end: exit 0%;
  timeline-trigger-active-range-start: cover 0%;
  timeline-trigger-active-range-end: cover 100%;
}
body {
  trigger-scope: --seen;
}` } },
  ],
};
