export default {
  id: 'many-backgrounds',
  title: { en: 'Layers, and the short form', hi: 'Kai parat, aur chhota roop' },
  blocks: [
    { en: 'One box can have many grounds, separated by commas. The **first** one is on top. The short form is `background: image position / size repeat attachment origin clip colour`; the colour may only stand in the last layer.', hi: 'Ek box ki kai zameen ho sakti hain, comma se. **Pehli** sabse upar. Chhota roop: `background: image position / size repeat attachment origin clip colour`; rang sirf aakhri parat mein.' },
    { title: { en: 'The trick of every big website: a dark veil over the photo', hi: 'Har badi website ki trick: photo par gehra parda' }, code: `.hero {
  background:
    linear-gradient(transparent, rgb(0 0 0 / 80%)),
    url("photos/city.jpg") center / cover no-repeat;
}`, html: `<style data-cs>
@layer base {
  .hero { min-height: 260px; display: grid; align-content: end; padding: 28px; color: white; box-sizing: border-box; }
  .hero a { color: white; }
}
</style>
<div class="hero"><h1>Read me on every photo</h1><a href="#x">Next</a></div>` },
    { how: { en: 'The gradient is the first layer, so it lies on top: at the top see-through, at the bottom almost black. That is where the letters stand, so everybody can read them.', hi: 'Gradient pehli parat, isliye upar: upar paardarshi, neeche lagbhag kaala. Wahin akshar hain, isliye sab padh sakte hain.' } },
    { exercise: { task: { en: 'A veil of the same darkness everywhere: `linear-gradient(rgb(0 0 0 / 50%), rgb(0 0 0 / 50%))` over `photos/coffee.jpg`, middle, `cover`.', hi: 'Har jagah barabar gehra parda: `photos/coffee.jpg` (beech, `cover`) par `linear-gradient(rgb(0 0 0 / 50%), rgb(0 0 0 / 50%))`.' }, html: `<style data-cs>
@layer base {
  .hero { min-height: 260px; display: grid; align-content: end; padding: 28px; color: white; box-sizing: border-box; }
  .hero a { color: white; }
}
</style>
<div class="hero"><h1>Read me on every photo</h1><a href="#x">Next</a></div>`, starter: '', test: 'return sheet(".hero {\\n  background: linear-gradient(rgb(0 0 0 / 50%), rgb(0 0 0 / 50%)), url(\\"photos/coffee.jpg\\") center / cover;\\n}");', solution: `.hero {
  background: linear-gradient(rgb(0 0 0 / 50%), rgb(0 0 0 / 50%)), url("photos/coffee.jpg") center / cover;
}` } },
    { exercise: { task: { en: 'Everything in one line: `pics/pattern.svg`, top left, `40px` big, repeated, on `#12304a`.', hi: 'Sab ek line mein: `pics/pattern.svg`, top left, `40px`, dohraata, `#12304a` par.' }, html: `<style data-cs>
@layer base {
  .hero { min-height: 260px; display: grid; align-content: end; padding: 28px; color: white; box-sizing: border-box; }
  .hero a { color: white; }
}
</style>
<div class="hero"><h1>Read me on every photo</h1><a href="#x">Next</a></div>`, starter: '', test: 'return sheet(".hero {\\n  background: url(\\"pics/pattern.svg\\") top left / 40px repeat #12304a;\\n}");', solution: `.hero {
  background: url("pics/pattern.svg") top left / 40px repeat #12304a;
}` } },
    { exercise: { task: { en: 'Two pictures and a colour: `pics/chai.svg` on the right at the bottom, `80px`, once; behind it `photos/hills.jpg`, middle, `cover`.', hi: 'Do pictures: `pics/chai.svg` right neeche, `80px`, ek baar; peeche `photos/hills.jpg`, beech, `cover`.' }, html: `<style data-cs>
@layer base {
  .hero { min-height: 260px; display: grid; align-content: end; padding: 28px; color: white; box-sizing: border-box; }
  .hero a { color: white; }
}
</style>
<div class="hero"><h1>Read me on every photo</h1><a href="#x">Next</a></div>`, starter: '', test: 'return sheet(".hero {\\n  background: url(\\"pics/chai.svg\\") right bottom / 80px no-repeat, url(\\"photos/hills.jpg\\") center / cover;\\n}");', solution: `.hero {
  background: url("pics/chai.svg") right bottom / 80px no-repeat, url("photos/hills.jpg") center / cover;
}` } },
    { exercise: { task: { en: 'The layers can also be mixed like in a photo program: photo `photos/peaks.jpg` with the colour `teal` below, `background-blend-mode: luminosity`, size `cover`.', hi: 'Parat photo program ki tarah mil sakti hain: photo `photos/peaks.jpg`, neeche rang `teal`, `background-blend-mode: luminosity`, size `cover`.' }, html: `<style data-cs>
@layer base {
  .hero { min-height: 260px; display: grid; align-content: end; padding: 28px; color: white; box-sizing: border-box; }
  .hero a { color: white; }
}
</style>
<div class="hero"><h1>Read me on every photo</h1><a href="#x">Next</a></div>`, starter: '', test: 'return sheet(".hero {\\n  background-image: url(\\"photos/peaks.jpg\\");\\n  background-color: teal;\\n  background-size: cover;\\n  background-blend-mode: luminosity;\\n}");', solution: `.hero {
  background-image: url("photos/peaks.jpg");
  background-color: teal;
  background-size: cover;
  background-blend-mode: luminosity;
}` } },
    { quiz: [{ q: { en: 'Two layers: `background: url(a.png), url(b.png)`. Which one is on top?', hi: 'Do parat: `background: url(a.png), url(b.png)`. Upar kaunsi?' }, options: ['a.png', 'b.png', { en: 'They are side by side', hi: 'Saath-saath' }], answer: 0, why: { en: 'The first in the list lies on top.', hi: 'List mein pehli upar.' } }] },
  ],
};
