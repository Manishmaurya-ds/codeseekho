export default {
  id: 'css-pattern-1',
  title: { en: 'Patterns and grounds 1', hi: 'Patterns aur zameen 1' },
  blocks: [
    { en: 'Every pattern here is only gradients. Read the sheet slowly: first the picture, then where it starts, then `/` and how big one tile is.', hi: 'Yahan har pattern sirf gradients hai. Sheet dheere padho: pehle picture, phir kahan se shuru, phir `/` aur ek tile kitni badi.' },
    { h: { en: 'Stripes of a beach chair', hi: 'Beach chair ki patti' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, corners \`16px\`, ground \`repeating-linear-gradient(90deg, #f97066 0 24px, #fff4e6 24px 48px)\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, kone \`16px\`, zameen \`repeating-linear-gradient(90deg, #f97066 0 24px, #fff4e6 24px 48px)\`` }, html: `<div class="p">
</div>`, starter: `.p {

}`, test: 'return sheet(".p {\\n  height: 200px;\\n  border-radius: 16px;\\n  background: repeating-linear-gradient(90deg, #f97066 0 24px, #fff4e6 24px 48px);\\n}");', solution: `.p {
  height: 200px;
  border-radius: 16px;
  background: repeating-linear-gradient(90deg, #f97066 0 24px, #fff4e6 24px 48px);
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`' } } },
    { h: { en: 'Dots', hi: 'Dots' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, corners \`16px\`, ground \`radial-gradient(circle, #1d4ed8 5px, transparent 6px) 0 0 / 28px 28px, #dbeafe\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, kone \`16px\`, zameen \`radial-gradient(circle, #1d4ed8 5px, transparent 6px) 0 0 / 28px 28px, #dbeafe\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 200px;\\n  border-radius: 16px;\\n  background: radial-gradient(circle, #1d4ed8 5px, transparent 6px) 0 0 / 28px 28px, #dbeafe;\\n}");', solution: `.p {
  height: 200px;
  border-radius: 16px;
  background: radial-gradient(circle, #1d4ed8 5px, transparent 6px) 0 0 / 28px 28px, #dbeafe;
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`' } } },
    { h: { en: 'Dots, every second row moved', hi: 'Har doosri row khiski' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, corners \`16px\`, ground \`radial-gradient(circle, #be185d 5px, transparent 6px) 0 0 / 32px 32px, radial-gradient(circle, #be185d 5px, transparent 6px) 16px 16px / 32px 32px, #fce7f3\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, kone \`16px\`, zameen \`radial-gradient(circle, #be185d 5px, transparent 6px) 0 0 / 32px 32px, radial-gradient(circle, #be185d 5px, transparent 6px) 16px 16px / 32px 32px, #fce7f3\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 200px;\\n  border-radius: 16px;\\n  background: radial-gradient(circle, #be185d 5px, transparent 6px) 0 0 / 32px 32px, radial-gradient(circle, #be185d 5px, transparent 6px) 16px 16px / 32px 32px, #fce7f3;\\n}");', solution: `.p {
  height: 200px;
  border-radius: 16px;
  background: radial-gradient(circle, #be185d 5px, transparent 6px) 0 0 / 32px 32px, radial-gradient(circle, #be185d 5px, transparent 6px) 16px 16px / 32px 32px, #fce7f3;
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`' } } },
    { h: { en: 'Squared paper', hi: 'Chaukor wala kaagaz' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, ground \`linear-gradient(#bcd4f0 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, #bcd4f0 1px, transparent 1px) 0 0 / 22px 22px, #fdfefe\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, zameen \`linear-gradient(#bcd4f0 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, #bcd4f0 1px, transparent 1px) 0 0 / 22px 22px, #fdfefe\`` }, html: `<div class="p">
</div>`, starter: `.p {

}`, test: 'return sheet(".p {\\n  height: 200px;\\n  background: linear-gradient(#bcd4f0 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, #bcd4f0 1px, transparent 1px) 0 0 / 22px 22px, #fdfefe;\\n}");', solution: `.p {
  height: 200px;
  background: linear-gradient(#bcd4f0 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, #bcd4f0 1px, transparent 1px) 0 0 / 22px 22px, #fdfefe;
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Notebook with a red line', hi: 'Laal line wali notebook' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: at most \`300px\` wide, no margin, \`8px 16px 8px 62px\` air inside, ground \`linear-gradient(90deg, transparent 46px, #f87171 46px 48px, transparent 48px), repeating-linear-gradient(transparent 0 31px, #a7c4e8 31px 32px) 0 8px, #fffef8\`, font \`18px/32px Georgia, serif\``, hi: `Design sheet:

- **\`.p\`**: zyada se zyada \`300px\` chauda, bina margin, andar \`8px 16px 8px 62px\` hawa, zameen \`linear-gradient(90deg, transparent 46px, #f87171 46px 48px, transparent 48px), repeating-linear-gradient(transparent 0 31px, #a7c4e8 31px 32px) 0 8px, #fffef8\`, font \`18px/32px Georgia, serif\`` }, html: '<p class="p">Buy bread. Call the bank. Call the bank again.</p>', starter: '', test: 'return sheet(".p {\\n  max-width: 300px;\\n  margin: 0;\\n  padding: 8px 16px 8px 62px;\\n  background: linear-gradient(90deg, transparent 46px, #f87171 46px 48px, transparent 48px), repeating-linear-gradient(transparent 0 31px, #a7c4e8 31px 32px) 0 8px, #fffef8;\\n  font: 18px/32px Georgia, serif;\\n}");', solution: `.p {
  max-width: 300px;
  margin: 0;
  padding: 8px 16px 8px 62px;
  background: linear-gradient(90deg, transparent 46px, #f87171 46px 48px, transparent 48px), repeating-linear-gradient(transparent 0 31px, #a7c4e8 31px 32px) 0 8px, #fffef8;
  font: 18px/32px Georgia, serif;
}`, hint: { en: 'Properties you need: `max-width`, `margin`, `padding`, `background`, `font`', hi: 'Ye properties lagengi: `max-width`, `margin`, `padding`, `background`, `font`' } } },
    { h: { en: 'Chess board', hi: 'Shatranj ka board' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`240px\` wide, \`240px\` high, border \`8px solid #4a2c17\`, ground \`conic-gradient(#8a5a34 25%, #f1dcbd 0 50%, #8a5a34 0 75%, #f1dcbd 0) 0 0 / 60px 60px\``, hi: `Design sheet:

- **\`.p\`**: \`240px\` chauda, \`240px\` ooncha, border \`8px solid #4a2c17\`, zameen \`conic-gradient(#8a5a34 25%, #f1dcbd 0 50%, #8a5a34 0 75%, #f1dcbd 0) 0 0 / 60px 60px\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  width: 240px;\\n  height: 240px;\\n  border: 8px solid #4a2c17;\\n  background: conic-gradient(#8a5a34 25%, #f1dcbd 0 50%, #8a5a34 0 75%, #f1dcbd 0) 0 0 / 60px 60px;\\n}");', solution: `.p {
  width: 240px;
  height: 240px;
  border: 8px solid #4a2c17;
  background: conic-gradient(#8a5a34 25%, #f1dcbd 0 50%, #8a5a34 0 75%, #f1dcbd 0) 0 0 / 60px 60px;
}`, hint: { en: 'Properties you need: `width`, `height`, `border`, `background`', hi: 'Ye properties lagengi: `width`, `height`, `border`, `background`' } } },
    { h: { en: 'Picnic cloth', hi: 'Picnic ka kapda' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, ground \`repeating-linear-gradient(rgb(220 38 38 / 55%) 0 25px, transparent 25px 50px), repeating-linear-gradient(90deg, rgb(220 38 38 / 55%) 0 25px, transparent 25px 50px), white\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, zameen \`repeating-linear-gradient(rgb(220 38 38 / 55%) 0 25px, transparent 25px 50px), repeating-linear-gradient(90deg, rgb(220 38 38 / 55%) 0 25px, transparent 25px 50px), white\`` }, html: `<div class="p">
</div>`, starter: `.p {

}`, test: 'return sheet(".p {\\n  height: 200px;\\n  background: repeating-linear-gradient(rgb(220 38 38 / 55%) 0 25px, transparent 25px 50px), repeating-linear-gradient(90deg, rgb(220 38 38 / 55%) 0 25px, transparent 25px 50px), white;\\n}");', solution: `.p {
  height: 200px;
  background: repeating-linear-gradient(rgb(220 38 38 / 55%) 0 25px, transparent 25px 50px), repeating-linear-gradient(90deg, rgb(220 38 38 / 55%) 0 25px, transparent 25px 50px), white;
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Diagonal warning tape', hi: 'Khatre wali tape' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`26px\` air inside, ground \`linear-gradient(#111111, #111111) content-box, repeating-linear-gradient(-45deg, #facc15 0 18px, #111111 18px 36px)\`, letters \`#facc15\`, text in the middle, font \`900 26px/1.8 system-ui\``, hi: `Design sheet:

- **\`.p\`**: andar \`26px\` hawa, zameen \`linear-gradient(#111111, #111111) content-box, repeating-linear-gradient(-45deg, #facc15 0 18px, #111111 18px 36px)\`, akshar \`#facc15\`, text beech mein, font \`900 26px/1.8 system-ui\`` }, html: '<div class="p">Wet floor</div>', starter: '', test: 'return sheet(".p {\\n  padding: 26px;\\n  background: linear-gradient(#111111, #111111) content-box, repeating-linear-gradient(-45deg, #facc15 0 18px, #111111 18px 36px);\\n  color: #facc15;\\n  text-align: center;\\n  font: 900 26px/1.8 system-ui;\\n}");', solution: `.p {
  padding: 26px;
  background: linear-gradient(#111111, #111111) content-box, repeating-linear-gradient(-45deg, #facc15 0 18px, #111111 18px 36px);
  color: #facc15;
  text-align: center;
  font: 900 26px/1.8 system-ui;
}`, hint: { en: 'Properties you need: `padding`, `background`, `color`, `text-align`, `font`', hi: 'Ye properties lagengi: `padding`, `background`, `color`, `text-align`, `font`' } } },
    { h: { en: 'Aurora', hi: 'Aurora' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`240px\` high, corners \`20px\`, ground \`radial-gradient(60% 80% at 20% 20%, rgb(45 212 191 / 80%), transparent), radial-gradient(60% 80% at 80% 10%, rgb(129 140 248 / 80%), transparent), radial-gradient(70% 70% at 60% 100%, rgb(232 121 249 / 60%), transparent), #0b1026\``, hi: `Design sheet:

- **\`.p\`**: \`240px\` ooncha, kone \`20px\`, zameen \`radial-gradient(60% 80% at 20% 20%, rgb(45 212 191 / 80%), transparent), radial-gradient(60% 80% at 80% 10%, rgb(129 140 248 / 80%), transparent), radial-gradient(70% 70% at 60% 100%, rgb(232 121 249 / 60%), transparent), #0b1026\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 240px;\\n  border-radius: 20px;\\n  background: radial-gradient(60% 80% at 20% 20%, rgb(45 212 191 / 80%), transparent), radial-gradient(60% 80% at 80% 10%, rgb(129 140 248 / 80%), transparent), radial-gradient(70% 70% at 60% 100%, rgb(232 121 249 / 60%), transparent), #0b1026;\\n}");', solution: `.p {
  height: 240px;
  border-radius: 20px;
  background: radial-gradient(60% 80% at 20% 20%, rgb(45 212 191 / 80%), transparent), radial-gradient(60% 80% at 80% 10%, rgb(129 140 248 / 80%), transparent), radial-gradient(70% 70% at 60% 100%, rgb(232 121 249 / 60%), transparent), #0b1026;
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`' } } },
  ],
};
