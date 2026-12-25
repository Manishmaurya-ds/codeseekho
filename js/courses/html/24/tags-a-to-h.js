export default {
  id: 'tags-a-to-h',
  title: { en: 'Every tag once: A to H', hi: 'Har tag ek baar: A se H' },
  blocks: [
    { en: 'HTML has about 110 elements. Here you use each of them once, in the order of the alphabet. After these two lessons no tag is new to you.', hi: 'HTML mein lagbhag 110 elements hain. Yahan har ek ko ek baar use karoge, alphabet ke order mein. In do lessons ke baad koi tag naya nahi rahega.' },
    { title: { en: 'Tags you met only rarely', hi: 'Tags jo kam milte hain' }, code: `<p>Search: <search><input type="search" aria-label="Search"></search></p>
<hgroup><h2>Kites</h2><p>A short history</p></hgroup>
<p>Speed: <data value="42">forty-two</data> km/h</p>
<menu><li><button>Copy</button></li><li><button>Paste</button></li></menu>` },
    { how: { en: '`menu` is a list of commands, like `ul`. `search` marks a search area.', hi: '`menu` commands ki list hai, `ul` jaisi. `search` search ka hissa batata hai.' } },
    { exercise: { task: { en: '`a`: link `Zoo` to `zoo.html`.', hi: '`a`: `Zoo` ko `zoo.html` se link karo.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ca href=\\"zoo.html\\">Zoo\\u003c/a>");', solution: '<a href="zoo.html">Zoo</a>' } },
    { exercise: { task: { en: '`abbr`: `PIN` with the long form `Personal Identification Number`.', hi: '`abbr`: `PIN`, poora naam `Personal Identification Number`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cabbr title=\\"Personal Identification Number\\">PIN\\u003c/abbr>");', solution: '<abbr title="Personal Identification Number">PIN</abbr>' } },
    { exercise: { task: { en: '`address`: `Post Office, Leh`.', hi: '`address`: `Post Office, Leh`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caddress>Post Office, Leh\\u003c/address>");', solution: '<address>Post Office, Leh</address>' } },
    { exercise: { task: { en: '`area`: complete the map `m` with a circle at (60, 60), radius 50, link `#logo`, text `Logo`.', hi: '`area`: map `m` mein (60, 60) par radius 50 ka circle, link `#logo`, text `Logo`.' }, starter: `<img src="pics/logo.svg" alt="Code logo" width="120" height="120" usemap="#m">
<map name="m"></map>`, test: 'return same("\\u003cimg src=\\"pics/logo.svg\\" alt=\\"Code logo\\" width=\\"120\\" height=\\"120\\" usemap=\\"#m\\">\\n\\u003cmap name=\\"m\\">\\u003carea shape=\\"circle\\" coords=\\"60,60,50\\" href=\\"#logo\\" alt=\\"Logo\\">\\u003c/map>");', solution: `<img src="pics/logo.svg" alt="Code logo" width="120" height="120" usemap="#m">
<map name="m"><area shape="circle" coords="60,60,50" href="#logo" alt="Logo"></map>` } },
    { exercise: { task: { en: '`article`: with the `h2` `Snow in May`.', hi: '`article`: `h2` `Snow in May` ke saath.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003carticle>\\u003ch2>Snow in May\\u003c/h2>\\u003c/article>");', solution: '<article><h2>Snow in May</h2></article>' } },
    { exercise: { task: { en: '`aside`: with the paragraph `Did you know?`', hi: '`aside`: paragraph `Did you know?`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caside>\\u003cp>Did you know?\\u003c/p>\\u003c/aside>");', solution: '<aside><p>Did you know?</p></aside>' } },
    { exercise: { task: { en: '`audio`: `media/tune.mp3` with controls and in a loop.', hi: '`audio`: `media/tune.mp3`, controls aur loop.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003caudio src=\\"media/tune.mp3\\" controls loop>\\u003c/audio>");', solution: '<audio src="media/tune.mp3" controls loop></audio>' } },
    { exercise: { task: { en: '`b`: the paragraph `Today: Dhokla` with `Dhokla` in `b`.', hi: '`b`: paragraph `Today: Dhokla`, `Dhokla` `b` mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Today: \\u003cb>Dhokla\\u003c/b>\\u003c/p>");', solution: '<p>Today: <b>Dhokla</b></p>' } },
    { exercise: { task: { en: '`base`: all links of this page start from `https://example.com/shop/`. Put it first in the head, after the charset.', hi: '`base`: saare links `https://example.com/shop/` se shuru. Head mein charset ke baad.' }, starter: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shop</title>
</head>
<body><a href="bags.html">Bags</a></body>
</html>`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"en\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003cbase href=\\"https://example.com/shop/\\">\\n  \\u003ctitle>Shop\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\u003ca href=\\"bags.html\\">Bags\\u003c/a>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <base href="https://example.com/shop/">
  <title>Shop</title>
</head>
<body><a href="bags.html">Bags</a></body>
</html>` } },
    { exercise: { task: { en: '`bdi`: the user name `ليلى` in the paragraph `Winner: ليلى (90)`.', hi: '`bdi`: paragraph `Winner: ليلى (90)` mein naam `ليلى`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Winner: \\u003cbdi>ليلى\\u003c/bdi> (90)\\u003c/p>");', solution: '<p>Winner: <bdi>ليلى</bdi> (90)</p>' } },
    { exercise: { task: { en: '`bdo`: show `drawkcab` as `backward` by writing it from right to left.', hi: '`bdo`: `drawkcab` ko right se left likhkar `backward` dikhao.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbdo dir=\\"rtl\\">drawkcab\\u003c/bdo>");', solution: '<bdo dir="rtl">drawkcab</bdo>' } },
    { exercise: { task: { en: '`blockquote`: with the paragraph `Slow is smooth.`', hi: '`blockquote`: paragraph `Slow is smooth.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cblockquote>\\u003cp>Slow is smooth.\\u003c/p>\\u003c/blockquote>");', solution: '<blockquote><p>Slow is smooth.</p></blockquote>' } },
    { exercise: { task: { en: '`body`: give the page body the background `azure`; inside stands the paragraph `Air`.', hi: '`body`: background `azure`; andar paragraph `Air`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cbody style=\\"background-color: azure\\">\\u003cp>Air\\u003c/p>\\u003c/body>");', solution: '<body style="background-color: azure"><p>Air</p></body>' } },
    { exercise: { task: { en: '`br`: `Left` and `Right` in one paragraph, two lines.', hi: '`br`: `Left` aur `Right` ek paragraph, do lines.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Left\\u003cbr>Right\\u003c/p>");', solution: '<p>Left<br>Right</p>' } },
    { exercise: { task: { en: '`button`: `Play` that shows the message `Go!` (`alert`).', hi: '`button`: `Play` jo message `Go!` (`alert`) dikhaye.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["button=Play",["js:/alert\\\\(\\\\s*(['\\"\`])Go!\\\\1\\\\s*\\\\)/.test(doc.querySelector('button').getAttribute('onclick') || '')","onclick should call alert('Go!').","onclick mein alert('Go!') ho."]]);`, solution: `<button onclick="alert('Go!')">Play</button>` } },
    { exercise: { task: { en: `\`canvas\`: 200 × 100, id \`sheet\`, with the text \`A drawing\` for browsers that can't show it.`, hi: '`canvas`: 200 × 100, id `sheet`, na dikha paane walon ke liye text `A drawing`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ccanvas id=\\"sheet\\" width=\\"200\\" height=\\"100\\">A drawing\\u003c/canvas>");', solution: '<canvas id="sheet" width="200" height="100">A drawing</canvas>' } },
    { exercise: { task: { en: '`caption`: the table gets the title `Scores`.', hi: '`caption`: table ka title `Scores`.' }, starter: '<table><tr><td>3 : 1</td></tr></table>', test: 'return same("\\u003ctable>\\u003ccaption>Scores\\u003c/caption>\\u003ctr>\\u003ctd>3 : 1\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><caption>Scores</caption><tr><td>3 : 1</td></tr></table>' } },
    { exercise: { task: { en: '`cite`: the paragraph `I love The Red Boat.` with the title of the book marked.', hi: '`cite`: paragraph `I love The Red Boat.`, kitaab ka naam marked.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>I love \\u003ccite>The Red Boat\\u003c/cite>.\\u003c/p>");', solution: '<p>I love <cite>The Red Boat</cite>.</p>' } },
    { exercise: { task: { en: '`code`: the paragraph `Type npm start.` with `npm start` as code.', hi: '`code`: paragraph `Type npm start.`, `npm start` code.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Type \\u003ccode>npm start\\u003c/code>.\\u003c/p>");', solution: '<p>Type <code>npm start</code>.</p>' } },
    { exercise: { task: { en: '`col` and `colgroup`: the first column is 100 pixels wide (`style`).', hi: '`col` aur `colgroup`: pehla column 100 pixel (`style`).' }, starter: '<table><tr><td>A</td><td>B</td></tr></table>', test: 'return same("\\u003ctable>\\u003ccolgroup>\\u003ccol style=\\"width: 100px\\">\\u003c/colgroup>\\u003ctr>\\u003ctd>A\\u003c/td>\\u003ctd>B\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><colgroup><col style="width: 100px"></colgroup><tr><td>A</td><td>B</td></tr></table>' } },
    { exercise: { task: { en: '`data`: the text `twelve` with the value `12`.', hi: '`data`: text `twelve`, value `12`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdata value=\\"12\\">twelve\\u003c/data>");', solution: '<data value="12">twelve</data>' } },
    { exercise: { task: { en: '`datalist`: the field `pet` (`aria-label` `Pet`) suggests `Dog` and `Parrot` from the list `pets`.', hi: '`datalist`: field `pet` (`aria-label` `Pet`) list `pets` se `Dog` aur `Parrot` sujhaye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cinput name=\\"pet\\" list=\\"pets\\" aria-label=\\"Pet\\">\\n\\u003cdatalist id=\\"pets\\">\\u003coption value=\\"Dog\\">\\u003coption value=\\"Parrot\\">\\u003c/datalist>");', solution: `<input name="pet" list="pets" aria-label="Pet">
<datalist id="pets"><option value="Dog"><option value="Parrot"></datalist>` } },
    { exercise: { task: { en: '`dl`, `dt`, `dd`: `Oasis` means `A green place in the desert`.', hi: '`dl`, `dt`, `dd`: `Oasis` matlab `A green place in the desert`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdl>\\u003cdt>Oasis\\u003c/dt>\\u003cdd>A green place in the desert\\u003c/dd>\\u003c/dl>");', solution: '<dl><dt>Oasis</dt><dd>A green place in the desert</dd></dl>' } },
    { exercise: { task: { en: '`del`: the paragraph `5 seats left` with `5` deleted, followed by an inserted `3` (one space between).', hi: '`del`: paragraph `5 seats left`, `5` hataya, uske baad joda `3` (beech mein space).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cdel>5\\u003c/del> \\u003cins>3\\u003c/ins> seats left\\u003c/p>");', solution: '<p><del>5</del> <ins>3</ins> seats left</p>' } },
    { exercise: { task: { en: '`details` and `summary`: `Spoiler` hides the paragraph `The butler did it.`', hi: '`details` aur `summary`: `Spoiler` paragraph `The butler did it.` chhupaye.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdetails>\\u003csummary>Spoiler\\u003c/summary>\\u003cp>The butler did it.\\u003c/p>\\u003c/details>");', solution: '<details><summary>Spoiler</summary><p>The butler did it.</p></details>' } },
    { exercise: { task: { en: '`dfn`: the paragraph `A quay is a place for ships.` with `quay` as the explained word.', hi: '`dfn`: paragraph `A quay is a place for ships.`, `quay` samjhaya shabd.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>A \\u003cdfn>quay\\u003c/dfn> is a place for ships.\\u003c/p>");', solution: '<p>A <dfn>quay</dfn> is a place for ships.</p>' } },
    { exercise: { task: { en: '`dialog`: an open one (attribute) with the paragraph `Saved`.', hi: '`dialog`: khula (attribute), paragraph `Saved`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdialog open>\\u003cp>Saved\\u003c/p>\\u003c/dialog>");', solution: '<dialog open><p>Saved</p></dialog>' } },
    { exercise: { task: { en: '`div`: a box with the class `box` and the text `Box`.', hi: '`div`: class `box`, text `Box`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cdiv class=\\"box\\">Box\\u003c/div>");', solution: '<div class="box">Box</div>' } },
    { exercise: { task: { en: '`em`: the paragraph `Not now!` with `Not` stressed.', hi: '`em`: paragraph `Not now!`, `Not` par zor.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cem>Not\\u003c/em> now!\\u003c/p>");', solution: '<p><em>Not</em> now!</p>' } },
    { exercise: { task: { en: '`embed`: the file `files/plan.pdf`, type `application/pdf`, 500 × 300.', hi: '`embed`: file `files/plan.pdf`, type `application/pdf`, 500 × 300.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cembed src=\\"files/plan.pdf\\" type=\\"application/pdf\\" width=\\"500\\" height=\\"300\\">");', solution: '<embed src="files/plan.pdf" type="application/pdf" width="500" height="300">' } },
    { exercise: { task: { en: '`fieldset` and `legend`: the group `Size` around a radio button `s` (value `m`) in the label ` M`.', hi: '`fieldset` aur `legend`: group `Size`, andar label ` M` mein radio `s` (value `m`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfieldset>\\u003clegend>Size\\u003c/legend>\\u003clabel>\\u003cinput type=\\"radio\\" name=\\"s\\" value=\\"m\\"> M\\u003c/label>\\u003c/fieldset>");', solution: '<fieldset><legend>Size</legend><label><input type="radio" name="s" value="m"> M</label></fieldset>' } },
    { exercise: { task: { en: '`figure` and `figcaption`: `pics/bike.svg` (`Red bicycle`) with the caption `My first bike`.', hi: '`figure` aur `figcaption`: `pics/bike.svg` (`Red bicycle`), caption `My first bike`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfigure>\\u003cimg src=\\"pics/bike.svg\\" alt=\\"Red bicycle\\">\\u003cfigcaption>My first bike\\u003c/figcaption>\\u003c/figure>");', solution: '<figure><img src="pics/bike.svg" alt="Red bicycle"><figcaption>My first bike</figcaption></figure>' } },
    { exercise: { task: { en: '`footer`: with the text `Last change: May 2026`.', hi: '`footer`: text `Last change: May 2026`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cfooter>Last change: May 2026\\u003c/footer>");', solution: '<footer>Last change: May 2026</footer>' } },
    { exercise: { task: { en: '`form`: to `/like` with `post`, and only a button `Like`.', hi: '`form`: `/like` par `post`, sirf button `Like`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cform action=\\"/like\\" method=\\"post\\">\\u003cbutton>Like\\u003c/button>\\u003c/form>");', solution: '<form action="/like" method="post"><button>Like</button></form>' } },
    { exercise: { task: { en: '`h1` to `h6`: write all six, each with its number as text (`1` to `6`).', hi: '`h1` se `h6`: chhahon likho, text mein apna number (`1` se `6`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch1>1\\u003c/h1>\\n\\u003ch2>2\\u003c/h2>\\n\\u003ch3>3\\u003c/h3>\\n\\u003ch4>4\\u003c/h4>\\n\\u003ch5>5\\u003c/h5>\\n\\u003ch6>6\\u003c/h6>");', solution: `<h1>1</h1>
<h2>2</h2>
<h3>3</h3>
<h4>4</h4>
<h5>5</h5>
<h6>6</h6>` } },
    { exercise: { task: { en: '`head` and `title`: a complete page in Tamil (`ta`) with the charset, the title `Kolam` and the `h1` `Kolam`.', hi: '`head` aur `title`: Tamil (`ta`) mein poora page, charset, title `Kolam`, `h1` `Kolam`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003c!DOCTYPE html>\\n\\u003chtml lang=\\"ta\\">\\n\\u003chead>\\n  \\u003cmeta charset=\\"utf-8\\">\\n  \\u003ctitle>Kolam\\u003c/title>\\n\\u003c/head>\\n\\u003cbody>\\u003ch1>Kolam\\u003c/h1>\\u003c/body>\\n\\u003c/html>");', solution: `<!DOCTYPE html>
<html lang="ta">
<head>
  <meta charset="utf-8">
  <title>Kolam</title>
</head>
<body><h1>Kolam</h1></body>
</html>` } },
    { exercise: { task: { en: '`header`: with the `h1` `Puppet Theatre` and the paragraph `Since 1974`.', hi: '`header`: `h1` `Puppet Theatre`, paragraph `Since 1974`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cheader>\\u003ch1>Puppet Theatre\\u003c/h1>\\u003cp>Since 1974\\u003c/p>\\u003c/header>");', solution: '<header><h1>Puppet Theatre</h1><p>Since 1974</p></header>' } },
    { exercise: { task: { en: '`hgroup`: the `h2` `Salt` and its subtitle, the paragraph `White gold of the desert`.', hi: '`hgroup`: `h2` `Salt`, subtitle paragraph `White gold of the desert`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003chgroup>\\u003ch2>Salt\\u003c/h2>\\u003cp>White gold of the desert\\u003c/p>\\u003c/hgroup>");', solution: '<hgroup><h2>Salt</h2><p>White gold of the desert</p></hgroup>' } },
    { exercise: { task: { en: '`hr`: between the paragraphs `Act one` and `Act two`.', hi: '`hr`: paragraph `Act one` aur `Act two` ke beech.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Act one\\u003c/p>\\n\\u003chr>\\n\\u003cp>Act two\\u003c/p>");', solution: `<p>Act one</p>
<hr>
<p>Act two</p>` } },
  ],
};
