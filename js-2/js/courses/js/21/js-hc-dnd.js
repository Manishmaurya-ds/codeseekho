export default {
  id: 'js-hc-dnd',
  title: { en: 'Sort by dragging: a board', hi: 'Drag se sort: board' },
  blocks: [
    { en: `Task boards, playlists, galleries: people want to drag things. Two ways:

1. **HTML drag and drop**: \`draggable="true"\`, events \`dragstart\`, \`dragover\` (with \`preventDefault()\`), \`drop\`, \`dragend\`. Little code, but it does not work with fingers on many phones.
2. **Pointer events** (\`pointerdown/move/up\`): more code, works everywhere. Libraries do it like this.

And for everybody without a mouse: buttons "up", "down", "to Done". Without them your board is closed for many people.

The state is again plain data: \`{ todo: ['A'], doing: [], done: [] }\`. Dragging only calls \`move(card, column)\`.`, hi: `Task boards, playlists, galleries: log cheezein kheenchna chahte hain. Do tareeke:

1. **HTML drag and drop**: \`draggable="true"\`, events \`dragstart\`, \`dragover\` (\`preventDefault()\` ke saath), \`drop\`, \`dragend\`. Kam code, par kai phones par ungli se nahi chalta.
2. **Pointer events** (\`pointerdown/move/up\`): zyada code, har jagah chalta. Libraries aise hi karti hain.

Aur jinke paas mouse nahi: buttons "up", "down", "to Done". Unke bina board bahut logon ke liye band hai.

State phir simple data: \`{ todo: ['A'], doing: [], done: [] }\`. Drag sirf \`move(card, column)\` bulata hai.` },
    { exercise: { task: { en: 'Make the board work with HTML drag and drop: a card dropped on a column moves to its end. While something is over a column, it has the class `over`.', hi: 'Board ko HTML drag and drop se chalao: column par chhoda card uske ant mein jaaye. Upar ho tab column par class `over`.' }, html: `<style data-cs>
@layer base {
  .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; } section { min-height: 170px; padding: 10px; border-radius: 14px; background: #eceff4; } section.over { background: #dbeafe; } h3 { margin: 0 0 8px; font-size: 15px; } section p { margin: 0 0 8px; padding: 10px; border-radius: 10px; background: white; cursor: grab; font-size: 14px; }
}
</style>
<div class="board"><section data-col="todo"><h3>To do</h3><p draggable="true" id="a">Write text</p><p draggable="true" id="b">Take photos</p></section><section data-col="doing"><h3>Doing</h3></section><section data-col="done"><h3>Done</h3></section></div>`, starter: '', solution: `let dragged = null;
document.addEventListener('dragstart', (e) => {
  dragged = e.target.closest('p');
});
for (const col of document.querySelectorAll('section')) {
  col.addEventListener('dragover', (e) => {
    e.preventDefault();
    col.classList.add('over');
  });
  col.addEventListener('dragleave', () => col.classList.remove('over'));
  col.addEventListener('drop', (e) => {
    e.preventDefault();
    col.classList.remove('over');
    if (dragged) col.append(dragged);
    dragged = null;
  });
}`, test: `return jsx({"do":[["drop","#a","[data-col=\\"done\\"]"],["x","[...document.querySelectorAll('section')].map((s) => [...s.querySelectorAll('p')].map((p) => p.id).join())"],["drop","#b","[data-col=\\"doing\\"]"],["x","[...document.querySelectorAll('section')].map((s) => [...s.querySelectorAll('p')].map((p) => p.id).join())"],["x","document.querySelectorAll('.over').length"]]},["[\\"b\\", \\"\\", \\"a\\"]","[\\"\\", \\"b\\", \\"a\\"]","0"]);` } },
    { exercise: { task: { en: `Write the function \`moveCard\`. The board as data: take the card out of its column and put it at \`index\` of the column \`to\`. The old board stays unchanged.

- \`moveCard({ todo: ['A', 'B'], done: ['C'] }, 'A', 'done', 0)\` → \`{ todo: ["B"], done: ["A", "C"] }\`
- \`moveCard({ todo: ['A', 'B', 'C'] }, 'C', 'todo', 0)\` → \`{ todo: ["C", "A", "B"] }\``, hi: `Function \`moveCard\` likho. Board data mein: card ko uske column se nikalo, \`to\` column ke \`index\` par daalo. Purana board na badle.

- \`moveCard({ todo: ['A', 'B'], done: ['C'] }, 'A', 'done', 0)\` → \`{ todo: ["B"], done: ["A", "C"] }\`
- \`moveCard({ todo: ['A', 'B', 'C'] }, 'C', 'todo', 0)\` → \`{ todo: ["C", "A", "B"] }\`` }, html: `<style data-cs>
@layer base {
  .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; } section { min-height: 170px; padding: 10px; border-radius: 14px; background: #eceff4; } section.over { background: #dbeafe; } h3 { margin: 0 0 8px; font-size: 15px; } section p { margin: 0 0 8px; padding: 10px; border-radius: 10px; background: white; cursor: grab; font-size: 14px; }
}
</style>
<div class="board"><section data-col="todo"><h3>To do</h3><p draggable="true" id="a">Write text</p><p draggable="true" id="b">Take photos</p></section><section data-col="doing"><h3>Doing</h3></section><section data-col="done"><h3>Done</h3></section></div>`, starter: `function moveCard(board, card, to, index) {
  
}`, solution: `function moveCard(board, card, to, index) {
  const next = Object.fromEntries(
    Object.entries(board).map(([k, v]) => [k, v.filter((c) => c !== card)]),
  );
  next[to].splice(index, 0, card);
  return next;
}`, test: `return jsx({"f":"moveCard","args":["{ todo: ['A', 'B'], done: ['C'] }, 'A', 'done', 0","{ todo: ['A', 'B', 'C'] }, 'C', 'todo', 0","{ a: ['x'], b: [] }, 'x', 'b', 0"]},[["{ todo: [\\"B\\"], done: [\\"A\\", \\"C\\"] }","{ done: [\\"A\\", \\"C\\"], todo: [\\"B\\"] }"],"{ todo: [\\"C\\", \\"A\\", \\"B\\"] }","{ a: [], b: [\\"x\\"] }"]);` } },
    { exercise: { task: { en: `Write the function \`insertIndex\`. Where does the card belong? \`middles\` are the y positions of the middles of the other cards from top to bottom, \`y\` is the pointer.

- \`insertIndex([20, 60, 100], 70)\` → \`2\`
- \`insertIndex([20, 60, 100], 5)\` → \`0\``, hi: `Function \`insertIndex\` likho. Card kahan aaye? \`middles\` baaki cards ke beech ke y (upar se neeche), \`y\` pointer.

- \`insertIndex([20, 60, 100], 70)\` → \`2\`
- \`insertIndex([20, 60, 100], 5)\` → \`0\`` }, html: `<style data-cs>
@layer base {
  .board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; } section { min-height: 170px; padding: 10px; border-radius: 14px; background: #eceff4; } section.over { background: #dbeafe; } h3 { margin: 0 0 8px; font-size: 15px; } section p { margin: 0 0 8px; padding: 10px; border-radius: 10px; background: white; cursor: grab; font-size: 14px; }
}
</style>
<div class="board"><section data-col="todo"><h3>To do</h3><p draggable="true" id="a">Write text</p><p draggable="true" id="b">Take photos</p></section><section data-col="doing"><h3>Doing</h3></section><section data-col="done"><h3>Done</h3></section></div>`, starter: `function insertIndex(middles, y) {
  
}`, solution: `function insertIndex(middles, y) {
  const i = middles.findIndex((m) => y < m);
  return i === -1 ? middles.length : i;
}`, test: 'return jsx({"f":"insertIndex","args":["[20, 60, 100], 70","[20, 60, 100], 5","[20, 60, 100], 200","[], 10"]},["2","0","3","0"]);' } },
  ],
};
