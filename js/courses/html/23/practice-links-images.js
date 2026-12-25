export default {
  id: 'practice-links-images',
  title: { en: 'Practice: links and images', hi: 'Practice: links aur images' },
  blocks: [
    { en: `Before you start, a solved task: "Show the photo \`photos/desk.jpg\` (\`Tidy desk\`, width 300) as a link to \`work.html\`."

1. The link is outside, because the picture is what you click: \`<a href="work.html"> … </a>\`.
2. The picture stands where the link text normally stands.
3. \`alt\` now also describes the link, so it should tell where it leads.`, hi: `Shuru se pehle ek solve kiya task: "Photo \`photos/desk.jpg\` (\`Tidy desk\`, width 300) ko \`work.html\` ka link banao."

1. Link bahar, kyunki picture par click hota hai: \`<a href="work.html"> … </a>\`.
2. Picture wahan jahan link text hota hai.
3. \`alt\` ab link ko bhi batata hai, isliye bataye kahan le jaata hai.` },
    { title: { en: 'The solved task', hi: 'Solve kiya task' }, code: '<a href="work.html"><img src="photos/desk.jpg" alt="Tidy desk" width="300"></a>' },
    { h: { en: 'Links', hi: 'Links' } },
    { exercise: { task: { en: 'Link `About us` to `about.html`.', hi: '`About us` ko `about.html` se link karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"about.html\\">About us\\u003c/a>");', solution: '<a href="about.html">About us</a>' } },
    { exercise: { task: { en: 'Link `Indian Railways page` to `https://example.com/railway` in a new tab with `noopener`.', hi: '`Indian Railways page` ko `https://example.com/railway` se naye tab mein `noopener` ke saath link karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"https://example.com/railway\\" target=\\"_blank\\" rel=\\"noopener\\">Indian Railways page\\u003c/a>");', solution: '<a href="https://example.com/railway" target="_blank" rel="noopener">Indian Railways page</a>' } },
    { exercise: { task: { en: 'Write a phone link `Police 112`.', hi: 'Phone link `Police 112` likho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"tel:112\\">Police 112\\u003c/a>");', solution: '<a href="tel:112">Police 112</a>' } },
    { exercise: { task: { en: 'Write a mail link `Send feedback` to `team@example.com` with the subject `Feedback`.', hi: '`team@example.com` ka mail link `Send feedback`, subject `Feedback`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"mailto:team@example.com?subject=Feedback\\">Send feedback\\u003c/a>");', solution: '<a href="mailto:team@example.com?subject=Feedback">Send feedback</a>' } },
    { exercise: { task: { en: 'Write an SMS link `Send us a message` to the number `+919800000000` (address `sms:`).', hi: 'Number `+919800000000` ka SMS link `Send us a message` (address `sms:`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"sms:+919800000000\\">Send us a message\\u003c/a>");', solution: '<a href="sms:+919800000000">Send us a message</a>' } },
    { exercise: { task: { en: 'Link `Jump to the map` to the id `map` on this page.', hi: '`Jump to the map` ko isi page ki id `map` se link karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"#map\\">Jump to the map\\u003c/a>");', solution: '<a href="#map">Jump to the map</a>' } },
    { exercise: { task: { en: 'You are in `pages/team.html`. Link `Start` to `index.html` in the folder above.', hi: 'Tum `pages/team.html` mein ho. Upar wale folder ki `index.html` ka link `Start`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"../index.html\\">Start\\u003c/a>");', solution: '<a href="../index.html">Start</a>' } },
    { exercise: { task: { en: 'You are in `index.html`. Link `First chapter` to `chapter1.html` in the folder `book`.', hi: 'Tum `index.html` mein ho. `book` folder ki `chapter1.html` ka link `First chapter`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"book/chapter1.html\\">First chapter\\u003c/a>");', solution: '<a href="book/chapter1.html">First chapter</a>' } },
    { exercise: { task: { en: 'You are in `book/chapter1.html`. Link `Second chapter` to `chapter2.html` in the same folder.', hi: 'Tum `book/chapter1.html` mein ho. Isi folder ki `chapter2.html` ka link `Second chapter`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"chapter2.html\\">Second chapter\\u003c/a>");', solution: '<a href="chapter2.html">Second chapter</a>' } },
    { exercise: { task: { en: 'Offer `docs/form.pdf` for download with the text `Download the form (PDF, 200 KB)`; the file keeps its name.', hi: '`docs/form.pdf` download ke liye do, text `Download the form (PDF, 200 KB)`; file ka naam wahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"docs/form.pdf\\" download>Download the form (PDF, 200 KB)\\u003c/a>");', solution: '<a href="docs/form.pdf" download>Download the form (PDF, 200 KB)</a>' } },
    { exercise: { task: { en: 'Write a list of links to three chapters of this page: `Origin` (`#origin`), `Food` (`#food`), `Music` (`#music`) as a bullet list inside a `nav`.', hi: 'Page ke teen chapters ke links: `Origin` (`#origin`), `Food` (`#food`), `Music` (`#music`), `nav` ke andar bullet list.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cnav>\\n  \\u003cul>\\n    \\u003cli>\\u003ca href=\\"#origin\\">Origin\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#food\\">Food\\u003c/a>\\u003c/li>\\n    \\u003cli>\\u003ca href=\\"#music\\">Music\\u003c/a>\\u003c/li>\\n  \\u003c/ul>\\n\\u003c/nav>");', solution: `<nav>
  <ul>
    <li><a href="#origin">Origin</a></li>
    <li><a href="#food">Food</a></li>
    <li><a href="#music">Music</a></li>
  </ul>
</nav>` } },
    { exercise: { task: { en: 'Link to a certain place on another page: `Refund rules` leads to the part `refund` of `terms.html`.', hi: 'Doosre page ki khaas jagah: `Refund rules` `terms.html` ke `refund` hisse par.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"terms.html#refund\\">Refund rules\\u003c/a>");', solution: '<a href="terms.html#refund">Refund rules</a>' } },
    { exercise: { task: { en: 'Write breadcrumbs: a `nav` with the `aria-label` `You are here`, two links `Home` (`/`) and `Books` (`/books`), then the text `Poems`, separated by ` › `.', hi: 'Breadcrumbs: `aria-label` `You are here` wala `nav`, links `Home` (`/`) aur `Books` (`/books`), phir text `Poems`, beech mein ` › `.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cnav aria-label=\\"You are here\\">\\u003ca href=\\"/\\">Home\\u003c/a> › \\u003ca href=\\"/books\\">Books\\u003c/a> › Poems\\u003c/nav>");', solution: '<nav aria-label="You are here"><a href="/">Home</a> › <a href="/books">Books</a> › Poems</nav>' } },
    { exercise: { task: { en: 'Three links to other sizes of one page: `1`, `2`, `3` with the query `page` = 1, 2, 3 on `news.html`. Page 2 is the current one.', hi: 'Ek page ke teen links: `1`, `2`, `3`, `news.html` par query `page` = 1, 2, 3. Page 2 abhi wala.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"news.html?page=1\\">1\\u003c/a>\\n\\u003ca href=\\"news.html?page=2\\" aria-current=\\"page\\">2\\u003c/a>\\n\\u003ca href=\\"news.html?page=3\\">3\\u003c/a>");', solution: `<a href="news.html?page=1">1</a>
<a href="news.html?page=2" aria-current="page">2</a>
<a href="news.html?page=3">3</a>` } },
    { h: { en: 'Images', hi: 'Images' } },
    { exercise: { task: { en: 'Show `photos/blueberry.jpg` with the text `Bowl of blueberries` and the width 280.', hi: '`photos/blueberry.jpg` dikhao, text `Bowl of blueberries`, width 280.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"photos/blueberry.jpg\\" alt=\\"Bowl of blueberries\\" width=\\"280\\">");', solution: '<img src="photos/blueberry.jpg" alt="Bowl of blueberries" width="280">' } },
    { exercise: { task: { en: 'Show the decoration `pics/pattern.svg` 60 pixels wide so that screen readers skip it.', hi: 'Sajawat `pics/pattern.svg` 60 pixel chaudi dikhao, screen reader chhode.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/pattern.svg\\" alt=\\"\\" width=\\"60\\">");', solution: '<img src="pics/pattern.svg" alt="" width="60">' } },
    { exercise: { task: { en: 'Show `photos/tools.jpg` (`Old tools on a board`) lazily, 650 × 350.', hi: '`photos/tools.jpg` (`Old tools on a board`) lazy, 650 × 350.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"photos/tools.jpg\\" alt=\\"Old tools on a board\\" width=\\"650\\" height=\\"350\\" loading=\\"lazy\\">");', solution: '<img src="photos/tools.jpg" alt="Old tools on a board" width="650" height="350" loading="lazy">' } },
    { exercise: { task: { en: 'Write a figure: `photos/pencils.jpg` (`Two pencils on yellow paper`, width 320) with the caption `Sharp and ready`.', hi: 'Figure: `photos/pencils.jpg` (`Two pencils on yellow paper`, width 320), caption `Sharp and ready`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\n  \\u003cimg src=\\"photos/pencils.jpg\\" alt=\\"Two pencils on yellow paper\\" width=\\"320\\">\\n  \\u003cfigcaption>Sharp and ready\\u003c/figcaption>\\n\\u003c/figure>");', solution: `<figure>
  <img src="photos/pencils.jpg" alt="Two pencils on yellow paper" width="320">
  <figcaption>Sharp and ready</figcaption>
</figure>` } },
    { exercise: { task: { en: 'Make the avatar `pics/asha.svg` (`Asha`) round: 90 × 90 as attributes, `border-radius: 50%` as style.', hi: 'Avatar `pics/asha.svg` (`Asha`) gol karo: attributes 90 × 90, style `border-radius: 50%`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/asha.svg\\" alt=\\"Asha\\" width=\\"90\\" height=\\"90\\" style=\\"border-radius: 50%\\">");', solution: '<img src="pics/asha.svg" alt="Asha" width="90" height="90" style="border-radius: 50%">' } },
    { exercise: { task: { en: 'Link the small picture `pics/mountain.svg` (`Show the mountain in full size`, width 100) to the big one `photos/peaks.jpg`.', hi: 'Chhoti picture `pics/mountain.svg` (`Show the mountain in full size`, width 100) ko badi `photos/peaks.jpg` se link karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"photos/peaks.jpg\\">\\u003cimg src=\\"pics/mountain.svg\\" alt=\\"Show the mountain in full size\\" width=\\"100\\">\\u003c/a>");', solution: '<a href="photos/peaks.jpg"><img src="pics/mountain.svg" alt="Show the mountain in full size" width="100"></a>' } },
    { exercise: { task: { en: 'A `picture`: from 800 pixels on `photos/sea.jpg`, otherwise `pics/beach.svg` with the text `By the sea`.', hi: '`picture`: 800 pixel se `photos/sea.jpg`, warna `pics/beach.svg`, text `By the sea`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpicture>\\n  \\u003csource media=\\"(min-width: 800px)\\" srcset=\\"photos/sea.jpg\\">\\n  \\u003cimg src=\\"pics/beach.svg\\" alt=\\"By the sea\\">\\n\\u003c/picture>");', solution: `<picture>
  <source media="(min-width: 800px)" srcset="photos/sea.jpg">
  <img src="pics/beach.svg" alt="By the sea">
</picture>` } },
    { exercise: { task: { en: 'Two formats: WebP `pics/beach.webp` for those who can, otherwise `pics/beach.jpg` (`Sunny beach`, width 400, height 300).', hi: 'Do formats: jo samjhe unhe WebP `pics/beach.webp`, warna `pics/beach.jpg` (`Sunny beach`, width 400, height 300).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpicture>\\n  \\u003csource type=\\"image/webp\\" srcset=\\"pics/beach.webp\\">\\n  \\u003cimg src=\\"pics/beach.jpg\\" alt=\\"Sunny beach\\" width=\\"400\\" height=\\"300\\">\\n\\u003c/picture>");', solution: `<picture>
  <source type="image/webp" srcset="pics/beach.webp">
  <img src="pics/beach.jpg" alt="Sunny beach" width="400" height="300">
</picture>` } },
    { exercise: { task: { en: 'Give this image a second file for sharp screens: `pics/hill-1200.jpg` as `2x`.', hi: 'Saaf screens ke liye doosri file do: `pics/hill-1200.jpg` `2x`.' }, starter: '<img src="pics/hill-800.jpg" alt="Hills in spring" width="600">', test: 'return same("\\u003cimg src=\\"pics/hill-800.jpg\\" srcset=\\"pics/hill-1200.jpg 2x\\" alt=\\"Hills in spring\\" width=\\"600\\">");', solution: '<img src="pics/hill-800.jpg" srcset="pics/hill-1200.jpg 2x" alt="Hills in spring" width="600">' } },
    { exercise: { task: { en: 'Rule for a banner: `.banner` is 100% wide, 180 pixels high, and the picture is cut, not squashed.', hi: 'Banner ka rule: `.banner` 100% chauda, 180 pixel lamba, picture kate, pichke nahi.' }, starter: `<style>

</style>
<img class="banner" src="photos/desk.jpg" alt="White desk with a notebook">`, test: 'return same("\\u003cstyle>\\n  .banner { width: 100%; height: 180px; object-fit: cover; }\\n\\u003c/style>\\n\\u003cimg class=\\"banner\\" src=\\"photos/desk.jpg\\" alt=\\"White desk with a notebook\\">");', solution: `<style>
  .banner { width: 100%; height: 180px; object-fit: cover; }
</style>
<img class="banner" src="photos/desk.jpg" alt="White desk with a notebook">` } },
    { exercise: { task: { en: 'Show the top of the picture instead of the middle: `object-position: top`.', hi: 'Beech ki jagah picture ka upar dikhao: `object-position: top`.' }, starter: `<style>
  img { width: 300px; height: 120px; object-fit: cover; }
</style>
<img src="photos/peaks.jpg" alt="Mountain tops">`, test: 'return same("\\u003cstyle>\\n  img { width: 300px; height: 120px; object-fit: cover; object-position: top; }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/peaks.jpg\\" alt=\\"Mountain tops\\">");', solution: `<style>
  img { width: 300px; height: 120px; object-fit: cover; object-position: top; }
</style>
<img src="photos/peaks.jpg" alt="Mountain tops">` } },
    { exercise: { task: { en: 'Make the photo black and white, and colourful on hover: `filter: grayscale(1)`, on hover `grayscale(0)`.', hi: 'Photo kaali-safed karo, hover par rangeen: `filter: grayscale(1)`, hover par `grayscale(0)`.' }, starter: `<style>

</style>
<img src="photos/larch.jpg" alt="Autumn trees" width="300">`, test: 'return same("\\u003cstyle>\\n  img { filter: grayscale(1); }\\n  img:hover { filter: grayscale(0); }\\n\\u003c/style>\\n\\u003cimg src=\\"photos/larch.jpg\\" alt=\\"Autumn trees\\" width=\\"300\\">");', solution: `<style>
  img { filter: grayscale(1); }
  img:hover { filter: grayscale(0); }
</style>
<img src="photos/larch.jpg" alt="Autumn trees" width="300">` } },
    { exercise: { task: { en: 'An image map for `pics/rooms.svg` (`Plan of a flat`, 400 × 240) called `flat`: the hall from (10, 140) to (260, 230), link `#hall`, text `Hall`.', hi: '`pics/rooms.svg` (`Plan of a flat`, 400 × 240) ka image map `flat`: hall (10, 140) se (260, 230), link `#hall`, text `Hall`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/rooms.svg\\" alt=\\"Plan of a flat\\" width=\\"400\\" height=\\"240\\" usemap=\\"#flat\\">\\n\\u003cmap name=\\"flat\\">\\n  \\u003carea shape=\\"rect\\" coords=\\"10,140,260,230\\" href=\\"#hall\\" alt=\\"Hall\\">\\n\\u003c/map>");', solution: `<img src="pics/rooms.svg" alt="Plan of a flat" width="400" height="240" usemap="#flat">
<map name="flat">
  <area shape="rect" coords="10,140,260,230" href="#hall" alt="Hall">
</map>` } },
  ],
};
