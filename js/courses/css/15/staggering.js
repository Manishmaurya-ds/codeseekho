export default {
  id: 'staggering',
  title: { en: 'One after the other', hi: 'Ek ke baad ek' },
  blocks: [
    { en: 'It looks expensive and is simple: all things play the same animation, but each starts a bit later. With variables you need only one rule.', hi: 'Mehnga dikhta hai, par aasaan: sab same animation, par har ek thodi der baad. Variable se ek hi rule.' },
    { title: { en: 'A menu that comes in line by line', hi: 'Menu jo line-line aaye' }, code: `.menu li {
  animation: come 0.5s both;
  animation-delay: calc(var(--i) * 0.12s);
}
@keyframes come { from { opacity: 0; translate: -30px 0; } }`, html: `<style data-cs>
@layer base {
  .menu { list-style: none; padding: 0; font: 700 26px system-ui; } .wave { display: flex; gap: 6px; height: 60px; align-items: center; } .wave i { width: 10px; height: 100%; background: crimson; border-radius: 5px; }
}
</style>
<ul class="menu"><li style="--i: 0">Rooms</li><li style="--i: 1">Food</li><li style="--i: 2">Boats</li><li style="--i: 3">Way</li></ul>
<div class="wave"><i></i><i></i><i></i><i></i><i></i></div>` },
    { how: { en: 'Each entry has its number in the HTML. Number times 0.12 seconds is its waiting time.', hi: 'Har entry ka number HTML mein. Number guna 0.12 second uska intezaar.' } },
    { exercise: { task: { en: 'The bars of `.wave` beat: `animation: up 0.8s infinite alternate`, from `scale: 1 0.2`. The second and the fourth start with `animation-delay: -0.4s`.', hi: '`.wave` ki bars dhadken: `animation: up 0.8s infinite alternate`, `scale: 1 0.2` se. Doosri aur chauthi `animation-delay: -0.4s`.' }, html: `<style data-cs>
@layer base {
  .menu { list-style: none; padding: 0; font: 700 26px system-ui; } .wave { display: flex; gap: 6px; height: 60px; align-items: center; } .wave i { width: 10px; height: 100%; background: crimson; border-radius: 5px; }
}
</style>
<ul class="menu"><li style="--i: 0">Rooms</li><li style="--i: 1">Food</li><li style="--i: 2">Boats</li><li style="--i: 3">Way</li></ul>
<div class="wave"><i></i><i></i><i></i><i></i><i></i></div>`, starter: '', test: 'return sheet(".wave i {\\n  animation: up 0.8s infinite alternate;\\n}\\n.wave i:nth-child(even) {\\n  animation-delay: -0.4s;\\n}\\n@keyframes up {\\n  from { scale: 1 0.2; }\\n}");', solution: `.wave i {
  animation: up 0.8s infinite alternate;
}
.wave i:nth-child(even) {
  animation-delay: -0.4s;
}
@keyframes up {
  from { scale: 1 0.2; }
}` } },
    { exercise: { task: { en: 'Without numbers in the HTML: `animation-delay: calc(sibling-index() * 0.1s)` for `.menu li`, with `animation-name: pop`, `0.4s`, `both`, from `scale: 0`.', hi: 'HTML mein number ke bina: `.menu li` par `animation-delay: calc(sibling-index() * 0.1s)`, `animation-name: pop`, `0.4s`, `both`, `scale: 0` se.' }, html: `<style data-cs>
@layer base {
  .menu { list-style: none; padding: 0; font: 700 26px system-ui; } .wave { display: flex; gap: 6px; height: 60px; align-items: center; } .wave i { width: 10px; height: 100%; background: crimson; border-radius: 5px; }
}
</style>
<ul class="menu"><li style="--i: 0">Rooms</li><li style="--i: 1">Food</li><li style="--i: 2">Boats</li><li style="--i: 3">Way</li></ul>
<div class="wave"><i></i><i></i><i></i><i></i><i></i></div>`, starter: '', test: 'return sheet(".menu li {\\n  animation: pop 0.4s both;\\n  animation-delay: calc(sibling-index() * 0.1s);\\n}\\n@keyframes pop {\\n  from { scale: 0; }\\n}") && ck(["loose",["src:/sibling-index\\\\(\\\\)/","Use sibling-index()","sibling-index() use karo"]]);', solution: `.menu li {
  animation: pop 0.4s both;
  animation-delay: calc(sibling-index() * 0.1s);
}
@keyframes pop {
  from { scale: 0; }
}` } },
    { tip: { en: 'A **negative** delay starts in the middle of the story: `-0.4s` means "act as if it had been running for 0.4 seconds already".', hi: '**Negative** delay kahani ke beech se shuru: `-0.4s` yaani "maano 0.4 second se chal rahi hai".' } },
  ],
};
