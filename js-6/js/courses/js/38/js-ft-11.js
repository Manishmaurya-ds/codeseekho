export default {
  id: 'js-ft-11',
  title: { en: 'Final exam 1: the library', hi: 'Final exam 1: library' },
  blocks: [
    { en: 'The three final exams are like the first task at a new job: you get a page, a list of wishes, and nobody tells you the steps. Everything is asked in **one** task. Take your time, build one wish after the other, and test after each.', hi: 'Teen final exams naye job ke pehle task jaise: page, wishes ki list, aur steps koi nahi batata. Sab kuch **ek** task mein. Time lo, ek-ek wish banao, har ek ke baad test.' },
    { result: 0 },
    { exercise: { task: { en: 'Build the library for the data in the code. **1.** `#books` shows each book: `<li data-id="1"><span>Title<small>Author</small></span><button>Borrow</button></li>`. **2.** `#info` shows `4 of 5 free`. **3.** `#find` filters by title or author (big and small do not matter). **4.** `Borrow` moves the book to `#mine` (there the button is called `Return`), and it can no longer be borrowed: button `disabled` with the text `Taken`. **5.** At most 2 books at a time; the third attempt shows `You can only borrow 2 books` in `#hint`; when a book is returned the hint disappears. **6.** Borrowed books survive a reload: ids under `borrowed` in `localStorage`.', hi: 'Code ke data se library banao. **1.** `#books` mein har book: `<li data-id="1"><span>Title<small>Author</small></span><button>Borrow</button></li>`. **2.** `#info`: `4 of 5 free`. **3.** `#find` title ya author se filter (bada-chhota same). **4.** `Borrow` book ko `#mine` mein laaye (wahan button `Return`), phir borrow nahi: button `disabled`, text `Taken`. **5.** Ek saath zyada se zyada 2; teesri koshish par `#hint` mein `You can only borrow 2 books`; return par hint gayab. **6.** Reload ke baad bhi: ids `localStorage` mein `borrowed`.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font-family: Georgia, serif; background: #f4f1ea; color: #22303c; }
  main { max-width: 520px; margin: auto; padding: 22px; }
  header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; } h1 { font-size: 1.6rem; margin: 0; } h2 { font-size: 1.1rem; margin: 22px 0 8px; } #info { margin: 0; color: #6b7a86; }
  #find { width: 100%; box-sizing: border-box; font: inherit; padding: 11px 14px; border: 1px solid #cfc7b6; border-radius: 8px; margin: 14px 0; background: white; }
  ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
  li { background: white; border-left: 5px solid #2f6f73; border-radius: 6px; padding: 11px 14px; display: flex; justify-content: space-between; gap: 10px; align-items: center; box-shadow: 0 1px 3px #0002; }
  small { display: block; color: #6b7a86; } button { font: 600 .85rem system-ui; border: 0; border-radius: 6px; padding: 8px 12px; background: #2f6f73; color: white; cursor: pointer; } button:disabled { background: #c9c9c4; } #mine li { border-color: #c4722c; } #hint { color: #a33; min-height: 1.2em; }
}
</style>
<main>
  <header><h1>City library</h1><p id="info"></p></header>
  <input id="find" type="search" placeholder="Title or author" aria-label="Search">
  <ul id="books"></ul>
  <section><h2>My books</h2><ul id="mine"></ul><p id="hint"></p></section>
</main>`, starter: `const books = [
  { id: 1, title: 'The Tea Road', author: 'Mira Nair' },
  { id: 2, title: 'Rivers of Light', author: 'Dev Anand' },
  { id: 3, title: 'Small Machines', author: 'Asha Rao' },
  { id: 4, title: 'The Quiet Hill', author: 'Tara Rao' },
  { id: 5, title: 'Night Trains', author: 'Imran Khan' },
];

// your library`, solution: `const books = [
  { id: 1, title: 'The Tea Road', author: 'Mira Nair' },
  { id: 2, title: 'Rivers of Light', author: 'Dev Anand' },
  { id: 3, title: 'Small Machines', author: 'Asha Rao' },
  { id: 4, title: 'The Quiet Hill', author: 'Tara Rao' },
  { id: 5, title: 'Night Trains', author: 'Imran Khan' },
];

const $ = (selector) => document.querySelector(selector);
const MAX = 2;
let borrowed = JSON.parse(localStorage.getItem('borrowed') ?? '[]');

function row(book, text, disabled = false) {
  const li = document.createElement('li');
  li.dataset.id = book.id;
  const span = document.createElement('span');
  const author = document.createElement('small');
  author.textContent = book.author;
  span.append(book.title, author);
  const button = document.createElement('button');
  button.textContent = text;
  button.disabled = disabled;
  li.append(span, button);
  return li;
}

function draw() {
  const q = $('#find').value.trim().toLowerCase();
  const found = books.filter((b) =>
    \`\${b.title} \${b.author}\`.toLowerCase().includes(q),
  );
  $('#books').replaceChildren(
    ...found.map((b) => {
      const taken = borrowed.includes(b.id);
      return row(b, taken ? 'Taken' : 'Borrow', taken);
    }),
  );
  $('#mine').replaceChildren(
    ...borrowed.map((id) =>
      row(
        books.find((b) => b.id === id),
        'Return',
      ),
    ),
  );
  $('#info').textContent =
    \`\${books.length - borrowed.length} of \${books.length} free\`;
}

function change(ids, hint = '') {
  borrowed = ids;
  localStorage.setItem('borrowed', JSON.stringify(ids));
  $('#hint').textContent = hint;
  draw();
}

$('#find').addEventListener('input', draw);
$('#books').addEventListener('click', (e) => {
  if (!e.target.closest('button')) return;
  const id = Number(e.target.closest('li').dataset.id);
  if (borrowed.length >= MAX)
    change(borrowed, \`You can only borrow \${MAX} books\`);
  else change([...borrowed, id]);
});
$('#mine').addEventListener('click', (e) => {
  if (!e.target.closest('button')) return;
  const id = Number(e.target.closest('li').dataset.id);
  change(borrowed.filter((x) => x !== id));
});
draw();`, test: `return jsx({"do":[["x","[document.querySelectorAll('#books li').length, see('#info'), see('#books li small'), see('#books li button')]"],["input","#find","rao"],["x","[...document.querySelectorAll('#books li')].map((li) => li.dataset.id)"],["input","#find",""],["click","#books [data-id=\\"2\\"] button"],["x","[see('#info'), see('#mine button'), see('#books [data-id=\\"2\\"] button'), document.querySelector('#books [data-id=\\"2\\"] button').disabled, localStorage.getItem('borrowed')]"],["click","#books [data-id=\\"5\\"] button"],["click","#books [data-id=\\"1\\"] button"],["x","[see('#hint'), document.querySelectorAll('#mine li').length]"],["click","#mine [data-id=\\"2\\"] button"],["x","[see('#hint'), see('#info'), [...document.querySelectorAll('#mine li')].map((li) => li.dataset.id)]"]]},["[5, \\"5 of 5 free\\", [\\"Mira Nair\\", \\"Dev Anand\\", \\"Asha Rao\\", \\"Tara Rao\\", \\"Imran Khan\\"], [\\"Borrow\\", \\"Borrow\\", \\"Borrow\\", \\"Borrow\\", \\"Borrow\\"]]","[\\"3\\", \\"4\\"]","[\\"4 of 5 free\\", \\"Return\\", \\"Taken\\", true, \\"[2]\\"]","[\\"You can only borrow 2 books\\", 2]","[\\"\\", \\"4 of 5 free\\", [\\"5\\"]]"]);` } },
  ],
};
