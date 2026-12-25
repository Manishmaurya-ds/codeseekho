export default {
  id: 'flip-card',
  title: { en: 'A card with two sides', hi: 'Do taraf wala card' },
  blocks: [
    { en: 'The classic: front and back lie on each other, the back is turned by 180 degrees. Under the mouse the whole card turns.', hi: 'Classic: aage aur peeche ek doosre par, peeche 180 degree ghooma. Mouse par poora card ghoomta hai.' },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `.flip`: `260px` by `170px`, `perspective: 900px`, font `700 20px system-ui`.', hi: '**Step 1.** `.flip`: `260px` × `170px`, `perspective: 900px`, font `700 20px system-ui`.' }, html: '<div class="flip"><div class="inner"><div class="front">Paris?</div><div class="back">Two million people, and one very tall tower.</div></div></div>', starter: '/* Step 1: write here */', test: 'return sheet(".flip {\\n  width: 260px;\\n  height: 170px;\\n  perspective: 900px;\\n  font: 700 20px system-ui;\\n}");', solution: `.flip {
  width: 260px;
  height: 170px;
  perspective: 900px;
  font: 700 20px system-ui;
}` } },
    { exercise: { task: { en: '**Step 2.** `.inner`: the anchor (`relative`), full height, keeps the depth (`preserve-3d`), changes `transform` in `0.7s`.', hi: '**Step 2.** `.inner`: anchor (`relative`), poori height, gehraai rakhe (`preserve-3d`), `transform` `0.7s` mein badle.' }, html: '<div class="flip"><div class="inner"><div class="front">Paris?</div><div class="back">Two million people, and one very tall tower.</div></div></div>', starter: `.flip {
  width: 260px;
  height: 170px;
  perspective: 900px;
  font: 700 20px system-ui;
}
/* Step 2: write here */`, test: 'return sheet(".flip {\\n  width: 260px;\\n  height: 170px;\\n  perspective: 900px;\\n  font: 700 20px system-ui;\\n}\\n.inner {\\n  position: relative;\\n  height: 100%;\\n  transform-style: preserve-3d;\\n  transition: transform 0.7s;\\n}");', solution: `.flip {
  width: 260px;
  height: 170px;
  perspective: 900px;
  font: 700 20px system-ui;
}
.inner {
  position: relative;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s;
}` } },
    { exercise: { task: { en: '**Step 3.** Both sides: absolute over everything (`inset: 0`), Grid, middle, padding `20px`, text in the middle, corners `20px`, letters `white`, back invisible. Front `#3a5bd9`, back `#c0265b` and turned (`rotateY(180deg)`).', hi: '**Step 3.** Dono side: sab par absolute (`inset: 0`), Grid, beech, padding `20px`, text beech, kone `20px`, akshar `white`, peeth gayab. Aage `#3a5bd9`, peeche `#c0265b` aur ghooma (`rotateY(180deg)`).' }, html: '<div class="flip"><div class="inner"><div class="front">Paris?</div><div class="back">Two million people, and one very tall tower.</div></div></div>', starter: `.flip {
  width: 260px;
  height: 170px;
  perspective: 900px;
  font: 700 20px system-ui;
}
.inner {
  position: relative;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s;
}
/* Step 3: write here */`, test: 'return sheet(".flip {\\n  width: 260px;\\n  height: 170px;\\n  perspective: 900px;\\n  font: 700 20px system-ui;\\n}\\n.inner {\\n  position: relative;\\n  height: 100%;\\n  transform-style: preserve-3d;\\n  transition: transform 0.7s;\\n}\\n.front, .back {\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  padding: 20px;\\n  text-align: center;\\n  border-radius: 20px;\\n  color: white;\\n  backface-visibility: hidden;\\n}\\n.front {\\n  background: #3a5bd9;\\n}\\n.back {\\n  background: #c0265b;\\n  transform: rotateY(180deg);\\n}");', solution: `.flip {
  width: 260px;
  height: 170px;
  perspective: 900px;
  font: 700 20px system-ui;
}
.inner {
  position: relative;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s;
}
.front, .back {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  text-align: center;
  border-radius: 20px;
  color: white;
  backface-visibility: hidden;
}
.front {
  background: #3a5bd9;
}
.back {
  background: #c0265b;
  transform: rotateY(180deg);
}` } },
    { exercise: { task: { en: '**Step 4.** Under the mouse, or when something in it has the focus (`:hover`, `:focus-within`), `.inner` turns: `rotateY(180deg)`.', hi: '**Step 4.** Mouse par, ya andar kisi ko focus ho (`:hover`, `:focus-within`), `.inner` ghoome: `rotateY(180deg)`.' }, html: '<div class="flip"><div class="inner"><div class="front">Paris?</div><div class="back">Two million people, and one very tall tower.</div></div></div>', starter: `.flip {
  width: 260px;
  height: 170px;
  perspective: 900px;
  font: 700 20px system-ui;
}
.inner {
  position: relative;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s;
}
.front, .back {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  text-align: center;
  border-radius: 20px;
  color: white;
  backface-visibility: hidden;
}
.front {
  background: #3a5bd9;
}
.back {
  background: #c0265b;
  transform: rotateY(180deg);
}
/* Step 4: write here */`, test: 'return sheet(".flip {\\n  width: 260px;\\n  height: 170px;\\n  perspective: 900px;\\n  font: 700 20px system-ui;\\n}\\n.inner {\\n  position: relative;\\n  height: 100%;\\n  transform-style: preserve-3d;\\n  transition: transform 0.7s;\\n}\\n.front, .back {\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  padding: 20px;\\n  text-align: center;\\n  border-radius: 20px;\\n  color: white;\\n  backface-visibility: hidden;\\n}\\n.front {\\n  background: #3a5bd9;\\n}\\n.back {\\n  background: #c0265b;\\n  transform: rotateY(180deg);\\n}\\n.flip:hover .inner, .flip:focus-within .inner {\\n  transform: rotateY(180deg);\\n}");', solution: `.flip {
  width: 260px;
  height: 170px;
  perspective: 900px;
  font: 700 20px system-ui;
}
.inner {
  position: relative;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s;
}
.front, .back {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  text-align: center;
  border-radius: 20px;
  color: white;
  backface-visibility: hidden;
}
.front {
  background: #3a5bd9;
}
.back {
  background: #c0265b;
  transform: rotateY(180deg);
}
.flip:hover .inner, .flip:focus-within .inner {
  transform: rotateY(180deg);
}` } },
  ],
};
