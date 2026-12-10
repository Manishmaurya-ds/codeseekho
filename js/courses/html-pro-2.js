// HTML, part 2: entities, media, embedding, graphics, code, meta, events, accessibility, offline. Original lessons.
// Code is written with String.raw. Inside it, ‹ stands for a backtick and ¤{ for ${.
const c = (s, ...v) => String.raw(s, ...v).replaceAll('‹', '`').replaceAll('¤{', '${');

export const htmlMedia = {
  title: { en: 'Media, graphics and embedding', hi: 'Media, graphics aur embedding' },
  lessons: [
    {
      id: 'void-entities',
      title: { en: 'Void elements and character entities', hi: 'Void elements aur character entities' },
      blocks: [
        { en: `**Void elements** can't have content, so they have **no closing tag**: \`area\`, \`base\`, \`br\`, \`col\`, \`embed\`, \`hr\`, \`img\`, \`input\`, \`link\`, \`meta\`, \`source\`, \`track\`, \`wbr\`. Writing \`<br />\` with a slash is allowed (an XHTML habit) but not needed. Never write \`</br>\` or \`<img></img>\`.

**Character entities** write characters that are special in HTML, or hard to type:

| You want | Write | Why |
|---|---|---|
| \`<\` \`>\` | \`&lt;\` \`&gt;\` | otherwise the browser thinks a tag starts |
| \`&\` | \`&amp;\` | it starts every entity |
| \`"\` \`'\` | \`&quot;\` \`&apos;\` | inside attribute values |
| non-breaking space | \`&nbsp;\` | keeps "₹ 500" or "10 km" together on one line |
| © ® ™ | \`&copy;\` \`&reg;\` \`&trade;\` | |
| ₹ | \`&#8377;\` or \`&#x20B9;\` | numeric codes work for every Unicode character |
| — – … | \`&mdash;\` \`&ndash;\` \`&hellip;\` | |

With \`<meta charset="utf-8">\` you can also type characters like ₹, é or हिन्दी directly; you only *need* entities for \`<\`, \`>\` and \`&\` (and quotes inside attributes).`,
          hi: `**Void elements** mein content nahi ho sakta, isliye inka **closing tag nahi hota**: \`area\`, \`base\`, \`br\`, \`col\`, \`embed\`, \`hr\`, \`img\`, \`input\`, \`link\`, \`meta\`, \`source\`, \`track\`, \`wbr\`. Slash ke saath \`<br />\` likhna chalta hai (XHTML ki aadat) lekin zaroori nahi. \`</br>\` ya \`<img></img>\` kabhi mat likho.

**Character entities** wo characters likhte hain jo HTML mein khaas hain, ya type karna mushkil hai:

| Chahiye | Likho | Kyun |
|---|---|---|
| \`<\` \`>\` | \`&lt;\` \`&gt;\` | warna browser samjhega tag shuru hua |
| \`&\` | \`&amp;\` | har entity isi se shuru hoti hai |
| \`"\` \`'\` | \`&quot;\` \`&apos;\` | attribute values ke andar |
| na tootne wala space | \`&nbsp;\` | "₹ 500" ya "10 km" ko ek line mein saath rakhta hai |
| © ® ™ | \`&copy;\` \`&reg;\` \`&trade;\` | |
| ₹ | \`&#8377;\` ya \`&#x20B9;\` | numeric codes har Unicode character ke liye chalte hain |
| — – … | \`&mdash;\` \`&ndash;\` \`&hellip;\` | |

\`<meta charset="utf-8">\` ke saath ₹, é ya हिन्दी jaise characters seedhe type kar sakte ho; entities sirf \`<\`, \`>\` aur \`&\` (aur attributes mein quotes) ke liye *zaroori* hain.` },
        { code: c`<p>In HTML, a paragraph starts with &lt;p&gt; and ends with &lt;/p&gt;.</p>
<p>Tom &amp; Jerry · 5 &lt; 10 · 10 &gt; 5</p>
<p>Price:&nbsp;&#8377;&nbsp;1,499 (non-breaking spaces keep it together)</p>
<p>&copy; 2026 CodeSeekho&trade; · Registered&reg; · Wait&hellip; · 2010&ndash;2026 · Yes&mdash;really.</p>
<p>Hex and decimal codes: &#x1F600; &#128512; &#x0905; &#2309;</p>
<p title="She said &quot;Namaste&quot;">Hover me: quotes inside an attribute.</p>
<p>Line one<br>Line two<br />Line three (both br forms work)</p>
<hr>
<input placeholder="input is void too"> <img alt="img is void" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Ccircle cx='10' cy='10' r='9' fill='%23E4572E'/%3E%3C/svg%3E">` },
        {
          exercise: {
            task: { en: 'Show exactly this text in a paragraph: `5 < 10 & "quotes" © 2026`. Use entities for `<`, `&` and `©`.', hi: 'Ek paragraph mein bilkul ye text dikhao: `5 < 10 & "quotes" © 2026`. `<`, `&` aur `©` ke liye entities use karo.' },
            starter: '<p></p>\n',
            test: "const p = document.querySelector('p'); return !!p && p.textContent === '5 < 10 & \"quotes\" © 2026' && p.innerHTML.includes('&lt;') && p.innerHTML.includes('&amp;');",
            solution: '<p>5 &lt; 10 &amp; &quot;quotes&quot; &copy; 2026</p>',
          },
        },
      ],
    },
    {
      id: 'media-progress',
      title: { en: 'Audio, video, captions, progress and meter', hi: 'Audio, video, captions, progress aur meter' },
      blocks: [
        { en: `**\`<video>\` and \`<audio>\`** play media without plugins.

- \`controls\` shows play, pause, volume and the timeline. Without it, you control playback from JavaScript.
- \`autoplay\` only works when the media is also \`muted\` (browsers block noisy autoplay). Add \`playsinline\` so phones don't force full screen.
- \`loop\`, \`muted\`, \`poster="cover.jpg"\` (picture before playing), \`preload="none | metadata | auto"\`, \`width\`/\`height\`.
- Offer several formats with \`<source src="clip.webm" type="video/webm">\` lines; the browser plays the first it supports. Text after them shows in very old browsers.
- **Captions and subtitles**: \`<track src="captions-en.vtt" kind="captions" srclang="en" label="English" default>\`. The \`.vtt\` (WebVTT) file lists times and text. Captions make video usable for deaf viewers and in noisy places.
- JavaScript: \`media.play()\`, \`pause()\`, \`currentTime\`, \`duration\`, \`volume\`, \`playbackRate\`, and events like \`play\`, \`pause\`, \`timeupdate\`, \`ended\`.`,
          hi: `**\`<video>\` aur \`<audio>\`** bina plugins ke media chalate hain.

- \`controls\` play, pause, volume aur timeline dikhata hai. Iske bina playback JavaScript se control karte ho.
- \`autoplay\` tabhi chalta hai jab media \`muted\` bhi ho (browsers shor wala autoplay rokte hain). \`playsinline\` jodo taaki phone zabardasti full screen na kare.
- \`loop\`, \`muted\`, \`poster="cover.jpg"\` (chalne se pehle ki tasveer), \`preload="none | metadata | auto"\`, \`width\`/\`height\`.
- \`<source src="clip.webm" type="video/webm">\` lines se kai formats do; browser pehla supported chalata hai. Unke baad ka text bahut purane browsers mein dikhta hai.
- **Captions aur subtitles**: \`<track src="captions-en.vtt" kind="captions" srclang="en" label="English" default>\`. \`.vtt\` (WebVTT) file mein samay aur text hote hain. Captions video ko na sun paane walon aur shor wali jagah ke liye kaam ka banate hain.
- JavaScript: \`media.play()\`, \`pause()\`, \`currentTime\`, \`duration\`, \`volume\`, \`playbackRate\`, aur \`play\`, \`pause\`, \`timeupdate\`, \`ended\` jaise events.` },
        { run: false, lang: 'html', code: c`<video controls width="640" height="360" poster="thumbnail.jpg" preload="metadata" playsinline>
  <source src="lesson1.webm" type="video/webm">
  <source src="lesson1.mp4" type="video/mp4">
  <track src="lesson1-en.vtt" kind="captions" srclang="en" label="English" default>
  <track src="lesson1-hi.vtt" kind="subtitles" srclang="hi" label="हिन्दी">
  Your browser can't play this video. <a href="lesson1.mp4">Download it</a>.
</video>

<!-- A muted looping background clip -->
<video autoplay muted loop playsinline src="waves.mp4"></video>

<audio controls src="podcast-episode-3.mp3"></audio>

<!-- lesson1-en.vtt -->
WEBVTT

00:00:00.000 --> 00:00:03.500
Welcome to lesson one!

00:00:03.500 --> 00:00:07.000
Today we write our first HTML page.` },
        { en: `This one runs here: JavaScript generates a short tone as a WAV file in memory and gives it to an \`<audio>\` element.`, hi: `Ye yahin chalta hai: JavaScript memory mein ek chhoti dhun WAV file ki tarah banati hai aur \`<audio>\` element ko de deti hai.` },
        { code: c`<audio id="player" controls></audio>
<p><button id="play">Play</button> <button id="fast">Speed ×2</button> <span id="t">0.0 s</span></p>
<script>
  // Build a 1.5-second 440 Hz tone as a WAV file (16-bit, mono, 8000 samples per second)
  const rate = 8000, seconds = 1.5, n = rate * seconds;
  const buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const str = (o, s) => [...s].forEach((ch, i) => v.setUint8(o + i, ch.charCodeAt(0)));
  str(0, "RIFF"); v.setUint32(4, 36 + n * 2, true); str(8, "WAVEfmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  str(36, "data"); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.sin((2 * Math.PI * 440 * i) / rate) * 8000 * (1 - i / n), true);

  const player = document.getElementById("player");
  player.src = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
  document.getElementById("play").onclick = () => player.play();
  document.getElementById("fast").onclick = () => { player.playbackRate = 2; };
  player.addEventListener("timeupdate", () => (document.getElementById("t").textContent = player.currentTime.toFixed(1) + " s"));
  player.addEventListener("ended", () => console.log("finished playing"));
  player.addEventListener("loadedmetadata", () => console.log("duration:", player.duration.toFixed(2), "seconds"));
</script>` },
        { en: `**\`<progress>\`** shows how much of a task is done: \`<progress value="70" max="100">\`. Leave out \`value\` for an "in progress, unknown amount" animation.

**\`<meter>\`** shows a measurement within a known range, like disk space, battery or marks: \`<meter min="0" max="100" low="40" high="80" optimum="90" value="65">\`. The browser colours it green, yellow or red depending on where the value falls compared with \`low\`, \`high\` and \`optimum\`. Use progress for "how far along", meter for "how much".`,
          hi: `**\`<progress>\`** dikhata hai ki kaam kitna hua: \`<progress value="70" max="100">\`. "Chal raha hai, kitna pata nahi" wali animation ke liye \`value\` chhod do.

**\`<meter>\`** ek jaani hui range mein naap dikhata hai, jaise disk space, battery ya marks: \`<meter min="0" max="100" low="40" high="80" optimum="90" value="65">\`. Browser use hara, peela ya laal rangta hai, is par nirbhar ki value \`low\`, \`high\` aur \`optimum\` ke mukable kahan hai. "Kitna aage badhe" ke liye progress, "kitna hai" ke liye meter.` },
        { code: c`<p>Upload: <progress id="up" value="0" max="100"></progress> <span id="pct">0%</span></p>
<p>Loading: <progress></progress> (no value = indeterminate)</p>
<p>Storage used: <meter min="0" max="100" low="60" high="85" optimum="20" value="35">35%</meter> 35% (fine)</p>
<p>Storage used: <meter min="0" max="100" low="60" high="85" optimum="20" value="70">70%</meter> 70% (getting full)</p>
<p>Storage used: <meter min="0" max="100" low="60" high="85" optimum="20" value="95">95%</meter> 95% (almost full)</p>
<script>
  let p = 0;
  const timer = setInterval(() => {
    p += 10;
    document.getElementById("up").value = p;
    document.getElementById("pct").textContent = p + "%";
    if (p >= 100) clearInterval(timer);
  }, 200);
</script>` },
        {
          exercise: {
            task: { en: 'Add a `<progress>` at `70` out of `100`, and a `<meter>` with `min="0"`, `max="10"`, `low="3"`, `high="7"` and `value="8"`.', hi: '`100` mein se `70` par ek `<progress>` jodo, aur `min="0"`, `max="10"`, `low="3"`, `high="7"` aur `value="8"` wala ek `<meter>`.' },
            starter: '<p>Course progress:</p>\n<p>Battery:</p>\n',
            test: "const p = document.querySelector('progress'); const m = document.querySelector('meter'); return !!p && p.value === 70 && p.max === 100 && !!m && m.min === 0 && m.max === 10 && m.low === 3 && m.high === 7 && m.value === 8;",
            solution: '<p>Course progress: <progress value="70" max="100"></progress></p>\n<p>Battery: <meter min="0" max="10" low="3" high="7" value="8"></meter></p>',
          },
        },
      ],
    },
    {
      id: 'iframe-embed',
      title: { en: 'iframes, embed and object', hi: 'iframes, embed aur object' },
      blocks: [
        { en: `An **\`<iframe>\`** shows another web page inside yours: maps, videos, payment forms, or code previews like the ones on this site.

- \`src="https://…"\` loads a page; \`srcdoc="<h1>Hi</h1>"\` writes the page's HTML directly.
- \`title="…"\` is required for accessibility: it tells screen readers what the frame contains.
- \`width\`, \`height\`, \`loading="lazy"\`.
- \`sandbox\` locks it down: with an empty value, scripts, forms, popups and same-origin access are all blocked. Allow only what's needed: \`sandbox="allow-scripts allow-forms"\`.
- \`allow="fullscreen; camera; microphone; autoplay; clipboard-write"\` grants features.
- \`referrerpolicy="no-referrer"\` hides which page embedded it.

Websites can refuse to be framed (to stop "clickjacking") with the \`X-Frame-Options\` header or the CSP \`frame-ancestors\` rule, which is why some pages show a blank frame.

**\`<embed>\`** and **\`<object>\`** embed other content types (PDFs, old Flash plugins). Plugins are gone today; for PDFs a link or an iframe is usually better.`,
          hi: `**\`<iframe>\`** aapke page ke andar doosra web page dikhata hai: maps, videos, payment forms, ya is site jaise code previews.

- \`src="https://…"\` page load karta hai; \`srcdoc="<h1>Hi</h1>"\` page ka HTML seedha likhta hai.
- \`title="…"\` accessibility ke liye zaroori hai: screen readers ko batata hai frame mein kya hai.
- \`width\`, \`height\`, \`loading="lazy"\`.
- \`sandbox\` ise band karta hai: khaali value ke saath scripts, forms, popups aur same-origin access sab block. Sirf zaroori cheez allow karo: \`sandbox="allow-scripts allow-forms"\`.
- \`allow="fullscreen; camera; microphone; autoplay; clipboard-write"\` features deta hai.
- \`referrerpolicy="no-referrer"\` chhupata hai ki kis page ne embed kiya.

Websites \`X-Frame-Options\` header ya CSP ke \`frame-ancestors\` rule se frame hone se mana kar sakti hain ("clickjacking" rokne ke liye), isiliye kuch pages khaali frame dikhate hain.

**\`<embed>\`** aur **\`<object>\`** doosre content types embed karte hain (PDF, purane Flash plugins). Plugins ab khatam; PDF ke liye link ya iframe aam taur par behtar hai.` },
        { code: c`<iframe title="A tiny page written with srcdoc" width="100%" height="110" style="border:1px solid #ccc;border-radius:10px"
  srcdoc="<style>body{font-family:system-ui;background:#FFF4D6}</style><h3>I am a page inside a page</h3><p>Made with the srcdoc attribute.</p>"></iframe>

<iframe title="Sandboxed: scripts blocked" sandbox width="100%" height="70" style="border:1px dashed crimson;border-radius:10px"
  srcdoc="<p id='x'>Scripts are blocked, so this text never changes.</p><script>document.getElementById('x').textContent='Script ran!'</script>"></iframe>

<iframe title="Sandboxed: scripts allowed" sandbox="allow-scripts" width="100%" height="70" style="border:1px dashed green;border-radius:10px"
  srcdoc="<p id='x'>Waiting…</p><script>document.getElementById('x').textContent='Script ran inside allow-scripts!'</script>"></iframe>` },
        { run: false, lang: 'html', code: c`<!-- A YouTube video -->
<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
        title="Lesson video" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerpolicy="strict-origin-when-cross-origin"></iframe>

<!-- A Google map -->
<iframe src="https://www.google.com/maps/embed?pb=..." width="600" height="450" title="Map of our office" loading="lazy"></iframe>

<!-- A PDF three ways -->
<iframe src="syllabus.pdf" width="100%" height="600" title="Syllabus"></iframe>
<embed src="syllabus.pdf" type="application/pdf" width="100%" height="600">
<object data="syllabus.pdf" type="application/pdf" width="100%" height="600">
  <a href="syllabus.pdf">Download the syllabus (PDF)</a>
</object>` },
        {
          exercise: {
            task: { en: 'Add an `<iframe>` with a `title`, a `sandbox` attribute, and `srcdoc` containing `<h1>Inside</h1>`.', hi: 'Ek `<iframe>` jodo jisme `title`, `sandbox` attribute, aur `<h1>Inside</h1>` wala `srcdoc` ho.' },
            starter: '<!-- iframe here -->\n',
            test: "const f = document.querySelector('iframe'); return !!f && f.title.trim().length > 0 && f.hasAttribute('sandbox') && /<h1>\\s*Inside\\s*<\\/h1>/i.test(f.getAttribute('srcdoc') || '');",
            solution: '<iframe title="Preview" sandbox srcdoc="<h1>Inside</h1>"></iframe>',
          },
        },
      ],
    },
    {
      id: 'svg-canvas',
      title: { en: 'Graphics: inline SVG and canvas', hi: 'Graphics: inline SVG aur canvas' },
      blocks: [
        { en: `**SVG** (Scalable Vector Graphics) describes pictures with shapes, so they stay sharp at any size and stay small. You can write it straight into HTML.

- \`<svg viewBox="0 0 200 100" width="200">\`: \`viewBox\` sets the drawing's own coordinate system (x, y, width, height); the picture then scales to any displayed size.
- Shapes: \`<rect x y width height rx>\`, \`<circle cx cy r>\`, \`<ellipse>\`, \`<line x1 y1 x2 y2>\`, \`<polyline points>\`, \`<polygon points>\`, and \`<path d="…">\` which can draw anything (M move, L line, C curve, Q quadratic curve, A arc, Z close).
- Paint with \`fill\` and \`stroke\` (\`stroke-width\`, \`stroke-linecap\`). Group with \`<g>\`, reuse with \`<defs>\` and \`<use>\`, add \`<linearGradient>\`, \`<text>\`.
- Because the shapes are elements, CSS can style them (\`:hover\`, animations) and JavaScript can change them.

**Canvas** is a bitmap you paint on with JavaScript: \`canvas.getContext("2d")\` then \`fillRect\`, \`arc\`, \`fillText\`, \`drawImage\`, even single pixels. Nothing is remembered as objects; you redraw each frame. That makes canvas great for games, charts with thousands of points and photo effects, while SVG suits icons, logos and diagrams you want to style.`,
          hi: `**SVG** (Scalable Vector Graphics) tasveeron ko shapes se batata hai, isliye har size par saaf aur chhoti rehti hain. Ise seedha HTML mein likh sakte ho.

- \`<svg viewBox="0 0 200 100" width="200">\`: \`viewBox\` drawing ka apna coordinate system set karta hai (x, y, width, height); phir tasveer kisi bhi size par scale hoti hai.
- Shapes: \`<rect x y width height rx>\`, \`<circle cx cy r>\`, \`<ellipse>\`, \`<line x1 y1 x2 y2>\`, \`<polyline points>\`, \`<polygon points>\`, aur \`<path d="…">\` jo kuch bhi bana sakta hai (M move, L line, C curve, Q quadratic curve, A arc, Z band).
- \`fill\` aur \`stroke\` (\`stroke-width\`, \`stroke-linecap\`) se rango. \`<g>\` se group, \`<defs>\` aur \`<use>\` se dobara use, \`<linearGradient>\`, \`<text>\` jodo.
- Shapes elements hain, isliye CSS unhe style kar sakta hai (\`:hover\`, animations) aur JavaScript badal sakti hai.

**Canvas** ek bitmap hai jispar JavaScript se paint karte ho: \`canvas.getContext("2d")\` phir \`fillRect\`, \`arc\`, \`fillText\`, \`drawImage\`, single pixels bhi. Kuch bhi objects ki tarah yaad nahi rehta; har frame dobara banate ho. Isliye canvas games, hazaaron points wale charts aur photo effects ke liye badhiya hai, aur SVG icons, logos aur diagrams ke liye jinhe style karna ho.` },
        { code: c`<style> .bar:hover { fill: #FF9F0A; } text { font: 12px system-ui; } </style>
<svg viewBox="0 0 320 170" width="100%" style="max-width:420px;background:#F9FAFC;border-radius:12px">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2E86DE"/><stop offset="1" stop-color="#8E2DE2"/>
    </linearGradient>
    <circle id="dot" r="5" fill="#E4572E"/>
  </defs>
  <rect x="10" y="10" width="120" height="70" rx="12" fill="url(#sky)"/>
  <circle cx="70" cy="45" r="18" fill="gold" stroke="white" stroke-width="3"/>
  <line x1="150" y1="20" x2="300" y2="20" stroke="#333" stroke-width="2" stroke-dasharray="6 4"/>
  <polyline points="150,80 180,50 210,65 240,30 270,45 300,25" fill="none" stroke="#27AE60" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="40,160 70,100 100,160" fill="#E74C3C"/>
  <path d="M120 160 C 140 100, 180 100, 200 160 Z" fill="#7B4FE0"/>
  <g transform="translate(220 95)">
    <rect class="bar" x="0" y="25" width="16" height="40" fill="#2E86DE"/>
    <rect class="bar" x="22" y="5" width="16" height="60" fill="#2E86DE"/>
    <rect class="bar" x="44" y="35" width="16" height="30" fill="#2E86DE"/>
    <text x="0" y="78">hover the bars</text>
  </g>
  <use href="#dot" x="150" y="80"/><use href="#dot" x="300" y="25"/>
  <text x="10" y="98">SVG text</text>
</svg>` },
        { code: c`<canvas id="c" width="320" height="160" style="width:100%;max-width:420px;border-radius:12px;background:#111"></canvas>
<script>
  const ctx = document.getElementById("c").getContext("2d");
  const marks = { Maths: 92, Science: 78, Hindi: 85, English: 64 };
  const colors = ["#2E86DE", "#27AE60", "#FF9F0A", "#E4572E"];
  ctx.font = "12px system-ui";
  Object.entries(marks).forEach(([subject, m], i) => {
    const x = 20 + i * 75, h = m * 1.2;
    ctx.fillStyle = colors[i];
    ctx.fillRect(x, 140 - h, 50, h);                  // a bar
    ctx.fillStyle = "white";
    ctx.fillText(subject, x, 155);
    ctx.fillText(m, x + 14, 135 - h);
  });
  ctx.strokeStyle = "white";
  ctx.beginPath(); ctx.arc(295, 25, 12, 0, Math.PI * 2); ctx.stroke();   // a circle outline
  const px = ctx.getImageData(25, 120, 1, 1).data;
  console.log("pixel colour at (25,120):", "rgb(" + px[0] + "," + px[1] + "," + px[2] + ")");
</script>` },
        {
          exercise: {
            task: { en: 'Draw an inline SVG (with a `viewBox`) containing a `<circle>` of radius `40` filled `gold`, and a `<rect>`.', hi: 'Ek inline SVG banao (`viewBox` ke saath) jisme `40` radius ka `gold` bhara `<circle>` aur ek `<rect>` ho.' },
            starter: '<svg width="200" height="120">\n\n</svg>\n',
            test: "const s = document.querySelector('svg'); const circle = s && s.querySelector('circle'); return !!s && s.hasAttribute('viewBox') && !!circle && circle.getAttribute('r') === '40' && /gold/i.test(circle.getAttribute('fill') || getComputedStyle(circle).fill) && !!s.querySelector('rect');",
            solution: '<svg viewBox="0 0 200 120" width="200" height="120">\n  <rect x="10" y="10" width="180" height="100" rx="10" fill="#E8EEFA"/>\n  <circle cx="100" cy="60" r="40" fill="gold"/>\n</svg>',
          },
        },
      ],
    },
  ],
};

export const htmlPro = {
  title: { en: 'Professional HTML', hi: 'Professional HTML' },
  lessons: [
    {
      id: 'code-quotes',
      title: { en: 'Marking up code and quotations', hi: 'Code aur quotations ka markup' },
      blocks: [
        { en: `**Computer code**
- \`<code>\`: a short piece of code inside a sentence: "call \`print()\`".
- \`<pre><code>…</code></pre>\`: a block of code that keeps its spaces and line breaks. Escape \`<\` and \`&\` inside it.
- \`<kbd>\`: keys the user presses: \`<kbd>Ctrl</kbd> + <kbd>C</kbd>\`.
- \`<samp>\`: output from a program.
- \`<var>\`: a variable in maths or programming.

**Quotations**
- \`<blockquote cite="https://…">\`: a long quotation, as its own block. The \`cite\` attribute holds the source URL (not shown).
- \`<q>\`: a short inline quotation; the browser adds the right quote marks for the language.
- \`<cite>\`: the **title of a work** (a book, film, song, website), not the person's name.
- For a quote with its author, use \`<figure>\` with the \`<blockquote>\` and a \`<figcaption>\`.`,
          hi: `**Computer code**
- \`<code>\`: vaakya ke andar chhota code: "\`print()\` call karo".
- \`<pre><code>…</code></pre>\`: code ka block jo spaces aur line breaks rakhta hai. Andar \`<\` aur \`&\` ko escape karo.
- \`<kbd>\`: user ki dabayi keys: \`<kbd>Ctrl</kbd> + <kbd>C</kbd>\`.
- \`<samp>\`: program ka output.
- \`<var>\`: maths ya programming ka variable.

**Quotations**
- \`<blockquote cite="https://…">\`: lamba quotation, apne block mein. \`cite\` attribute source URL rakhta hai (dikhta nahi).
- \`<q>\`: chhota inline quotation; browser bhasha ke hisaab se sahi quote marks jodta hai.
- \`<cite>\`: kisi **rachna ka title** (kitaab, film, gaana, website), vyakti ka naam nahi.
- Lekhak ke saath quote ke liye \`<figure>\` mein \`<blockquote>\` aur \`<figcaption>\` use karo.` },
        { code: c`<style>
  kbd { border: 1px solid #bbb; border-bottom-width: 3px; border-radius: 6px; padding: 1px 6px; font: 12px monospace; background: #f7f7f7; }
  pre { background: #1C1C21; color: #E8E8ED; padding: 12px; border-radius: 10px; overflow-x: auto; }
  samp { background: #E8F7EE; padding: 2px 6px; border-radius: 4px; }
  blockquote { margin: 0; padding: 8px 16px; border-left: 4px solid #E4572E; background: #FFF4D6; }
</style>
<p>Use <code>print()</code> to show output. Copy with <kbd>Ctrl</kbd> + <kbd>C</kbd>, paste with <kbd>Ctrl</kbd> + <kbd>V</kbd>.</p>
<pre><code>for i in range(3):
    print("Line", i)   # prints three lines
if a &lt; b &amp;&amp; c:   # escaped inside HTML
    pass</code></pre>
<p>The program printed <samp>Line 0</samp>, then <samp>Line 1</samp>.</p>
<p>The area is <var>l</var> × <var>w</var>.</p>
<figure>
  <blockquote cite="https://example.com/speeches/1947">
    <p>At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.</p>
  </blockquote>
  <figcaption>Jawaharlal Nehru, <cite>Tryst with Destiny</cite>, 1947</figcaption>
</figure>
<p>My teacher always says <q>practice beats talent</q>. My favourite book is <cite>Wings of Fire</cite>.</p>` },
        {
          exercise: {
            task: { en: 'Show the shortcut `Ctrl + S` using two `<kbd>` elements, a line of code in `<code>`, and a `<blockquote>` with a `cite` attribute.', hi: 'Do `<kbd>` elements se shortcut `Ctrl + S` dikhao, `<code>` mein ek line code, aur `cite` attribute wala ek `<blockquote>`.' },
            starter: '<p>Save with Ctrl + S</p>\n',
            test: "const k = [...document.querySelectorAll('kbd')].map((x) => x.textContent.trim()); const b = document.querySelector('blockquote'); return k.includes('Ctrl') && k.includes('S') && !!document.querySelector('code') && !!b && (b.getAttribute('cite') || '').length > 0;",
            solution: '<p>Save with <kbd>Ctrl</kbd> + <kbd>S</kbd>. Then run <code>python app.py</code>.</p>\n<blockquote cite="https://example.com/quote">\n  <p>Code is read more often than it is written.</p>\n</blockquote>',
          },
        },
      ],
    },
    {
      id: 'meta-lang-seo',
      title: { en: 'Meta information, languages and SEO', hi: 'Meta information, bhashayein aur SEO' },
      blocks: [
        { en: `The \`<head>\` tells browsers, search engines and social apps about your page:

| Tag | Purpose |
|---|---|
| \`<meta charset="utf-8">\` | text encoding; first in the head |
| \`<meta name="viewport" content="width=device-width, initial-scale=1">\` | correct size on phones |
| \`<title>\` | tab title and the blue link in search results (about 50–60 characters) |
| \`<meta name="description" content="…">\` | the snippet under the link in search results (about 150 characters) |
| \`<meta name="robots" content="noindex, nofollow">\` | ask search engines not to list or follow |
| \`<meta name="theme-color" content="#E4572E">\` | browser bar colour on phones |
| \`<meta name="author">\` | the author |
| \`<link rel="canonical" href="…">\` | the main URL when the same page has several addresses |
| \`<link rel="icon" href="favicon.svg">\`, \`apple-touch-icon\` | tab and home-screen icons |
| \`<meta property="og:title">\`, \`og:description\`, \`og:image\` | the preview card when shared on WhatsApp, Facebook, LinkedIn (Open Graph); \`twitter:card\` for X |
| \`<base href="/docs/">\` | base for all relative links (use with care) |
| \`<meta http-equiv="refresh" content="5; url=/new">\` | redirect after 5 s (avoid: confusing; use a server redirect) |

\`<meta name="keywords">\` is ignored by Google today. Good SEO is mostly good HTML: one clear \`<h1>\`, real headings, descriptive link text, \`alt\` text, fast pages, and content people want.`,
          hi: `\`<head>\` browsers, search engines aur social apps ko aapke page ke baare mein batata hai:

| Tag | Kaam |
|---|---|
| \`<meta charset="utf-8">\` | text encoding; head mein sabse pehle |
| \`<meta name="viewport" content="width=device-width, initial-scale=1">\` | phone par sahi size |
| \`<title>\` | tab title aur search results ka neela link (lagbhag 50–60 characters) |
| \`<meta name="description" content="…">\` | search results mein link ke neeche ka snippet (lagbhag 150 characters) |
| \`<meta name="robots" content="noindex, nofollow">\` | search engines se list ya follow na karne ko kaho |
| \`<meta name="theme-color" content="#E4572E">\` | phone par browser bar ka rang |
| \`<meta name="author">\` | lekhak |
| \`<link rel="canonical" href="…">\` | jab ek page ke kai addresses hon to mukhya URL |
| \`<link rel="icon" href="favicon.svg">\`, \`apple-touch-icon\` | tab aur home-screen icons |
| \`<meta property="og:title">\`, \`og:description\`, \`og:image\` | WhatsApp, Facebook, LinkedIn par share karne par preview card (Open Graph); X ke liye \`twitter:card\` |
| \`<base href="/docs/">\` | saare relative links ka base (dhyaan se) |
| \`<meta http-equiv="refresh" content="5; url=/new">\` | 5 s baad redirect (bacho: confusing; server redirect use karo) |

\`<meta name="keywords">\` ko aaj Google ignore karta hai. Accha SEO zyaadatar accha HTML hi hai: ek saaf \`<h1>\`, asli headings, matlab wala link text, \`alt\` text, tez pages, aur aisa content jo log chahte hain.` },
        { en: `**Languages**: set the page language on \`<html lang="en">\` and mark parts in other languages: \`<p lang="hi">\`, \`<span lang="ta">\`. Screen readers switch voices, browsers pick fonts and hyphenation, and translators know what to do. For right-to-left scripts (Urdu, Arabic) add \`dir="rtl"\`. \`translate="no"\` protects brand names. Multilingual sites link their versions with \`<link rel="alternate" hreflang="hi" href="/hi/">\`.

**Structured data** in JSON-LD (\`<script type="application/ld+json">\`) describes things like courses, recipes or events so search results can show rich details.`,
          hi: `**Bhashayein**: page ki bhasha \`<html lang="en">\` par set karo aur doosri bhasha wale hisse mark karo: \`<p lang="hi">\`, \`<span lang="ta">\`. Screen readers awaaz badalte hain, browsers fonts aur hyphenation chunte hain, aur translators samajhte hain kya karna hai. Right-to-left scripts (Urdu, Arabic) ke liye \`dir="rtl"\` jodo. \`translate="no"\` brand names ko bachata hai. Kai bhasha wali sites apne versions \`<link rel="alternate" hreflang="hi" href="/hi/">\` se jodti hain.

JSON-LD (\`<script type="application/ld+json">\`) mein **structured data** courses, recipes ya events jaisi cheezon ko batata hai taaki search results zyada details dikha sakein.` },
        { code: c`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Learn HTML free in English or Hinglish | CodeSeekho</title>
  <meta name="description" content="Free HTML lessons from basics to advanced, with code you can run on your phone.">
  <meta name="theme-color" content="#E4572E">
  <meta name="author" content="Manish Kumar Maurya">
  <link rel="canonical" href="https://codeseekho.in/learn/html">
  <link rel="alternate" hreflang="hi" href="https://codeseekho.in/hi/learn/html">
  <meta property="og:title" content="Learn HTML on CodeSeekho">
  <meta property="og:description" content="Run every example in your browser.">
  <meta property="og:image" content="https://codeseekho.in/img/share-html.png">
  <script type="application/ld+json">
    { "@context": "https://schema.org", "@type": "Course", "name": "HTML", "provider": { "@type": "Organization", "name": "CodeSeekho" } }
  </script>
</head>
<body>
  <h1>HTML course</h1>
  <p lang="hi">यह पाठ हिन्दी में है।</p>
  <p lang="ur" dir="rtl">یہ اردو میں ہے</p>
  <p>Brand: <span translate="no">CodeSeekho</span></p>
  <script>
    const meta = (n) => document.querySelector('meta[name="' + n + '"], meta[property="' + n + '"]')?.content;
    console.log("title:", document.title);
    console.log("description:", meta("description"));
    console.log("og:title:", meta("og:title"));
    console.log("course name from JSON-LD:", JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent).name);
  </script>
</body>
</html>` },
        {
          exercise: {
            task: { en: 'Write a page whose head has a viewport meta, a `description` meta and a `<title>`, and whose body has a paragraph marked `lang="hi"`.', hi: 'Ek page likho jiske head mein viewport meta, `description` meta aur `<title>` ho, aur body mein `lang="hi"` mark kiya hua ek paragraph.' },
            starter: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n</head>\n<body>\n  <p>Namaste</p>\n</body>\n</html>\n',
            test: "const d = document.querySelector('meta[name=\"description\"]'); return !!document.querySelector('meta[name=\"viewport\"]') && !!d && d.content.trim().length > 10 && document.title.trim().length > 0 && !!document.querySelector('body p[lang=\"hi\"]');",
            solution: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <meta name="description" content="My bilingual practice page about greetings.">\n  <title>Greetings</title>\n</head>\n<body>\n  <p lang="hi">नमस्ते</p>\n</body>\n</html>',
          },
        },
      ],
    },
    {
      id: 'event-attributes',
      title: { en: 'HTML event attributes (onclick and friends)', hi: 'HTML event attributes (onclick aur saathi)' },
      blocks: [
        { en: `Any element can run JavaScript when something happens, straight from an attribute: \`<button onclick="…">\`.

| Attribute | Fires when |
|---|---|
| \`onclick\`, \`ondblclick\` | clicked, double-clicked |
| \`onmouseover\`, \`onmouseout\` | the pointer enters, leaves |
| \`onkeydown\`, \`onkeyup\` | a key is pressed, released |
| \`oninput\` | a field's value changes (every keystroke) |
| \`onchange\` | a field's value is committed (select picked, field left) |
| \`onfocus\`, \`onblur\` | a field gains, loses focus |
| \`onsubmit\`, \`onreset\` | a form is submitted, reset |
| \`onload\`, \`onerror\` | an image, page or script loaded, failed |
| \`onscroll\`, \`onresize\` | scrolling, window resizing |

Inside the attribute, \`this\` is the element and \`event\` is the event object. Returning \`false\` from \`onsubmit\` cancels the submit.

They're fine for quick demos, but real projects use \`addEventListener\` in a script: it keeps HTML and JavaScript apart, allows several handlers per event, works with strict security policies (CSP) and is easier to maintain.`,
          hi: `Koi bhi element kuch hone par seedha attribute se JavaScript chala sakta hai: \`<button onclick="…">\`.

| Attribute | Kab chalta hai |
|---|---|
| \`onclick\`, \`ondblclick\` | click, double-click |
| \`onmouseover\`, \`onmouseout\` | pointer andar aaye, bahar jaaye |
| \`onkeydown\`, \`onkeyup\` | key dabi, chhodi |
| \`oninput\` | field ki value badli (har key par) |
| \`onchange\` | field ki value pakki hui (select chuna, field chhoda) |
| \`onfocus\`, \`onblur\` | field ko focus mila, gaya |
| \`onsubmit\`, \`onreset\` | form submit, reset |
| \`onload\`, \`onerror\` | image, page ya script load hui, fail hui |
| \`onscroll\`, \`onresize\` | scroll, window ka size badla |

Attribute ke andar \`this\` element hai aur \`event\` event object. \`onsubmit\` se \`false\` lautane par submit cancel hota hai.

Jaldi demos ke liye theek hain, lekin asli projects script mein \`addEventListener\` use karte hain: HTML aur JavaScript alag rehte hain, ek event par kai handlers, sakht security policies (CSP) ke saath chalta hai aur sambhalna aasaan hai.` },
        { code: c`<style> .box { padding: 10px; border-radius: 10px; background: #E8EEFA; margin: 6px 0; } </style>
<button onclick="this.textContent = 'Clicked ' + (++window.n || (window.n = 1)) + ' times'">Click me</button>
<div class="box" onmouseover="this.style.background = '#FFE58A'" onmouseout="this.style.background = '#E8EEFA'">Hover me</div>
<p><input placeholder="Type…" oninput="echo.textContent = this.value.toUpperCase()"> <b id="echo"></b></p>
<p><select onchange="console.log('picked', this.value)"><option>HTML</option><option>CSS</option><option>JS</option></select></p>
<p><input placeholder="Focus me" onfocus="this.style.outline = '3px solid #E4572E'" onblur="this.style.outline = ''"></p>
<p><input placeholder="Press a key" onkeydown="console.log('key:', event.key)"></p>
<form onsubmit="console.log('submitted, but cancelled'); return false;"><button>Submit</button></form>
<img src="nope.png" alt="broken" onerror="this.replaceWith('Image failed, so onerror replaced it with this text.')">

<!-- The same click, the recommended way -->
<button id="better">addEventListener button</button>
<script>
  document.getElementById("better").addEventListener("click", (e) => console.log("clicked", e.currentTarget.id));
</script>` },
        {
          exercise: {
            task: { en: 'Give the button an `onclick` attribute that changes the text of `#msg` to `Clicked!`.', hi: 'Button ko `onclick` attribute do jo `#msg` ka text `Clicked!` kar de.' },
            starter: '<button>Press</button>\n<p id="msg">Not yet</p>\n',
            test: "const b = document.querySelector('button'); if (!b.hasAttribute('onclick')) return false; b.click(); return document.getElementById('msg').textContent === 'Clicked!';",
            solution: '<button onclick="document.getElementById(\'msg\').textContent = \'Clicked!\'">Press</button>\n<p id="msg">Not yet</p>',
          },
        },
      ],
    },
    {
      id: 'aria-a11y',
      title: { en: 'Accessibility: semantic HTML, tabindex and ARIA', hi: 'Accessibility: semantic HTML, tabindex aur ARIA' },
      blocks: [
        { en: `**Accessibility (a11y)** means everyone can use your page: people using screen readers, keyboards only, voice control, zoom, or in bright sunlight on a cheap phone.

**Start with real HTML**, which is accessible for free:
- Use \`<button>\` for actions and \`<a href>\` for navigation, not clickable \`<div>\`s. They work with Tab, Enter and Space automatically.
- Give images \`alt\`, fields \`<label>\`s, the page a \`lang\`, and keep headings in order.
- Use landmarks: \`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`.
- Keep colour contrast strong and never use colour alone to show meaning.
- Keep focus visible, and add a "Skip to content" link.

**tabindex**: \`0\` puts a custom element into the Tab order; \`-1\` makes it focusable only from script (for moving focus into a dialog); positive values scramble the natural order, so avoid them.`,
          hi: `**Accessibility (a11y)** ka matlab hai ki har koi aapka page use kar sake: screen readers wale, sirf keyboard wale, voice control, zoom, ya sasti phone par tez dhoop mein.

**Asli HTML se shuru karo**, wo muft mein accessible hai:
- Actions ke liye \`<button>\` aur navigation ke liye \`<a href>\`, clickable \`<div>\` nahi. Ye Tab, Enter aur Space ke saath apne aap chalte hain.
- Images ko \`alt\`, fields ko \`<label>\`, page ko \`lang\` do, aur headings order mein rakho.
- Landmarks use karo: \`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`.
- Colour contrast tez rakho aur matlab dikhane ke liye sirf rang par bharosa mat karo.
- Focus dikhta rahe, aur "Skip to content" link jodo.

**tabindex**: \`0\` custom element ko Tab order mein daalta hai; \`-1\` use sirf script se focus hone layak banata hai (dialog mein focus le jaane ke liye); positive values natural order bigaadti hain, unse bacho.` },
        { en: `**ARIA** (Accessible Rich Internet Applications) adds information for assistive technology when HTML alone can't express it. The first rule of ARIA: **if a native element does the job, use it instead.** Bad ARIA is worse than none.

| ARIA | Use |
|---|---|
| \`aria-label="Close"\` | a name for an icon-only button |
| \`aria-labelledby="id"\` / \`aria-describedby="id"\` | name or describe an element using other text on the page |
| \`aria-expanded="true/false"\` + \`aria-controls\` | menus, accordions: is the panel open? |
| \`aria-current="page"\` | the current link in a nav |
| \`aria-hidden="true"\` | hide decorative icons from screen readers |
| \`aria-live="polite"\` or \`role="status"\` | announce updates ("Saved", "3 results") |
| \`role="alert"\` | announce urgent errors immediately |
| \`aria-invalid="true"\` | a field with an error |
| \`role="dialog" aria-modal="true"\` | custom dialogs (or simply use \`<dialog>\`) |
| \`role="tablist"\`, \`tab\`, \`tabpanel\` | tab interfaces |

Test with the keyboard (Tab through everything), the browser's accessibility panel, Lighthouse, and a real screen reader (NVDA, VoiceOver, TalkBack).`,
          hi: `**ARIA** (Accessible Rich Internet Applications) assistive technology ke liye jaankari jodta hai jab sirf HTML se baat na ban sake. ARIA ka pehla niyam: **agar native element kaam kar de, to wahi use karo.** Galat ARIA kuch na hone se bhi bura hai.

| ARIA | Use |
|---|---|
| \`aria-label="Close"\` | sirf icon wale button ka naam |
| \`aria-labelledby="id"\` / \`aria-describedby="id"\` | page ke doosre text se naam ya description |
| \`aria-expanded="true/false"\` + \`aria-controls\` | menus, accordions: panel khula hai? |
| \`aria-current="page"\` | nav mein abhi ka link |
| \`aria-hidden="true"\` | sajawati icons screen readers se chhupao |
| \`aria-live="polite"\` ya \`role="status"\` | updates bolo ("Saved", "3 results") |
| \`role="alert"\` | zaroori errors turant bolo |
| \`aria-invalid="true"\` | galti wala field |
| \`role="dialog" aria-modal="true"\` | custom dialogs (ya seedha \`<dialog>\` use karo) |
| \`role="tablist"\`, \`tab\`, \`tabpanel\` | tab interfaces |

Keyboard (sab par Tab chalao), browser ke accessibility panel, Lighthouse, aur asli screen reader (NVDA, VoiceOver, TalkBack) se test karo.` },
        { code: c`<style>
  button { font: inherit; padding: 6px 12px; border-radius: 8px; }
  :focus-visible { outline: 3px solid #E4572E; outline-offset: 2px; }
  #panel { padding: 8px; background: #F4F4F6; border-radius: 8px; margin-top: 6px; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
</style>
<button aria-label="Close" onclick="console.log('closed')"><span aria-hidden="true">✕</span></button>

<button id="toggle" aria-expanded="false" aria-controls="panel">Show answer</button>
<div id="panel" hidden>HTML stands for HyperText Markup Language.</div>

<p><label for="pin">PIN code</label> <input id="pin" inputmode="numeric" aria-describedby="pin-help">
  <small id="pin-help">6 digits, like 411001</small></p>
<p role="status" aria-live="polite" id="status"></p>

<div role="button" tabindex="0" id="fake">A div pretending to be a button (needs role, tabindex and key handling)</div>
<button onclick="document.querySelector('dialog').showModal()">Open dialog</button>
<dialog aria-labelledby="dlg-title"><h3 id="dlg-title">Native dialog</h3><p>Focus is trapped inside and Esc closes it.</p><form method="dialog"><button>OK</button></form></dialog>
<span class="sr-only">This text is only for screen readers.</span>
<script>
  const t = document.getElementById("toggle"), panel = document.getElementById("panel");
  t.addEventListener("click", () => {
    const open = t.getAttribute("aria-expanded") === "true";
    t.setAttribute("aria-expanded", String(!open));
    panel.hidden = open;
    t.textContent = open ? "Show answer" : "Hide answer";
  });
  document.getElementById("pin").addEventListener("input", (e) => {
    const ok = /^\d{6}$/.test(e.target.value);
    e.target.setAttribute("aria-invalid", String(!ok));
    document.getElementById("status").textContent = ok ? "PIN looks good" : "";
  });
  document.getElementById("fake").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); console.log("fake button activated by keyboard"); }
  });
</script>` },
        {
          exercise: {
            task: { en: 'Make the icon button accessible with `aria-label="Close"` and hide the ✕ icon with `aria-hidden="true"`. Add an empty `<p>` with `role="status"`, and give the toggle button `aria-expanded="false"`.', hi: 'Icon button ko `aria-label="Close"` se accessible banao aur ✕ icon ko `aria-hidden="true"` se chhupao. `role="status"` wala ek khaali `<p>` jodo, aur toggle button ko `aria-expanded="false"` do.' },
            starter: '<button class="close"><span>✕</span></button>\n<button class="toggle">Menu</button>\n',
            test: "const c = document.querySelector('button.close'); const t = document.querySelector('button.toggle'); return c.getAttribute('aria-label') === 'Close' && c.querySelector('span')?.getAttribute('aria-hidden') === 'true' && !!document.querySelector('p[role=\"status\"]') && t.getAttribute('aria-expanded') === 'false';",
            solution: '<button class="close" aria-label="Close"><span aria-hidden="true">✕</span></button>\n<button class="toggle" aria-expanded="false">Menu</button>\n<p role="status"></p>',
          },
        },
      ],
    },
    {
      id: 'offline-pwa',
      title: { en: 'Offline websites: from App Cache to PWAs', hi: 'Offline websites: App Cache se PWA tak' },
      blocks: [
        { en: `HTML5 first offered offline pages through the **Application Cache**: \`<html manifest="site.appcache">\` plus a text file listing files to store. It was confusing and buggy, and **all browsers have removed it**. If you see it in old code, replace it.

The modern way is a **Progressive Web App (PWA)**:

1. A **web app manifest** (\`manifest.webmanifest\`, linked with \`<link rel="manifest">\`) gives the name, icons, colours and start URL, so the site can be **installed** to the home screen and open like an app.
2. A **service worker** is a script that sits between your page and the network. It can cache files on the first visit and serve them later even with no internet, and it can receive push notifications.
3. The page must be served over **HTTPS**.

CodeSeekho itself has a manifest, so on a phone you can "Add to Home screen".`,
          hi: `HTML5 ne pehle offline pages **Application Cache** se diye the: \`<html manifest="site.appcache">\` aur ek text file jisme store karne wali files ki list. Ye confusing aur bugs wala tha, aur **saare browsers ne ise hata diya hai**. Purane code mein dikhe to badal do.

Aaj ka tareeka **Progressive Web App (PWA)** hai:

1. **Web app manifest** (\`manifest.webmanifest\`, \`<link rel="manifest">\` se juda) naam, icons, rang aur start URL deta hai, taaki site home screen par **install** ho aur app jaisi khule.
2. **Service worker** ek script hai jo page aur network ke beech baithti hai. Pehli visit par files cache kar sakti hai aur baad mein bina internet ke bhi de sakti hai, aur push notifications bhi le sakti hai.
3. Page **HTTPS** par hona chahiye.

CodeSeekho ka khud ka manifest hai, isliye phone par "Add to Home screen" kar sakte ho.` },
        { run: false, lang: 'html', code: c`<!-- OLD, removed from browsers: do not use -->
<html manifest="site.appcache">
<!-- site.appcache
CACHE MANIFEST
index.html
style.css
-->

<!-- NEW: index.html -->
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#E4572E">
<script>
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
</script>

<!-- manifest.webmanifest -->
{
  "name": "CodeSeekho",
  "short_name": "CodeSeekho",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#F5F5F7",
  "theme_color": "#E4572E",
  "icons": [{ "src": "img/icon.svg", "sizes": "any", "type": "image/svg+xml" }]
}` },
        { run: false, lang: 'js', code: c`// sw.js: cache the app on install, then answer from the cache when offline
const CACHE = "codeseekho-v1";
const FILES = ["/", "/index.html", "/css/app.css", "/js/app.js", "/img/icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener("activate", (event) => {           // remove old versions
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
});

self.addEventListener("fetch", (event) => {               // cache first, network as fallback
  event.respondWith(caches.match(event.request).then((hit) => hit || fetch(event.request)));
});` },
        {
          exercise: {
            task: { en: 'Prepare a page for installing as an app: add `<link rel="manifest" href="manifest.webmanifest">` and a `theme-color` meta tag.', hi: 'Page ko app ki tarah install hone ke liye taiyaar karo: `<link rel="manifest" href="manifest.webmanifest">` aur `theme-color` meta tag jodo.' },
            starter: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>My app</title>\n</head>\n<body>\n  <h1>My app</h1>\n</body>\n</html>\n',
            test: "const m = document.querySelector('link[rel=\"manifest\"]'); const t = document.querySelector('meta[name=\"theme-color\"]'); return !!m && m.getAttribute('href') === 'manifest.webmanifest' && !!t && t.content.trim().length > 0;",
            solution: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>My app</title>\n  <link rel="manifest" href="manifest.webmanifest">\n  <meta name="theme-color" content="#E4572E">\n</head>\n<body>\n  <h1>My app</h1>\n</body>\n</html>',
          },
        },
      ],
    },
    {
      id: 'html-interview',
      title: { en: 'HTML interview questions, answered', hi: 'HTML interview questions, jawab ke saath' },
      blocks: [
        { en: `| Question | Short answer |
|---|---|
| What does \`<!DOCTYPE html>\` do? | Puts the browser in standards mode. Without it, quirks mode. |
| Element vs tag vs attribute? | A tag is \`<p>\`; an element is the whole \`<p>…</p>\`; an attribute is extra info in the opening tag, like \`class\`. |
| Block vs inline elements? | Block starts on a new line and fills the width (\`div\`, \`p\`); inline flows in text (\`span\`, \`a\`). |
| What are semantic elements? Why use them? | Tags that describe meaning (\`header\`, \`article\`, \`nav\`). Better accessibility, SEO and readable code. |
| \`<div>\` vs \`<section>\` vs \`<article>\`? | div has no meaning; section is a themed group with a heading; article stands on its own. |
| \`<strong>\` vs \`<b>\`, \`<em>\` vs \`<i>\`? | strong/em carry importance and stress; b/i only change the look or voice. |
| Why is \`alt\` important? | Screen readers read it, it shows if the image fails, and search engines use it. Empty for decorative images. |
| \`id\` vs \`class\`? | id is unique per page; class can repeat. |
| What are \`data-*\` attributes? | Custom data on elements, read with \`dataset\`. |
| GET vs POST in forms? | GET adds values to the URL (searches); POST sends them in the body (logins, changes). |
| \`defer\` vs \`async\`? | Both download without blocking; defer runs after parsing in order, async runs as soon as ready. |
| What are void elements? | Elements with no content or closing tag: \`img\`, \`br\`, \`input\`, \`meta\`… |
| How do you make a page responsive in HTML? | The viewport meta tag, responsive images (\`srcset\`, \`picture\`), then CSS media queries. |
| What's new in HTML5? | Semantic tags, \`audio\`/\`video\`, \`canvas\`, SVG inline, new input types, \`data-*\`, storage and other APIs, the short doctype. |
| What is ARIA? | Attributes that add accessibility information when native HTML can't. Prefer native elements. |
| \`localStorage\` vs \`sessionStorage\` vs cookies? | See the JavaScript storage lesson: lifetime, size and whether they're sent to the server differ. |
| iframe risks? | Clickjacking and untrusted code. Use \`sandbox\`, and \`frame-ancestors\` on your own pages. |
| What is the purpose of \`<meta charset="utf-8">\`? | Sets the character encoding so every language shows correctly. |`,
          hi: `| Sawaal | Chhota jawab |
|---|---|
| \`<!DOCTYPE html>\` kya karta hai? | Browser ko standards mode mein daalta hai. Iske bina quirks mode. |
| Element vs tag vs attribute? | Tag \`<p>\` hai; element poora \`<p>…</p>\`; attribute opening tag mein extra jaankari, jaise \`class\`. |
| Block vs inline elements? | Block nayi line se shuru hokar poori width leta hai (\`div\`, \`p\`); inline text mein behta hai (\`span\`, \`a\`). |
| Semantic elements kya hain? Kyun? | Matlab batane wale tags (\`header\`, \`article\`, \`nav\`). Behtar accessibility, SEO aur padhne layak code. |
| \`<div>\` vs \`<section>\` vs \`<article>\`? | div ka koi matlab nahi; section heading wala theme group; article akele khada ho sake. |
| \`<strong>\` vs \`<b>\`, \`<em>\` vs \`<i>\`? | strong/em importance aur zor dete hain; b/i sirf roop ya awaaz badalte hain. |
| \`alt\` kyun zaroori? | Screen readers padhte hain, image fail ho to dikhta hai, search engines use karte hain. Sajawati images ke liye khaali. |
| \`id\` vs \`class\`? | id page par unique; class dohra sakte hain. |
| \`data-*\` attributes kya hain? | Elements par apna data, \`dataset\` se padha jaata hai. |
| Forms mein GET vs POST? | GET values URL mein jodta hai (search); POST body mein bhejta hai (login, badlaav). |
| \`defer\` vs \`async\`? | Dono bina roke download; defer parse ke baad order mein chalta hai, async taiyaar hote hi. |
| Void elements kya hain? | Bina content ya closing tag wale: \`img\`, \`br\`, \`input\`, \`meta\`… |
| HTML mein page responsive kaise? | Viewport meta tag, responsive images (\`srcset\`, \`picture\`), phir CSS media queries. |
| HTML5 mein naya kya hai? | Semantic tags, \`audio\`/\`video\`, \`canvas\`, inline SVG, naye input types, \`data-*\`, storage aur doosre APIs, chhota doctype. |
| ARIA kya hai? | Attributes jo accessibility jaankari jodte hain jab native HTML na kar sake. Native elements pehle. |
| \`localStorage\` vs \`sessionStorage\` vs cookies? | JavaScript storage lesson dekho: umar, size aur server ko bhejna alag hai. |
| iframe ke khatre? | Clickjacking aur anjaan code. \`sandbox\` lagao, aur apne pages par \`frame-ancestors\`. |
| \`<meta charset="utf-8">\` ka kaam? | Character encoding set karta hai taaki har bhasha sahi dikhe. |` },
        { en: `**Final challenge**: interviewers often ask you to mark up a component correctly. Build an accessible product card.`, hi: `**Aakhri challenge**: interviewer aksar ek component ka sahi markup banwate hain. Ek accessible product card banao.` },
        {
          exercise: {
            task: { en: 'Build an `<article>` product card with: an `<h2>` name, an `<img>` with real `alt` text, a price in a `<data value="499">` element, and a `<button type="button">` with an `aria-label` that includes the product name.', hi: 'Ek `<article>` product card banao: `<h2>` naam, asli `alt` text wala `<img>`, `<data value="499">` element mein keemat, aur `<button type="button">` jiske `aria-label` mein product ka naam ho.' },
            starter: '<div class="card">\n  <div class="title">Steel bottle</div>\n  <img src="bottle.jpg">\n  ₹499\n  <div onclick="buy()">Buy</div>\n</div>\n',
            test: "const a = document.querySelector('article'); if (!a) return false; const h = a.querySelector('h2'); const img = a.querySelector('img'); const d = a.querySelector('data'); const b = a.querySelector('button[type=\"button\"]'); return !!h && !!img && img.alt.trim().length > 3 && !!d && d.value === '499' && !!b && (b.getAttribute('aria-label') || '').toLowerCase().includes(h.textContent.trim().toLowerCase());",
            solution: '<article class="card">\n  <h2>Steel bottle</h2>\n  <img src="bottle.jpg" alt="A 1-litre steel water bottle with a green cap" width="200" height="200">\n  <p>Price: <data value="499">₹499</data></p>\n  <button type="button" aria-label="Add Steel bottle to cart">Add to cart</button>\n</article>',
          },
        },
      ],
    },
  ],
};
