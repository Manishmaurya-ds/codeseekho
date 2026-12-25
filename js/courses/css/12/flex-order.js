export default {
  id: 'flex-order',
  title: { en: 'Another order, and auto margins', hi: 'Doosra order, aur auto margin' },
  blocks: [
    { en: '`order` changes the place of one child: all start with 0, smaller numbers come first. And an `auto` margin pushes: it eats all free room on its side.', hi: '`order` ek bachche ki jagah badalta hai: sab 0 se shuru, chhota number pehle. Aur `auto` margin dhakelta hai: apni taraf ki saari khaali jagah kha jaata hai.' },
    { exercise: { task: { en: 'The red dot stands first.', hi: 'Laal dot sabse pehle.' }, html: `<style data-cs>
@layer base {
  .mail { display: flex; align-items: center; gap: 12px; padding: 14px; background: #eef4ff; }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: crimson; }
}
</style>
<div class="mail"><b class="who">Leela</b><span class="what">The mangoes are ripe</span><time class="when">7:42</time><i class="dot"></i></div>`, starter: '', test: 'return sheet(".dot {\\n  order: -1;\\n}");', solution: `.dot {
  order: -1;
}` } },
    { exercise: { task: { en: 'The time stands at the right end: an automatic margin on its left.', hi: 'Time right mein: uske left auto margin.' }, html: `<style data-cs>
@layer base {
  .mail { display: flex; align-items: center; gap: 12px; padding: 14px; background: #eef4ff; }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: crimson; }
}
</style>
<div class="mail"><b class="who">Leela</b><span class="what">The mangoes are ripe</span><time class="when">7:42</time><i class="dot"></i></div>`, starter: '', test: 'return sheet(".when {\\n  margin-left: auto;\\n}");', solution: `.when {
  margin-left: auto;
}` } },
    { exercise: { task: { en: 'The time stands behind the dot: give it `order: 1`.', hi: 'Time dot ke baad: `order: 1`.' }, html: `<style data-cs>
@layer base {
  .mail { display: flex; align-items: center; gap: 12px; padding: 14px; background: #eef4ff; }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: crimson; }
}
</style>
<div class="mail"><b class="who">Leela</b><span class="what">The mangoes are ripe</span><time class="when">7:42</time><i class="dot"></i></div>`, starter: '', test: 'return sheet(".when {\\n  order: 1;\\n}");', solution: `.when {
  order: 1;
}` } },
    { exercise: { task: { en: 'New: when you change the order, tell the keyboard about it: `reading-flow: flex-visual` for `.mail`, with the dot first.', hi: 'Naya: order badlo to keyboard ko bhi batao: `.mail` par `reading-flow: flex-visual`, dot pehle.' }, html: `<style data-cs>
@layer base {
  .mail { display: flex; align-items: center; gap: 12px; padding: 14px; background: #eef4ff; }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: crimson; }
}
</style>
<div class="mail"><b class="who">Leela</b><span class="what">The mangoes are ripe</span><time class="when">7:42</time><i class="dot"></i></div>`, starter: '', test: 'return sheet(".mail {\\n  reading-flow: flex-visual;\\n}\\n.dot {\\n  order: -1;\\n}");', solution: `.mail {
  reading-flow: flex-visual;
}
.dot {
  order: -1;
}` } },
    { exercise: { task: { en: 'Inside of such a box one element can still get its own place for reading: `reading-order: 1` for `.who`, with `reading-flow: source-order` for `.mail`.', hi: 'Aise box mein ek element ko padhne ki apni jagah: `.who` par `reading-order: 1`, `.mail` par `reading-flow: source-order`.' }, html: `<style data-cs>
@layer base {
  .mail { display: flex; align-items: center; gap: 12px; padding: 14px; background: #eef4ff; }
  .dot { width: 10px; height: 10px; border-radius: 50%; background: crimson; }
}
</style>
<div class="mail"><b class="who">Leela</b><span class="what">The mangoes are ripe</span><time class="when">7:42</time><i class="dot"></i></div>`, starter: '', test: 'return sheet(".mail {\\n  reading-flow: source-order;\\n}\\n.who {\\n  reading-order: 1;\\n}");', solution: `.mail {
  reading-flow: source-order;
}
.who {
  reading-order: 1;
}` } },
  ],
};
