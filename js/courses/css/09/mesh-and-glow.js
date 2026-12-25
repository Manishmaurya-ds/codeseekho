export default {
  id: 'mesh-and-glow',
  title: { en: 'The premium look: soft lights', hi: 'Premium look: naram roshniyan' },
  blocks: [
    { en: 'Many modern pages have a ground of soft colour clouds. It is easy: two or three large radial gradients that run into `transparent`, one above the other, on a dark or light colour.', hi: 'Kai modern pages ki zameen naram rang ke baadal hoti hai. Aasaan hai: do-teen bade radial gradient jo `transparent` mein khatam, ek ke upar ek, gehre ya halke rang par.' },
    { title: { en: 'Three lights on dark blue', hi: 'Gehre neele par teen roshniyan' }, code: `.glow {
  background:
    radial-gradient(circle at 15% 20%, #7c3aed 0, transparent 45%),
    radial-gradient(circle at 85% 30%, #0ea5e9 0, transparent 40%),
    radial-gradient(circle at 50% 100%, #f43f5e 0, transparent 50%),
    #0b1020;
}`, html: `<style data-cs>
@layer base {
  .glow { min-height: 300px; padding: 40px 28px; color: white; font: 18px/1.5 system-ui; box-sizing: border-box; }
  .glow h1 { font-size: 40px; line-height: 1.05; margin: 0; }
}
</style>
<section class="glow"><h1>Quiet tools for loud days</h1><p>One page, one task, no noise.</p></section>` },
    { how: { en: 'Each light has a place (`at 15% 20%`), a colour and an end where it is gone. The last layer is the plain colour behind all of them.', hi: 'Har roshni ki jagah (`at 15% 20%`), rang, aur ant jahan wo gayab. Aakhri parat sabke peeche saada rang.' } },
    { exercise: { task: { en: 'Morning: lights at `20% 10%` in `#ffd6a5` until 50% and at `90% 80%` in `#ffadad` until 55%, on `#fff8f0`. The letters are `#3d2317`.', hi: 'Subah: roshni `20% 10%` par `#ffd6a5` 50% tak, `90% 80%` par `#ffadad` 55% tak, `#fff8f0` par. Akshar `#3d2317`.' }, html: `<style data-cs>
@layer base {
  .glow { min-height: 300px; padding: 40px 28px; color: white; font: 18px/1.5 system-ui; box-sizing: border-box; }
  .glow h1 { font-size: 40px; line-height: 1.05; margin: 0; }
}
</style>
<section class="glow"><h1>Quiet tools for loud days</h1><p>One page, one task, no noise.</p></section>`, starter: '', test: 'return sheet(".glow {\\n  background: radial-gradient(circle at 20% 10%, #ffd6a5 0, transparent 50%), radial-gradient(circle at 90% 80%, #ffadad 0, transparent 55%), #fff8f0;\\n  color: #3d2317;\\n}");', solution: `.glow {
  background: radial-gradient(circle at 20% 10%, #ffd6a5 0, transparent 50%), radial-gradient(circle at 90% 80%, #ffadad 0, transparent 55%), #fff8f0;
  color: #3d2317;
}` } },
    { exercise: { task: { en: 'Northern lights: at `0% 100%` `#22d3ee` until 60%, at `100% 100%` `#34d399` until 60%, on `#04121a`.', hi: 'Northern lights: `0% 100%` par `#22d3ee` 60% tak, `100% 100%` par `#34d399` 60% tak, `#04121a` par.' }, html: `<style data-cs>
@layer base {
  .glow { min-height: 300px; padding: 40px 28px; color: white; font: 18px/1.5 system-ui; box-sizing: border-box; }
  .glow h1 { font-size: 40px; line-height: 1.05; margin: 0; }
}
</style>
<section class="glow"><h1>Quiet tools for loud days</h1><p>One page, one task, no noise.</p></section>`, starter: '', test: 'return sheet(".glow {\\n  background: radial-gradient(circle at 0% 100%, #22d3ee 0, transparent 60%), radial-gradient(circle at 100% 100%, #34d399 0, transparent 60%), #04121a;\\n}");', solution: `.glow {
  background: radial-gradient(circle at 0% 100%, #22d3ee 0, transparent 60%), radial-gradient(circle at 100% 100%, #34d399 0, transparent 60%), #04121a;
}` } },
    { exercise: { task: { en: 'The title shines from `#ffffff` above to `#a5b4fc` below: a gradient cut to the letters. The ground is `#0b1020`.', hi: 'Title upar `#ffffff` se neeche `#a5b4fc` chamke: aksharon par kata gradient. Zameen `#0b1020`.' }, html: `<style data-cs>
@layer base {
  .glow { min-height: 300px; padding: 40px 28px; color: white; font: 18px/1.5 system-ui; box-sizing: border-box; }
  .glow h1 { font-size: 40px; line-height: 1.05; margin: 0; }
}
</style>
<section class="glow"><h1>Quiet tools for loud days</h1><p>One page, one task, no noise.</p></section>`, starter: '', test: 'return sheet(".glow {\\n  background: #0b1020;\\n}\\n.glow h1 {\\n  background: linear-gradient(#ffffff, #a5b4fc);\\n  background-clip: text;\\n  color: transparent;\\n}");', solution: `.glow {
  background: #0b1020;
}
.glow h1 {
  background: linear-gradient(#ffffff, #a5b4fc);
  background-clip: text;
  color: transparent;
}` } },
  ],
};
