export default {
  id: 'images',
  title: { en: 'Images', hi: 'Images' },
  blocks: [
    { en: `\`<img>\` shows a picture. It is a void element with these attributes:

- \`src\`: where the file is (needed)
- \`alt\`: the picture in words (needed). It is read aloud to blind people and shown if the file is missing.
- \`width\` and \`height\`: size in pixels, without \`px\`. The browser keeps the space free, so the page does not jump while loading.
- \`loading="lazy"\`: load only when the picture comes near the screen.`, hi: `\`<img>\` picture dikhata hai. Ye void element hai, attributes:

- \`src\`: file kahan hai (zaroori)
- \`alt\`: picture shabdon mein (zaroori). Andhe logon ko padhkar sunaya jaata hai aur file na mile toh dikhta hai.
- \`width\` aur \`height\`: pixels mein size, \`px\` ke bina. Browser jagah khaali rakhta hai, isliye load hote waqt page nahi kood-ta.
- \`loading="lazy"\`: tabhi load karo jab picture screen ke paas aaye.` },
    { title: { en: 'Good and missing pictures', hi: 'Sahi aur gayab picture' }, code: `<img src="photos/croissant.jpg" alt="Croissant on a small wooden tray" width="360" height="240">
<p>This file does not exist, so you see the alternative text:</p>
<img src="photos/no-such-file.jpg" alt="Our cook at work" width="200" height="60">
<p>Pure decoration has an empty alt:</p>
<img src="pics/pattern.svg" alt="" width="80" height="80">` },
    { how: { en: `1. The \`alt\` text says what is important in the picture, without "picture of".
2. If the file is missing, visitors at least read the text.
3. \`alt=""\` tells screen readers: skip this. Leaving \`alt\` out is a mistake.`, hi: `1. \`alt\` text batata hai picture mein kya zaroori hai, "picture of" likhe bina.
2. File na mile toh visitors kam se kam text padh lete hain.
3. \`alt=""\` screen reader ko kehta hai: ise chhodo. \`alt\` na likhna galti hai.` } },
    { h: { en: 'Which file format?', hi: 'Kaunsa file format?' } },
    { en: `| Format | Good for |
|---|---|
| JPEG \`.jpg\` | photos |
| PNG \`.png\` | screenshots, see-through background |
| SVG \`.svg\` | logos, icons, drawings: sharp at every size |
| WebP \`.webp\` | photos and graphics, about 30% smaller than JPEG |
| AVIF \`.avif\` | even smaller, for new browsers |
| GIF \`.gif\` | short animations |`, hi: `| Format | Kis liye |
|---|---|
| JPEG \`.jpg\` | photos |
| PNG \`.png\` | screenshots, aar-paar background |
| SVG \`.svg\` | logo, icon, drawing: har size par saaf |
| WebP \`.webp\` | photos aur graphics, JPEG se lagbhag 30% chhota |
| AVIF \`.avif\` | aur bhi chhota, naye browsers ke liye |
| GIF \`.gif\` | chhote animations |` },
    { title: { en: 'Pictures that fit every screen', hi: 'Har screen par fit pictures' }, code: `<style>
  img { max-width: 100%; height: auto; border-radius: 12px; }
  .crop { width: 100%; height: 160px; object-fit: cover; }
</style>
<img src="photos/hills-fog.jpg" alt="Fog between dark hills" width="1200" height="750">
<img class="crop" src="photos/city.jpg" alt="Crossing in a big city from above" width="1200" height="667">` },
    { how: { en: `1. \`max-width: 100%; height: auto\` is the most useful line for pictures: never wider than the screen, never stretched.
2. \`object-fit: cover\` fills a fixed box and cuts off the rest.`, hi: `1. \`max-width: 100%; height: auto\` pictures ki sabse kaam ki line hai: screen se chaudi nahi, khinchi hui nahi.
2. \`object-fit: cover\` fixed box ko bharta hai aur baaki kaat deta hai.` } },
    { quiz: [{ q: { en: '? What is `alt` for?', hi: '`alt` kis liye hai?' }, options: [{ en: 'The size', hi: 'Size' }, { en: 'The picture in words', hi: 'Picture shabdon mein' }, { en: 'The file name', hi: 'File ka naam' }, { en: 'The colour', hi: 'Rang' }], answer: 1, why: { en: `For people who can't see it and for missing files.`, hi: 'Jo dekh nahi sakte unke liye aur gayab files ke liye.' } }, { q: { en: '? Which format for a logo that must be sharp at any size?', hi: 'Har size par saaf logo ke liye format?' }, options: ['JPEG', 'GIF', 'SVG', 'WebP'], answer: 2, why: { en: 'SVG is drawn from shapes, not from pixels.', hi: 'SVG shapes se banta hai, pixels se nahi.' } }, { q: { en: '? A picture is 1200 pixels wide, the phone 390. What helps?', hi: 'Picture 1200 pixel, phone 390. Kya madad karega?' }, options: ['`width="1200px"`', '`max-width: 100%; height: auto`', '`alt="small"`', '`<br>`'], answer: 1, why: { en: 'It shrinks with the screen and keeps its shape.', hi: 'Screen ke saath chhoti hoti hai aur aakaar rakhti hai.' } }] },
    { exercise: { task: { en: 'Show `photos/coffee.jpg` with the alternative text `Eight cups of coffee`, width `300` and height `233`.', hi: '`photos/coffee.jpg` dikhao, alternative text `Eight cups of coffee`, width `300`, height `233`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"photos/coffee.jpg\\" alt=\\"Eight cups of coffee\\" width=\\"300\\" height=\\"233\\">");', solution: '<img src="photos/coffee.jpg" alt="Eight cups of coffee" width="300" height="233">' } },
    { exercise: { task: { en: 'The attribute names are wrong. Repair the image.', hi: 'Attribute ke naam galat hain. Image theek karo.' }, starter: '<img href="pics/bike.svg" text="Red bicycle" size="200">', test: 'return same("\\u003cimg src=\\"pics/bike.svg\\" alt=\\"Red bicycle\\" width=\\"200\\">");', solution: '<img src="pics/bike.svg" alt="Red bicycle" width="200">' } },
    { exercise: { task: { en: 'This picture is only decoration. Tell screen readers to skip it.', hi: 'Ye picture sirf sajawat hai. Screen reader ko chhodne ko bolo.' }, starter: '<img src="pics/pattern.svg" width="80">', test: 'return same("\\u003cimg src=\\"pics/pattern.svg\\" alt=\\"\\" width=\\"80\\">");', solution: '<img src="pics/pattern.svg" alt="" width="80">' } },
    { exercise: { task: { en: 'Load the third picture only when it is needed.', hi: 'Teesri picture tabhi load karo jab zaroorat ho.' }, starter: `<img src="photos/sea.jpg" alt="Sea" width="300">
<img src="photos/peaks.jpg" alt="Mountains" width="300">
<img src="photos/larch.jpg" alt="Yellow trees" width="300">`, test: 'return same("\\u003cimg src=\\"photos/sea.jpg\\" alt=\\"Sea\\" width=\\"300\\">\\n\\u003cimg src=\\"photos/peaks.jpg\\" alt=\\"Mountains\\" width=\\"300\\">\\n\\u003cimg src=\\"photos/larch.jpg\\" alt=\\"Yellow trees\\" width=\\"300\\" loading=\\"lazy\\">");', solution: `<img src="photos/sea.jpg" alt="Sea" width="300">
<img src="photos/peaks.jpg" alt="Mountains" width="300">
<img src="photos/larch.jpg" alt="Yellow trees" width="300" loading="lazy">` } },
    { exercise: { task: { en: 'Write the rule that lets all images shrink with the screen without being stretched.', hi: 'Woh rule likho jisse saari images screen ke saath chhoti hon aur khinche nahi.' }, starter: `<style>

</style>
<img src="photos/beans.jpg" alt="Coffee beans" width="1200" height="915">`, test: 'return ck(["tidy","rule:img{max-width:100%; height:auto}"]);', solution: `<style>
  img { max-width: 100%; height: auto; }
</style>
<img src="photos/beans.jpg" alt="Coffee beans" width="1200" height="915">` } },
    { exercise: { task: { en: 'The photo looks squashed. Give it a box of 200 × 200 pixels that it fills without being stretched (`object-fit`).', hi: 'Photo pichki hui hai. Use 200 × 200 pixel ka box do jo bina khinche bhare (`object-fit`).' }, starter: `<style>
  img { width: 200px; height: 200px; }
</style>
<img src="photos/workspace.jpg" alt="Desk with a laptop">`, test: 'return same("\\u003cstyle>\\n  img { width: 200px; height: 200px; object-fit: cover; }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/workspace.jpg\\" alt=\\"Desk with a laptop\\">");', solution: `<style>
  img { width: 200px; height: 200px; object-fit: cover; }
</style>
<img src="photos/workspace.jpg" alt="Desk with a laptop">` } },
    { exercise: { task: { en: 'Show the animation `pics/ball.gif` with the alternative text `Bouncing ball` and the width `160`.', hi: 'Animation `pics/ball.gif` dikhao, alternative text `Bouncing ball`, width `160`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/ball.gif\\" alt=\\"Bouncing ball\\" width=\\"160\\">");', solution: '<img src="pics/ball.gif" alt="Bouncing ball" width="160">' } },
    { exercise: { task: { en: '`alt="image123.jpg"` helps nobody. The photo shows strawberries on a plate: write `Strawberries on a white plate`.', hi: '`alt="image123.jpg"` kisi kaam ka nahi. Photo mein plate par strawberries hain: `Strawberries on a white plate` likho.' }, starter: '<img src="photos/strawberry.jpg" alt="image123.jpg" width="350">', test: 'return same("\\u003cimg src=\\"photos/strawberry.jpg\\" alt=\\"Strawberries on a white plate\\" width=\\"350\\">");', solution: '<img src="photos/strawberry.jpg" alt="Strawberries on a white plate" width="350">' } },
    { exercise: { task: { en: 'Put text next to a picture: the image `pics/chai.svg` (alternative text `Glass of tea`, width `120`) gets `float: left` and 16 pixels of margin on the right. The paragraph after it is `Our tea is cooked for ten minutes.`', hi: 'Picture ke bagal mein text rakho: image `pics/chai.svg` (alternative text `Glass of tea`, width `120`) ko `float: left` aur right margin 16 pixel. Uske baad paragraph `Our tea is cooked for ten minutes.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/chai.svg\\" alt=\\"Glass of tea\\" width=\\"120\\" style=\\"float: left; margin-right: 16px\\">\\n\\u003cp>Our tea is cooked for ten minutes.\\u003c/p>");', solution: `<img src="pics/chai.svg" alt="Glass of tea" width="120" style="float: left; margin-right: 16px">
<p>Our tea is cooked for ten minutes.</p>` } },
    { exercise: { task: { en: 'Build a gallery: three photos of your choice from `photos/`, all with a useful `alt` and `width="180"`.', hi: 'Gallery banao: `photos/` se apni pasand ki teen photos, sab kaam ke `alt` aur `width="180"` ke saath.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["img[src^=\\"photos/\\"]*3",["js:[...doc.querySelectorAll('img')].every((i) => i.alt.trim().length >= 4 && !/\\\\.(jpg|png)$/i.test(i.alt) && i.getAttribute('width') === '180')","Every image needs a useful alt text and width=\\"180\\".","Har image ko kaam ka alt text aur width=\\"180\\" chahiye."],["js:new Set([...doc.querySelectorAll('img')].map((i) => i.src)).size === 3","Take three different photos.","Teen alag photos lo."]]);`, solution: `<img src="photos/villa.jpg" alt="White villa with a pool in the evening" width="180">
<img src="photos/room.jpg" alt="Hotel room with a view of the sea" width="180">
<img src="photos/cup.jpg" alt="Green cup of tea" width="180">` } },
  ],
};
