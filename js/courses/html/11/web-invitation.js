export default {
  id: 'web-invitation',
  title: { en: 'Site 7: invitations and greeting cards', hi: 'Site 7: invitation aur greeting cards' },
  blocks: [
    { en: 'Cards that you send as a link: a wedding invitation, a birthday card with confetti, a Diwali greeting. People love them, and they are small enough to learn a lot.', hi: 'Link se bhejne wale cards: shaadi ka invitation, confetti wala birthday card, Diwali greeting. Log inhe pasand karte hain, aur chhote hain toh bahut seekhne ko milta hai.' },
    { title: { en: 'A wedding invitation', hi: 'Shaadi ka invitation' }, code: `<style>
  body { margin: 0; min-height: 520px; display: grid; place-items: center; background: radial-gradient(circle at 50% 30%, #7a1f3a, #3d0b1b); font-family: Georgia, serif; color: #f7e3b5; }
  .card { width: min(320px, 90vw); text-align: center; padding: 44px 26px; border: 1px solid #d9b46a; outline: 1px solid #d9b46a; outline-offset: 8px; border-radius: 160px 160px 14px 14px; }
  .card h1 { font-size: 40px; font-weight: 400; font-style: italic; line-height: 1.15; margin: 18px 0; }
  .card > * { animation: rise 1s both; }
  .card > :nth-child(2) { animation-delay: .4s; } .card > :nth-child(3) { animation-delay: .8s; } .card > :nth-child(4) { animation-delay: 1.2s; } .card > :nth-child(5) { animation-delay: 1.6s; }
  @keyframes rise { from { opacity: 0; transform: translateY(24px); } }
  a { color: inherit; }
</style>
<div class="card">
  <p>With the blessings of our families</p>
  <h1>Meher<br>&amp;<br>Aditya</h1>
  <p><time datetime="2027-02-14T19:00">Sunday, 14 February 2027, 7 pm</time></p>
  <p>Lake Garden, Udaipur</p>
  <p><a href="https://www.google.com/maps?q=Udaipur">Show the way</a></p>
</div>` },
    { how: { en: `1. The arch comes from two very big round corners at the top.
2. \`outline\` with an offset makes the second gold line.
3. The lines appear one after the other: same animation, different \`animation-delay\`. \`both\` keeps them invisible until their turn.`, hi: `1. Mehraab upar ke do bahut bade gol konon se.
2. Offset wala \`outline\` doosri sunehri line banata hai.
3. Lines ek ke baad ek: same animation, alag \`animation-delay\`. \`both\` unhe baari tak chhupata hai.` } },
    { title: { en: 'Birthday with confetti', hi: 'Confetti wala birthday' }, code: `<style>
  body { margin: 0; height: 420px; overflow: hidden; background: #fff3f8; font-family: system-ui; text-align: center; }
  canvas { position: absolute; inset: 0; width: 100%; height: 420px; }
  h1 { position: relative; padding-top: 110px; font-size: 44px; margin: 0; color: #b3156b; }
  button { position: relative; padding: 14px 28px; border: 0; border-radius: 999px; background: #b3156b; color: white; font: inherit; margin-top: 20px; }
</style>
<canvas id="sky"></canvas>
<h1>Happy birthday, Zoya! 🎂</h1>
<button id="go">More confetti</button>
<script>
  const c = sky.getContext('2d');
  sky.width = innerWidth; sky.height = 420;
  const colors = ['#f72585', '#ffd166', '#06d6a0', '#118ab2', '#7209b7'];
  let bits = [];
  function burst() {
    for (let i = 0; i < 120; i++) bits.push({ x: Math.random() * sky.width, y: -20 - Math.random() * 200, v: 2 + Math.random() * 3, turn: Math.random() * 6, color: colors[i % 5] });
  }
  function draw() {
    c.clearRect(0, 0, sky.width, sky.height);
    for (const b of bits) {
      b.y += b.v; b.turn += 0.1;
      c.save(); c.translate(b.x + Math.sin(b.y / 30) * 12, b.y); c.rotate(b.turn);
      c.fillStyle = b.color; c.fillRect(-5, -3, 10, 6); c.restore();
    }
    bits = bits.filter((b) => b.y < sky.height + 20);
    requestAnimationFrame(draw);
  }
  go.onclick = burst;
  burst();
  draw();
</script>` },
    { how: { en: `1. \`bits\` is a list of paper pieces: place, speed, turn and colour.
2. In every picture each piece falls a little, swings with \`Math.sin\` and turns.
3. \`save\` and \`restore\` keep the turning of one piece away from the others.
4. Pieces below the edge are thrown out of the list.`, hi: `1. \`bits\` kaagaz ke tukdon ki list hai: jagah, speed, ghumna, rang.
2. Har picture mein har tukda thoda girta, \`Math.sin\` se jhoolta aur ghoomta hai.
3. \`save\` aur \`restore\` ek tukde ka ghumna doosron se alag rakhte hain.
4. Kinaare se neeche ke tukde list se hataye jaate hain.` } },
    { title: { en: 'A greeting with a name in the address', hi: 'Address mein naam wali greeting' }, code: `<style>
  body { margin: 0; min-height: 360px; display: grid; place-items: center; background: #1a1033; color: #ffdf9e; font-family: Georgia, serif; text-align: center; }
  .lamp { font-size: 80px; animation: f 1.2s infinite alternate; }
  @keyframes f { to { transform: scale(1.08); filter: drop-shadow(0 0 26px orange); } }
</style>
<div>
  <div class="lamp">🪔</div>
  <h1>Happy Diwali</h1>
  <p id="from">from us</p>
</div>
<script>
  const name = new URLSearchParams(location.search).get('from') || 'your friend Kabir';
  document.getElementById('from').textContent = 'from ' + name;
</script>` },
    { how: { en: `1. On a real website you send the link \`diwali.html?from=Sana\`, and the card says "from Sana".
2. \`URLSearchParams\` reads the part after \`?\`.
3. \`textContent\` keeps it safe: nobody can smuggle code in through the address.`, hi: `1. Asli website par link \`diwali.html?from=Sana\` bhejo, card "from Sana" bolega.
2. \`URLSearchParams\` \`?\` ke baad ka hissa padhta hai.
3. \`textContent\` surakshit rakhta hai: address se code andar nahi aa sakta.` } },
    { quiz: [{ q: { en: '? How do the lines of the invitation appear one after the other?', hi: 'Invitation ki lines ek ke baad ek kaise aati hain?' }, options: [{ en: 'Different animations', hi: 'Alag animations' }, { en: 'The same animation with different `animation-delay`', hi: 'Same animation, alag `animation-delay`' }, { en: 'With JavaScript', hi: 'JavaScript se' }, { en: 'With tables', hi: 'Tables se' }], answer: 1, why: { en: 'One `@keyframes` is enough.', hi: 'Ek `@keyframes` kaafi hai.' } }] },
    { exercise: { task: { en: 'Give the card its arch: `.card` has the `border-radius` `160px 160px 14px 14px`, a border `1px solid gold` and centred text.', hi: 'Card ko mehraab do: `.card` `border-radius` `160px 160px 14px 14px`, border `1px solid gold`, text beech.' }, starter: `<style>
  body { background: maroon; color: gold; }
  .card { width: 300px; padding: 40px; }
</style>
<div class="card"><h1>Eid Mubarak</h1></div>`, test: 'return same("\\u003cstyle>\\n  body { background: maroon; color: gold; }\\n  .card { width: 300px; padding: 40px; border-radius: 160px 160px 14px 14px; border: 1px solid gold; text-align: center; }\\n\\u003c/style>\\n\\u003cdiv class=\\"card\\">\\u003ch1>Eid Mubarak\\u003c/h1>\\u003c/div>");', solution: `<style>
  body { background: maroon; color: gold; }
  .card { width: 300px; padding: 40px; border-radius: 160px 160px 14px 14px; border: 1px solid gold; text-align: center; }
</style>
<div class="card"><h1>Eid Mubarak</h1></div>` } },
    { exercise: { task: { en: 'How many days until the wedding? Finish the script: `days` shows the number of full days from `today` to `day`.', hi: 'Shaadi mein kitne din? Script poora karo: `days` `today` se `day` tak ke poore din dikhaye.' }, starter: `<p><b id="days"></b> days to go</p>
<script>
  const today = new Date('2027-01-31');
  const day = new Date('2027-02-14');

</script>`, test: `return ck([["js:$('#days').textContent.trim() === '14'","From 31 January to 14 February are 14 days. One day has 86400000 milliseconds.","31 January se 14 February 14 din. Ek din mein 86400000 millisecond."],["!src:/textContent\\\\s*=\\\\s*['\\"\`]?14/","Let the script calculate it.","Script ko calculate karne do."]]);`, solution: `<p><b id="days"></b> days to go</p>
<script>
  const today = new Date('2027-01-31');
  const day = new Date('2027-02-14');
  days.textContent = Math.round((day - today) / 86400000);
</script>` } },
    { exercise: { task: { en: 'A flip card: `.flip:hover .in` turns by `rotateY(180deg)`. `.in` has `transform-style: preserve-3d` and `transition: transform 0.8s`. `.back` is turned by 180 degrees too, and both sides have `backface-visibility: hidden`. Write these four rules.', hi: 'Palatne wala card: `.flip:hover .in` `rotateY(180deg)`. `.in` `transform-style: preserve-3d`, `transition: transform 0.8s`. `.back` bhi 180 degree ghuma, dono sides `backface-visibility: hidden`. Ye chaar rules likho.' }, starter: `<style>
  .flip { width: 200px; height: 120px; perspective: 700px; }
  .in { position: relative; height: 100%; }
  .front, .back { position: absolute; inset: 0; display: grid; place-items: center; background: teal; color: white; }

</style>
<div class="flip"><div class="in"><div class="front">For you</div><div class="back">Thank you!</div></div></div>`, test: 'return same("\\u003cstyle>\\n  .flip { width: 200px; height: 120px; perspective: 700px; }\\n  .in { position: relative; height: 100%; }\\n  .front, .back { position: absolute; inset: 0; display: grid; place-items: center; background: teal; color: white; }\\n  .in { transform-style: preserve-3d; transition: transform 0.8s; }\\n  .flip:hover .in { transform: rotateY(180deg); }\\n  .back { transform: rotateY(180deg); }\\n  .front, .back { backface-visibility: hidden; }\\n\\u003c/style>\\n\\u003cdiv class=\\"flip\\">\\u003cdiv class=\\"in\\">\\u003cdiv class=\\"front\\">For you\\u003c/div>\\u003cdiv class=\\"back\\">Thank you!\\u003c/div>\\u003c/div>\\u003c/div>");', solution: `<style>
  .flip { width: 200px; height: 120px; perspective: 700px; }
  .in { position: relative; height: 100%; }
  .front, .back { position: absolute; inset: 0; display: grid; place-items: center; background: teal; color: white; }
  .in { transform-style: preserve-3d; transition: transform 0.8s; }
  .flip:hover .in { transform: rotateY(180deg); }
  .back { transform: rotateY(180deg); }
  .front, .back { backface-visibility: hidden; }
</style>
<div class="flip"><div class="in"><div class="front">For you</div><div class="back">Thank you!</div></div></div>` } },
    { exercise: { task: { en: 'Your own greeting card for any day: a coloured background, a heading, at least one emoji or picture, at least one `@keyframes` animation, and a calm version in `@media (prefers-reduced-motion: reduce)`.', hi: 'Kisi bhi din ka apna greeting card: rangeen background, heading, kam se kam ek emoji ya picture, kam se kam ek `@keyframes` animation, aur `@media (prefers-reduced-motion: reduce)` mein shaant roop.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["h1, h2",["src:/background/","Give it a background.","Background do."],["src:/@keyframes\\\\s+[\\\\w-]+/","Write an animation with @keyframes.","@keyframes se animation likho."],["src:/prefers-reduced-motion/","Add the calm version.","Shaant roop jodo."],["js:/\\\\p{Extended_Pictographic}/u.test(doc.body.textContent) || !!doc.querySelector('img, svg')","Use an emoji or a picture.","Emoji ya picture use karo."]]);`, solution: `<style>
  body { margin: 0; min-height: 300px; display: grid; place-items: center; background: linear-gradient(#ffd6e8, #c1f0ff); font-family: Georgia, serif; }
  .kite { font-size: 70px; animation: fly 2s ease-in-out infinite alternate; }
  @keyframes fly { to { transform: translate(40px, -30px) rotate(12deg); } }
  @media (prefers-reduced-motion: reduce) { .kite { animation: none; } }
</style>
<div><div class="kite">🪁</div><h1>Happy Makar Sankranti</h1></div>` } },
  ],
};
