export default {
  id: 'rare-attributes',
  title: { en: 'Rare attributes and microdata', hi: 'Kam dikhne wale attributes aur microdata' },
  blocks: [
    { en: `You know the attributes of every day. Here are the rare ones, so that nothing in someone else's code surprises you.

| Attribute | On | Does |
|---|---|---|
| \`accept-charset\` | \`form\` | character set of the sent text, today always \`utf-8\` |
| \`capture\` | file field | opens the camera on a phone: \`user\` front, \`environment\` back |
| \`dirname\` | text field | also sends the writing direction (\`ltr\` or \`rtl\`) |
| \`formenctype\` | send button | changes the \`enctype\` of the form for this button |
| \`ismap\` | \`img\` in a link | sends the clicked place to the server |
| \`imagesrcset\`, \`imagesizes\` | \`link\` for preloading | \`srcset\` and \`sizes\` for a picture that is loaded early |
| \`nomodule\` | \`script\` | runs only in very old browsers without modules |
| \`nonce\` | \`script\`, \`style\` | secret number that allows this one script (security rules) |
| \`ping\` | \`a\` | tells another address that the link was clicked |
| \`controlslist\` | \`audio\`, \`video\` | hides single buttons: \`nodownload\`, \`nofullscreen\` |
| \`disablepictureinpicture\` | \`video\` | no small floating window |
| \`autocorrect\`, \`writingsuggestions\` | text fields | \`off\` / \`false\`: the keyboard corrects or suggests nothing |
| \`commandfor\`, \`command\` | \`button\` | opens a dialog or popover without a script (newest browsers) |
| \`part\`, \`exportparts\` | in web components | lets the page style a part inside |`, hi: `Roz ke attributes tum jaante ho. Ye kam dikhne wale hain, taaki kisi aur ke code mein kuch ajeeb na lage.

| Attribute | Kis par | Kaam |
|---|---|---|
| \`accept-charset\` | \`form\` | bheje text ka character set, aaj hamesha \`utf-8\` |
| \`capture\` | file field | phone par camera kholta hai: \`user\` aage wala, \`environment\` peeche wala |
| \`dirname\` | text field | likhne ki disha bhi bhejta hai (\`ltr\` ya \`rtl\`) |
| \`formenctype\` | send button | is button ke liye form ka \`enctype\` badalta hai |
| \`ismap\` | link ke andar \`img\` | click ki jagah server ko bhejta hai |
| \`imagesrcset\`, \`imagesizes\` | preload wala \`link\` | pehle load hone wali picture ke \`srcset\` aur \`sizes\` |
| \`nomodule\` | \`script\` | sirf bahut purane browsers mein chalta hai |
| \`nonce\` | \`script\`, \`style\` | secret number jo isi script ko ijaazat deta hai (security) |
| \`ping\` | \`a\` | doosre address ko batata hai ki link par click hua |
| \`controlslist\` | \`audio\`, \`video\` | ek-ek button chhupata hai: \`nodownload\`, \`nofullscreen\` |
| \`disablepictureinpicture\` | \`video\` | chhoti tairti window nahi |
| \`autocorrect\`, \`writingsuggestions\` | text fields | \`off\` / \`false\`: keyboard kuch theek ya suggest nahi karta |
| \`commandfor\`, \`command\` | \`button\` | bina script dialog ya popover kholta hai (sabse naye browsers) |
| \`part\`, \`exportparts\` | web components mein | page andar ke hisse ko style kar sakta hai |` },
    { title: { en: 'A dialog without JavaScript', hi: 'Bina JavaScript ka dialog' }, code: `<button commandfor="rules" command="show-modal">House rules</button>
<dialog id="rules">
  <p>No shoes. No loud music after ten.</p>
  <button commandfor="rules" command="close">Understood</button>
</dialog>` },
    { how: { en: `1. \`commandfor\` holds the id of the element, \`command\` says what should happen to it.
2. \`show-modal\` opens the dialog and darkens the page behind it, \`close\` closes it again.
3. Older browsers ignore both. For them you still need the small script from the chapter about dialogs.`, hi: `1. \`commandfor\` mein element ki id, \`command\` batata hai uske saath kya ho.
2. \`show-modal\` dialog kholta hai aur peeche ka page gehra karta hai, \`close\` band karta hai.
3. Purane browsers dono ko nahi samajhte. Unke liye dialog wale chapter ki chhoti script chahiye.` } },
    { h: { en: 'Microdata: labels for machines', hi: 'Microdata: machines ke liye label' } },
    { en: `Search engines read pages, but they do not know that \`4.6\` is a rating. **Microdata** says it in the HTML itself:

- \`itemscope\`: here starts a thing.
- \`itemtype\`: which kind of thing, as an address from schema.org, for example \`https://schema.org/Book\`.
- \`itemprop\`: this text is its name, price, author …

You already know the second way, JSON-LD in a script. Most sites use JSON-LD today, but you will meet microdata in older shops.`, hi: `Search engine page padhta hai, par use pata nahi ki \`4.6\` rating hai. **Microdata** ye HTML mein hi bata deta hai:

- \`itemscope\`: yahan ek cheez shuru hoti hai.
- \`itemtype\`: kis tarah ki cheez, schema.org ka address, jaise \`https://schema.org/Book\`.
- \`itemprop\`: ye text uska naam, daam, lekhak hai …

Doosra tarika tum jaante ho: script mein JSON-LD. Aaj zyadatar sites JSON-LD leti hain, par purani shops mein microdata milega.` },
    { title: { en: 'A book with microdata', hi: 'Microdata wali kitaab' }, code: `<article itemscope itemtype="https://schema.org/Book">
  <h2 itemprop="name">The Paper Boat</h2>
  <p>By <span itemprop="author">Leela Nair</span></p>
  <p><span itemprop="numberOfPages">212</span> pages</p>
</article>` },
    { how: { en: `1. The \`article\` is the thing: a book.
2. Every \`itemprop\` gives one fact about it. The visitor sees no difference.
3. The names (\`name\`, \`author\`, \`numberOfPages\`) are fixed. The list stands on schema.org.`, hi: `1. \`article\` wo cheez hai: ek kitaab.
2. Har \`itemprop\` uske baare mein ek baat batata hai. Visitor ko koi farak nahi dikhta.
3. Naam (\`name\`, \`author\`, \`numberOfPages\`) tay hain. List schema.org par hai.` } },
    { quiz: [{ q: { en: '? What does `capture="environment"` do on a phone?', hi: 'Phone par `capture="environment"` kya karta hai?' }, options: [{ en: 'Reads the room temperature', hi: 'Kamre ka temperature leta hai' }, { en: 'Opens the camera on the back', hi: 'Peeche ka camera kholta hai' }, { en: 'Records the screen', hi: 'Screen record karta hai' }, { en: 'Uploads all photos', hi: 'Saari photos upload karta hai' }], answer: 1, why: { en: '`user` would open the front camera.', hi: '`user` aage wala camera kholta.' } }, { q: { en: '? Which attribute starts a microdata item?', hi: 'Microdata item kis attribute se shuru hota hai?' }, options: ['`itemprop`', '`itemtype`', '`itemscope`', '`itemid`'], answer: 2, why: { en: '`itemtype` then says which kind it is.', hi: 'Phir `itemtype` batata hai kis tarah ka.' } }, { q: { en: '? Which browsers run `<script nomodule>`?', hi: '`<script nomodule>` kaunse browsers chalate hain?' }, options: [{ en: 'All', hi: 'Saare' }, { en: 'Only very old ones', hi: 'Sirf bahut purane' }, { en: 'Only phones', hi: 'Sirf phone' }, { en: 'None', hi: 'Koi nahi' }], answer: 1, why: { en: 'All others know modules and skip it.', hi: 'Baaki sab modules jaante hain aur ise chhod dete hain.' } }] },
    { exercise: { task: { en: 'A bill as a photo: a file field `bill` that takes only pictures (`image/*`) and opens the back camera on a phone. Label text: `Photo of the bill`, field inside the label.', hi: 'Bill ki photo: file field `bill`, sirf pictures (`image/*`), phone par peeche ka camera khule. Label text: `Photo of the bill`, field label ke andar.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Photo of the bill \\u003cinput type=\\"file\\" name=\\"bill\\" accept=\\"image/*\\" capture=\\"environment\\">\\u003c/label>");', solution: '<label>Photo of the bill <input type="file" name="bill" accept="image/*" capture="environment"></label>' } },
    { exercise: { task: { en: 'A selfie for the ID card: the same with the name `selfie`, the front camera and the label `Your photo`.', hi: 'ID card ke liye selfie: naam `selfie`, aage wala camera, label `Your photo`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Your photo \\u003cinput type=\\"file\\" name=\\"selfie\\" accept=\\"image/*\\" capture=\\"user\\">\\u003c/label>");', solution: '<label>Your photo <input type="file" name="selfie" accept="image/*" capture="user"></label>' } },
    { exercise: { task: { en: 'An image button for old maps: a link to `where` around the picture `pics/rooms.svg` (`Plan of the house`), and the clicked place is sent along.', hi: 'Purane maps ke liye: `where` ka link, andar picture `pics/rooms.svg` (`Plan of the house`), aur click ki jagah saath jaaye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"where\\">\\u003cimg src=\\"pics/rooms.svg\\" alt=\\"Plan of the house\\" ismap>\\u003c/a>");', solution: '<a href="where"><img src="pics/rooms.svg" alt="Plan of the house" ismap></a>' } },
    { exercise: { task: { en: 'A video `media/walk.mp4` with controls, but without a download button and without the small floating window.', hi: 'Video `media/walk.mp4` controls ke saath, par download button aur chhoti tairti window ke bina.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo src=\\"media/walk.mp4\\" controls controlslist=\\"nodownload\\" disablepictureinpicture>\\u003c/video>");', solution: '<video src="media/walk.mp4" controls controlslist="nodownload" disablepictureinpicture></video>' } },
    { exercise: { task: { en: 'A field for a code: name `coupon`, `aria-label` `Coupon`, no corrections (`autocorrect`), no suggestions (`writingsuggestions`), no spelling check.', hi: 'Code wali field: naam `coupon`, `aria-label` `Coupon`, correction nahi (`autocorrect`), suggestion nahi (`writingsuggestions`), spelling check nahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cinput name=\\"coupon\\" aria-label=\\"Coupon\\" autocorrect=\\"off\\" writingsuggestions=\\"false\\" spellcheck=\\"false\\">");', solution: '<input name="coupon" aria-label="Coupon" autocorrect="off" writingsuggestions="false" spellcheck="false">' } },
    { exercise: { task: { en: 'Two scripts: `new.js` as a module and `old.js` only for very old browsers.', hi: 'Do scripts: `new.js` module ki tarah, `old.js` sirf bahut purane browsers ke liye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cscript type=\\"module\\" src=\\"new.js\\">\\u003c/script>\\n\\u003cscript nomodule src=\\"old.js\\">\\u003c/script>");', solution: `<script type="module" src="new.js"></script>
<script nomodule src="old.js"></script>` } },
    { exercise: { task: { en: 'Preload the big photo of a phone page: `rel` `preload`, `as` `image`, the set `photos/sea.jpg 1200w` in `imagesrcset`, `100vw` in `imagesizes`.', hi: 'Phone page ki badi photo pehle load karo: `rel` `preload`, `as` `image`, `imagesrcset` mein `photos/sea.jpg 1200w`, `imagesizes` mein `100vw`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clink rel=\\"preload\\" as=\\"image\\" imagesrcset=\\"photos/sea.jpg 1200w\\" imagesizes=\\"100vw\\">");', solution: '<link rel="preload" as="image" imagesrcset="photos/sea.jpg 1200w" imagesizes="100vw">' } },
    { exercise: { task: { en: 'A comment field `comment` that also sends its writing direction as `comment.dir` (`dirname`). `aria-label`: `Comment`.', hi: 'Comment field `comment` jo apni disha bhi `comment.dir` naam se bheje (`dirname`). `aria-label`: `Comment`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cinput name=\\"comment\\" dirname=\\"comment.dir\\" aria-label=\\"Comment\\">");', solution: '<input name="comment" dirname="comment.dir" aria-label="Comment">' } },
    { exercise: { task: { en: 'Two send buttons in a `post` form to `/save`: `Save`, and `Save with file` that uses `multipart/form-data` only for itself.', hi: '`/save` par `post` form mein do button: `Save`, aur `Save with file` jo sirf apne liye `multipart/form-data` le.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/save\\" method=\\"post\\">\\n  \\u003cbutton>Save\\u003c/button>\\n  \\u003cbutton formenctype=\\"multipart/form-data\\">Save with file\\u003c/button>\\n\\u003c/form>");', solution: `<form action="/save" method="post">
  <button>Save</button>
  <button formenctype="multipart/form-data">Save with file</button>
</form>` } },
    { exercise: { task: { en: 'Allow one script: a `script` with the `nonce` `r4nd0m` and the source `menu.js`.', hi: 'Ek script ko ijaazat: `nonce` `r4nd0m` aur source `menu.js` wali `script`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cscript nonce=\\"r4nd0m\\" src=\\"menu.js\\">\\u003c/script>");', solution: '<script nonce="r4nd0m" src="menu.js"></script>' } },
    { exercise: { task: { en: 'A dialog without a script: the button `Size chart` opens the dialog `sizes` (`show-modal`), in the dialog the paragraph `S 36, M 38, L 40` and a button `Close` with the command `close`.', hi: 'Bina script dialog: button `Size chart` dialog `sizes` khole (`show-modal`), dialog mein paragraph `S 36, M 38, L 40` aur button `Close`, command `close`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbutton commandfor=\\"sizes\\" command=\\"show-modal\\">Size chart\\u003c/button>\\n\\u003cdialog id=\\"sizes\\">\\n  \\u003cp>S 36, M 38, L 40\\u003c/p>\\n  \\u003cbutton commandfor=\\"sizes\\" command=\\"close\\">Close\\u003c/button>\\n\\u003c/dialog>");', solution: `<button commandfor="sizes" command="show-modal">Size chart</button>
<dialog id="sizes">
  <p>S 36, M 38, L 40</p>
  <button commandfor="sizes" command="close">Close</button>
</dialog>` } },
    { exercise: { task: { en: 'Microdata for a product: `div` of the type `https://schema.org/Product`, in it an `h3` `Clay cup` as `name` and a paragraph `Fired twice, no glaze` as `description`.', hi: 'Product ka microdata: `https://schema.org/Product` type ka `div`, andar `h3` `Clay cup` (`name`) aur paragraph `Fired twice, no glaze` (`description`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdiv itemscope itemtype=\\"https://schema.org/Product\\">\\n  \\u003ch3 itemprop=\\"name\\">Clay cup\\u003c/h3>\\n  \\u003cp itemprop=\\"description\\">Fired twice, no glaze\\u003c/p>\\n\\u003c/div>");', solution: `<div itemscope itemtype="https://schema.org/Product">
  <h3 itemprop="name">Clay cup</h3>
  <p itemprop="description">Fired twice, no glaze</p>
</div>` } },
    { exercise: { task: { en: 'Microdata for a recipe: `article` of the type `https://schema.org/Recipe`, the `h2` `Lemon rice` as `name`, and a `time` with the text `20 minutes` as `totalTime`, for machines `PT20M`.', hi: 'Recipe ka microdata: `https://schema.org/Recipe` type ka `article`, `h2` `Lemon rice` (`name`), aur `time` jisme text `20 minutes` (`totalTime`), machines ke liye `PT20M`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003carticle itemscope itemtype=\\"https://schema.org/Recipe\\">\\n  \\u003ch2 itemprop=\\"name\\">Lemon rice\\u003c/h2>\\n  \\u003ctime itemprop=\\"totalTime\\" datetime=\\"PT20M\\">20 minutes\\u003c/time>\\n\\u003c/article>");', solution: `<article itemscope itemtype="https://schema.org/Recipe">
  <h2 itemprop="name">Lemon rice</h2>
  <time itemprop="totalTime" datetime="PT20M">20 minutes</time>
</article>` } },
    { exercise: { task: { en: 'Somebody wrote microdata without the start. Repair the `section`: it is a place of the type `https://schema.org/Restaurant`.', hi: 'Kisi ne microdata bina shuruaat ke likha. `section` theek karo: ye `https://schema.org/Restaurant` type ki jagah hai.' }, starter: `<section>
  <h2 itemprop="name">Banyan Kitchen</h2>
  <p itemprop="telephone">98300 00000</p>
</section>`, test: 'return same("\\u003csection itemscope itemtype=\\"https://schema.org/Restaurant\\">\\n  \\u003ch2 itemprop=\\"name\\">Banyan Kitchen\\u003c/h2>\\n  \\u003cp itemprop=\\"telephone\\">98300 00000\\u003c/p>\\n\\u003c/section>");', solution: `<section itemscope itemtype="https://schema.org/Restaurant">
  <h2 itemprop="name">Banyan Kitchen</h2>
  <p itemprop="telephone">98300 00000</p>
</section>` } },
  ],
};
