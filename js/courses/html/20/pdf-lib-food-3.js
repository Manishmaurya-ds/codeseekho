export default {
  id: 'pdf-lib-food-3',
  title: { en: 'PDFs: Menus, recipes, labels 3', hi: 'PDF: Menu, recipe, label 3' },
  blocks: [
    { en: `Eighty kinds of printed things, each in its own colours. The finished sheet above each task is one good answer.

1. Write \`@page\` with the size first, then one \`.sheet\` that is exactly as big (0.2mm less in height, so no empty page follows).
2. All measures in mm, all letters in pt. So the screen can never surprise you.
3. Colours: ground, text, one accent, one second colour. Not more.
4. \`@media screen { body { zoom: 0.4; } }\` makes the sheet small enough for a phone, only on the screen.
5. **Print / PDF** above the preview saves it as a real file. Choose "no margins" and "background graphics" if your browser asks.`, hi: `Assi tarah ki chhapi hui cheezein, har ek apne rangon mein. Har task ke upar taiyaar sheet ek achha jawab hai.

1. Pehle size ke saath \`@page\`, phir ek \`.sheet\` jo bilkul utni hi badi ho (height mein 0.2mm kam, taaki khaali page na aaye).
2. Saare naap mm mein, saare akshar pt mein. Tab screen kabhi dhokha nahi degi.
3. Rang: zameen, text, ek accent, ek doosra rang. Zyada nahi.
4. \`@media screen { body { zoom: 0.4; } }\` sheet ko phone ke liye chhota karta hai, sirf screen par.
5. Preview ke upar **Print / PDF** use asli file banata hai. Browser poochhe to "no margins" aur "background graphics" chuno.` },
    { h: { en: 'Price tags: Second Shelf', hi: 'Price tags: Second Shelf' } },
    { result: 0, text: { en: 'This is one good answer. Yours may look different.', hi: 'Ye ek achha jawab hai. Tumhara alag dikh sakta hai.' } },
    { exercise: { task: { en: `**Price tags.** Paper: 210 × 297mm, no margin. Colours: ground \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, second \`#efd9ea\`.

- Text on it, in this order: \`Novel\`, \`₹90\`, \`Second Shelf\`, \`Atlas\`, \`₹400\`, \`Cookbook\`, \`₹180\`.
- \`@page\` with exactly this size and the margin 0, colours printed (\`print-color-adjust: exact\`), everything on one page.
- Then press Print / PDF above the preview and save it.`, hi: `**Price tags.** Kaagaz: 210 × 297mm, margin nahi. Rang: zameen \`#f9f1f8\`, text \`#4a1942\`, accent \`#b5338a\`, doosra \`#efd9ea\`.

- Uspar text, isi kram mein: \`Novel\`, \`₹90\`, \`Second Shelf\`, \`Atlas\`, \`₹400\`, \`Cookbook\`, \`₹180\`.
- \`@page\` bilkul isi size ka, margin 0, rang print hon (\`print-color-adjust: exact\`), sab ek page par.
- Phir preview ke upar Print / PDF dabao aur save karo.` }, starter: `<style>
  @page { }

</style>
<div class="sheet">

</div>`, test: `window.has = (t) => document.body.textContent.replace(/\\s+/g, ' ').includes(t); return ck([["js:has(\\"Novel\\")","This text is missing: Novel","Ye text nahi mila: Novel"],["js:has(\\"₹90\\")","This text is missing: ₹90","Ye text nahi mila: ₹90"],["js:has(\\"Second Shelf\\")","This text is missing: Second Shelf","Ye text nahi mila: Second Shelf"],["js:has(\\"Atlas\\")","This text is missing: Atlas","Ye text nahi mila: Atlas"],["js:has(\\"₹400\\")","This text is missing: ₹400","Ye text nahi mila: ₹400"],["js:has(\\"Cookbook\\")","This text is missing: Cookbook","Ye text nahi mila: Cookbook"],["js:has(\\"₹180\\")","This text is missing: ₹180","Ye text nahi mila: ₹180"],["src:/@page[^{]*\\\\{[^}]*size:\\\\s*210mm\\\\s+297mm/","@page needs size: 210mm 297mm","@page ko size: 210mm 297mm chahiye"],["src:/@page[^{]*\\\\{[^}]*margin:\\\\s*0/","@page needs margin: 0","@page ko margin: 0 chahiye"],["src:/print-color-adjust:\\\\s*exact/","Colours need print-color-adjust: exact","Rang ke liye print-color-adjust: exact"],["js:SRC.toLowerCase().includes('#b5338a')","Use the accent colour #b5338a","Accent rang #b5338a lagao"]]);`, solution: `<style>
  @page { size: 210mm 297mm; margin: 0; }
  * { box-sizing: border-box; print-color-adjust: exact; }
  body { margin: 0; }
  .sheet { width: 210mm; height: 296.8mm; overflow: hidden; background: #f9f1f8; color: #4a1942; font-family: system-ui, sans-serif; padding: 10mm; display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; align-content: start; }
  .sheet div { height: 82mm; background: #efd9ea; clip-path: polygon(25% 0, 75% 0, 100% 16%, 100% 100%, 0 100%, 0 16%); padding: 6mm; text-align: center; }
  i { display: block; width: 6mm; height: 6mm; border-radius: 50%; background: white; margin: 0 auto 8mm; }
  h2 { font-size: 14pt; margin: 0; }
  b { display: block; font-size: 24pt; color: #b5338a; margin: 4mm 0; }
  @media screen { body { zoom: 0.38; } }
</style>
<div class="sheet">
  <div><i></i><h2>Novel</h2><b>₹90</b><small>Second Shelf</small></div>
  <div><i></i><h2>Atlas</h2><b>₹400</b><small>Second Shelf</small></div>
  <div><i></i><h2>Cookbook</h2><b>₹180</b><small>Second Shelf</small></div>
</div>` } },
  ],
};
