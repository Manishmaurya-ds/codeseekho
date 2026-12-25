export default {
  id: 'learn-router',
  title: { en: 'Many pages in one file: the router', hi: 'Ek file mein kai pages: router' },
  blocks: [
    { en: `The site has a home page, a page for each day, a quiz, a board. But there is only one \`index.html\`. The part of the address after \`#\` says what to show:

\`#/\` home, \`#/day/4\` day 4, \`#/quiz/4\` its quiz.

Changing the part after \`#\` does not load the page again, but the browser remembers it: the back button works, and every place can be shared as a link. The event is called \`hashchange\`. The piece of code that listens and draws the right page is a **router**, and you need only fifteen lines.`, hi: `Site mein home page, har din ka page, quiz, board. Par \`index.html\` ek hi hai. Address ka \`#\` ke baad ka hissa batata hai kya dikhana hai:

\`#/\` home, \`#/day/4\` din 4, \`#/quiz/4\` uska quiz.

\`#\` ke baad ka hissa badalne se page dobara load nahi hota, par browser yaad rakhta hai: back button chalta hai, aur har jagah link ki tarah share hoti hai. Event ka naam \`hashchange\`. Jo code sun ke sahi page banata hai woh **router** hai, aur sirf pandrah line lagti hain.` },
    { title: { en: 'A router with three pages', hi: 'Teen pages wala router' }, code: `<style>
  body { margin: 0; font: 17px/1.6 Georgia, serif; background: #fbf7ef; color: #2a2521; }
  nav { display: flex; gap: 8px; padding: 12px; background: #2a2521; }
  nav a { color: #f6eedd; padding: 6px 14px; border-radius: 99px; text-decoration: none; }
  nav a.on { background: #a3472f; }
  main { padding: 20px; min-height: 180px; }
</style>
<nav><a href="#/">Home</a><a href="#/day/4">Day 4</a><a href="#/board">Board</a></nav>
<main id="app"></main>
<script>
  const routes = {
    home: () => '<h1>Welcome</h1><p>Choose a day.</p>',
    day: (n) => \`<h1>Day \${n}</h1><p>The words of day \${n} stand here.</p><p><a href="#/day/\${Number(n) + 1}">Next day</a></p>\`,
    board: () => '<h1>Board</h1><p>Who learned the most?</p>',
  };
  function go(address) {
    const [name, value] = address.replace(/^#\\/?/, '').split('/');
    const page = routes[name || 'home'] || (() => '<h1>Not found</h1>');
    app.innerHTML = page(value);
    for (const a of document.querySelectorAll('nav a')) a.classList.toggle('on', a.getAttribute('href') === address);
    scrollTo(0, 0);
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#/"]');
    if (a) { e.preventDefault(); go(a.getAttribute('href')); }
  });
  go('#/');
</script>` },
    { how: { en: `1. \`routes\` is an object: the name of the page points to the function that makes it.
2. \`replace(/^#\\/?/, '')\` takes \`#/\` away, \`split('/')\` cuts the rest: \`day/4\` becomes \`day\` and \`4\`.
3. An unknown name gives the page "Not found" instead of an error.
4. In this preview a click is caught by hand. On your own site two lines are enough: \`addEventListener('hashchange', () => go(location.hash)); go(location.hash);\``, hi: `1. \`routes\` object hai: page ka naam us function par jaata hai jo use banata hai.
2. \`replace(/^#\\/?/, '')\` \`#/\` hataata hai, \`split('/')\` baaki kaatta hai: \`day/4\` se \`day\` aur \`4\`.
3. Anjaan naam par error nahi, "Not found" page.
4. Is preview mein click haath se pakda hai. Apni site par do line kaafi: \`addEventListener('hashchange', () => go(location.hash)); go(location.hash);\`` } },
    { quiz: [{ q: { en: '? Why `#/day/4` and not `day-4.html`?', hi: '`day-4.html` ki jagah `#/day/4` kyun?' }, options: [{ en: 'It is safer', hi: 'Zyada surakshit' }, { en: 'One file serves all days, and the back button still works', hi: 'Ek file saare din dikhati hai, aur back button phir bhi chalta hai' }, { en: 'Google likes it more', hi: 'Google ko zyada pasand' }, { en: 'It loads more pictures', hi: 'Zyada pictures load hoti hain' }], answer: 1, why: { en: 'For search engines real pages are better. A learning app needs them less.', hi: 'Search engine ke liye asli pages behtar hain. Learning app ko kam zaroorat.' } }] },
    { exercise: { task: { en: `\`parse(hash)\` takes the address apart: \`#/quiz/7\` gives \`{ name: 'quiz', value: '7' }\`, \`#/\` and an empty text give \`{ name: 'home', value: undefined }\`.`, hi: `\`parse(hash)\` address ko tode: \`#/quiz/7\` se \`{ name: 'quiz', value: '7' }\`, \`#/\` aur khaali text se \`{ name: 'home', value: undefined }\`.` }, starter: `<p>Where am I?</p>
<script>
  function parse(hash) {

  }
</script>`, test: `return ck([["js:parse('#/quiz/7').name === 'quiz' && parse('#/quiz/7').value === '7'","#/quiz/7 is the page quiz with the value 7.","#/quiz/7 yaani page quiz, value 7."],["js:parse('#/').name === 'home' && parse('').name === 'home' && parse('#/board').name === 'board'","Nothing after #/ means home.","#/ ke baad kuch nahi matlab home."]]);`, solution: `<p>Where am I?</p>
<script>
  function parse(hash) {
    const [name, value] = hash.replace(/^#\\/?/, '').split('/');
    return { name: name || 'home', value };
  }
</script>` } },
    { exercise: { task: { en: '`render(name, value)` writes the page into `#app`: the function in `routes` with this name, or `<h1>Not found</h1>`.', hi: '`render(name, value)` `#app` mein page likhe: `routes` mein is naam ka function, warna `<h1>Not found</h1>`.' }, starter: `<main id="app"></main>
<script>
  const routes = { home: () => '<h1>Home</h1>', day: (n) => \`<h1>Day \${n}</h1>\` };
  function render(name, value) {

  }
</script>`, test: `return ck([["js:(render('day', 12), $('#app h1').textContent === 'Day 12')","render('day', 12) should show Day 12.","render('day', 12) se Day 12 dikhe."],["js:(render('xyz'), $('#app h1').textContent === 'Not found')","An unknown page shows Not found.","Anjaan page par Not found."]]);`, solution: `<main id="app"></main>
<script>
  const routes = { home: () => '<h1>Home</h1>', day: (n) => \`<h1>Day \${n}</h1>\` };
  function render(name, value) {
    app.innerHTML = routes[name] ? routes[name](value) : '<h1>Not found</h1>';
  }
</script>` } },
    { exercise: { task: { en: 'Mark the current link: `mark(address)` gives `aria-current="page"` to the `nav` link with exactly this `href` and takes it from all others.', hi: 'Abhi wala link: `mark(address)` theek is `href` wale `nav` link ko `aria-current="page"` de, baaki sabse hata de.' }, starter: `<nav><a href="#/" aria-current="page">Home</a> <a href="#/board">Board</a></nav>
<script>
  function mark(address) {

  }
</script>`, test: `return ck([["js:(mark('#/board'), $$('nav a').map((a) => a.getAttribute('aria-current') || '-').join() === '-,page')","Only Board should be marked now.","Ab sirf Board mark ho."],["js:(mark('#/day/3'), $$('nav a[aria-current]').length === 0)","On a page without a link in the bar nothing is marked.","Jis page ka link bar mein nahi, wahan kuch mark nahi."]]);`, solution: `<nav><a href="#/" aria-current="page">Home</a> <a href="#/board">Board</a></nav>
<script>
  function mark(address) {
    for (const a of document.querySelectorAll('nav a')) {
      if (a.getAttribute('href') === address) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
  }
</script>` } },
  ],
};
