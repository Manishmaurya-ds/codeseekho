export default {
  id: 'practice-shapes',
  title: { en: 'Shapes without a picture', hi: 'Bina picture ki shapes' },
  blocks: [
    { exercise: { task: { en: 'A circle of `120px` in `crimson`.', hi: '`120px` ka gola, `crimson`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 120px;\\n  height: 120px;\\n  border-radius: 50%;\\n  background: crimson;\\n}");', solution: `.a {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: crimson;
}` } },
    { exercise: { task: { en: 'A triangle upwards, `140px` by `120px`, `teal`, with `clip-path`.', hi: 'Upar ka trikon, `140px` × `120px`, `teal`, `clip-path` se.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 140px;\\n  height: 120px;\\n  background: teal;\\n  clip-path: polygon(50% 0, 100% 100%, 0 100%);\\n}");', solution: `.a {
  width: 140px;
  height: 120px;
  background: teal;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}` } },
    { exercise: { task: { en: 'The old triangle from borders: width and height 0, `border: 60px solid transparent`, `border-bottom-color: teal`.', hi: 'Border se purana trikon: chaudai-oonchai 0, `border: 60px solid transparent`, `border-bottom-color: teal`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 0;\\n  height: 0;\\n  border: 60px solid transparent;\\n  border-bottom-color: teal;\\n}");', solution: `.a {
  width: 0;
  height: 0;
  border: 60px solid transparent;
  border-bottom-color: teal;
}` } },
    { exercise: { task: { en: 'A half circle, open below: `160px` by `80px`, `gold`, corners `80px 80px 0 0`.', hi: 'Aadha gola: `160px` × `80px`, `gold`, kone `80px 80px 0 0`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 160px;\\n  height: 80px;\\n  border-radius: 80px 80px 0 0;\\n  background: gold;\\n}");', solution: `.a {
  width: 160px;
  height: 80px;
  border-radius: 80px 80px 0 0;
  background: gold;
}` } },
    { exercise: { task: { en: 'A quarter of a cake: `100px` by `100px`, `tomato`, corners `100px 0 0 0`.', hi: 'Cake ka chauthai: `100px` × `100px`, `tomato`, kone `100px 0 0 0`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 100px;\\n  height: 100px;\\n  border-radius: 100px 0 0 0;\\n  background: tomato;\\n}");', solution: `.a {
  width: 100px;
  height: 100px;
  border-radius: 100px 0 0 0;
  background: tomato;
}` } },
    { exercise: { task: { en: 'A ring: `120px` by `120px`, round, border `18px solid navy`, `border-box`.', hi: 'Ring: `120px` × `120px`, gol, border `18px solid navy`, `border-box`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 120px;\\n  height: 120px;\\n  box-sizing: border-box;\\n  border: 18px solid navy;\\n  border-radius: 50%;\\n}");', solution: `.a {
  width: 120px;
  height: 120px;
  box-sizing: border-box;
  border: 18px solid navy;
  border-radius: 50%;
}` } },
    { exercise: { task: { en: 'A drop: `100px` by `100px`, `deepskyblue`, corners `0 50% 50% 50%`, turned by `45deg`, margin `30px`.', hi: 'Boond: `100px` × `100px`, `deepskyblue`, kone `0 50% 50% 50%`, `45deg` ghoomi, margin `30px`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 100px;\\n  height: 100px;\\n  margin: 30px;\\n  border-radius: 0 50% 50% 50%;\\n  rotate: 45deg;\\n  background: deepskyblue;\\n}");', solution: `.a {
  width: 100px;
  height: 100px;
  margin: 30px;
  border-radius: 0 50% 50% 50%;
  rotate: 45deg;
  background: deepskyblue;
}` } },
    { exercise: { task: { en: 'A hexagon: `140px` by `120px`, `goldenrod`, `polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)`.', hi: 'Shatkon: `140px` × `120px`, `goldenrod`, `polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 140px;\\n  height: 120px;\\n  background: goldenrod;\\n  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);\\n}");', solution: `.a {
  width: 140px;
  height: 120px;
  background: goldenrod;
  clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);
}` } },
    { exercise: { task: { en: 'An egg: `100px` by `130px`, `bisque`, `border-radius: 50% / 60% 60% 40% 40%`.', hi: 'Anda: `100px` × `130px`, `bisque`, `border-radius: 50% / 60% 60% 40% 40%`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 100px;\\n  height: 130px;\\n  background: bisque;\\n  border-radius: 50% / 60% 60% 40% 40%;\\n}");', solution: `.a {
  width: 100px;
  height: 130px;
  background: bisque;
  border-radius: 50% / 60% 60% 40% 40%;
}` } },
    { exercise: { task: { en: 'A speech bubble: `200px` by `80px`, `plum`, corners `16px`, relative; the tip `::after`: absolute, `left: 30px`, `top: 100%`, border `12px solid transparent`, above `plum`.', hi: 'Bubble: `200px` × `80px`, `plum`, kone `16px`, relative; nok `::after`: absolute, `left: 30px`, `top: 100%`, border `12px solid transparent`, upar `plum`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  position: relative;\\n  width: 200px;\\n  height: 80px;\\n  border-radius: 16px;\\n  background: plum;\\n}\\n.a::after {\\n  content: \\"\\";\\n  position: absolute;\\n  left: 30px;\\n  top: 100%;\\n  border: 12px solid transparent;\\n  border-top-color: plum;\\n}");', solution: `.a {
  position: relative;
  width: 200px;
  height: 80px;
  border-radius: 16px;
  background: plum;
}
.a::after {
  content: "";
  position: absolute;
  left: 30px;
  top: 100%;
  border: 12px solid transparent;
  border-top-color: plum;
}` } },
    { exercise: { task: { en: 'A plus sign from one box: `120px` by `120px`, two gradients: `linear-gradient(seagreen, seagreen) center / 100% 30px no-repeat` and `linear-gradient(seagreen, seagreen) center / 30px 100% no-repeat`.', hi: 'Ek box se plus: `120px` × `120px`, do gradient: `linear-gradient(seagreen, seagreen) center / 100% 30px no-repeat` aur `linear-gradient(seagreen, seagreen) center / 30px 100% no-repeat`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 120px;\\n  height: 120px;\\n  background: linear-gradient(seagreen, seagreen) center / 100% 30px no-repeat, linear-gradient(seagreen, seagreen) center / 30px 100% no-repeat;\\n}");', solution: `.a {
  width: 120px;
  height: 120px;
  background: linear-gradient(seagreen, seagreen) center / 100% 30px no-repeat, linear-gradient(seagreen, seagreen) center / 30px 100% no-repeat;
}` } },
    { exercise: { task: { en: 'An arrow with `shape()` or `polygon()`: `160px` by `80px`, `slateblue`, `polygon(0 25%, 60% 25%, 60% 0, 100% 50%, 60% 100%, 60% 75%, 0 75%)`.', hi: 'Teer: `160px` × `80px`, `slateblue`, `polygon(0 25%, 60% 25%, 60% 0, 100% 50%, 60% 100%, 60% 75%, 0 75%)`.' }, html: '<div class="a"></div>', starter: '', test: 'return sheet(".a {\\n  width: 160px;\\n  height: 80px;\\n  background: slateblue;\\n  clip-path: polygon(0 25%, 60% 25%, 60% 0, 100% 50%, 60% 100%, 60% 75%, 0 75%);\\n}");', solution: `.a {
  width: 160px;
  height: 80px;
  background: slateblue;
  clip-path: polygon(0 25%, 60% 25%, 60% 0, 100% 50%, 60% 100%, 60% 75%, 0 75%);
}` } },
  ],
};
