export default {
  id: 'web-small',
  title: { en: 'Small pages everybody wants: link in bio, coming soon, thank you, 404', hi: 'Chhote pages jo sabko chahiye: link in bio, coming soon, thank you, 404' },
  blocks: [
    { en: `Not every website needs ten sections. These four are done in an hour, and people use them every day:

- **Link in bio**: one page with all your links, for a profile that allows only one.
- **Coming soon**: a countdown before a shop or an app opens.
- **Thank you**: after a form was sent. Say what happens next.
- **404**: the page that was not found. A little humour and the way back.`, hi: `Har website ko das sections nahi chahiye. Ye chaar ek ghante mein ban jaate hain aur log roz istemaal karte hain:

- **Link in bio**: tumhare saare links ka ek page, us profile ke liye jahan ek hi link chalta hai.
- **Coming soon**: dukaan ya app khulne se pehle countdown.
- **Thank you**: form bhejne ke baad. Batao aage kya hoga.
- **404**: page jo nahi mila. Thoda mazaak aur wapas ka raasta.` },
    { title: { en: 'Link in bio', hi: 'Link in bio' }, code: `<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: url(photos/shapes.jpg) center / cover; }
  main { width: min(88%, 360px); padding: 32px 24px; text-align: center; border-radius: 32px; background: rgb(255 255 255 / 22%); backdrop-filter: blur(18px); color: white; }
  img { width: 96px; height: 96px; border-radius: 50%; background: white; }
  h1 { font-size: 24px; margin: 12px 0 4px; }
  a { display: block; margin-top: 12px; padding: 16px; border-radius: 16px; background: white; color: #2b1c80; font-weight: 600; text-decoration: none; transition: transform 0.2s; }
  a:hover { transform: scale(1.03); }
</style>
<main>
  <img src="pics/asha.svg" alt="">
  <h1>Asha draws</h1>
  <p>Posters, stickers, slow videos</p>
  <a href="#shop">Sticker shop</a>
  <a href="#new">Newest video</a>
  <a href="#mail">Book me for a wall</a>
</main>` },
    { how: { en: `1. \`min-height: 100vh\` with \`place-items: center\` puts the card in the middle of every screen.
2. \`width: min(88%, 360px)\` takes the smaller one: 88 % on a phone, 360 pixels on a computer.
3. White at 22 % with \`backdrop-filter: blur\` looks like frosted glass over the picture.
4. The links are blocks with 16 pixels of padding: big enough for a thumb.`, hi: `1. \`min-height: 100vh\` aur \`place-items: center\` card ko har screen ke beech rakhte hain.
2. \`width: min(88%, 360px)\` chhota wala leta hai: phone par 88 %, computer par 360 pixel.
3. 22 % white aur \`backdrop-filter: blur\` picture ke upar dhundhle kaanch jaisa dikhta hai.
4. Links block hain, 16 pixel padding ke saath: angoothe ke liye kaafi bade.` } },
    { exercise: { task: { en: 'Your links from a list: for every pair in `links` make an `a` in `#list` with the text and the address.', hi: 'List se links: `links` ki har jodi ke liye `#list` mein `a` banao, text aur address ke saath.' }, starter: `<nav id="list"></nav>
<script>
  const links = [['Shop', 'shop.html'], ['Blog', 'blog.html'], ['Mail', 'mailto:asha@example.com']];

</script>`, test: `return ck([["js:$$('#list a').map((a) => a.textContent + '>' + a.getAttribute('href')).join() === 'Shop>shop.html,Blog>blog.html,Mail>mailto:asha@example.com'","There should be three links: Shop, Blog, Mail.","Teen links hone chahiye: Shop, Blog, Mail."]]);`, solution: `<nav id="list"></nav>
<script>
  const links = [['Shop', 'shop.html'], ['Blog', 'blog.html'], ['Mail', 'mailto:asha@example.com']];
  for (const [text, address] of links) {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = address;
    list.append(a);
  }
</script>` } },
    { exercise: { task: { en: 'Coming soon: write `left(ms)`. It turns milliseconds into a text like `2 days 03:04:05`. Hours, minutes and seconds always have two digits.', hi: 'Coming soon: `left(ms)` likho. Millisecond ko text banaye, jaise `2 days 03:04:05`. Ghante, minute, second hamesha do digit.' }, starter: `<p id="out"></p>
<script>
  function left(ms) {

  }
</script>`, test: `return ck([["js:left(183845000) === '2 days 03:04:05'","left(183845000) should be 2 days 03:04:05","left(183845000) ka jawab 2 days 03:04:05 ho"],["js:left(59999) === '0 days 00:00:59'","left(59999) should be 0 days 00:00:59","left(59999) ka jawab 0 days 00:00:59 ho"]]);`, solution: `<p id="out"></p>
<script>
  function left(ms) {
    const s = Math.floor(ms / 1000), two = (n) => String(n).padStart(2, '0');
    return \`\${Math.floor(s / 86400)} days \${two(Math.floor(s / 3600) % 24)}:\${two(Math.floor(s / 60) % 60)}:\${two(s % 60)}\`;
  }
</script>` } },
    { exercise: { task: { en: 'A progress line for the opening: a `progress` with `value` `72`, `max` `100` in a label `Almost ready: `. It is 100% wide and its `accent-color` is `#e4572e`.', hi: 'Opening tak progress: label `Almost ready: ` mein `progress`, `value` `72`, `max` `100`. 100% chauda, `accent-color` `#e4572e`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  progress { width: 100%; accent-color: #e4572e; }\\n\\u003c/style>\\n\\u003clabel>Almost ready: \\u003cprogress value=\\"72\\" max=\\"100\\">\\u003c/progress>\\u003c/label>");', solution: `<style>
  progress { width: 100%; accent-color: #e4572e; }
</style>
<label>Almost ready: <progress value="72" max="100"></progress></label>` } },
    { exercise: { task: { en: 'Thank you: a `main` with the `h1` `Thank you, it arrived`, the paragraph `We answer by tomorrow evening.` and the link `Back to the start` to `/`.', hi: 'Thank you: `main` mein `h1` `Thank you, it arrived`, paragraph `We answer by tomorrow evening.`, link `Back to the start` jo `/` par jaaye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmain>\\n  \\u003ch1>Thank you, it arrived\\u003c/h1>\\n  \\u003cp>We answer by tomorrow evening.\\u003c/p>\\n  \\u003ca href=\\"/\\">Back to the start\\u003c/a>\\n\\u003c/main>");', solution: `<main>
  <h1>Thank you, it arrived</h1>
  <p>We answer by tomorrow evening.</p>
  <a href="/">Back to the start</a>
</main>` } },
    { exercise: { task: { en: 'The 404 page: a complete page (`lang` `en`, `utf-8`, title `Not found`) with the `h1` `404: this page went for chai` and the link `Home` to `/`. Search engines should not keep it: a `meta` `robots` with `noindex`. Order in the head: charset, robots, title.', hi: '404 page: poora page (`lang` `en`, `utf-8`, title `Not found`), `h1` `404: this page went for chai`, `/` ka link `Home`. Search engine ise na rakhein: `meta` `robots`, `noindex`. Head mein kram: charset, robots, title.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cmeta name=\\"robots\\" content=\\"noindex\\">\\n  \\u003ctitle>Not found\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\n  \\u003ch1>404: this page went for chai\\u003c/h1>\\n  \\u003ca href=\\"/\\">Home\\u003c/a>\\n\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="robots" content="noindex">
  <title>Not found</title>
</head>
<body>
  <h1>404: this page went for chai</h1>
  <a href="/">Home</a>
</body>
</html>` } },
    { exercise: { task: { en: 'Big 404 numbers filled with a photo: the `h1` `404` has the size `clamp(120px, 40vw, 400px)`, weight 900, line height 1, the background `photos/sea.jpg` centred and `cover`, `background-clip: text` and the colour `transparent`.', hi: 'Photo se bhare bade 404: `h1` `404`, size `clamp(120px, 40vw, 400px)`, weight 900, line height 1, background `photos/sea.jpg` beech, `cover`, `background-clip: text`, rang `transparent`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>\\n  h1 { font-size: clamp(120px, 40vw, 400px); font-weight: 900; line-height: 1; background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent; }\\n\\u003c/style>\\n\\u003ch1>404\\u003c/h1>");', solution: `<style>
  h1 { font-size: clamp(120px, 40vw, 400px); font-weight: 900; line-height: 1; background: url(photos/sea.jpg) center / cover; background-clip: text; color: transparent; }
</style>
<h1>404</h1>` } },
    { exercise: { task: { en: 'A share button for your page: on click call `navigator.share` with the title and the address of the page when the browser has it, otherwise copy the address and write `Copied` on the button.', hi: 'Apne page ka share button: click par agar browser mein ho to `navigator.share`, page ke title aur address ke saath, warna address copy karo aur button par `Copied` likho.' }, starter: `<button id="share">Share</button>
<script>
  share.onclick = async () => {

  };
</script>`, test: `return ck([["src:/if\\\\s*\\\\(\\\\s*(navigator\\\\.share|'share' in navigator|\\"share\\" in navigator)|navigator\\\\.share\\\\s*\\\\?/","First ask whether the browser has navigator.share.","Pehle poochho browser mein navigator.share hai ya nahi."],["src:/navigator\\\\.share\\\\(\\\\s*\\\\{[\\\\s\\\\S]*url/","Call navigator.share({ title: …, url: … }).","navigator.share({ title: …, url: … }) chalao."],["src:/clipboard\\\\.writeText\\\\(/","Otherwise copy with navigator.clipboard.writeText(…).","Warna navigator.clipboard.writeText(…) se copy karo."]]);`, solution: `<button id="share">Share</button>
<script>
  share.onclick = async () => {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      share.textContent = 'Copied';
    }
  };
</script>` } },
  ],
};
