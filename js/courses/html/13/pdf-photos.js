export default {
  id: 'pdf-photos',
  title: { en: 'Photo album, photo to PDF, comics', hi: 'Photo album, photo se PDF, comics' },
  blocks: [
    { en: '"Photo to PDF" is one of the most searched tools of all. You build it in twenty lines, and it is better than most apps: no advertising, no upload, the photos never leave the phone.', hi: '"Photo to PDF" sabse zyada search hone wale tools mein hai. Tum ise bees line mein banaoge, aur ye zyadatar apps se behtar hai: na ads, na upload, photos phone se bahar jaati hi nahi.' },
    { title: { en: 'Photo to PDF', hi: 'Photo se PDF' }, code: `<style>
  @page { size: A4; margin: 0; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .bar { padding: 16px; background: #eef3f8; }
  .page { height: 296.8mm; display: grid; place-items: center; break-after: page; }
  .page img { max-width: 190mm; max-height: 277mm; }
  @media screen { #pages { zoom: 0.3; } }
  @media print { .bar { display: none; } }
</style>
<div class="bar">
  <label>Choose photos <input type="file" id="files" accept="image/*" multiple></label>
  <button onclick="print()">Save as PDF</button>
</div>
<div id="pages"></div>
<script>
  files.onchange = () => {
    pages.innerHTML = '';
    for (const file of files.files) {
      const page = document.createElement('div');
      page.className = 'page';
      const img = new Image();
      img.src = URL.createObjectURL(file);
      page.append(img);
      pages.append(page);
    }
  };
</script>` },
    { how: { en: `1. \`multiple\` lets the visitor choose many photos at once. \`accept="image/*"\` opens the gallery on a phone.
2. \`files.files\`: the first \`files\` is the field (its id), the second the list of the chosen files.
3. \`URL.createObjectURL(file)\` makes an address that points to the file on this device. Nothing is uploaded.
4. Each photo gets a \`.page\` of A4 height with a break after it. \`max-width\` and \`max-height\` fit upright and sideways photos.
5. In print the bar with the buttons disappears.`, hi: `1. \`multiple\` se visitor ek saath kai photo chun sakta hai. \`accept="image/*"\` phone par gallery kholta hai.
2. \`files.files\`: pehla \`files\` field hai (uski id), doosra chuni hui files ki list.
3. \`URL.createObjectURL(file)\` isi device ki file ka address banata hai. Kuch upload nahi hota.
4. Har photo ko A4 height ka \`.page\` milta hai, uske baad break. \`max-width\` aur \`max-height\` khadi aur aadi dono photo ko fit karte hain.
5. Print mein button wali bar gayab.` } },
    { title: { en: 'A page of an album', hi: 'Album ka ek page' }, code: `<style>
  @page { size: A4 landscape; margin: 0; }
  body { margin: 0; }
  .album { position: relative; width: 297mm; height: 209.8mm; overflow: hidden; background: #2b2622; print-color-adjust: exact; }
  figure { position: absolute; margin: 0; padding: 4mm 4mm 14mm; background: white; box-shadow: 0 2mm 6mm rgb(0 0 0 / 50%); }
  figure img { display: block; width: 84mm; height: 64mm; object-fit: cover; }
  figcaption { position: absolute; bottom: 3mm; left: 0; right: 0; text-align: center; font: 14pt "Segoe Print", "Bradley Hand", cursive; }
  @media screen { .album { zoom: 0.3; } }
</style>
<div class="album">
  <figure style="left: 14mm; top: 16mm; transform: rotate(-5deg)"><img src="photos/sea.jpg" alt="The sea"><figcaption>Day one</figcaption></figure>
  <figure style="left: 108mm; top: 60mm; transform: rotate(3deg)"><img src="photos/cafe.jpg" alt="A cafe from above"><figcaption>Best filter coffee</figcaption></figure>
  <figure style="left: 192mm; top: 22mm; transform: rotate(6deg)"><img src="photos/hills.jpg" alt="Hills"><figcaption>Before sunrise</figcaption></figure>
</div>` },
    { how: { en: `1. The album page is \`position: relative\`, every photo is \`absolute\` and stands exactly where \`left\` and \`top\` say.
2. A small turn between -6 and 6 degrees makes it look like real photos on a table.
3. The wide lower edge of 14mm is the place for the handwriting.`, hi: `1. Album page \`position: relative\` hai, har photo \`absolute\`, bilkul wahan jahan \`left\` aur \`top\` kehte hain.
2. -6 se 6 degree ka halka tedhapan mez par rakhi asli photos jaisa lagta hai.
3. Neeche ka 14mm chauda kinaara likhai ki jagah hai.` } },
    { exercise: { task: { en: '**One photo per page.** `.page` is 296.8mm high, a grid with `place-items: center`, and starts a new page after itself, but not the last one (`.page:last-child` with `break-after: auto`). Images are at most 190mm wide and 277mm high.', hi: '**Har page par ek photo.** `.page` 296.8mm lamba, grid, `place-items: center`, apne baad naya page, par aakhri nahi (`.page:last-child`, `break-after: auto`). Images zyada se zyada 190mm chaudi, 277mm lambi.' }, starter: `<div class="page"><img src="photos/sea.jpg" alt="The sea"></div>
<div class="page"><img src="photos/cat.jpg" alt="A cat"></div>`, test: 'return same("\\u003cstyle>\\n  .page { height: 296.8mm; display: grid; place-items: center; break-after: page; }\\n  .page:last-child { break-after: auto; }\\n  img { max-width: 190mm; max-height: 277mm; }\\n\\u003c/style>\\n\\u003cdiv class=\\"page\\">\\u003cimg src=\\"photos/sea.jpg\\" alt=\\"The sea\\">\\u003c/div>\\n\\u003cdiv class=\\"page\\">\\u003cimg src=\\"photos/cat.jpg\\" alt=\\"A cat\\">\\u003c/div>");', solution: `<style>
  .page { height: 296.8mm; display: grid; place-items: center; break-after: page; }
  .page:last-child { break-after: auto; }
  img { max-width: 190mm; max-height: 277mm; }
</style>
<div class="page"><img src="photos/sea.jpg" alt="The sea"></div>
<div class="page"><img src="photos/cat.jpg" alt="A cat"></div>` } },
    { exercise: { task: { en: '**Passport photos.** Eight equal photos on one sheet: `.sheet` is a grid with columns of 35mm (`repeat(4, 35mm)`), gap 5mm. The images are 35 × 45mm, `cover`, with a thin border `0.2mm solid #999` for the scissors. The script makes eight copies of `pics/asha.svg` (`alt=""`).', hi: '**Passport photos.** Ek sheet par aath barabar photo: `.sheet` grid, 35mm ke columns (`repeat(4, 35mm)`), gap 5mm. Images 35 × 45mm, `cover`, kainchi ke liye patla border `0.2mm solid #999`. Script `pics/asha.svg` (`alt=""`) ki aath copy banaye.' }, starter: `<div class="sheet" id="sheet"></div>
<script>

</script>`, test: `return css("\\u003cstyle>\\n  .sheet { display: grid; grid-template-columns: repeat(4, 35mm); gap: 5mm; }\\n  .sheet img { width: 35mm; height: 45mm; object-fit: cover; border: 0.2mm solid #999; }\\n\\u003c/style>\\n\\u003cdiv class=\\"sheet\\" id=\\"sheet\\">\\u003c/div>\\n\\u003cscript>\\n  sheet.innerHTML = '\\u003cimg src=\\"pics/asha.svg\\" alt=\\"\\">'.repeat(8);\\n\\u003c/script>") && ck([["js:$$('#sheet img').length === 8 && $$('#sheet img').every((i) => /pics\\\\/asha\\\\.svg$/.test(i.src))","There should be 8 copies of pics/asha.svg.","pics/asha.svg ki 8 copy ho."]]);`, solution: `<style>
  .sheet { display: grid; grid-template-columns: repeat(4, 35mm); gap: 5mm; }
  .sheet img { width: 35mm; height: 45mm; object-fit: cover; border: 0.2mm solid #999; }
</style>
<div class="sheet" id="sheet"></div>
<script>
  sheet.innerHTML = '<img src="pics/asha.svg" alt="">'.repeat(8);
</script>` } },
    { exercise: { task: { en: '**Contact sheet.** All photos small on one page with their names: for every name in `names` put a `figure` with the image `photos/NAME.jpg` (`alt=""`) and the name as `figcaption` into `#c`.', hi: '**Contact sheet.** Saari photo chhoti, ek page par, naam ke saath: `names` ke har naam ke liye `#c` mein `figure`: image `photos/NAAM.jpg` (`alt=""`) aur `figcaption` mein naam.' }, starter: `<div id="c"></div>
<script>
  const names = ['sea', 'cat', 'moon'];

</script>`, test: `return ck([["js:$$('#c figure').map((f) => f.querySelector('figcaption')?.textContent.trim() + ':' + f.querySelector('img')?.getAttribute('src')).join() === 'sea:photos/sea.jpg,cat:photos/cat.jpg,moon:photos/moon.jpg'","Three figures: sea, cat and moon, each with its photo.","Teen figure: sea, cat, moon, har ek apni photo ke saath."]]);`, solution: `<div id="c"></div>
<script>
  const names = ['sea', 'cat', 'moon'];
  c.innerHTML = names.map((n) => \`<figure><img src="photos/\${n}.jpg" alt=""><figcaption>\${n}</figcaption></figure>\`).join('');
</script>` } },
    { exercise: { task: { en: '**Comic.** A strip of three panels: `.strip` is a grid with the columns `2fr 1fr 1fr`, gap 3mm. Each `.panel` has a border `0.8mm solid black`, is 70mm high and `position: relative`. The speech bubble `.say` is `absolute`, 4mm from the top and left, has a white background, padding 3mm, corners 6mm and a border `0.5mm solid black`.', hi: '**Comic.** Teen panel ki patti: `.strip` grid, columns `2fr 1fr 1fr`, gap 3mm. Har `.panel` border `0.8mm solid black`, 70mm lamba, `position: relative`. Bolne ka bubble `.say` `absolute`, upar aur left 4mm, background `white`, padding 3mm, kone 6mm, border `0.5mm solid black`.' }, starter: `<div class="strip">
  <div class="panel"><p class="say">Is it raining?</p></div>
  <div class="panel"><p class="say">No.</p></div>
  <div class="panel"><p class="say">Oh.</p></div>
</div>`, test: 'return same("\\u003cstyle>\\n  .strip { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 3mm; }\\n  .panel { position: relative; height: 70mm; border: 0.8mm solid black; }\\n  .say { position: absolute; top: 4mm; left: 4mm; background: white; padding: 3mm; border-radius: 6mm; border: 0.5mm solid black; }\\n\\u003c/style>\\n\\u003cdiv class=\\"strip\\">\\n  \\u003cdiv class=\\"panel\\">\\u003cp class=\\"say\\">Is it raining?\\u003c/p>\\u003c/div>\\n  \\u003cdiv class=\\"panel\\">\\u003cp class=\\"say\\">No.\\u003c/p>\\u003c/div>\\n  \\u003cdiv class=\\"panel\\">\\u003cp class=\\"say\\">Oh.\\u003c/p>\\u003c/div>\\n\\u003c/div>");', solution: `<style>
  .strip { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 3mm; }
  .panel { position: relative; height: 70mm; border: 0.8mm solid black; }
  .say { position: absolute; top: 4mm; left: 4mm; background: white; padding: 3mm; border-radius: 6mm; border: 0.5mm solid black; }
</style>
<div class="strip">
  <div class="panel"><p class="say">Is it raining?</p></div>
  <div class="panel"><p class="say">No.</p></div>
  <div class="panel"><p class="say">Oh.</p></div>
</div>` } },
    { exercise: { task: { en: '**Drop photos.** Files can also be dropped on the page. Finish the two events on `#zone`: `dragover` must allow the drop, `drop` stops the browser from opening the file and calls `add(file)` for every file in `event.dataTransfer.files`.', hi: '**Photo girao.** Files page par gira bhi sakte ho. `#zone` ke do events poore karo: `dragover` drop ki ijaazat de, `drop` browser ko file kholne se roke aur `event.dataTransfer.files` ki har file ke liye `add(file)` chalaye.' }, starter: `<div id="zone" style="padding: 50px; border: 3px dashed #7aa">Drop photos here</div>
<ul id="names"></ul>
<script>
  function add(file) {
    const li = document.createElement('li');
    li.textContent = file.name;
    names.append(li);
  }

</script>`, test: `return ck([["js:(() => { const e = new DragEvent('dragover', { bubbles: true, cancelable: true }); $('#zone').dispatchEvent(e); return e.defaultPrevented; })()","dragover must call preventDefault().","dragover mein preventDefault() chalao."],["js:(() => { const d = new DataTransfer(); d.items.add(new File(['x'], 'one.jpg')); d.items.add(new File(['y'], 'two.jpg')); const e = new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: d }); $('#zone').dispatchEvent(e); return e.defaultPrevented && $$('#names li').map((x) => x.textContent).join() === 'one.jpg,two.jpg'; })()","After dropping two files both names should be in the list.","Do files girane par dono naam list mein ho."]]);`, solution: `<div id="zone" style="padding: 50px; border: 3px dashed #7aa">Drop photos here</div>
<ul id="names"></ul>
<script>
  function add(file) {
    const li = document.createElement('li');
    li.textContent = file.name;
    names.append(li);
  }
  zone.ondragover = (event) => event.preventDefault();
  zone.ondrop = (event) => {
    event.preventDefault();
    for (const file of event.dataTransfer.files) add(file);
  };
</script>` } },
  ],
};
