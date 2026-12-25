export default {
  id: 'css-pattern-3',
  title: { en: 'Patterns and grounds 3', hi: 'Patterns aur zameen 3' },
  blocks: [
    { en: 'Every pattern here is only gradients. Read the sheet slowly: first the picture, then where it starts, then `/` and how big one tile is.', hi: 'Yahan har pattern sirf gradients hai. Sheet dheere padho: pehle picture, phir kahan se shuru, phir `/` aur ek tile kitni badi.' },
    { h: { en: 'Rays of a poster', hi: 'Poster ki kiranen' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`240px\` high, ground \`radial-gradient(circle, #b91c1c 0 46px, transparent 47px), repeating-conic-gradient(#fcd34d 0 10deg, #fbbf24 10deg 20deg)\``, hi: `Design sheet:

- **\`.p\`**: \`240px\` ooncha, zameen \`radial-gradient(circle, #b91c1c 0 46px, transparent 47px), repeating-conic-gradient(#fcd34d 0 10deg, #fbbf24 10deg 20deg)\`` }, html: `<div class="p">
</div>`, starter: `.p {

}`, test: 'return sheet(".p {\\n  height: 240px;\\n  background: radial-gradient(circle, #b91c1c 0 46px, transparent 47px), repeating-conic-gradient(#fcd34d 0 10deg, #fbbf24 10deg 20deg);\\n}");', solution: `.p {
  height: 240px;
  background: radial-gradient(circle, #b91c1c 0 46px, transparent 47px), repeating-conic-gradient(#fcd34d 0 10deg, #fbbf24 10deg 20deg);
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Falling light through leaves', hi: 'Patton se chhanti roshni' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`220px\` high, corners \`18px\`, ground \`radial-gradient(circle at 20% 30%, rgb(255 255 200 / 55%) 0 26px, transparent 42px), radial-gradient(circle at 65% 20%, rgb(255 255 200 / 40%) 0 18px, transparent 34px), radial-gradient(circle at 80% 70%, rgb(255 255 200 / 50%) 0 30px, transparent 48px), linear-gradient(150deg, #14532d, #3f8f4f)\``, hi: `Design sheet:

- **\`.p\`**: \`220px\` ooncha, kone \`18px\`, zameen \`radial-gradient(circle at 20% 30%, rgb(255 255 200 / 55%) 0 26px, transparent 42px), radial-gradient(circle at 65% 20%, rgb(255 255 200 / 40%) 0 18px, transparent 34px), radial-gradient(circle at 80% 70%, rgb(255 255 200 / 50%) 0 30px, transparent 48px), linear-gradient(150deg, #14532d, #3f8f4f)\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 220px;\\n  border-radius: 18px;\\n  background: radial-gradient(circle at 20% 30%, rgb(255 255 200 / 55%) 0 26px, transparent 42px), radial-gradient(circle at 65% 20%, rgb(255 255 200 / 40%) 0 18px, transparent 34px), radial-gradient(circle at 80% 70%, rgb(255 255 200 / 50%) 0 30px, transparent 48px), linear-gradient(150deg, #14532d, #3f8f4f);\\n}");', solution: `.p {
  height: 220px;
  border-radius: 18px;
  background: radial-gradient(circle at 20% 30%, rgb(255 255 200 / 55%) 0 26px, transparent 42px), radial-gradient(circle at 65% 20%, rgb(255 255 200 / 40%) 0 18px, transparent 34px), radial-gradient(circle at 80% 70%, rgb(255 255 200 / 50%) 0 30px, transparent 48px), linear-gradient(150deg, #14532d, #3f8f4f);
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`' } } },
    { h: { en: 'Blueprint', hi: 'Blueprint' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`220px\` high, ground \`linear-gradient(rgb(255 255 255 / 45%) 2px, transparent 2px) 0 0 / 100px 100px, linear-gradient(90deg, rgb(255 255 255 / 45%) 2px, transparent 2px) 0 0 / 100px 100px, linear-gradient(rgb(255 255 255 / 18%) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, rgb(255 255 255 / 18%) 1px, transparent 1px) 0 0 / 20px 20px, #1a4f9c\``, hi: `Design sheet:

- **\`.p\`**: \`220px\` ooncha, zameen \`linear-gradient(rgb(255 255 255 / 45%) 2px, transparent 2px) 0 0 / 100px 100px, linear-gradient(90deg, rgb(255 255 255 / 45%) 2px, transparent 2px) 0 0 / 100px 100px, linear-gradient(rgb(255 255 255 / 18%) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, rgb(255 255 255 / 18%) 1px, transparent 1px) 0 0 / 20px 20px, #1a4f9c\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 220px;\\n  background: linear-gradient(rgb(255 255 255 / 45%) 2px, transparent 2px) 0 0 / 100px 100px, linear-gradient(90deg, rgb(255 255 255 / 45%) 2px, transparent 2px) 0 0 / 100px 100px, linear-gradient(rgb(255 255 255 / 18%) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, rgb(255 255 255 / 18%) 1px, transparent 1px) 0 0 / 20px 20px, #1a4f9c;\\n}");', solution: `.p {
  height: 220px;
  background: linear-gradient(rgb(255 255 255 / 45%) 2px, transparent 2px) 0 0 / 100px 100px, linear-gradient(90deg, rgb(255 255 255 / 45%) 2px, transparent 2px) 0 0 / 100px 100px, linear-gradient(rgb(255 255 255 / 18%) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, rgb(255 255 255 / 18%) 1px, transparent 1px) 0 0 / 20px 20px, #1a4f9c;
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Moving gradient', hi: 'Chalta gradient' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`220px\` high, corners \`20px\`, ground \`linear-gradient(120deg, #6366f1, #ec4899, #f59e0b, #6366f1) 0 0 / 300% 100%\`, animation \`a 8s linear infinite\`
- \`@keyframes a\`: \`to\` the pattern starts at \`300% 0\``, hi: `Design sheet:

- **\`.p\`**: \`220px\` ooncha, kone \`20px\`, zameen \`linear-gradient(120deg, #6366f1, #ec4899, #f59e0b, #6366f1) 0 0 / 300% 100%\`, animation \`a 8s linear infinite\`
- \`@keyframes a\`: \`to\` pattern \`300% 0\` se shuru` }, html: `<div class="p">
</div>`, starter: `.p {

}
@keyframes a {
  to {

  }
}`, test: 'return sheet(".p {\\n  height: 220px;\\n  border-radius: 20px;\\n  background: linear-gradient(120deg, #6366f1, #ec4899, #f59e0b, #6366f1) 0 0 / 300% 100%;\\n  animation: a 8s linear infinite;\\n}\\n@keyframes a {\\n  to {\\n    background-position: 300% 0;\\n  }\\n}");', solution: `.p {
  height: 220px;
  border-radius: 20px;
  background: linear-gradient(120deg, #6366f1, #ec4899, #f59e0b, #6366f1) 0 0 / 300% 100%;
  animation: a 8s linear infinite;
}
@keyframes a {
  to {
    background-position: 300% 0;
  }
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`, `animation`, `background-position`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`, `animation`, `background-position`' } } },
    { h: { en: 'Waves at the foot of a section', hi: 'Section ke neeche lehrein' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, ground \`#0f766e\`, mask \`radial-gradient(circle at 50% 0, black 0 28px, transparent 29px) 0 100% / 56px 28px repeat-x, linear-gradient(black, black) 0 0 / 100% calc(100% - 27px) no-repeat\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, zameen \`#0f766e\`, mask \`radial-gradient(circle at 50% 0, black 0 28px, transparent 29px) 0 100% / 56px 28px repeat-x, linear-gradient(black, black) 0 0 / 100% calc(100% - 27px) no-repeat\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 200px;\\n  background: #0f766e;\\n  mask: radial-gradient(circle at 50% 0, black 0 28px, transparent 29px) 0 100% / 56px 28px repeat-x, linear-gradient(black, black) 0 0 / 100% calc(100% - 27px) no-repeat;\\n}");', solution: `.p {
  height: 200px;
  background: #0f766e;
  mask: radial-gradient(circle at 50% 0, black 0 28px, transparent 29px) 0 100% / 56px 28px repeat-x, linear-gradient(black, black) 0 0 / 100% calc(100% - 27px) no-repeat;
}`, hint: { en: 'Properties you need: `height`, `background`, `mask`', hi: 'Ye properties lagengi: `height`, `background`, `mask`' } } },
    { h: { en: 'Torn paper', hi: 'Phata kaagaz' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: at most \`280px\` wide, no margin, \`26px 24px 40px\` air inside, ground \`#fdf3d7\`, font \`italic 19px/1.5 Georgia, serif\`, cut out with \`polygon(0 0, 100% 0, 100% 86%, 92% 95%, 84% 87%, 75% 97%, 66% 88%, 56% 98%, 46% 88%, 36% 96%, 26% 87%, 16% 97%, 7% 88%, 0 95%)\``, hi: `Design sheet:

- **\`.p\`**: zyada se zyada \`280px\` chauda, bina margin, andar \`26px 24px 40px\` hawa, zameen \`#fdf3d7\`, font \`italic 19px/1.5 Georgia, serif\`, \`polygon(0 0, 100% 0, 100% 86%, 92% 95%, 84% 87%, 75% 97%, 66% 88%, 56% 98%, 46% 88%, 36% 96%, 26% 87%, 16% 97%, 7% 88%, 0 95%)\` se kata` }, html: '<p class="p">The rest of this letter is missing.</p>', starter: '', test: 'return sheet(".p {\\n  max-width: 280px;\\n  margin: 0;\\n  padding: 26px 24px 40px;\\n  background: #fdf3d7;\\n  font: italic 19px/1.5 Georgia, serif;\\n  clip-path: polygon(0 0, 100% 0, 100% 86%, 92% 95%, 84% 87%, 75% 97%, 66% 88%, 56% 98%, 46% 88%, 36% 96%, 26% 87%, 16% 97%, 7% 88%, 0 95%);\\n}");', solution: `.p {
  max-width: 280px;
  margin: 0;
  padding: 26px 24px 40px;
  background: #fdf3d7;
  font: italic 19px/1.5 Georgia, serif;
  clip-path: polygon(0 0, 100% 0, 100% 86%, 92% 95%, 84% 87%, 75% 97%, 66% 88%, 56% 98%, 46% 88%, 36% 96%, 26% 87%, 16% 97%, 7% 88%, 0 95%);
}`, hint: { en: 'Properties you need: `max-width`, `margin`, `padding`, `background`, `font`, `clip-path`', hi: 'Ye properties lagengi: `max-width`, `margin`, `padding`, `background`, `font`, `clip-path`' } } },
    { h: { en: 'Film strip', hi: 'Film ki patti' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: its children side by side, itself only as wide as needed, \`8px\` between them, \`26px 10px\` air inside, ground \`radial-gradient(5px, white 98%, transparent) 0 4px / 20px 18px repeat-x, radial-gradient(5px, white 98%, transparent) 0 calc(100% - 4px) / 20px 18px repeat-x, #1a1a1a\`
- **\`.p img\`**: \`130px\` wide, \`96px\` high, the picture fills its place without being squeezed, corners \`4px\``, hi: `Design sheet:

- **\`.p\`**: bachche saath-saath, khud zaroorat jitna chauda, beech mein \`8px\`, andar \`26px 10px\` hawa, zameen \`radial-gradient(5px, white 98%, transparent) 0 4px / 20px 18px repeat-x, radial-gradient(5px, white 98%, transparent) 0 calc(100% - 4px) / 20px 18px repeat-x, #1a1a1a\`
- **\`.p img\`**: \`130px\` chauda, \`96px\` ooncha, picture bina dabe apni jagah bhare, kone \`4px\`` }, html: `<div class="p">
  <img src="photos/hills.jpg" alt="Hills">
  <img src="photos/sea.jpg" alt="Sea">
</div>`, starter: `.p {

}
.p img {

}`, test: 'return sheet(".p {\\n  display: inline-flex;\\n  gap: 8px;\\n  padding: 26px 10px;\\n  background: radial-gradient(5px, white 98%, transparent) 0 4px / 20px 18px repeat-x, radial-gradient(5px, white 98%, transparent) 0 calc(100% - 4px) / 20px 18px repeat-x, #1a1a1a;\\n}\\n.p img {\\n  width: 130px;\\n  height: 96px;\\n  object-fit: cover;\\n  border-radius: 4px;\\n}");', solution: `.p {
  display: inline-flex;
  gap: 8px;
  padding: 26px 10px;
  background: radial-gradient(5px, white 98%, transparent) 0 4px / 20px 18px repeat-x, radial-gradient(5px, white 98%, transparent) 0 calc(100% - 4px) / 20px 18px repeat-x, #1a1a1a;
}
.p img {
  width: 130px;
  height: 96px;
  object-fit: cover;
  border-radius: 4px;
}`, hint: { en: 'Properties you need: `display`, `gap`, `padding`, `background`, `width`, `height`, `object-fit`, `border-radius`', hi: 'Ye properties lagengi: `display`, `gap`, `padding`, `background`, `width`, `height`, `object-fit`, `border-radius`' } } },
  ],
};
