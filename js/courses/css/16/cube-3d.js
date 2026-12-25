export default {
  id: 'cube-3d',
  title: { en: 'A cube you can walk around', hi: 'Cube jiske charon taraf ghoom sako' },
  blocks: [
    { en: 'Six squares, all in the same place. Each is turned in its direction and then pushed **outwards** by half of the size. Then the whole room turns.', hi: 'Chhe chaukor, sab ek hi jagah. Har ek apni disha mein ghoomta hai, phir aadhe size se **bahar** khiskta hai. Phir poora kamra ghoomta hai.' },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** `.stage`: `perspective: 700px`, padding `70px`. `.cube`: anchor, `140px` by `140px`, in the middle (`margin: auto`), `preserve-3d`.', hi: '**Step 1.** `.stage`: `perspective: 700px`, padding `70px`. `.cube`: anchor, `140px` × `140px`, beech (`margin: auto`), `preserve-3d`.' }, html: '<div class="stage"><div class="cube"><i class="f1">1</i><i class="f2">2</i><i class="f3">3</i><i class="f4">4</i><i class="f5">5</i><i class="f6">6</i></div></div>', starter: '/* Step 1: write here */', test: 'return sheet(".stage {\\n  perspective: 700px;\\n  padding: 70px;\\n}\\n.cube {\\n  position: relative;\\n  width: 140px;\\n  height: 140px;\\n  margin: auto;\\n  transform-style: preserve-3d;\\n}");', solution: `.stage {
  perspective: 700px;
  padding: 70px;
}
.cube {
  position: relative;
  width: 140px;
  height: 140px;
  margin: auto;
  transform-style: preserve-3d;
}` } },
    { exercise: { task: { en: '**Step 2.** The faces: absolute, `inset: 0`, number in the middle (Grid), font `800 50px system-ui`, `white`, ground `rgb(58 91 217 / 80%)`, border `2px solid white`.', hi: '**Step 2.** Side: absolute, `inset: 0`, number beech (Grid), font `800 50px system-ui`, `white`, zameen `rgb(58 91 217 / 80%)`, border `2px solid white`.' }, html: '<div class="stage"><div class="cube"><i class="f1">1</i><i class="f2">2</i><i class="f3">3</i><i class="f4">4</i><i class="f5">5</i><i class="f6">6</i></div></div>', starter: `.stage {
  perspective: 700px;
  padding: 70px;
}
.cube {
  position: relative;
  width: 140px;
  height: 140px;
  margin: auto;
  transform-style: preserve-3d;
}
/* Step 2: write here */`, test: 'return sheet(".stage {\\n  perspective: 700px;\\n  padding: 70px;\\n}\\n.cube {\\n  position: relative;\\n  width: 140px;\\n  height: 140px;\\n  margin: auto;\\n  transform-style: preserve-3d;\\n}\\n.cube i {\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  font: 800 50px system-ui;\\n  color: white;\\n  background: rgb(58 91 217 / 80%);\\n  border: 2px solid white;\\n}");', solution: `.stage {
  perspective: 700px;
  padding: 70px;
}
.cube {
  position: relative;
  width: 140px;
  height: 140px;
  margin: auto;
  transform-style: preserve-3d;
}
.cube i {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font: 800 50px system-ui;
  color: white;
  background: rgb(58 91 217 / 80%);
  border: 2px solid white;
}` } },
    { exercise: { task: { en: '**Step 3.** Every face to its place: `.f1` only `translateZ(70px)`; `.f2` `rotateY(90deg)`, `.f3` `rotateY(180deg)`, `.f4` `rotateY(-90deg)`, `.f5` `rotateX(90deg)`, `.f6` `rotateX(-90deg)`, each followed by `translateZ(70px)`.', hi: '**Step 3.** Har side apni jagah: `.f1` sirf `translateZ(70px)`; `.f2` `rotateY(90deg)`, `.f3` `rotateY(180deg)`, `.f4` `rotateY(-90deg)`, `.f5` `rotateX(90deg)`, `.f6` `rotateX(-90deg)`, sabke baad `translateZ(70px)`.' }, html: '<div class="stage"><div class="cube"><i class="f1">1</i><i class="f2">2</i><i class="f3">3</i><i class="f4">4</i><i class="f5">5</i><i class="f6">6</i></div></div>', starter: `.stage {
  perspective: 700px;
  padding: 70px;
}
.cube {
  position: relative;
  width: 140px;
  height: 140px;
  margin: auto;
  transform-style: preserve-3d;
}
.cube i {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font: 800 50px system-ui;
  color: white;
  background: rgb(58 91 217 / 80%);
  border: 2px solid white;
}
/* Step 3: write here */`, test: 'return sheet(".stage {\\n  perspective: 700px;\\n  padding: 70px;\\n}\\n.cube {\\n  position: relative;\\n  width: 140px;\\n  height: 140px;\\n  margin: auto;\\n  transform-style: preserve-3d;\\n}\\n.cube i {\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  font: 800 50px system-ui;\\n  color: white;\\n  background: rgb(58 91 217 / 80%);\\n  border: 2px solid white;\\n}\\n.f1 { transform: translateZ(70px); }\\n.f2 { transform: rotateY(90deg) translateZ(70px); }\\n.f3 { transform: rotateY(180deg) translateZ(70px); }\\n.f4 { transform: rotateY(-90deg) translateZ(70px); }\\n.f5 { transform: rotateX(90deg) translateZ(70px); }\\n.f6 { transform: rotateX(-90deg) translateZ(70px); }");', solution: `.stage {
  perspective: 700px;
  padding: 70px;
}
.cube {
  position: relative;
  width: 140px;
  height: 140px;
  margin: auto;
  transform-style: preserve-3d;
}
.cube i {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font: 800 50px system-ui;
  color: white;
  background: rgb(58 91 217 / 80%);
  border: 2px solid white;
}
.f1 { transform: translateZ(70px); }
.f2 { transform: rotateY(90deg) translateZ(70px); }
.f3 { transform: rotateY(180deg) translateZ(70px); }
.f4 { transform: rotateY(-90deg) translateZ(70px); }
.f5 { transform: rotateX(90deg) translateZ(70px); }
.f6 { transform: rotateX(-90deg) translateZ(70px); }` } },
    { exercise: { task: { en: '**Step 4.** The cube turns: `walk 8s linear infinite` from `rotateX(-20deg) rotateY(0deg)` to `rotateX(-20deg) rotateY(360deg)`.', hi: '**Step 4.** Cube ghoome: `walk 8s linear infinite`, `rotateX(-20deg) rotateY(0deg)` se `rotateX(-20deg) rotateY(360deg)`.' }, html: '<div class="stage"><div class="cube"><i class="f1">1</i><i class="f2">2</i><i class="f3">3</i><i class="f4">4</i><i class="f5">5</i><i class="f6">6</i></div></div>', starter: `.stage {
  perspective: 700px;
  padding: 70px;
}
.cube {
  position: relative;
  width: 140px;
  height: 140px;
  margin: auto;
  transform-style: preserve-3d;
}
.cube i {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font: 800 50px system-ui;
  color: white;
  background: rgb(58 91 217 / 80%);
  border: 2px solid white;
}
.f1 { transform: translateZ(70px); }
.f2 { transform: rotateY(90deg) translateZ(70px); }
.f3 { transform: rotateY(180deg) translateZ(70px); }
.f4 { transform: rotateY(-90deg) translateZ(70px); }
.f5 { transform: rotateX(90deg) translateZ(70px); }
.f6 { transform: rotateX(-90deg) translateZ(70px); }
/* Step 4: write here */`, test: 'return sheet(".stage {\\n  perspective: 700px;\\n  padding: 70px;\\n}\\n.cube {\\n  position: relative;\\n  width: 140px;\\n  height: 140px;\\n  margin: auto;\\n  transform-style: preserve-3d;\\n}\\n.cube i {\\n  position: absolute;\\n  inset: 0;\\n  display: grid;\\n  place-items: center;\\n  font: 800 50px system-ui;\\n  color: white;\\n  background: rgb(58 91 217 / 80%);\\n  border: 2px solid white;\\n}\\n.f1 { transform: translateZ(70px); }\\n.f2 { transform: rotateY(90deg) translateZ(70px); }\\n.f3 { transform: rotateY(180deg) translateZ(70px); }\\n.f4 { transform: rotateY(-90deg) translateZ(70px); }\\n.f5 { transform: rotateX(90deg) translateZ(70px); }\\n.f6 { transform: rotateX(-90deg) translateZ(70px); }\\n.cube {\\n  animation: walk 8s linear infinite;\\n}\\n@keyframes walk {\\n  from { transform: rotateX(-20deg) rotateY(0deg); }\\n  to { transform: rotateX(-20deg) rotateY(360deg); }\\n}");', solution: `.stage {
  perspective: 700px;
  padding: 70px;
}
.cube {
  position: relative;
  width: 140px;
  height: 140px;
  margin: auto;
  transform-style: preserve-3d;
}
.cube i {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font: 800 50px system-ui;
  color: white;
  background: rgb(58 91 217 / 80%);
  border: 2px solid white;
}
.f1 { transform: translateZ(70px); }
.f2 { transform: rotateY(90deg) translateZ(70px); }
.f3 { transform: rotateY(180deg) translateZ(70px); }
.f4 { transform: rotateY(-90deg) translateZ(70px); }
.f5 { transform: rotateX(90deg) translateZ(70px); }
.f6 { transform: rotateX(-90deg) translateZ(70px); }
.cube {
  animation: walk 8s linear infinite;
}
@keyframes walk {
  from { transform: rotateX(-20deg) rotateY(0deg); }
  to { transform: rotateX(-20deg) rotateY(360deg); }
}` } },
  ],
};
