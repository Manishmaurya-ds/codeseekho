export default {
  id: 'scroll-snapping',
  title: { en: 'Pages that click into place: scroll snap', hi: 'Khat se ruke: scroll snap' },
  blocks: [
    { en: 'Like the photos on your phone: you push, and the next one stops exactly in place. The **parent** gets `scroll-snap-type: x mandatory` (direction and strictness), each **child** `scroll-snap-align: center` or `start`. No JavaScript.', hi: 'Phone ki photos jaisa: khiskao, agli bilkul sahi jagah ruke. **Parent** par `scroll-snap-type: x mandatory` (disha aur sakhti), har **bachche** par `scroll-snap-align: center` ya `start`. JavaScript nahi.' },
    { title: { en: 'Push it with the finger or the mouse wheel', hi: 'Ungli ya mouse wheel se khiskao' }, code: `.film { scroll-snap-type: x mandatory; }
.film img { scroll-snap-align: center; }`, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 12px; overflow-x: auto; } .film img { flex: 0 0 80%; height: 200px; object-fit: cover; border-radius: 16px; }
}
</style>
<div class="film"><img src="photos/sea.jpg" alt="Sea"><img src="photos/cat.jpg" alt="Cat"><img src="photos/hills.jpg" alt="Hills"><img src="photos/city.jpg" alt="City"></div>` },
    { how: { en: '`mandatory`: it always stops at a picture. `proximity`: only if it is near anyway.', hi: '`mandatory`: hamesha picture par ruke. `proximity`: sirf jab waise bhi paas ho.' } },
    { exercise: { task: { en: 'Pictures stop at the left edge (`start`), strictly along x.', hi: 'Pictures left kinare par ruken (`start`), x par sakhti se.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 12px; overflow-x: auto; } .film img { flex: 0 0 80%; height: 200px; object-fit: cover; border-radius: 16px; }
}
</style>
<div class="film"><img src="photos/sea.jpg" alt="Sea"><img src="photos/cat.jpg" alt="Cat"><img src="photos/hills.jpg" alt="Hills"><img src="photos/city.jpg" alt="City"></div>`, starter: '', test: 'return sheet(".film {\\n  scroll-snap-type: x mandatory;\\n}\\n.film img {\\n  scroll-snap-align: start;\\n}");', solution: `.film {
  scroll-snap-type: x mandatory;
}
.film img {
  scroll-snap-align: start;
}` } },
    { exercise: { task: { en: 'Gently (`x proximity`), in the middle, and nobody can fly over several pictures with one push: `scroll-snap-stop: always`.', hi: 'Narmi se (`x proximity`), beech mein, aur ek jhatke mein kai pictures paar na ho: `scroll-snap-stop: always`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 12px; overflow-x: auto; } .film img { flex: 0 0 80%; height: 200px; object-fit: cover; border-radius: 16px; }
}
</style>
<div class="film"><img src="photos/sea.jpg" alt="Sea"><img src="photos/cat.jpg" alt="Cat"><img src="photos/hills.jpg" alt="Hills"><img src="photos/city.jpg" alt="City"></div>`, starter: '', test: 'return sheet(".film {\\n  scroll-snap-type: x proximity;\\n}\\n.film img {\\n  scroll-snap-align: center;\\n  scroll-snap-stop: always;\\n}");', solution: `.film {
  scroll-snap-type: x proximity;
}
.film img {
  scroll-snap-align: center;
  scroll-snap-stop: always;
}` } },
    { exercise: { task: { en: '`start`, but 24 pixels away from the edge: `scroll-padding-left: 24px` for the parent, `x mandatory`.', hi: '`start`, par kinare se 24 pixel door: parent par `scroll-padding-left: 24px`, `x mandatory`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 12px; overflow-x: auto; } .film img { flex: 0 0 80%; height: 200px; object-fit: cover; border-radius: 16px; }
}
</style>
<div class="film"><img src="photos/sea.jpg" alt="Sea"><img src="photos/cat.jpg" alt="Cat"><img src="photos/hills.jpg" alt="Hills"><img src="photos/city.jpg" alt="City"></div>`, starter: '', test: 'return sheet(".film {\\n  scroll-snap-type: x mandatory;\\n  scroll-padding-left: 24px;\\n}\\n.film img {\\n  scroll-snap-align: start;\\n}");', solution: `.film {
  scroll-snap-type: x mandatory;
  scroll-padding-left: 24px;
}
.film img {
  scroll-snap-align: start;
}` } },
    { exercise: { task: { en: 'The third picture is seen first when the page opens: `scroll-initial-target: nearest`.', hi: 'Page khulte hi teesri picture dikhe: `scroll-initial-target: nearest`.' }, html: `<style data-cs>
@layer base {
  .film { display: flex; gap: 12px; overflow-x: auto; } .film img { flex: 0 0 80%; height: 200px; object-fit: cover; border-radius: 16px; }
}
</style>
<div class="film"><img src="photos/sea.jpg" alt="Sea"><img src="photos/cat.jpg" alt="Cat"><img src="photos/hills.jpg" alt="Hills"><img src="photos/city.jpg" alt="City"></div>`, starter: '', test: 'return sheet(".film img:nth-child(3) {\\n  scroll-initial-target: nearest;\\n}");', solution: `.film img:nth-child(3) {
  scroll-initial-target: nearest;
}` } },
    { quiz: [{ q: { en: 'The children have `scroll-snap-align`, but nothing clicks. What is missing?', hi: 'Bachchon par `scroll-snap-align`, par kuch nahi rukta. Kya nahi hai?' }, options: [{ en: '`scroll-snap-type` for the parent', hi: 'Parent par `scroll-snap-type`' }, '`scroll-behavior: smooth`', { en: 'A larger `gap`', hi: 'Bada `gap`' }], answer: 0, why: { en: 'The parent decides whether there is any snapping at all.', hi: 'Parent tay karta hai ki snap ho bhi ya nahi.' } }] },
  ],
};
