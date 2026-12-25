export default {
  id: 'iframe-embed-video',
  title: { en: 'Iframes, YouTube and maps', hi: 'Iframe, YouTube aur maps' },
  blocks: [
    { en: `An \`<iframe>\` shows another page inside yours: a map, a YouTube video, a form.

- \`src\`: the address of the other page
- \`title\`: what it is (needed for screen readers)
- \`width\`, \`height\`
- \`loading="lazy"\`: load only when it is needed
- \`allow\`, \`allowfullscreen\`: what the other page may do
- \`sandbox\`: takes rights away from pages you don't trust
- \`srcdoc\`: the content as text, instead of an address

Many sites (banks, Google, Instagram) forbid being shown in an iframe. Then the box stays empty. That is no mistake of yours.`, hi: `\`<iframe>\` doosra page tumhare page ke andar dikhata hai: map, YouTube video, form.

- \`src\`: doosre page ka address
- \`title\`: woh kya hai (screen reader ke liye zaroori)
- \`width\`, \`height\`
- \`loading="lazy"\`: zaroorat par load
- \`allow\`, \`allowfullscreen\`: doosra page kya kar sakta hai
- \`sandbox\`: jin pages par bharosa nahi unse adhikaar le leta hai
- \`srcdoc\`: address ki jagah content text mein

Bahut sites (bank, Google, Instagram) iframe mein dikhna mana karti hain. Tab box khaali rehta hai. Ye tumhari galti nahi.` },
    { title: { en: 'A page in the page', hi: 'Page ke andar page' }, code: `<iframe title="Weather box" width="300" height="140"
  srcdoc="<body style='font-family: system-ui; background: #dcebff'><h2>Shimla</h2><p>4 °C, snow</p></body>">
</iframe>
<p><a href="https://example.com" target="box">Load the example site into the box</a></p>
<iframe name="box" title="Example site" width="300" height="160"></iframe>` },
    { how: { en: `1. \`srcdoc\` holds a whole small page. Inside double quotes use single ones.
2. A link with \`target="box"\` opens in the iframe with \`name="box"\`.`, hi: `1. \`srcdoc\` mein poora chhota page. Double quotes ke andar single quotes.
2. \`target="box"\` wala link \`name="box"\` wale iframe mein khulta hai.` } },
    { title: { en: 'YouTube and Google Maps', hi: 'YouTube aur Google Maps' }, code: `<iframe width="560" height="315"
  src="https://www.youtube-nocookie.com/embed/VIDEO_ID?start=30&rel=0"
  title="How to fold a sari"
  allow="autoplay; encrypted-media; picture-in-picture"
  allowfullscreen loading="lazy"></iframe>

<iframe width="600" height="400"
  src="https://www.google.com/maps?q=Hawa+Mahal+Jaipur&output=embed"
  title="Map: Hawa Mahal" loading="lazy"></iframe>`, run: false },
    { how: { en: `1. In the address \`youtube.com/watch?v=abc123\` the part after \`v=\` is the video id. Put it in place of \`VIDEO_ID\`.
2. Use \`/embed/\`, not \`/watch\`: the watch page forbids iframes. \`youtube-nocookie.com\` stores less about your visitors.
3. \`?start=30\` begins at second 30. \`&autoplay=1&mute=1\` starts by itself, \`&loop=1&playlist=VIDEO_ID\` repeats.
4. For the map, write the place after \`q=\` with \`+\` instead of spaces.`, hi: `1. Address \`youtube.com/watch?v=abc123\` mein \`v=\` ke baad video id hai. \`VIDEO_ID\` ki jagah daalo.
2. \`/embed/\` use karo, \`/watch\` nahi: watch page iframe mana karta hai. \`youtube-nocookie.com\` visitors ke baare mein kam rakhta hai.
3. \`?start=30\` 30 second se shuru. \`&autoplay=1&mute=1\` khud shuru, \`&loop=1&playlist=VIDEO_ID\` dohrata hai.
4. Map ke liye \`q=\` ke baad jagah, space ki jagah \`+\`.` } },
    { title: { en: 'A frame that fits every screen', hi: 'Har screen par fit frame' }, code: `<style>
  .film { width: 100%; aspect-ratio: 16 / 9; border: 0; border-radius: 16px; background: #222; }
</style>
<iframe class="film" title="Film" srcdoc="<body style='color:white;display:grid;place-items:center;height:90vh;margin:0'>16 : 9</body>"></iframe>` },
    { how: { en: '`aspect-ratio: 16 / 9` calculates the height from the width. No more black bars and no fixed numbers.', hi: '`aspect-ratio: 16 / 9` chaudai se height nikaalta hai. Na kaali patti, na fixed numbers.' } },
    { en: 'The older elements `<object>` and `<embed>` also put files into a page, for example a PDF: `<object data="book.pdf" type="application/pdf" width="600" height="400">text if it does not work</object>`. For everything else use `img`, `video`, `audio` or `iframe`.', hi: 'Purane elements `<object>` aur `<embed>` bhi files page mein rakhte hain, jaise PDF: `<object data="book.pdf" type="application/pdf" width="600" height="400">text if it does not work</object>`. Baaki sab ke liye `img`, `video`, `audio` ya `iframe`.' },
    { quiz: [{ q: { en: '? Which YouTube address works in an iframe?', hi: 'Iframe mein kaunsa YouTube address chalta hai?' }, options: ['`https://www.youtube.com/watch?v=abc`', '`https://www.youtube.com/embed/abc`', '`https://youtu.be/abc`', '`abc.mp4`'], answer: 1, why: { en: 'The embed address is made for iframes.', hi: 'Embed address iframe ke liye bana hai.' } }, { q: { en: '? Why does every iframe need a `title`?', hi: 'Har iframe ko `title` kyun chahiye?' }, options: [{ en: 'It is shown in big letters', hi: 'Bade aksharon mein dikhta hai' }, { en: 'A screen reader says what is inside', hi: 'Screen reader batata hai andar kya hai' }, { en: 'Otherwise it does not load', hi: 'Warna load nahi hota' }, { en: 'For the colour', hi: 'Rang ke liye' }], answer: 1, why: { en: 'Without it people hear only "frame".', hi: 'Iske bina sirf "frame" sunai deta hai.' } }] },
    { exercise: { task: { en: 'Write an iframe for `https://example.com` with the title `Example site`, width `320` and height `200`.', hi: '`https://example.com` ka iframe likho, title `Example site`, width `320`, height `200`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ciframe src=\\"https://example.com\\" title=\\"Example site\\" width=\\"320\\" height=\\"200\\">\\u003c/iframe>");', solution: '<iframe src="https://example.com" title="Example site" width="320" height="200"></iframe>' } },
    { exercise: { task: { en: 'The address is the watch page, so the frame stays empty. Use the embed address with the same video id.', hi: 'Address watch page ka hai, isliye frame khaali. Same video id ke saath embed address use karo.' }, starter: '<iframe src="https://www.youtube.com/watch?v=M7lc1UVf-VE" title="Film" width="560" height="315" allowfullscreen></iframe>', test: 'return same("\\u003ciframe src=\\"https://www.youtube.com/embed/M7lc1UVf-VE\\" title=\\"Film\\" width=\\"560\\" height=\\"315\\" allowfullscreen>\\u003c/iframe>");', solution: '<iframe src="https://www.youtube.com/embed/M7lc1UVf-VE" title="Film" width="560" height="315" allowfullscreen></iframe>' } },
    { exercise: { task: { en: 'Start the video at second 45.', hi: 'Video 45 second se shuru karo.' }, starter: '<iframe src="https://www.youtube.com/embed/M7lc1UVf-VE" title="Film" allowfullscreen></iframe>', test: 'return same("\\u003ciframe src=\\"https://www.youtube.com/embed/M7lc1UVf-VE?start=45\\" title=\\"Film\\" allowfullscreen>\\u003c/iframe>");', solution: '<iframe src="https://www.youtube.com/embed/M7lc1UVf-VE?start=45" title="Film" allowfullscreen></iframe>' } },
    { exercise: { task: { en: 'Embed a map of `Gateway of India`: address `https://www.google.com/maps?q=Gateway+of+India&output=embed`, title `Map: Gateway of India`, loaded only when needed.', hi: '`Gateway of India` ka map lagao: address `https://www.google.com/maps?q=Gateway+of+India&output=embed`, title `Map: Gateway of India`, zaroorat par load.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ciframe src=\\"https://www.google.com/maps?q=Gateway+of+India&output=embed\\" title=\\"Map: Gateway of India\\" loading=\\"lazy\\">\\u003c/iframe>");', solution: '<iframe src="https://www.google.com/maps?q=Gateway+of+India&output=embed" title="Map: Gateway of India" loading="lazy"></iframe>' } },
    { exercise: { task: { en: 'Give the class `film` full width, no border (`0`) and the shape 16 to 9.', hi: 'Class `film` ko poori chaudai, border `0` aur 16 se 9 ka aakaar do.' }, starter: `<style>

</style>
<iframe class="film" title="Film" srcdoc="Film"></iframe>`, test: 'return same("\\u003cstyle>\\n  .film { width: 100%; border: 0; aspect-ratio: 16 / 9; }\\n\\u003c/style>\\n\\u003ciframe class=\\"film\\" title=\\"Film\\" srcdoc=\\"Film\\">\\u003c/iframe>");', solution: `<style>
  .film { width: 100%; border: 0; aspect-ratio: 16 / 9; }
</style>
<iframe class="film" title="Film" srcdoc="Film"></iframe>` } },
    { exercise: { task: { en: 'Links should open in the frame: give the iframe the name `view` and the two links the target `view`.', hi: 'Links frame mein khulein: iframe ko name `view` aur dono links ko target `view` do.' }, starter: `<a href="one.html">One</a>
<a href="two.html">Two</a>
<iframe title="Page viewer"></iframe>`, test: 'return same("\\u003ca href=\\"one.html\\" target=\\"view\\">One\\u003c/a>\\n\\u003ca href=\\"two.html\\" target=\\"view\\">Two\\u003c/a>\\n\\u003ciframe title=\\"Page viewer\\" name=\\"view\\">\\u003c/iframe>");', solution: `<a href="one.html" target="view">One</a>
<a href="two.html" target="view">Two</a>
<iframe title="Page viewer" name="view"></iframe>` } },
    { exercise: { task: { en: `You don't trust this widget. Take all rights away with an empty \`sandbox\`, and allow only scripts.`, hi: 'Is widget par bharosa nahi. `sandbox` se saare adhikaar le lo, sirf scripts allow karo.' }, starter: '<iframe src="https://example.com/clock" title="Clock"></iframe>', test: 'return same("\\u003ciframe src=\\"https://example.com/clock\\" title=\\"Clock\\" sandbox=\\"allow-scripts\\">\\u003c/iframe>");', solution: '<iframe src="https://example.com/clock" title="Clock" sandbox="allow-scripts"></iframe>' } },
    { exercise: { task: { en: `Show the file \`files/book.pdf\` with \`object\`: type \`application/pdf\`, width \`600\`, height \`400\`. Inside stands the link \`Open the book\` to the file, for browsers that can't show it.`, hi: '`object` se file `files/book.pdf` dikhao: type `application/pdf`, width `600`, height `400`. Andar file ka link `Open the book`, un browsers ke liye jo dikha nahi sakte.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cobject data=\\"files/book.pdf\\" type=\\"application/pdf\\" width=\\"600\\" height=\\"400\\">\\n  \\u003ca href=\\"files/book.pdf\\">Open the book\\u003c/a>\\n\\u003c/object>");', solution: `<object data="files/book.pdf" type="application/pdf" width="600" height="400">
  <a href="files/book.pdf">Open the book</a>
</object>` } },
  ],
};
