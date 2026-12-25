export default {
  id: 'practice-pro',
  title: { en: 'Practice: accessible, findable, fast and safe', hi: 'Practice: accessible, findable, tez aur surakshit' },
  blocks: [
    { en: `Professional pages work for everybody, are found, load fast and are safe. In job interviews such tasks are very common: "What is wrong with this code?"

**Example.** \`<img src="logo.png"><div onclick="go()">Menu</div>\`: the picture has no \`alt\`, the \`div\` can't be reached with the keyboard. Better: \`<img src="logo.png" alt="Banyan">\` and \`<button onclick="go()">Menu</button>\`.`, hi: `Professional pages sabke liye chalte hain, milte hain, tez load hote hain, surakshit hain. Job interview mein aise tasks aam hain: "Is code mein kya galat hai?"

**Example.** \`<img src="logo.png"><div onclick="go()">Menu</div>\`: picture ka \`alt\` nahi, \`div\` tak keyboard nahi pahunchta. Behtar: \`<img src="logo.png" alt="Banyan">\` aur \`<button onclick="go()">Menu</button>\`.` },
    { title: { en: 'Before and after', hi: 'Pehle aur baad' }, code: `<img src="pics/logo.svg" alt="CodeKite" width="60">
<button onclick="alert('Menu')">Menu</button>` },
    { exercise: { task: { en: 'Name the icon button `🗑️` for the voice: `Delete`.', hi: 'Icon button `🗑️` ko awaaz ke liye naam do: `Delete`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton aria-label=\\"Delete\\">🗑️\\u003c/button>");', solution: '<button aria-label="Delete">🗑️</button>' } },
    { exercise: { task: { en: 'The heading levels jump. Repair them without changing the texts: `Trekking`, below it `Routes`, below that `Easy` and `Hard`.', hi: 'Heading levels kood rahe hain. Text badle bina theek karo: `Trekking`, neeche `Routes`, uske neeche `Easy` aur `Hard`.' }, starter: `<h1>Trekking</h1>
<h4>Routes</h4>
<h2>Easy</h2>
<h5>Hard</h5>`, test: 'return same("\\u003ch1>Trekking\\u003c/h1>\\n\\u003ch2>Routes\\u003c/h2>\\n\\u003ch3>Easy\\u003c/h3>\\n\\u003ch3>Hard\\u003c/h3>");', solution: `<h1>Trekking</h1>
<h2>Routes</h2>
<h3>Easy</h3>
<h3>Hard</h3>` } },
    { exercise: { task: { en: 'This group of links has no name. Make a `nav` with the label `Social media`.', hi: 'Links ke group ka naam nahi. Label `Social media` wala `nav` banao.' }, starter: '<div><a href="https://example.com/a">Photos</a> <a href="https://example.com/b">Videos</a></div>', test: 'return same("\\u003cnav aria-label=\\"Social media\\">\\u003ca href=\\"https://example.com/a\\">Photos\\u003c/a> \\u003ca href=\\"https://example.com/b\\">Videos\\u003c/a>\\u003c/nav>");', solution: '<nav aria-label="Social media"><a href="https://example.com/a">Photos</a> <a href="https://example.com/b">Videos</a></nav>' } },
    { exercise: { task: { en: 'The error is shown only by colour. Add the words: the paragraph `Error: the date is missing.` with the role `alert` after the field.', hi: 'Galti sirf rang se dikhti hai. Shabd jodo: field ke baad role `alert` ka paragraph `Error: the date is missing.`' }, starter: '<label>Date <input type="date" name="d" style="border-color: red"></label>', test: 'return same("\\u003clabel>Date \\u003cinput type=\\"date\\" name=\\"d\\" style=\\"border-color: red\\">\\u003c/label>\\n\\u003cp role=\\"alert\\">Error: the date is missing.\\u003c/p>");', solution: `<label>Date <input type="date" name="d" style="border-color: red"></label>
<p role="alert">Error: the date is missing.</p>` } },
    { exercise: { task: { en: 'A decorative line of emojis disturbs the voice. Hide it.', hi: 'Sajawat ke emoji awaaz ko pareshan karte hain. Chhupao.' }, starter: `<p>🎉🎉🎉</p>
<h1>We won!</h1>`, test: 'return same("\\u003cp aria-hidden=\\"true\\">🎉🎉🎉\\u003c/p>\\n\\u003ch1>We won!\\u003c/h1>");', solution: `<p aria-hidden="true">🎉🎉🎉</p>
<h1>We won!</h1>` } },
    { exercise: { task: { en: 'Text only for screen readers: the class `sr` is `position: absolute`, 1 × 1 pixel, `overflow: hidden`, `clip-path: inset(50%)`.', hi: 'Sirf screen reader ka text: class `sr` `position: absolute`, 1 × 1 pixel, `overflow: hidden`, `clip-path: inset(50%)`.' }, starter: `<style>

</style>
<a href="cart.html">🛒 <span class="sr">Shopping bag</span></a>`, test: 'return same("\\u003cstyle>\\n  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }\\n\\u003c/style>\\n\\u003ca href=\\"cart.html\\">🛒 \\u003cspan class=\\"sr\\">Shopping bag\\u003c/span>\\u003c/a>");', solution: `<style>
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
<a href="cart.html">🛒 <span class="sr">Shopping bag</span></a>` } },
    { exercise: { task: { en: 'Bigger targets for fingers: `nav a` is `inline-block`, at least 44 pixels high and wide (`min-height`, `min-width`).', hi: 'Ungliyon ke liye bade target: `nav a` `inline-block`, kam se kam 44 pixel lamba aur chauda (`min-height`, `min-width`).' }, starter: `<style>

</style>
<nav><a href="#1">1</a> <a href="#2">2</a></nav>`, test: 'return same("\\u003cstyle>\\n  nav a { display: inline-block; min-height: 44px; min-width: 44px; }\\n\\u003c/style>\\n\\u003cnav>\\u003ca href=\\"#1\\">1\\u003c/a> \\u003ca href=\\"#2\\">2\\u003c/a>\\u003c/nav>");', solution: `<style>
  nav a { display: inline-block; min-height: 44px; min-width: 44px; }
</style>
<nav><a href="#1">1</a> <a href="#2">2</a></nav>` } },
    { exercise: { task: { en: 'Write the head for sharing: `og:title` `Raga Nights`, `og:image` `https://example.com/raga.jpg`, `og:type` `website`, as three lines.', hi: 'Sharing ka head: `og:title` `Raga Nights`, `og:image` `https://example.com/raga.jpg`, `og:type` `website`, teen lines.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["meta[property=\\"og:title\\"][content=\\"Raga Nights\\"]","meta[property=\\"og:image\\"][content=\\"https://example.com/raga.jpg\\"]","meta[property=\\"og:type\\"][content=\\"website\\"]"]);', solution: `<meta property="og:title" content="Raga Nights">
<meta property="og:image" content="https://example.com/raga.jpg">
<meta property="og:type" content="website">` } },
    { exercise: { task: { en: 'Two languages of one page: `link` with `rel="alternate"`, `hreflang` `hi`, `href` `https://example.com/hi/`, and the same with `en` and `https://example.com/en/`.', hi: 'Ek page ki do bhashayein: `rel="alternate"` ka `link`, `hreflang` `hi`, `href` `https://example.com/hi/`, aur wahi `en` aur `https://example.com/en/`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["link[rel=\\"alternate\\"][hreflang=\\"hi\\"][href=\\"https://example.com/hi/\\"]","link[rel=\\"alternate\\"][hreflang=\\"en\\"][href=\\"https://example.com/en/\\"]"]);', solution: `<link rel="alternate" hreflang="hi" href="https://example.com/hi/">
<link rel="alternate" hreflang="en" href="https://example.com/en/">` } },
    { exercise: { task: { en: 'A link that search engines should not follow, because it is an advert: `rel` `sponsored nofollow` on the link `Our sponsor` to `https://example.com`.', hi: 'Ad wala link jise search engine follow na kare: `https://example.com` ke link `Our sponsor` par `rel` `sponsored nofollow`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["a[href=\\"https://example.com\\"][rel~=\\"sponsored\\"][rel~=\\"nofollow\\"]=Our sponsor"]);', solution: '<a href="https://example.com" rel="sponsored nofollow">Our sponsor</a>' } },
    { exercise: { task: { en: 'JSON-LD for an event: `@type` `Event`, `name` `Kite Festival`, `startDate` `2027-01-14`, `location` an object with `@type` `Place` and `name` `Sabarmati Riverfront`.', hi: 'Event ka JSON-LD: `@type` `Event`, `name` `Kite Festival`, `startDate` `2027-01-14`, `location` object: `@type` `Place`, `name` `Sabarmati Riverfront`.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck([["js:((d) => d['@type'] === 'Event' && d.name === 'Kite Festival' && d.startDate === '2027-01-14' && d.location && d.location['@type'] === 'Place' && d.location.name === 'Sabarmati Riverfront')((() => { try { return JSON.parse(doc.querySelector('script[type=\\"application/ld+json\\"]').textContent); } catch (e) { return {}; } })())","The JSON must be correct and hold type, name, startDate and location.","JSON sahi ho aur usme type, name, startDate, location ho."]]);`, solution: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Kite Festival",
  "startDate": "2027-01-14",
  "location": { "@type": "Place", "name": "Sabarmati Riverfront" }
}
</script>` } },
    { exercise: { task: { en: 'Load the big first picture with priority and decode the later one without blocking (`decoding="async"`, lazy).', hi: 'Pehli badi picture priority se, baad wali bina roke decode (`decoding="async"`, lazy).' }, starter: `<img src="photos/villa.jpg" alt="Villa" width="1200" height="800">
<img src="photos/sea.jpg" alt="Sea" width="1200" height="768">`, test: 'return same("\\u003cimg src=\\"photos/villa.jpg\\" alt=\\"Villa\\" width=\\"1200\\" height=\\"800\\" fetchpriority=\\"high\\">\\n\\u003cimg src=\\"photos/sea.jpg\\" alt=\\"Sea\\" width=\\"1200\\" height=\\"768\\" decoding=\\"async\\" loading=\\"lazy\\">");', solution: `<img src="photos/villa.jpg" alt="Villa" width="1200" height="800" fetchpriority="high">
<img src="photos/sea.jpg" alt="Sea" width="1200" height="768" decoding="async" loading="lazy">` } },
    { exercise: { task: { en: 'Load the next page in advance: `next.html` with `rel="prefetch"`.', hi: 'Agla page pehle se laao: `next.html` `rel="prefetch"` se.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["link[rel=\\"prefetch\\"][href=\\"next.html\\"]"]);', solution: '<link rel="prefetch" href="next.html">' } },
    { exercise: { task: { en: 'A script from a CDN runs only if it is unchanged: add `integrity` `sha384-abc123` and `crossorigin` `anonymous`.', hi: 'CDN ki script tabhi chale jab badli na ho: `integrity` `sha384-abc123` aur `crossorigin` `anonymous` jodo.' }, starter: '<script src="https://example.com/lib.js"></script>', test: 'return ck(["script[src=\\"https://example.com/lib.js\\"][integrity=\\"sha384-abc123\\"][crossorigin=\\"anonymous\\"]"]);', solution: '<script src="https://example.com/lib.js" integrity="sha384-abc123" crossorigin="anonymous"></script>' } },
    { exercise: { task: { en: 'Allow the video page only full screen and nothing else: iframe `https://example.com/v` (`Lecture`) with `allow="fullscreen"` and an empty `sandbox`.', hi: 'Video page ko sirf full screen allow karo: iframe `https://example.com/v` (`Lecture`), `allow="fullscreen"` aur khaali `sandbox`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ciframe src=\\"https://example.com/v\\" title=\\"Lecture\\" allow=\\"fullscreen\\" sandbox>\\u003c/iframe>");', solution: '<iframe src="https://example.com/v" title="Lecture" allow="fullscreen" sandbox></iframe>' } },
    { exercise: { task: { en: 'Show comments safely: put each text of the array into its own `li` with `textContent`.', hi: 'Comments surakshit dikhao: array ka har text apne `li` mein `textContent` se.' }, starter: `<ul id="c"></ul>
<script>
  const comments = ['Great!', '<img src=x onerror="alert(1)">'];

</script>`, test: `return ck([["js:$$('#c li').length === 2 && !$('#c img') && $$('#c li')[1].textContent.startsWith('\\u003cimg')","Two items, and the second one shows its text, it is no picture.","Do items, doosra apna text dikhaye, picture nahi."]]);`, solution: `<ul id="c"></ul>
<script>
  const comments = ['Great!', '<img src=x onerror="alert(1)">'];
  for (const t of comments) {
    const li = document.createElement('li');
    li.textContent = t;
    c.append(li);
  }
</script>` } },
    { exercise: { task: { en: 'A form with four accessibility mistakes: no label for the mail field (`Mail `), placeholder instead of label for the phone (`Phone `), radio buttons without a group (legend `Contact me by`), a `div` as button. Repair all, labels around the fields.', hi: 'Form mein chaar accessibility galtiyan: mail field ka label nahi (`Mail `), phone mein label ki jagah placeholder (`Phone `), radio bina group (legend `Contact me by`), button ki jagah `div`. Sab theek karo, labels fields ke bahar.' }, starter: `<form>
  <input type="email" name="mail">
  <input type="tel" name="phone" placeholder="Phone">
  <label><input type="radio" name="by" value="m"> mail</label>
  <label><input type="radio" name="by" value="p"> phone</label>
  <div onclick="this.closest('form').submit()">Send</div>
</form>`, test: `return ck(["label input[type=\\"email\\"][name=\\"mail\\"]","label input[type=\\"tel\\"][name=\\"phone\\"]",["js:/^Mail/.test(doc.querySelector('[name=mail]').closest('label').textContent.trim()) && /^Phone/.test(doc.querySelector('[name=phone]').closest('label').textContent.trim())","The labels are Mail and Phone.","Labels Mail aur Phone hain."],"fieldset legend=Contact me by","fieldset input[type=\\"radio\\"][name=\\"by\\"]*2","form button=Send","!div"]);`, solution: `<form>
  <label>Mail <input type="email" name="mail"></label>
  <label>Phone <input type="tel" name="phone"></label>
  <fieldset>
    <legend>Contact me by</legend>
    <label><input type="radio" name="by" value="m"> mail</label>
    <label><input type="radio" name="by" value="p"> phone</label>
  </fieldset>
  <button>Send</button>
</form>` } },
  ],
};
