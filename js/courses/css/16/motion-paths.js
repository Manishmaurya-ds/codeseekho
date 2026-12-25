export default {
  id: 'motion-paths',
  title: { en: 'Along a path: offset-path', hi: 'Raaste ke saath: offset-path' },
  blocks: [
    { en: '`offset-path` lays a rail, and the element runs on it: a circle, a line, any curve. `offset-distance` says how far along it is (0% to 100%), so that is what you animate. `offset-rotate` decides whether it turns with the rail.', hi: '`offset-path` patri bichhata hai, element uspar chalta hai: gola, line, koi bhi curve. `offset-distance` kitna aage (0% se 100%), isi ko animate karte hain. `offset-rotate`: patri ke saath ghoome ya nahi.' },
    { title: { en: 'A plane on a curve', hi: 'Curve par plane' }, code: `.plane {
  offset-path: path("M20 180C90 20 200 20 290 160");
  animation: fly 4s infinite alternate ease-in-out;
}
@keyframes fly { to { offset-distance: 100%; } }`, html: `<style data-cs>
@layer base {
  .sky { position: relative; height: 220px; background: #cfefff; } .plane { position: absolute; left: 0; top: 0; font: 34px system-ui; }
}
</style>
<div class="sky"><i class="plane">✈</i></div>` },
    { how: { en: 'The curve is written like in SVG. The plane turns its nose along the curve by itself.', hi: 'Curve SVG jaisa likha. Plane apni naak curve ke saath khud ghumata hai.' } },
    { exercise: { task: { en: 'In a circle: `offset-path: circle(80px at 150px 110px)`, `orbit 5s linear infinite` to `offset-distance: 100%`.', hi: 'Gole mein: `offset-path: circle(80px at 150px 110px)`, `orbit 5s linear infinite`, `offset-distance: 100%` tak.' }, html: `<style data-cs>
@layer base {
  .sky { position: relative; height: 220px; background: #cfefff; } .plane { position: absolute; left: 0; top: 0; font: 34px system-ui; }
}
</style>
<div class="sky"><i class="plane">✈</i></div>`, starter: '', test: 'return sheet(".plane {\\n  offset-path: circle(80px at 150px 110px);\\n  animation: orbit 5s linear infinite;\\n}\\n@keyframes orbit {\\n  to { offset-distance: 100%; }\\n}");', solution: `.plane {
  offset-path: circle(80px at 150px 110px);
  animation: orbit 5s linear infinite;
}
@keyframes orbit {
  to { offset-distance: 100%; }
}` } },
    { exercise: { task: { en: 'It stands at a third of a line and does not turn: `offset-path: polygon(20px 20px, 280px 180px)`, `offset-distance: 33%`, `offset-rotate: 0deg`.', hi: 'Line ke teesre hisse par, bina ghoome: `offset-path: polygon(20px 20px, 280px 180px)`, `offset-distance: 33%`, `offset-rotate: 0deg`.' }, html: `<style data-cs>
@layer base {
  .sky { position: relative; height: 220px; background: #cfefff; } .plane { position: absolute; left: 0; top: 0; font: 34px system-ui; }
}
</style>
<div class="sky"><i class="plane">✈</i></div>`, starter: '', test: 'return sheet(".plane {\\n  offset-path: polygon(20px 20px, 280px 180px);\\n  offset-distance: 33%;\\n  offset-rotate: 0deg;\\n}");', solution: `.plane {
  offset-path: polygon(20px 20px, 280px 180px);
  offset-distance: 33%;
  offset-rotate: 0deg;
}` } },
    { exercise: { task: { en: 'On a ray from the point `150px 110px`: `offset-path: ray(45deg closest-side)`, `offset-position: 150px 110px`, `offset-distance: 80%`, tied at its middle: `offset-anchor: center`.', hi: 'Point `150px 110px` se kiran par: `offset-path: ray(45deg closest-side)`, `offset-position: 150px 110px`, `offset-distance: 80%`, beech se bandha: `offset-anchor: center`.' }, html: `<style data-cs>
@layer base {
  .sky { position: relative; height: 220px; background: #cfefff; } .plane { position: absolute; left: 0; top: 0; font: 34px system-ui; }
}
</style>
<div class="sky"><i class="plane">✈</i></div>`, starter: '', test: 'return sheet(".plane {\\n  offset-path: ray(45deg closest-side);\\n  offset-position: 150px 110px;\\n  offset-distance: 80%;\\n  offset-anchor: center;\\n}");', solution: `.plane {
  offset-path: ray(45deg closest-side);
  offset-position: 150px 110px;
  offset-distance: 80%;
  offset-anchor: center;
}` } },
    { exercise: { task: { en: 'Short form: `offset: path("M20 100H280") 50% auto 45deg`: half way, turned by 45 degrees more than the line.', hi: 'Chhota roop: `offset: path("M20 100H280") 50% auto 45deg`: aadhe raaste, line se 45 degree zyada ghooma.' }, html: `<style data-cs>
@layer base {
  .sky { position: relative; height: 220px; background: #cfefff; } .plane { position: absolute; left: 0; top: 0; font: 34px system-ui; }
}
</style>
<div class="sky"><i class="plane">✈</i></div>`, starter: '', test: 'return sheet(".plane {\\n  offset: path(\\"M20 100H280\\") 50% auto 45deg;\\n}");', solution: `.plane {
  offset: path("M20 100H280") 50% auto 45deg;
}` } },
  ],
};
