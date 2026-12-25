export default {
  id: 'tags-i-to-z',
  title: { en: 'Every tag once: I to Z', hi: 'Har tag ek baar: I se Z' },
  blocks: [
    { en: 'The second half of the alphabet. At the end stands a list of tags that no longer exist.', hi: 'Alphabet ka doosra aadha. Ant mein un tags ki list jo ab nahi hain.' },
    { exercise: { task: { en: '`i`: the paragraph `He said au revoir.` with the French words in another voice, marked as French.', hi: '`i`: paragraph `He said au revoir.`, French shabd alag awaaz mein, French mark.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>He said \\u003ci lang=\\"fr\\">au revoir\\u003c/i>.\\u003c/p>");', solution: '<p>He said <i lang="fr">au revoir</i>.</p>' } },
    { exercise: { task: { en: '`iframe`: `map.html` with the title `Map`, 300 × 200.', hi: '`iframe`: `map.html`, title `Map`, 300 × 200.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ciframe src=\\"map.html\\" title=\\"Map\\" width=\\"300\\" height=\\"200\\">\\u003c/iframe>");', solution: '<iframe src="map.html" title="Map" width="300" height="200"></iframe>' } },
    { exercise: { task: { en: '`img`: `pics/laptop.svg` with the text `Laptop with code`.', hi: '`img`: `pics/laptop.svg`, text `Laptop with code`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cimg src=\\"pics/laptop.svg\\" alt=\\"Laptop with code\\">");', solution: '<img src="pics/laptop.svg" alt="Laptop with code">' } },
    { exercise: { task: { en: '`input`: a time field `t` with the `aria-label` `Alarm` and the value `06:30`.', hi: '`input`: time field `t`, `aria-label` `Alarm`, value `06:30`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cinput type=\\"time\\" name=\\"t\\" aria-label=\\"Alarm\\" value=\\"06:30\\">");', solution: '<input type="time" name="t" aria-label="Alarm" value="06:30">' } },
    { exercise: { task: { en: '`ins`: the paragraph `Bring a pen and paper.` with `and paper` inserted.', hi: '`ins`: paragraph `Bring a pen and paper.`, `and paper` joda gaya.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Bring a pen \\u003cins>and paper\\u003c/ins>.\\u003c/p>");', solution: '<p>Bring a pen <ins>and paper</ins>.</p>' } },
    { exercise: { task: { en: '`kbd`: the paragraph `Alt + Tab changes the window.` with both keys.', hi: '`kbd`: paragraph `Alt + Tab changes the window.`, dono keys.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003ckbd>Alt\\u003c/kbd> + \\u003ckbd>Tab\\u003c/kbd> changes the window.\\u003c/p>");', solution: '<p><kbd>Alt</kbd> + <kbd>Tab</kbd> changes the window.</p>' } },
    { exercise: { task: { en: '`label`: around a checkbox `tv` with the text ` TV in the room`.', hi: '`label`: checkbox `tv` ke bahar, text ` TV in the room`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"tv\\"> TV in the room\\u003c/label>");', solution: '<label><input type="checkbox" name="tv"> TV in the room</label>' } },
    { exercise: { task: { en: '`li`: add a third item `Tabla` to the list.', hi: '`li`: list mein teesra item `Tabla` jodo.' }, starter: '<ul><li>Sitar</li><li>Flute</li></ul>', test: 'return same("\\u003cul>\\u003cli>Sitar\\u003c/li>\\u003cli>Flute\\u003c/li>\\u003cli>Tabla\\u003c/li>\\u003c/ul>");', solution: '<ul><li>Sitar</li><li>Flute</li><li>Tabla</li></ul>' } },
    { exercise: { task: { en: '`link`: the style file `theme.css`.', hi: '`link`: style file `theme.css`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clink rel=\\"stylesheet\\" href=\\"theme.css\\">");', solution: '<link rel="stylesheet" href="theme.css">' } },
    { exercise: { task: { en: '`main`: with the `h1` `Lunar eclipse`.', hi: '`main`: `h1` `Lunar eclipse`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmain>\\u003ch1>Lunar eclipse\\u003c/h1>\\u003c/main>");', solution: '<main><h1>Lunar eclipse</h1></main>' } },
    { exercise: { task: { en: '`mark`: the paragraph `Found: 3 mangoes` with `mango` highlighted (only these five letters).', hi: '`mark`: paragraph `Found: 3 mangoes`, `mango` highlight (sirf ye paanch akshar).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Found: 3 \\u003cmark>mango\\u003c/mark>es\\u003c/p>");', solution: '<p>Found: 3 <mark>mango</mark>es</p>' } },
    { exercise: { task: { en: '`menu`: two items with buttons `Bold` and `Italic`.', hi: '`menu`: do items, buttons `Bold` aur `Italic`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmenu>\\u003cli>\\u003cbutton>Bold\\u003c/button>\\u003c/li>\\u003cli>\\u003cbutton>Italic\\u003c/button>\\u003c/li>\\u003c/menu>");', solution: '<menu><li><button>Bold</button></li><li><button>Italic</button></li></menu>' } },
    { exercise: { task: { en: '`meta`: the author of the page: `name` `author`, `content` `Tara Bose`.', hi: '`meta`: page ka author: `name` `author`, `content` `Tara Bose`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck(["meta[name=\\"author\\"][content=\\"Tara Bose\\"]"]);', solution: '<meta name="author" content="Tara Bose">' } },
    { exercise: { task: { en: '`meter`: 6 of 10 with the text `6 of 10`.', hi: '`meter`: 10 mein 6, text `6 of 10`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmeter value=\\"6\\" min=\\"0\\" max=\\"10\\">6 of 10\\u003c/meter>");', solution: '<meter value="6" min="0" max="10">6 of 10</meter>' } },
    { exercise: { task: { en: '`nav`: with one link `Top` to `#top`.', hi: '`nav`: ek link `Top` jo `#top` par.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cnav>\\u003ca href=\\"#top\\">Top\\u003c/a>\\u003c/nav>");', solution: '<nav><a href="#top">Top</a></nav>' } },
    { exercise: { task: { en: '`noscript`: the paragraph `This game needs JavaScript.`', hi: '`noscript`: paragraph `This game needs JavaScript.`' }, starter: `<!-- Write your HTML here -->
`, test: 'return ck([["src:/\\u003cnoscript>\\\\s*\\u003cp>\\\\s*This game needs JavaScript\\\\.\\\\s*\\u003c\\\\/p>\\\\s*\\u003c\\\\/noscript>/i","\\u003cnoscript> with the paragraph inside","\\u003cnoscript> ke andar paragraph"]]);', solution: '<noscript><p>This game needs JavaScript.</p></noscript>' } },
    { exercise: { task: { en: '`object`: `pics/rooms.svg` of the type `image/svg+xml`, 300 wide, with the replacement text `Plan`.', hi: '`object`: `pics/rooms.svg`, type `image/svg+xml`, width 300, andar text `Plan`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cobject data=\\"pics/rooms.svg\\" type=\\"image/svg+xml\\" width=\\"300\\">Plan\\u003c/object>");', solution: '<object data="pics/rooms.svg" type="image/svg+xml" width="300">Plan</object>' } },
    { exercise: { task: { en: '`ol`: Roman numbers (small: i, ii) for `Preface` and `Thanks`.', hi: '`ol`: chhote Roman numbers (i, ii), `Preface` aur `Thanks`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003col type=\\"i\\">\\u003cli>Preface\\u003c/li>\\u003cli>Thanks\\u003c/li>\\u003c/ol>");', solution: '<ol type="i"><li>Preface</li><li>Thanks</li></ol>' } },
    { exercise: { task: { en: '`optgroup`: the group `Birds` with `Crow` and `Kite` in the list `animal`.', hi: '`optgroup`: list `animal` mein group `Birds`: `Crow`, `Kite`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cselect name=\\"animal\\">\\u003coptgroup label=\\"Birds\\">\\u003coption>Crow\\u003c/option>\\u003coption>Kite\\u003c/option>\\u003c/optgroup>\\u003c/select>");', solution: '<select name="animal"><optgroup label="Birds"><option>Crow</option><option>Kite</option></optgroup></select>' } },
    { exercise: { task: { en: '`output`: called `sum` with the text `0`, for the fields `a b` (attribute `for`).', hi: '`output`: name `sum`, text `0`, fields `a b` ke liye (attribute `for`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003coutput name=\\"sum\\" for=\\"a b\\">0\\u003c/output>");', solution: '<output name="sum" for="a b">0</output>' } },
    { exercise: { task: { en: '`p`: three words, one paragraph: `Small but complete`.', hi: '`p`: teen shabd, ek paragraph: `Small but complete`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Small but complete\\u003c/p>");', solution: '<p>Small but complete</p>' } },
    { exercise: { task: { en: '`picture` and `source`: in dark mode (`(prefers-color-scheme: dark)`) `pics/city.svg`, otherwise `pics/mountain.svg` (`View`).', hi: '`picture` aur `source`: dark mode (`(prefers-color-scheme: dark)`) mein `pics/city.svg`, warna `pics/mountain.svg` (`View`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpicture>\\u003csource media=\\"(prefers-color-scheme: dark)\\" srcset=\\"pics/city.svg\\">\\u003cimg src=\\"pics/mountain.svg\\" alt=\\"View\\">\\u003c/picture>");', solution: '<picture><source media="(prefers-color-scheme: dark)" srcset="pics/city.svg"><img src="pics/mountain.svg" alt="View"></picture>' } },
    { exercise: { task: { en: '`pre`: the two lines `1 2 3` and `4 5 6` with two spaces between the numbers.', hi: '`pre`: do lines `1 2 3` aur `4 5 6`, numbers ke beech do space.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpre>1  2  3\\n4  5  6\\u003c/pre>");', solution: `<pre>1  2  3
4  5  6</pre>` } },
    { exercise: { task: { en: '`progress`: 40 of 100 with the text `40%`.', hi: '`progress`: 100 mein 40, text `40%`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cprogress value=\\"40\\" max=\\"100\\">40%\\u003c/progress>");', solution: '<progress value="40" max="100">40%</progress>' } },
    { exercise: { task: { en: '`q`: the paragraph `The sign says no entry.` with `no entry` as a quotation.', hi: '`q`: paragraph `The sign says no entry.`, `no entry` quote.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The sign says \\u003cq>no entry\\u003c/q>.\\u003c/p>");', solution: '<p>The sign says <q>no entry</q>.</p>' } },
    { exercise: { task: { en: '`ruby`, `rt`, `rp`: `नमस्ते` with `namaste` above it and brackets for old browsers.', hi: '`ruby`, `rt`, `rp`: `नमस्ते` ke upar `namaste`, purane browsers ke liye brackets.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cruby>नमस्ते\\u003crp>(\\u003c/rp>\\u003crt>namaste\\u003c/rt>\\u003crp>)\\u003c/rp>\\u003c/ruby>");', solution: '<ruby>नमस्ते<rp>(</rp><rt>namaste</rt><rp>)</rp></ruby>' } },
    { exercise: { task: { en: '`s`: the paragraph `Friday Saturday` where `Friday` is no longer right.', hi: '`s`: paragraph `Friday Saturday`, `Friday` ab sahi nahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cs>Friday\\u003c/s> Saturday\\u003c/p>");', solution: '<p><s>Friday</s> Saturday</p>' } },
    { exercise: { task: { en: '`samp`: the paragraph `The robot said: beep.` with `beep` as output.', hi: '`samp`: paragraph `The robot said: beep.`, `beep` output.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The robot said: \\u003csamp>beep\\u003c/samp>.\\u003c/p>");', solution: '<p>The robot said: <samp>beep</samp>.</p>' } },
    { exercise: { task: { en: '`script`: writes `Hi` into the paragraph with the id `x`.', hi: '`script`: id `x` wale paragraph mein `Hi` likhe.' }, starter: '<p id="x"></p>', test: `return ck([["js:$('#x').textContent === 'Hi'","The paragraph should show Hi.","Paragraph mein Hi ho."],"script"]);`, solution: `<p id="x"></p>
<script>document.querySelector('#x').textContent = 'Hi';</script>` } },
    { exercise: { task: { en: '`search`: a search area with a field `q` (type `search`, `aria-label` `Find`).', hi: '`search`: field `q` (type `search`, `aria-label` `Find`) wala hissa.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csearch>\\u003cinput type=\\"search\\" name=\\"q\\" aria-label=\\"Find\\">\\u003c/search>");', solution: '<search><input type="search" name="q" aria-label="Find"></search>' } },
    { exercise: { task: { en: '`section`: with the `h2` `History`.', hi: '`section`: `h2` `History`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csection>\\u003ch2>History\\u003c/h2>\\u003c/section>");', solution: '<section><h2>History</h2></section>' } },
    { exercise: { task: { en: '`select` and `option`: `Yes`, `No` with the name `sure`.', hi: '`select` aur `option`: `Yes`, `No`, name `sure`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cselect name=\\"sure\\">\\u003coption>Yes\\u003c/option>\\u003coption>No\\u003c/option>\\u003c/select>");', solution: '<select name="sure"><option>Yes</option><option>No</option></select>' } },
    { exercise: { task: { en: '`slot` and `template`: a template with the id `card` that holds `h3` and in it a `slot` called `title`.', hi: '`slot` aur `template`: id `card` ka template, usme `h3`, usme `title` naam ka `slot`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctemplate id=\\"card\\">\\u003ch3>\\u003cslot name=\\"title\\">\\u003c/slot>\\u003c/h3>\\u003c/template>");', solution: '<template id="card"><h3><slot name="title"></slot></h3></template>' } },
    { exercise: { task: { en: '`small`: the paragraph `Ends 31 March.` as small print.', hi: '`small`: paragraph `Ends 31 March.` chhoti jaankari.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003csmall>Ends 31 March.\\u003c/small>\\u003c/p>");', solution: '<p><small>Ends 31 March.</small></p>' } },
    { exercise: { task: { en: '`span`: in the paragraph `Team Green` the word `Green` in the colour `green`.', hi: '`span`: paragraph `Team Green`, `Green` rang `green`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Team \\u003cspan style=\\"color: green\\">Green\\u003c/span>\\u003c/p>");', solution: '<p>Team <span style="color: green">Green</span></p>' } },
    { exercise: { task: { en: '`strong`: the paragraph `Last call!` completely important.', hi: '`strong`: paragraph `Last call!` poora zaroori.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cstrong>Last call!\\u003c/strong>\\u003c/p>");', solution: '<p><strong>Last call!</strong></p>' } },
    { exercise: { task: { en: '`style`: all `p` are `italic` (`font-style`); below it the paragraph `Whisper`.', hi: '`style`: saare `p` `italic` (`font-style`); neeche paragraph `Whisper`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cstyle>p { font-style: italic; }\\u003c/style>\\n\\u003cp>Whisper\\u003c/p>");', solution: `<style>p { font-style: italic; }</style>
<p>Whisper</p>` } },
    { exercise: { task: { en: '`sub` and `sup` in one paragraph: `x12` with the 1 low and the 2 high right after it.', hi: '`sub` aur `sup` ek paragraph mein: `x12`, 1 neeche aur turant baad 2 upar.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>x\\u003csub>1\\u003c/sub>\\u003csup>2\\u003c/sup>\\u003c/p>");', solution: '<p>x<sub>1</sub><sup>2</sup></p>' } },
    { exercise: { task: { en: '`svg`: a black square of 10 × 10 in the `viewBox` `0 0 10 10`, 50 wide.', hi: '`svg`: `viewBox` `0 0 10 10` mein 10 × 10 ka kaala square, width 50.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003csvg viewBox=\\"0 0 10 10\\" width=\\"50\\">\\u003crect width=\\"10\\" height=\\"10\\" />\\u003c/svg>");', solution: '<svg viewBox="0 0 10 10" width="50"><rect width="10" height="10" /></svg>' } },
    { exercise: { task: { en: '`table`, `tr`, `th`, `td`: the heading `Even` with the numbers `2`, `4` in the same row.', hi: '`table`, `tr`, `th`, `td`: heading `Even`, usi row mein `2`, `4`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\u003ctr>\\u003cth>Even\\u003c/th>\\u003ctd>2\\u003c/td>\\u003ctd>4\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: '<table><tr><th>Even</th><td>2</td><td>4</td></tr></table>' } },
    { exercise: { task: { en: '`tbody`, `thead`, `tfoot`: one row each with the cells `Head` (`th`), `Body` and `Foot`.', hi: '`tbody`, `thead`, `tfoot`: har ek mein ek row, cells `Head` (`th`), `Body`, `Foot`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable>\\n  \\u003cthead>\\u003ctr>\\u003cth>Head\\u003c/th>\\u003c/tr>\\u003c/thead>\\n  \\u003ctbody>\\u003ctr>\\u003ctd>Body\\u003c/td>\\u003c/tr>\\u003c/tbody>\\n  \\u003ctfoot>\\u003ctr>\\u003ctd>Foot\\u003c/td>\\u003c/tr>\\u003c/tfoot>\\n\\u003c/table>");', solution: `<table>
  <thead><tr><th>Head</th></tr></thead>
  <tbody><tr><td>Body</td></tr></tbody>
  <tfoot><tr><td>Foot</td></tr></tfoot>
</table>` } },
    { exercise: { task: { en: '`textarea`: called `poem`, 6 rows, `aria-label` `Poem`, with the text `Roses are` inside.', hi: '`textarea`: name `poem`, 6 rows, `aria-label` `Poem`, andar text `Roses are`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctextarea name=\\"poem\\" rows=\\"6\\" aria-label=\\"Poem\\">Roses are\\u003c/textarea>");', solution: '<textarea name="poem" rows="6" aria-label="Poem">Roses are</textarea>' } },
    { exercise: { task: { en: '`time`: the paragraph `See you on Monday.` with `Monday` as 4 January 2027.', hi: '`time`: paragraph `See you on Monday.`, `Monday` 4 January 2027.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>See you on \\u003ctime datetime=\\"2027-01-04\\">Monday\\u003c/time>.\\u003c/p>");', solution: '<p>See you on <time datetime="2027-01-04">Monday</time>.</p>' } },
    { exercise: { task: { en: '`track`: German subtitles `de.vtt` (`Deutsch`) for the video `media/walk.mp4` with controls.', hi: '`track`: controls wale video `media/walk.mp4` ke German subtitles `de.vtt` (`Deutsch`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo src=\\"media/walk.mp4\\" controls>\\u003ctrack kind=\\"subtitles\\" src=\\"de.vtt\\" srclang=\\"de\\" label=\\"Deutsch\\">\\u003c/video>");', solution: '<video src="media/walk.mp4" controls><track kind="subtitles" src="de.vtt" srclang="de" label="Deutsch"></video>' } },
    { exercise: { task: { en: '`u`: the paragraph `Wensday is misspelled.` with the wrong word marked.', hi: '`u`: paragraph `Wensday is misspelled.`, galat shabd marked.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cu>Wensday\\u003c/u> is misspelled.\\u003c/p>");', solution: '<p><u>Wensday</u> is misspelled.</p>' } },
    { exercise: { task: { en: '`ul`: one single item, `Alone`.', hi: '`ul`: sirf ek item, `Alone`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cul>\\u003cli>Alone\\u003c/li>\\u003c/ul>");', solution: '<ul><li>Alone</li></ul>' } },
    { exercise: { task: { en: '`var`: the paragraph `n is a number.` with `n` as a variable.', hi: '`var`: paragraph `n is a number.`, `n` variable.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>\\u003cvar>n\\u003c/var> is a number.\\u003c/p>");', solution: '<p><var>n</var> is a number.</p>' } },
    { exercise: { task: { en: '`video`: `media/walk.mp4`, silent, with controls, 320 wide.', hi: '`video`: `media/walk.mp4`, bina awaaz, controls, width 320.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cvideo src=\\"media/walk.mp4\\" muted controls width=\\"320\\">\\u003c/video>");', solution: '<video src="media/walk.mp4" muted controls width="320"></video>' } },
    { exercise: { task: { en: '`wbr`: the paragraph `Thiruvananthapuram` may break after `Thiru`.', hi: '`wbr`: paragraph `Thiruvananthapuram` `Thiru` ke baad toot sakta hai.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Thiru\\u003cwbr>vananthapuram\\u003c/p>");', solution: '<p>Thiru<wbr>vananthapuram</p>' } },
    { h: { en: 'Tags that are gone', hi: 'Tags jo ab nahi hain' } },
    { en: `Don't use these any more. Some browsers still show them, but they are no longer part of HTML.

| Old | Today |
|---|---|
| \`<center>\`, \`<font>\`, \`<big>\`, \`<basefont>\` | CSS |
| \`<b>\` for every bold text | \`<strong>\` or CSS |
| \`<acronym>\` | \`<abbr>\` |
| \`<applet>\` | \`<object>\`, \`<video>\`, \`<canvas>\` |
| \`<dir>\` | \`<ul>\` |
| \`<frame>\`, \`<frameset>\`, \`<noframes>\` | \`<iframe>\`, or normal pages |
| \`<strike>\` | \`<s>\` or \`<del>\` |
| \`<tt>\` | \`<code>\` |
| \`<marquee>\`, \`<blink>\` | CSS animation |`, hi: `Inhe ab use mat karo. Kuch browser abhi bhi dikhate hain, par ye HTML ka hissa nahi.

| Purana | Aaj |
|---|---|
| \`<center>\`, \`<font>\`, \`<big>\`, \`<basefont>\` | CSS |
| har bold ke liye \`<b>\` | \`<strong>\` ya CSS |
| \`<acronym>\` | \`<abbr>\` |
| \`<applet>\` | \`<object>\`, \`<video>\`, \`<canvas>\` |
| \`<dir>\` | \`<ul>\` |
| \`<frame>\`, \`<frameset>\`, \`<noframes>\` | \`<iframe>\`, ya normal pages |
| \`<strike>\` | \`<s>\` ya \`<del>\` |
| \`<tt>\` | \`<code>\` |
| \`<marquee>\`, \`<blink>\` | CSS animation |` },
    { exercise: { task: { en: 'Bring this up to date: `strike` becomes `del`, `tt` becomes `code`, `acronym` becomes `abbr`.', hi: 'Ise naya banao: `strike` ka `del`, `tt` ka `code`, `acronym` ka `abbr`.' }, starter: '<p><strike>Old</strike> <tt>x = 1</tt> <acronym title="World Health Organization">WHO</acronym></p>', test: 'return same("\\u003cp>\\u003cdel>Old\\u003c/del> \\u003ccode>x = 1\\u003c/code> \\u003cabbr title=\\"World Health Organization\\">WHO\\u003c/abbr>\\u003c/p>");', solution: '<p><del>Old</del> <code>x = 1</code> <abbr title="World Health Organization">WHO</abbr></p>' } },
    { exercise: { task: { en: 'Replace `big` by a style with 24 pixels, and `center` by `text-align`, both on one paragraph.', hi: '`big` ko 24 pixel style se, `center` ko `text-align` se badlo, dono ek paragraph par.' }, starter: '<center><p><big>Welcome</big></p></center>', test: 'return same("\\u003cp style=\\"font-size: 24px; text-align: center\\">Welcome\\u003c/p>");', solution: '<p style="font-size: 24px; text-align: center">Welcome</p>' } },
  ],
};
