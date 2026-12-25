export default {
  id: 'from-design-to-code',
  title: { en: 'From the design file to CSS', hi: 'Design file se CSS tak' },
  blocks: [
    { en: `Designers give you a picture and numbers. A professional does not copy pixels, but understands the plan:

1. **What repeats?** Colours, distances, sizes: these become tokens.
2. **Who holds what?** Draw boxes: row or column, gap or padding.
3. **What grows?** Ask what happens at 320 and at 1600 pixels.
4. **States**: hover, focus, empty, error, loading. If they are missing, ask.
5. Letters: \`line-height\` in the design is 24 for 16: write \`1.5\`. Letter spacing of 2 % is \`0.02em\`.`, hi: `Designer picture aur number deta hai. Professional pixel copy nahi karta, plan samajhta hai:

1. **Kya dohrata hai?** Rang, doori, size: ye tokens bante hain.
2. **Kaun kise pakde hai?** Box banao: row ya column, gap ya padding.
3. **Kya badhega?** 320 aur 1600 pixel par kya hoga, poochho.
4. **Haalat**: hover, focus, khaali, error, loading. Na ho to poochho.
5. Akshar: design mein \`line-height\` 16 par 24: \`1.5\` likho. 2 % letter spacing yaani \`0.02em\`.` },
    { exercise: { task: { en: 'The design says: *Tile 320 wide, radius 24, fill #FFF8EF, shadow 0/12/32 at 12 % black. Picture 320×200, crop. Body: column, gap 8, padding 20. Title: 22/28, semibold, −1 %. Text: 16/24, #6B5B4B.* Write it: line heights as numbers (`28/22` is about `1.27`), `-0.01em`.', hi: 'Design kehta hai: *Tile 320 chauda, radius 24, fill #FFF8EF, shadow 0/12/32, 12 % black. Picture 320×200, crop. Body: column, gap 8, padding 20. Title: 22/28, semibold, −1 %. Text: 16/24, #6B5B4B.* Likho: line height number mein (`28/22` lagbhag `1.27`), `-0.01em`.' }, html: '<article class="tile"><img src="photos/coffee.jpg" alt="Coffee"><div class="body"><h3>Slow coffee</h3><p>Ten minutes, two hands.</p><button>Book</button></div></article>', starter: '', test: `return ck(["loose",[".tile{width: 320px}","The tile is 320 wide","Tile 320 chaudi"],[".tile{border-top-left-radius: 24px}","Radius 24","Radius 24"],[".tile{background-color: #fff8ef}","Fill #fff8ef","Fill #fff8ef"],["js:/12px 32px/.test(getComputedStyle($('.tile')).boxShadow)","Shadow: 0 12px 32px, 12 % black","Shadow: 0 12px 32px, 12 % black"],["js:/hidden|clip/.test(getComputedStyle($('.tile')).overflowX)","The photo must not stick out of the round corners: overflow","Photo gol kono se bahar na nikle: overflow"],[".tile img{height: 200px}","The picture is 200 high","Picture 200 oonchi"],[".tile img{object-fit: cover}","Crop means object-fit: cover","Crop yaani object-fit: cover"],["js:Math.round($('.tile img').getBoundingClientRect().width) === 320","The picture fills the width","Picture poori chaudai bhare"],[".body{row-gap: 8px}","Gap 8 in the body","Body mein gap 8"],[".body{padding-left: 20px}","Padding 20 in the body","Body mein padding 20"],[".tile h3{font-size: 22px}","The title is 22","Title 22"],[".tile h3{font-weight: 600}","Semibold is 600","Semibold yaani 600"],[".tile p{color: #6b5b4b}","The colour of the text","Text ka rang"],[".tile p{line-height: 24px}","24 for 16: line-height 1.5","16 par 24: line-height 1.5"]]);`, solution: `.tile {
  width: 320px;
  border-radius: 24px;
  background: #fff8ef;
  box-shadow: 0 12px 32px rgb(0 0 0 / 12%);
  overflow: hidden;
}
.tile img {
  display: block;
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
}
.tile h3 {
  margin: 0;
  font-size: 22px;
  line-height: 1.27;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.tile p {
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
  color: #6b5b4b;
}` } },
    { exercise: { task: { en: 'Repair a copied design: fixed positions break with longer words. The body should be a column with `gap: 12px` and padding `24px`, without absolute places.', hi: 'Copy kiya design theek karo: fixed jagah lambe shabd par tootti hai. Body column ho, `gap: 12px`, padding `24px`, absolute ke bina.' }, html: '<article class="tile"><img src="photos/coffee.jpg" alt="Coffee"><div class="body"><h3>Slow coffee</h3><p>Ten minutes, two hands.</p><button>Book</button></div></article>', starter: `.body {
  position: relative;
  height: 163px;
}
.body h3 {
  position: absolute;
  top: 24px;
  left: 24px;
}
.body p {
  position: absolute;
  top: 61px;
  left: 24px;
}`, test: 'return sheet(".body {\\n  display: flex;\\n  flex-direction: column;\\n  gap: 12px;\\n  padding: 24px;\\n}") && ck(["loose",["!src:/absolute/","No absolute places","Absolute jagah nahi"]]);', solution: `.body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
}` } },
  ],
};
