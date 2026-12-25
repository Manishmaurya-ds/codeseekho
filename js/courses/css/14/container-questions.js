export default {
  id: 'container-questions',
  title: { en: 'Ask the box, not the screen', hi: 'Screen se nahi, box se poochho' },
  blocks: [
    { en: `A card stands sometimes in a wide main part, sometimes in a narrow side bar. The screen is the same, the room is not. With **container queries** the card asks its parent:

1. \`container-type: inline-size\` makes the parent a container that can be asked for its width.
2. \`@container (min-width: 400px) { … }\` holds for things inside, if the parent is at least that wide.
3. With \`container-name\` you can ask a certain one: \`@container shelf (…)\`.

And there are units: \`1cqi\` is a hundredth of the container's width; also \`cqw\`, \`cqh\`, \`cqb\`, \`cqmin\`, \`cqmax\`.`, hi: `Card kabhi chaude hisse mein, kabhi patli side bar mein. Screen wahi, jagah alag. **Container query** se card apne parent se poochhta hai:

1. \`container-type: inline-size\` parent ko container banata hai jisse chaudai poochh sakte ho.
2. \`@container (min-width: 400px) { … }\` andar ki cheezon par, agar parent itna chauda.
3. \`container-name\` se kisi khaas se: \`@container shelf (…)\`.

Aur units: \`1cqi\` container ki chaudai ka sauwan hissa; \`cqw\`, \`cqh\`, \`cqb\`, \`cqmin\`, \`cqmax\` bhi.` },
    { title: { en: 'The same card, twice, and each knows its room', hi: 'Wahi card do baar, har ek apni jagah jaanta hai' }, code: `.wide, .slim { container-type: inline-size; }

@container (min-width: 220px) {
  .card { display: flex; align-items: center; }
}`, html: `<style data-cs>
@layer base {
  .wide { width: 100%; } .slim { width: 130px; margin-top: 14px; } .card { background: #fff0dc; } .card img { width: 100px; } .card h3 { margin: 8px; }
}
</style>
<div class="wide"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>
<div class="slim"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>` },
    { how: { en: 'The wide parent has more than 220 pixels: picture and title stand next to each other. In the slim one they stand below each other. Both on the same screen!', hi: 'Chaude parent mein 220 pixel se zyada: picture aur title saath-saath. Patle mein ek ke neeche ek. Dono ek hi screen par!' } },
    { exercise: { task: { en: 'Both parents are containers for the width. If the container is at least `200px` wide, the title is `28px` big.', hi: 'Dono parent chaudai ke container. Container kam se kam `200px` ho to title `28px`.' }, html: `<style data-cs>
@layer base {
  .wide { width: 100%; } .slim { width: 130px; margin-top: 14px; } .card { background: #fff0dc; } .card img { width: 100px; } .card h3 { margin: 8px; }
}
</style>
<div class="wide"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>
<div class="slim"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>`, starter: '', test: 'return sheet(".wide, .slim {\\n  container-type: inline-size;\\n}\\n@container (min-width: 200px) {\\n  .card h3 {\\n    font-size: 28px;\\n  }\\n}");', solution: `.wide, .slim {
  container-type: inline-size;
}
@container (min-width: 200px) {
  .card h3 {
    font-size: 28px;
  }
}` } },
    { exercise: { task: { en: 'With a name: `.wide` is `container: shelf / inline-size`. Only in `shelf`, from `200px`, the card is `gold`.', hi: 'Naam ke saath: `.wide` `container: shelf / inline-size`. Sirf `shelf` mein, `200px` se, card `gold`.' }, html: `<style data-cs>
@layer base {
  .wide { width: 100%; } .slim { width: 130px; margin-top: 14px; } .card { background: #fff0dc; } .card img { width: 100px; } .card h3 { margin: 8px; }
}
</style>
<div class="wide"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>
<div class="slim"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>`, starter: '', test: 'return sheet(".wide {\\n  container: shelf / inline-size;\\n}\\n@container shelf (min-width: 200px) {\\n  .card {\\n    background: gold;\\n  }\\n}");', solution: `.wide {
  container: shelf / inline-size;
}
@container shelf (min-width: 200px) {
  .card {
    background: gold;
  }
}` } },
    { exercise: { task: { en: 'Letters that grow with their box: both parents are containers, the title is `clamp(14px, 8cqi, 40px)`.', hi: 'Akshar jo apne box ke saath badhen: dono parent container, title `clamp(14px, 8cqi, 40px)`.' }, html: `<style data-cs>
@layer base {
  .wide { width: 100%; } .slim { width: 130px; margin-top: 14px; } .card { background: #fff0dc; } .card img { width: 100px; } .card h3 { margin: 8px; }
}
</style>
<div class="wide"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>
<div class="slim"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>`, starter: '', test: 'return sheet(".wide, .slim {\\n  container-type: inline-size;\\n}\\n.card h3 {\\n  font-size: clamp(14px, 8cqi, 40px);\\n}") && ck(["loose",["src:/8cqi/","Use 8cqi","8cqi use karo"]]);', solution: `.wide, .slim {
  container-type: inline-size;
}
.card h3 {
  font-size: clamp(14px, 8cqi, 40px);
}` } },
    { exercise: { task: { en: 'In two properties: `.slim` with `container-type: inline-size` and `container-name: side`; in `side`, up to `150px`, the picture is gone.', hi: 'Do property mein: `.slim` par `container-type: inline-size`, `container-name: side`; `side` mein, `150px` tak, picture gayab.' }, html: `<style data-cs>
@layer base {
  .wide { width: 100%; } .slim { width: 130px; margin-top: 14px; } .card { background: #fff0dc; } .card img { width: 100px; } .card h3 { margin: 8px; }
}
</style>
<div class="wide"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>
<div class="slim"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>`, starter: '', test: 'return sheet(".slim {\\n  container-type: inline-size;\\n  container-name: side;\\n}\\n@container side (max-width: 150px) {\\n  img {\\n    display: none;\\n  }\\n}");', solution: `.slim {
  container-type: inline-size;
  container-name: side;
}
@container side (max-width: 150px) {
  img {
    display: none;
  }
}` } },
    { exercise: { task: { en: `The picture takes half of the container's width: \`50cqw\`, in \`.wide\` as a container.`, hi: 'Picture container ki aadhi chaudai: `50cqw`, `.wide` container.' }, html: `<style data-cs>
@layer base {
  .wide { width: 100%; } .slim { width: 130px; margin-top: 14px; } .card { background: #fff0dc; } .card img { width: 100px; } .card h3 { margin: 8px; }
}
</style>
<div class="wide"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>
<div class="slim"><article class="card"><img src="photos/cup.jpg" alt="Cup"><h3>Morning cup</h3></article></div>`, starter: '', test: 'return sheet(".wide {\\n  container-type: inline-size;\\n}\\n.wide img {\\n  width: 50cqw;\\n}") && ck(["loose",["src:/50cqw/","Use 50cqw","50cqw use karo"]]);', solution: `.wide {
  container-type: inline-size;
}
.wide img {
  width: 50cqw;
}` } },
    { quiz: [{ q: { en: 'Why can a container not ask about itself?', hi: 'Container apne baare mein khud kyun nahi poochh sakta?' }, options: [{ en: 'Because of old browsers', hi: 'Purane browser ki wajah se' }, { en: 'Its size would change by its own answer, without end', hi: 'Apne hi jawab se uska size badalta, bina ant' }, { en: 'It can', hi: 'Poochh sakta hai' }], answer: 1, why: { en: 'So the container is always a parent, and the rules are for its children.', hi: 'Isliye container hamesha parent, rules bachchon ke liye.' } }] },
  ],
};
