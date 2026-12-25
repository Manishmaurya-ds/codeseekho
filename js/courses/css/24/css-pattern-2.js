export default {
  id: 'css-pattern-2',
  title: { en: 'Patterns and grounds 2', hi: 'Patterns aur zameen 2' },
  blocks: [
    { en: 'Every pattern here is only gradients. Read the sheet slowly: first the picture, then where it starts, then `/` and how big one tile is.', hi: 'Yahan har pattern sirf gradients hai. Sheet dheere padho: pehle picture, phir kahan se shuru, phir `/` aur ek tile kitni badi.' },
    { h: { en: 'Soft mesh for a hero', hi: 'Naram mesh' } },
    { result: 0 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`240px\` high, corners \`20px\`, ground \`radial-gradient(at 0% 0%, #fecaca, transparent 55%), radial-gradient(at 100% 0%, #fde68a, transparent 55%), radial-gradient(at 100% 100%, #bfdbfe, transparent 55%), radial-gradient(at 0% 100%, #ddd6fe, transparent 55%), #ffffff\``, hi: `Design sheet:

- **\`.p\`**: \`240px\` ooncha, kone \`20px\`, zameen \`radial-gradient(at 0% 0%, #fecaca, transparent 55%), radial-gradient(at 100% 0%, #fde68a, transparent 55%), radial-gradient(at 100% 100%, #bfdbfe, transparent 55%), radial-gradient(at 0% 100%, #ddd6fe, transparent 55%), #ffffff\`` }, html: `<div class="p">
</div>`, starter: `.p {

}`, test: 'return sheet(".p {\\n  height: 240px;\\n  border-radius: 20px;\\n  background: radial-gradient(at 0% 0%, #fecaca, transparent 55%), radial-gradient(at 100% 0%, #fde68a, transparent 55%), radial-gradient(at 100% 100%, #bfdbfe, transparent 55%), radial-gradient(at 0% 100%, #ddd6fe, transparent 55%), #ffffff;\\n}");', solution: `.p {
  height: 240px;
  border-radius: 20px;
  background: radial-gradient(at 0% 0%, #fecaca, transparent 55%), radial-gradient(at 100% 0%, #fde68a, transparent 55%), radial-gradient(at 100% 100%, #bfdbfe, transparent 55%), radial-gradient(at 0% 100%, #ddd6fe, transparent 55%), #ffffff;
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`' } } },
    { h: { en: 'Night sky', hi: 'Raat ka aasman' } },
    { result: 1 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`220px\` high, ground \`radial-gradient(circle at 78% 26%, #fdf6d8 0 24px, transparent 25px), radial-gradient(white 1px, transparent 2px) 0 0 / 60px 60px, radial-gradient(white 1px, transparent 2px) 25px 34px / 86px 86px, linear-gradient(#0b1033, #2b2f6b)\``, hi: `Design sheet:

- **\`.p\`**: \`220px\` ooncha, zameen \`radial-gradient(circle at 78% 26%, #fdf6d8 0 24px, transparent 25px), radial-gradient(white 1px, transparent 2px) 0 0 / 60px 60px, radial-gradient(white 1px, transparent 2px) 25px 34px / 86px 86px, linear-gradient(#0b1033, #2b2f6b)\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 220px;\\n  background: radial-gradient(circle at 78% 26%, #fdf6d8 0 24px, transparent 25px), radial-gradient(white 1px, transparent 2px) 0 0 / 60px 60px, radial-gradient(white 1px, transparent 2px) 25px 34px / 86px 86px, linear-gradient(#0b1033, #2b2f6b);\\n}");', solution: `.p {
  height: 220px;
  background: radial-gradient(circle at 78% 26%, #fdf6d8 0 24px, transparent 25px), radial-gradient(white 1px, transparent 2px) 0 0 / 60px 60px, radial-gradient(white 1px, transparent 2px) 25px 34px / 86px 86px, linear-gradient(#0b1033, #2b2f6b);
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Sunset with a sea', hi: 'Samundar par sunset' } },
    { result: 2 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`240px\` high, ground \`linear-gradient(transparent 62%, #1e3a5f 62%), radial-gradient(circle at 50% 62%, #fff1b8 0 40px, transparent 41px), linear-gradient(#31255a, #d9527a 45%, #ffb35c 62%)\``, hi: `Design sheet:

- **\`.p\`**: \`240px\` ooncha, zameen \`linear-gradient(transparent 62%, #1e3a5f 62%), radial-gradient(circle at 50% 62%, #fff1b8 0 40px, transparent 41px), linear-gradient(#31255a, #d9527a 45%, #ffb35c 62%)\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 240px;\\n  background: linear-gradient(transparent 62%, #1e3a5f 62%), radial-gradient(circle at 50% 62%, #fff1b8 0 40px, transparent 41px), linear-gradient(#31255a, #d9527a 45%, #ffb35c 62%);\\n}");', solution: `.p {
  height: 240px;
  background: linear-gradient(transparent 62%, #1e3a5f 62%), radial-gradient(circle at 50% 62%, #fff1b8 0 40px, transparent 41px), linear-gradient(#31255a, #d9527a 45%, #ffb35c 62%);
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Scales of a fish', hi: 'Machhli ke scales' } },
    { result: 3 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, ground \`radial-gradient(circle at 50% 0, transparent 0 17px, #0e7490 18px 20px, transparent 21px) 0 0 / 40px 40px, radial-gradient(circle at 50% 0, transparent 0 17px, #0e7490 18px 20px, transparent 21px) 20px 20px / 40px 40px, #cffafe\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, zameen \`radial-gradient(circle at 50% 0, transparent 0 17px, #0e7490 18px 20px, transparent 21px) 0 0 / 40px 40px, radial-gradient(circle at 50% 0, transparent 0 17px, #0e7490 18px 20px, transparent 21px) 20px 20px / 40px 40px, #cffafe\`` }, html: `<div class="p">
</div>`, starter: `.p {

}`, test: 'return sheet(".p {\\n  height: 200px;\\n  background: radial-gradient(circle at 50% 0, transparent 0 17px, #0e7490 18px 20px, transparent 21px) 0 0 / 40px 40px, radial-gradient(circle at 50% 0, transparent 0 17px, #0e7490 18px 20px, transparent 21px) 20px 20px / 40px 40px, #cffafe;\\n}");', solution: `.p {
  height: 200px;
  background: radial-gradient(circle at 50% 0, transparent 0 17px, #0e7490 18px 20px, transparent 21px) 0 0 / 40px 40px, radial-gradient(circle at 50% 0, transparent 0 17px, #0e7490 18px 20px, transparent 21px) 20px 20px / 40px 40px, #cffafe;
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Zigzag', hi: 'Zigzag' } },
    { result: 4 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, ground \`conic-gradient(from 135deg at 50% 0, #fb923c 90deg, transparent 0) 0 0 / 40px 40px, conic-gradient(from 135deg at 50% 0, #fdba74 90deg, transparent 0) 0 20px / 40px 40px, #fff7ed\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, zameen \`conic-gradient(from 135deg at 50% 0, #fb923c 90deg, transparent 0) 0 0 / 40px 40px, conic-gradient(from 135deg at 50% 0, #fdba74 90deg, transparent 0) 0 20px / 40px 40px, #fff7ed\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 200px;\\n  background: conic-gradient(from 135deg at 50% 0, #fb923c 90deg, transparent 0) 0 0 / 40px 40px, conic-gradient(from 135deg at 50% 0, #fdba74 90deg, transparent 0) 0 20px / 40px 40px, #fff7ed;\\n}");', solution: `.p {
  height: 200px;
  background: conic-gradient(from 135deg at 50% 0, #fb923c 90deg, transparent 0) 0 0 / 40px 40px, conic-gradient(from 135deg at 50% 0, #fdba74 90deg, transparent 0) 0 20px / 40px 40px, #fff7ed;
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Bricks', hi: 'Eentein' } },
    { result: 5 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, ground \`linear-gradient(#e7ded4 4px, transparent 4px) 0 0 / 60px 30px, conic-gradient(from 270deg at 4px 30px, #e7ded4 90deg, transparent 0) 0 0 / 60px 60px, conic-gradient(from 270deg at 4px 30px, #e7ded4 90deg, transparent 0) 30px 30px / 60px 60px, #a8452b\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, zameen \`linear-gradient(#e7ded4 4px, transparent 4px) 0 0 / 60px 30px, conic-gradient(from 270deg at 4px 30px, #e7ded4 90deg, transparent 0) 0 0 / 60px 60px, conic-gradient(from 270deg at 4px 30px, #e7ded4 90deg, transparent 0) 30px 30px / 60px 60px, #a8452b\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 200px;\\n  background: linear-gradient(#e7ded4 4px, transparent 4px) 0 0 / 60px 30px, conic-gradient(from 270deg at 4px 30px, #e7ded4 90deg, transparent 0) 0 0 / 60px 60px, conic-gradient(from 270deg at 4px 30px, #e7ded4 90deg, transparent 0) 30px 30px / 60px 60px, #a8452b;\\n}");', solution: `.p {
  height: 200px;
  background: linear-gradient(#e7ded4 4px, transparent 4px) 0 0 / 60px 30px, conic-gradient(from 270deg at 4px 30px, #e7ded4 90deg, transparent 0) 0 0 / 60px 60px, conic-gradient(from 270deg at 4px 30px, #e7ded4 90deg, transparent 0) 30px 30px / 60px 60px, #a8452b;
}`, hint: { en: 'Properties you need: `height`, `background`', hi: 'Ye properties lagengi: `height`, `background`' } } },
    { h: { en: 'Wood', hi: 'Lakdi' } },
    { result: 6 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`200px\` high, corners \`12px\`, ground \`repeating-linear-gradient(1deg, rgb(70 35 10 / 25%) 0 2px, transparent 2px 9px), repeating-linear-gradient(-1deg, rgb(255 220 170 / 18%) 0 3px, transparent 3px 14px), linear-gradient(90deg, #8d5a2b, #a86d38, #8d5a2b)\``, hi: `Design sheet:

- **\`.p\`**: \`200px\` ooncha, kone \`12px\`, zameen \`repeating-linear-gradient(1deg, rgb(70 35 10 / 25%) 0 2px, transparent 2px 9px), repeating-linear-gradient(-1deg, rgb(255 220 170 / 18%) 0 3px, transparent 3px 14px), linear-gradient(90deg, #8d5a2b, #a86d38, #8d5a2b)\`` }, html: `<div class="p">
</div>`, starter: `.p {

}`, test: 'return sheet(".p {\\n  height: 200px;\\n  border-radius: 12px;\\n  background: repeating-linear-gradient(1deg, rgb(70 35 10 / 25%) 0 2px, transparent 2px 9px), repeating-linear-gradient(-1deg, rgb(255 220 170 / 18%) 0 3px, transparent 3px 14px), linear-gradient(90deg, #8d5a2b, #a86d38, #8d5a2b);\\n}");', solution: `.p {
  height: 200px;
  border-radius: 12px;
  background: repeating-linear-gradient(1deg, rgb(70 35 10 / 25%) 0 2px, transparent 2px 9px), repeating-linear-gradient(-1deg, rgb(255 220 170 / 18%) 0 3px, transparent 3px 14px), linear-gradient(90deg, #8d5a2b, #a86d38, #8d5a2b);
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`' } } },
    { h: { en: 'Metal', hi: 'Dhaatu' } },
    { result: 7 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`180px\` high, corners \`14px\`, ground \`repeating-linear-gradient(90deg, rgb(255 255 255 / 12%) 0 1px, transparent 1px 3px), linear-gradient(115deg, #7d8794, #e8edf2 35%, #8f99a6 55%, #dfe5eb 80%, #79838f)\``, hi: `Design sheet:

- **\`.p\`**: \`180px\` ooncha, kone \`14px\`, zameen \`repeating-linear-gradient(90deg, rgb(255 255 255 / 12%) 0 1px, transparent 1px 3px), linear-gradient(115deg, #7d8794, #e8edf2 35%, #8f99a6 55%, #dfe5eb 80%, #79838f)\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  height: 180px;\\n  border-radius: 14px;\\n  background: repeating-linear-gradient(90deg, rgb(255 255 255 / 12%) 0 1px, transparent 1px 3px), linear-gradient(115deg, #7d8794, #e8edf2 35%, #8f99a6 55%, #dfe5eb 80%, #79838f);\\n}");', solution: `.p {
  height: 180px;
  border-radius: 14px;
  background: repeating-linear-gradient(90deg, rgb(255 255 255 / 12%) 0 1px, transparent 1px 3px), linear-gradient(115deg, #7d8794, #e8edf2 35%, #8f99a6 55%, #dfe5eb 80%, #79838f);
}`, hint: { en: 'Properties you need: `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `height`, `border-radius`, `background`' } } },
    { h: { en: 'Circles in circles', hi: 'Gole ke andar gole' } },
    { result: 8 },
    { exercise: { task: { en: `The design sheet:

- **\`.p\`**: \`260px\` wide, \`260px\` high, round as a circle, ground \`repeating-radial-gradient(circle, #7c2d12 0 12px, #ffedd5 12px 24px)\``, hi: `Design sheet:

- **\`.p\`**: \`260px\` chauda, \`260px\` ooncha, gol, circle jaisa, zameen \`repeating-radial-gradient(circle, #7c2d12 0 12px, #ffedd5 12px 24px)\`` }, html: `<div class="p">
</div>`, starter: '', test: 'return sheet(".p {\\n  width: 260px;\\n  height: 260px;\\n  border-radius: 50%;\\n  background: repeating-radial-gradient(circle, #7c2d12 0 12px, #ffedd5 12px 24px);\\n}");', solution: `.p {
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: repeating-radial-gradient(circle, #7c2d12 0 12px, #ffedd5 12px 24px);
}`, hint: { en: 'Properties you need: `width`, `height`, `border-radius`, `background`', hi: 'Ye properties lagengi: `width`, `height`, `border-radius`, `background`' } } },
  ],
};
