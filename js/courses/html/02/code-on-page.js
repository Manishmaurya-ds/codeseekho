export default {
  id: 'code-on-page',
  title: { en: 'Showing code, keys and output', hi: 'Code, keys aur output dikhana' },
  blocks: [
    { en: `Pages about computers use their own elements:

- \`<code>\` a piece of code inside a sentence
- \`<pre><code>\` several lines of code with all spaces
- \`<kbd>\` a key or something the user types
- \`<samp>\` output of a program
- \`<var>\` a variable in maths or code

To **show** a tag on the page, the browser must not read it as a tag. Write \`&lt;\` for \`<\` and \`&gt;\` for \`>\`.`, hi: `Computer wale pages ke apne elements hain:

- \`<code>\` vaakya ke andar code ka tukda
- \`<pre><code>\` spaces ke saath kai lines ka code
- \`<kbd>\` key ya jo user type karta hai
- \`<samp>\` program ka output
- \`<var>\` maths ya code ka variable

Page par tag **dikhane** ke liye browser use tag na samjhe. \`<\` ke liye \`&lt;\` aur \`>\` ke liye \`&gt;\` likho.` },
    { title: { en: 'Keys, code and output', hi: 'Keys, code aur output' }, code: `<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.</p>
<p>The function <code>print()</code> shows text.</p>
<p>The screen says <samp>File not found</samp>.</p>
<p>The area is <var>a</var> × <var>b</var>.</p>` },
    { how: { en: `1. \`kbd\`, \`code\` and \`samp\` use a font with equal letter widths. \`var\` is italic.
2. Every key gets its own \`kbd\`, the plus stands outside.`, hi: `1. \`kbd\`, \`code\` aur \`samp\` mein barabar chaude akshar wala font hota hai. \`var\` tirchha hota hai.
2. Har key ka apna \`kbd\`, plus bahar rehta hai.` } },
    { title: { en: 'A tag that you can read on the page', hi: 'Tag jo page par padha ja sake' }, code: `<p>A paragraph starts with <code>&lt;p&gt;</code>.</p>
<pre><code>for i in range(3):
    print(i)
</code></pre>` },
    { how: { en: `1. \`&lt;\` becomes \`<\` on the page, \`&gt;\` becomes \`>\`.
2. \`pre\` keeps the four spaces before \`print\`, \`code\` says that it is code.`, hi: `1. \`&lt;\` page par \`<\` banta hai, \`&gt;\` \`>\`.
2. \`pre\` \`print\` ke pehle ke chaar space rakhta hai, \`code\` batata hai ki ye code hai.` } },
    { quiz: [{ q: { en: '? You want to show the word `<h1>` on a page. What do you type?', hi: 'Page par `<h1>` shabd dikhana hai. Kya likhoge?' }, options: ['`<h1>`', '`"<h1>"`', '`&lt;h1&gt;`', '`//<h1>`'], answer: 2, why: { en: '`&lt;` and `&gt;` are safe names for `<` and `>`.', hi: '`&lt;` aur `&gt;` `<` aur `>` ke surakshit naam hain.' } }, { q: { en: '? Which element fits "press Enter"?', hi: '"Enter dabao" ke liye kaunsa element?' }, options: ['`<code>`', '`<samp>`', '`<kbd>`', '`<var>`'], answer: 2, why: { en: '`kbd` comes from keyboard.', hi: '`kbd` keyboard se aaya hai.' } }, { q: { en: '? Why `<pre>` around `<code>`?', hi: '`<code>` ke bahar `<pre>` kyun?' }, options: [{ en: 'For colours', hi: 'Rang ke liye' }, { en: 'To keep line breaks and spaces', hi: 'Line breaks aur spaces rakhne ke liye' }, { en: 'To run the code', hi: 'Code chalane ke liye' }, { en: 'To hide it', hi: 'Chhupane ke liye' }], answer: 1, why: { en: '`code` alone would put everything into one line.', hi: 'Akela `code` sab ek line mein kar deta.' } }] },
    { exercise: { task: { en: 'Write the paragraph `Use len() to count.` with `len()` as code.', hi: 'Paragraph `Use len() to count.` likho, `len()` code ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Use \\u003ccode>len()\\u003c/code> to count.\\u003c/p>");', solution: '<p>Use <code>len()</code> to count.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Copy with Ctrl + C.` with each key in its own element.', hi: 'Paragraph `Copy with Ctrl + C.` likho, har key apne element mein.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Copy with \\u003ckbd>Ctrl\\u003c/kbd> + \\u003ckbd>C\\u003c/kbd>.\\u003c/p>");', solution: '<p>Copy with <kbd>Ctrl</kbd> + <kbd>C</kbd>.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `The program answers Wrong password.` with `Wrong password` as output.', hi: 'Paragraph `The program answers Wrong password.` likho, `Wrong password` output ho.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>The program answers \\u003csamp>Wrong password\\u003c/samp>.\\u003c/p>");', solution: '<p>The program answers <samp>Wrong password</samp>.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `Speed is s / t.` with `s` and `t` as variables.', hi: 'Paragraph `Speed is s / t.` likho, `s` aur `t` variables hon.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Speed is \\u003cvar>s\\u003c/var> / \\u003cvar>t\\u003c/var>.\\u003c/p>");', solution: '<p>Speed is <var>s</var> / <var>t</var>.</p>' } },
    { exercise: { task: { en: 'The page should show the text `<br> starts a new line`, but the tag disappears. Repair it.', hi: 'Page par `<br> starts a new line` dikhna chahiye, par tag gayab ho jaata hai. Theek karo.' }, starter: '<p><br> starts a new line</p>', test: 'return same("\\u003cp>&lt;br&gt; starts a new line\\u003c/p>");', solution: '<p>&lt;br&gt; starts a new line</p>' } },
    { exercise: { task: { en: 'Show this HTML on a page with `pre` and `code`: `<p>Hi</p>` in the first line and `<hr>` in the second.', hi: 'Ye HTML page par `pre` aur `code` se dikhao: pehli line mein `<p>Hi</p>`, doosri mein `<hr>`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cpre>\\u003ccode>&lt;p&gt;Hi&lt;/p&gt;\\n&lt;hr&gt;\\u003c/code>\\u003c/pre>");', solution: `<pre><code>&lt;p&gt;Hi&lt;/p&gt;
&lt;hr&gt;</code></pre>` } },
    { exercise: { task: { en: 'Keep the spaces of this Python code: put it into `pre` and `code`.', hi: 'Is Python code ke spaces bachao: `pre` aur `code` mein daalo.' }, starter: `if rain:
    print("umbrella")`, test: 'return same("\\u003cpre>\\u003ccode>if rain:\\n    print(\\"umbrella\\")\\u003c/code>\\u003c/pre>");', solution: `<pre><code>if rain:
    print("umbrella")</code></pre>` } },
    { exercise: { task: { en: 'Write the paragraph `Type exit and press Enter.` Both `exit` and `Enter` are things the user enters.', hi: 'Paragraph `Type exit and press Enter.` likho. `exit` aur `Enter` dono user daalta hai.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Type \\u003ckbd>exit\\u003c/kbd> and press \\u003ckbd>Enter\\u003c/kbd>.\\u003c/p>");', solution: '<p>Type <kbd>exit</kbd> and press <kbd>Enter</kbd>.</p>' } },
    { exercise: { task: { en: 'Write the paragraph `5 < 9 and 9 > 5` with safe names for both signs.', hi: 'Paragraph `5 < 9 and 9 > 5` likho, dono nishaanon ke surakshit naam ke saath.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>5 &lt; 9 and 9 &gt; 5\\u003c/p>") && ck([["src:/&lt;[\\\\s\\\\S]*&gt;/","Write &lt; and &gt; in the code.","Code mein &lt; aur &gt; likho."]]);', solution: '<p>5 &lt; 9 and 9 &gt; 5</p>' } },
    { exercise: { task: { en: 'Write a small help page: `h2` `Shortcuts`, then the paragraphs `F5 loads the page again.` and `Ctrl + U shows the source.` with all keys marked.', hi: 'Chhota help page likho: `h2` `Shortcuts`, phir paragraph `F5 loads the page again.` aur `Ctrl + U shows the source.`, saari keys marked.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ch2>Shortcuts\\u003c/h2>\\n\\u003cp>\\u003ckbd>F5\\u003c/kbd> loads the page again.\\u003c/p>\\n\\u003cp>\\u003ckbd>Ctrl\\u003c/kbd> + \\u003ckbd>U\\u003c/kbd> shows the source.\\u003c/p>");', solution: `<h2>Shortcuts</h2>
<p><kbd>F5</kbd> loads the page again.</p>
<p><kbd>Ctrl</kbd> + <kbd>U</kbd> shows the source.</p>` } },
    { exercise: { task: { en: 'A lesson about links needs an example. Write the paragraph `Write a link like this:` and below it, in `pre` and `code`, the visible text `<a href="home.html">Home</a>`.', hi: 'Links ke lesson ko example chahiye. Paragraph `Write a link like this:` likho aur neeche `pre` aur `code` mein dikhne wala text `<a href="home.html">Home</a>`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cp>Write a link like this:\\u003c/p>\\n\\u003cpre>\\u003ccode>&lt;a href=\\"home.html\\"&gt;Home&lt;/a&gt;\\u003c/code>\\u003c/pre>");', solution: `<p>Write a link like this:</p>
<pre><code>&lt;a href="home.html"&gt;Home&lt;/a&gt;</code></pre>` } },
  ],
};
