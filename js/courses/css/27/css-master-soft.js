export default {
  id: 'css-master-soft',
  title: { en: 'Master: Corners and shadows', hi: 'Master: Kone aur shadow' },
  blocks: [
    { en: '`border-radius` for the corners, `box-shadow: x y blur spread colour` for the shadow. Real shadows are large, soft and see-through: `0 20px 50px rgb(0 0 0 / 18%)`.', hi: '`border-radius` konon ke liye, `box-shadow: x y blur spread rang` shadow ke liye. Asli shadow badi, naram, paardarshi: `0 20px 50px rgb(0 0 0 / 18%)`.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.tile {
  border-radius: 41px 0;
  box-shadow: 0 27px 62px rgb(0 0 0 / 35%);
}
.pic {
  border-radius: 30px;
  box-shadow: 27px 27px 0 #8a35a8;
}`, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f7f1fa;
    color: #371645;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Drawing Room</article>
<img class="pic" src="photos/pencils.jpg" alt="Pencils" width="180">` },
    { how: { en: `- **\`.tile\`**: corners \`41px 0\`, shadow \`0 27px 62px rgb(0 0 0 / 35%)\`
- **\`.pic\`**: corners \`30px\`, shadow \`27px 27px 0 #8a35a8\``, hi: `- **\`.tile\`**: kone \`41px 0\`, shadow \`0 27px 62px rgb(0 0 0 / 35%)\`
- **\`.pic\`**: kone \`30px\`, shadow \`27px 27px 0 #8a35a8\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.tile\`**: corners \`12px\`, shadow \`0 6px 20px rgb(0 0 0 / 14%)\`
- **\`.pic\`**: round as a circle, shadow \`0 0 0 6px #4a5f7d\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.tile\`**: kone \`12px\`, shadow \`0 6px 20px rgb(0 0 0 / 14%)\`
- **\`.pic\`**: gol, circle jaisa, shadow \`0 0 0 6px #4a5f7d\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f3f4f6;
    color: #1f2733;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Meridian</article>
<img class="pic" src="photos/watch.jpg" alt="Watch" width="180">`, starter: `.tile {
  border-radius: 12px;
  ___: 0 6px 20px rgb(0 0 0 / 14%);
}
.pic {
  border-radius: ___;
  ___: 0 0 0 6px #4a5f7d;
}`, test: 'return sheet(".tile {\\n  border-radius: 12px;\\n  box-shadow: 0 6px 20px rgb(0 0 0 / 14%);\\n}\\n.pic {\\n  border-radius: 50%;\\n  box-shadow: 0 0 0 6px #4a5f7d;\\n}");', solution: `.tile {
  border-radius: 12px;
  box-shadow: 0 6px 20px rgb(0 0 0 / 14%);
}
.pic {
  border-radius: 50%;
  box-shadow: 0 0 0 6px #4a5f7d;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.tile\`**: corners \`21px 0\`, shadow \`0 7px 22px rgb(0 0 0 / 15%)\`
- **\`.pic\`**: corners \`30px\`, shadow \`7px 7px 0 #b34a25\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.tile\`**: kone \`21px 0\`, shadow \`0 7px 22px rgb(0 0 0 / 15%)\`
- **\`.pic\`**: kone \`30px\`, shadow \`7px 7px 0 #b34a25\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #fbf1eb;
    color: #4a2415;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Morning Box</article>
<img class="pic" src="photos/croissant.jpg" alt="Croissant on a board" width="180">`, starter: `.tile {
  ___: 21px 0;
  box-shadow: ___;
}
.pic {
  border-radius: 30px;
  box-shadow: ___;
}`, test: 'return sheet(".tile {\\n  border-radius: 21px 0;\\n  box-shadow: 0 7px 22px rgb(0 0 0 / 15%);\\n}\\n.pic {\\n  border-radius: 30px;\\n  box-shadow: 7px 7px 0 #b34a25;\\n}");', solution: `.tile {
  border-radius: 21px 0;
  box-shadow: 0 7px 22px rgb(0 0 0 / 15%);
}
.pic {
  border-radius: 30px;
  box-shadow: 7px 7px 0 #b34a25;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.tile\`**: corners \`50% / 22%\`, shadow \`0 8px 24px rgb(0 0 0 / 16%)\`
- **\`.pic\`**: corners \`0 60px\`, shadow \`0 0 0 5px white, 0 0 0 10px #8a35a8\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.tile\`**: kone \`50% / 22%\`, shadow \`0 8px 24px rgb(0 0 0 / 16%)\`
- **\`.pic\`**: kone \`0 60px\`, shadow \`0 0 0 5px white, 0 0 0 10px #8a35a8\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f7f1fa;
    color: #371645;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Maison Dusk</article>
<img class="pic" src="photos/perfume.jpg" alt="Perfume bottle" width="180">`, starter: `.tile {
  border-radius: 50% / 22%;
  ___: 0 8px 24px rgb(0 0 0 / 16%);
}
.pic {
  border-radius: ___;
  ___: 0 0 0 5px white, 0 0 0 10px #8a35a8;
}`, test: 'return sheet(".tile {\\n  border-radius: 50% / 22%;\\n  box-shadow: 0 8px 24px rgb(0 0 0 / 16%);\\n}\\n.pic {\\n  border-radius: 0 60px;\\n  box-shadow: 0 0 0 5px white, 0 0 0 10px #8a35a8;\\n}");', solution: `.tile {
  border-radius: 50% / 22%;
  box-shadow: 0 8px 24px rgb(0 0 0 / 16%);
}
.pic {
  border-radius: 0 60px;
  box-shadow: 0 0 0 5px white, 0 0 0 10px #8a35a8;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.tile\`**: corners \`11px 33px 11px 53px\`, shadow \`0 9px 26px rgb(0 0 0 / 17%)\`
- **\`.pic\`**: corners \`18px\`, shadow \`inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.tile\`**: kone \`11px 33px 11px 53px\`, shadow \`0 9px 26px rgb(0 0 0 / 17%)\`
- **\`.pic\`**: kone \`18px\`, shadow \`inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #eef7fb;
    color: #0b3954;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">House Tidewater</article>
<img class="pic" src="photos/villa.jpg" alt="House with a pool" width="180">`, starter: `.tile {
  ___: 11px 33px 11px 53px;
  box-shadow: ___;
}
.pic {
  border-radius: 18px;
  box-shadow: ___;
}`, test: 'return sheet(".tile {\\n  border-radius: 11px 33px 11px 53px;\\n  box-shadow: 0 9px 26px rgb(0 0 0 / 17%);\\n}\\n.pic {\\n  border-radius: 18px;\\n  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);\\n}");', solution: `.tile {
  border-radius: 11px 33px 11px 53px;
  box-shadow: 0 9px 26px rgb(0 0 0 / 17%);
}
.pic {
  border-radius: 18px;
  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.tile\`**: shadow \`0 10px 28px rgb(0 0 0 / 18%)\`
- **\`.pic\`**: shadow \`0 0 0 6px #5fd3a2\``, hi: `Ye lines abhi baaki hain:

- **\`.tile\`**: shadow \`0 10px 28px rgb(0 0 0 / 18%)\`
- **\`.pic\`**: shadow \`0 0 0 6px #5fd3a2\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #0c1f1a;
    color: #e4f3ec;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Moss and Fern</article>
<img class="pic" src="photos/forest.jpg" alt="Forest in the fog" width="180">`, starter: `.tile {
  border-radius: 16px;
}
.pic {
  border-radius: 50%;
}`, test: 'return sheet(".tile {\\n  border-radius: 16px;\\n  box-shadow: 0 10px 28px rgb(0 0 0 / 18%);\\n}\\n.pic {\\n  border-radius: 50%;\\n  box-shadow: 0 0 0 6px #5fd3a2;\\n}");', solution: `.tile {
  border-radius: 16px;
  box-shadow: 0 10px 28px rgb(0 0 0 / 18%);
}
.pic {
  border-radius: 50%;
  box-shadow: 0 0 0 6px #5fd3a2;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.tile\`**: corners \`25px 0\`
- **\`.pic\`**: corners \`30px\``, hi: `Ye lines abhi baaki hain:

- **\`.tile\`**: kone \`25px 0\`
- **\`.pic\`**: kone \`30px\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f1f5ec;
    color: #1f3324;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Green Letters</article>
<img class="pic" src="photos/larch.jpg" alt="Yellow trees" width="180">`, starter: `.tile {
  box-shadow: 0 11px 30px rgb(0 0 0 / 19%);
}
.pic {
  box-shadow: 11px 11px 0 #3c7a45;
}`, test: 'return sheet(".tile {\\n  border-radius: 25px 0;\\n  box-shadow: 0 11px 30px rgb(0 0 0 / 19%);\\n}\\n.pic {\\n  border-radius: 30px;\\n  box-shadow: 11px 11px 0 #3c7a45;\\n}");', solution: `.tile {
  border-radius: 25px 0;
  box-shadow: 0 11px 30px rgb(0 0 0 / 19%);
}
.pic {
  border-radius: 30px;
  box-shadow: 11px 11px 0 #3c7a45;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.tile\`**: shadow \`0 12px 32px rgb(0 0 0 / 20%)\`
- **\`.pic\`**: shadow \`0 0 0 5px white, 0 0 0 10px #b34a25\``, hi: `Ye lines abhi baaki hain:

- **\`.tile\`**: shadow \`0 12px 32px rgb(0 0 0 / 20%)\`
- **\`.pic\`**: shadow \`0 0 0 5px white, 0 0 0 10px #b34a25\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #fbf1eb;
    color: #4a2415;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Good Hands</article>
<img class="pic" src="photos/tools.jpg" alt="Tools on a wall" width="180">`, starter: `.tile {
  border-radius: 50% / 26%;
}
.pic {
  border-radius: 0 60px;
}`, test: 'return sheet(".tile {\\n  border-radius: 50% / 26%;\\n  box-shadow: 0 12px 32px rgb(0 0 0 / 20%);\\n}\\n.pic {\\n  border-radius: 0 60px;\\n  box-shadow: 0 0 0 5px white, 0 0 0 10px #b34a25;\\n}");', solution: `.tile {
  border-radius: 50% / 26%;
  box-shadow: 0 12px 32px rgb(0 0 0 / 20%);
}
.pic {
  border-radius: 0 60px;
  box-shadow: 0 0 0 5px white, 0 0 0 10px #b34a25;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.tile\`**: corners \`15px 37px 15px 57px\`
- **\`.pic\`**: corners \`18px\``, hi: `Ye lines abhi baaki hain:

- **\`.tile\`**: kone \`15px 37px 15px 57px\`
- **\`.pic\`**: kone \`18px\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f7f1fa;
    color: #371645;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Letterbox</article>
<img class="pic" src="photos/stationery.jpg" alt="Paper and pens" width="180">`, starter: `.tile {
  box-shadow: 0 13px 34px rgb(0 0 0 / 21%);
}
.pic {
  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);
}`, test: 'return sheet(".tile {\\n  border-radius: 15px 37px 15px 57px;\\n  box-shadow: 0 13px 34px rgb(0 0 0 / 21%);\\n}\\n.pic {\\n  border-radius: 18px;\\n  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);\\n}");', solution: `.tile {
  border-radius: 15px 37px 15px 57px;
  box-shadow: 0 13px 34px rgb(0 0 0 / 21%);
}
.pic {
  border-radius: 18px;
  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.tile\`**: corners \`20px\`, shadow \`0 14px 36px rgb(0 0 0 / 22%)\`
- **\`.pic\`**: round as a circle, shadow \`0 0 0 6px #2459d6\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.tile\`**: kone \`20px\`, shadow \`0 14px 36px rgb(0 0 0 / 22%)\`
- **\`.pic\`**: gol, circle jaisa, shadow \`0 0 0 6px #2459d6\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f0f6ff;
    color: #10264f;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">WALK WALK WALK</article>
<img class="pic" src="photos/city.jpg" alt="Crossing from above" width="180">`, starter: `.tile {
  border-radius 20px;
  box-shadow: 0 14px 36px rgb(0 0 0 / 22%);
}
.pic {
  borer-radius: 50%;
  box-shadow: 0 0 0 6px #2459d6;
}`, test: 'return sheet(".tile {\\n  border-radius: 20px;\\n  box-shadow: 0 14px 36px rgb(0 0 0 / 22%);\\n}\\n.pic {\\n  border-radius: 50%;\\n  box-shadow: 0 0 0 6px #2459d6;\\n}");', solution: `.tile {
  border-radius: 20px;
  box-shadow: 0 14px 36px rgb(0 0 0 / 22%);
}
.pic {
  border-radius: 50%;
  box-shadow: 0 0 0 6px #2459d6;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.tile\`**: corners \`29px 0\`, shadow \`0 15px 38px rgb(0 0 0 / 23%)\`
- **\`.pic\`**: corners \`30px\`, shadow \`15px 15px 0 #c92a5f\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.tile\`**: kone \`29px 0\`, shadow \`0 15px 38px rgb(0 0 0 / 23%)\`
- **\`.pic\`**: kone \`30px\`, shadow \`15px 15px 0 #c92a5f\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #fff1f4;
    color: #571430;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">CAT COURT</article>
<img class="pic" src="photos/cat.jpg" alt="Cat" width="180">`, starter: `.tile {
  border-radius: 29px 0;
  box-shadow = 0 15px 38px rgb(0 0 0 / 23%);
}
.pic {
  border-radius: 30px;
  box-shadow: "15px 15px 0 #c92a5f";
}`, test: 'return sheet(".tile {\\n  border-radius: 29px 0;\\n  box-shadow: 0 15px 38px rgb(0 0 0 / 23%);\\n}\\n.pic {\\n  border-radius: 30px;\\n  box-shadow: 15px 15px 0 #c92a5f;\\n}");', solution: `.tile {
  border-radius: 29px 0;
  box-shadow: 0 15px 38px rgb(0 0 0 / 23%);
}
.pic {
  border-radius: 30px;
  box-shadow: 15px 15px 0 #c92a5f;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.tile\`**: corners \`50% / 30%\`, shadow \`0 16px 40px rgb(0 0 0 / 24%)\`
- **\`.pic\`**: corners \`0 60px\`, shadow \`0 0 0 5px white, 0 0 0 10px #2459d6\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.tile\`**: kone \`50% / 30%\`, shadow \`0 16px 40px rgb(0 0 0 / 24%)\`
- **\`.pic\`**: kone \`0 60px\`, shadow \`0 0 0 5px white, 0 0 0 10px #2459d6\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f0f6ff;
    color: #10264f;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Pulse</article>
<img class="pic" src="photos/city.jpg" alt="Crossing from above" width="180">`, starter: `.tile {
  border-radius 50% / 30%;
  box-shadow: 0 16px 40px rgb(0 0 0 / 24%);
}
.pic {
  borer-radius: 0 60px;
  box-shadow: 0 0 0 5px white, 0 0 0 10px #2459d6;
}`, test: 'return sheet(".tile {\\n  border-radius: 50% / 30%;\\n  box-shadow: 0 16px 40px rgb(0 0 0 / 24%);\\n}\\n.pic {\\n  border-radius: 0 60px;\\n  box-shadow: 0 0 0 5px white, 0 0 0 10px #2459d6;\\n}");', solution: `.tile {
  border-radius: 50% / 30%;
  box-shadow: 0 16px 40px rgb(0 0 0 / 24%);
}
.pic {
  border-radius: 0 60px;
  box-shadow: 0 0 0 5px white, 0 0 0 10px #2459d6;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.tile\`**: corners \`19px 41px 19px 61px\`, shadow \`0 17px 42px rgb(0 0 0 / 25%)\`
- **\`.pic\`**: corners \`18px\`, shadow \`inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.tile\`**: kone \`19px 41px 19px 61px\`, shadow \`0 17px 42px rgb(0 0 0 / 25%)\`
- **\`.pic\`**: kone \`18px\`, shadow \`inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #fbf5ea;
    color: #3b2a1a;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Kitchen Table</article>
<img class="pic" src="photos/cookbook.jpg" alt="Cookbook on a dark table" width="180">`, starter: `.tile {
  border-radius: 19px 41px 19px 61px;
  box-shadow = 0 17px 42px rgb(0 0 0 / 25%);
}
.pic {
  border-radius: 18px;
  box-shadow: "inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)";
}`, test: 'return sheet(".tile {\\n  border-radius: 19px 41px 19px 61px;\\n  box-shadow: 0 17px 42px rgb(0 0 0 / 25%);\\n}\\n.pic {\\n  border-radius: 18px;\\n  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);\\n}");', solution: `.tile {
  border-radius: 19px 41px 19px 61px;
  box-shadow: 0 17px 42px rgb(0 0 0 / 25%);
}
.pic {
  border-radius: 18px;
  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.tile\`**: corners \`24px\`, shadow \`0 18px 44px rgb(0 0 0 / 26%)\`
- **\`.pic\`**: round as a circle, shadow \`0 0 0 6px #8a35a8\``, hi: `Sab likho:

- **\`.tile\`**: kone \`24px\`, shadow \`0 18px 44px rgb(0 0 0 / 26%)\`
- **\`.pic\`**: gol, circle jaisa, shadow \`0 0 0 6px #8a35a8\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f7f1fa;
    color: #371645;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Drawing Room</article>
<img class="pic" src="photos/pencils.jpg" alt="Pencils" width="180">`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 24px;\\n  box-shadow: 0 18px 44px rgb(0 0 0 / 26%);\\n}\\n.pic {\\n  border-radius: 50%;\\n  box-shadow: 0 0 0 6px #8a35a8;\\n}");', solution: `.tile {
  border-radius: 24px;
  box-shadow: 0 18px 44px rgb(0 0 0 / 26%);
}
.pic {
  border-radius: 50%;
  box-shadow: 0 0 0 6px #8a35a8;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.tile\`**: corners \`33px 0\`, shadow \`0 19px 46px rgb(0 0 0 / 27%)\`
- **\`.pic\`**: corners \`30px\`, shadow \`19px 19px 0 #2459d6\``, hi: `Sab likho:

- **\`.tile\`**: kone \`33px 0\`, shadow \`0 19px 46px rgb(0 0 0 / 27%)\`
- **\`.pic\`**: kone \`30px\`, shadow \`19px 19px 0 #2459d6\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f0f6ff;
    color: #10264f;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Lift-off</article>
<img class="pic" src="photos/rocket.jpg" alt="Rocket at night" width="180">`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 33px 0;\\n  box-shadow: 0 19px 46px rgb(0 0 0 / 27%);\\n}\\n.pic {\\n  border-radius: 30px;\\n  box-shadow: 19px 19px 0 #2459d6;\\n}");', solution: `.tile {
  border-radius: 33px 0;
  box-shadow: 0 19px 46px rgb(0 0 0 / 27%);
}
.pic {
  border-radius: 30px;
  box-shadow: 19px 19px 0 #2459d6;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.tile\`**: corners \`50% / 34%\`, shadow \`0 20px 48px rgb(0 0 0 / 28%)\`
- **\`.pic\`**: corners \`0 60px\`, shadow \`0 0 0 5px white, 0 0 0 10px #b34a25\``, hi: `Sab likho:

- **\`.tile\`**: kone \`50% / 34%\`, shadow \`0 20px 48px rgb(0 0 0 / 28%)\`
- **\`.pic\`**: kone \`0 60px\`, shadow \`0 0 0 5px white, 0 0 0 10px #b34a25\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #fbf1eb;
    color: #4a2415;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Red Market</article>
<img class="pic" src="photos/strawberry.jpg" alt="Strawberries" width="180">`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 50% / 34%;\\n  box-shadow: 0 20px 48px rgb(0 0 0 / 28%);\\n}\\n.pic {\\n  border-radius: 0 60px;\\n  box-shadow: 0 0 0 5px white, 0 0 0 10px #b34a25;\\n}");', solution: `.tile {
  border-radius: 50% / 34%;
  box-shadow: 0 20px 48px rgb(0 0 0 / 28%);
}
.pic {
  border-radius: 0 60px;
  box-shadow: 0 0 0 5px white, 0 0 0 10px #b34a25;
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.tile\`**: corners \`23px 45px 23px 65px\`, shadow \`0 21px 50px rgb(0 0 0 / 29%)\`
- **\`.pic\`**: corners \`18px\`, shadow \`inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)\``, hi: `Sab likho:

- **\`.tile\`**: kone \`23px 45px 23px 65px\`, shadow \`0 21px 50px rgb(0 0 0 / 29%)\`
- **\`.pic\`**: kone \`18px\`, shadow \`inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #f7f1fa;
    color: #371645;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Paper and Lead</article>
<img class="pic" src="photos/pencils.jpg" alt="Pencils" width="180">`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 23px 45px 23px 65px;\\n  box-shadow: 0 21px 50px rgb(0 0 0 / 29%);\\n}\\n.pic {\\n  border-radius: 18px;\\n  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);\\n}");', solution: `.tile {
  border-radius: 23px 45px 23px 65px;
  box-shadow: 0 21px 50px rgb(0 0 0 / 29%);
}
.pic {
  border-radius: 18px;
  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);
}`, hint: { en: 'Properties: `border-radius`, `box-shadow`', hi: 'Ye properties lagengi: `border-radius`, `box-shadow`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.tile\`, \`.pic\`

The numbers and colours, not in order: \`0 0 0 6px #a8501f\`, \`0 22px 52px rgb(0 0 0 / 30%)\`, \`28px\`, \`50%\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.tile\`, \`.pic\`

Number aur rang, bina kram ke: \`0 0 0 6px #a8501f\`, \`0 22px 52px rgb(0 0 0 / 30%)\`, \`28px\`, \`50%\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #fbf5ea;
    color: #3b2a1a;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Butterfield</article>
<img class="pic" src="photos/croissant.jpg" alt="Croissant on a board" width="180">`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 28px;\\n  box-shadow: 0 22px 52px rgb(0 0 0 / 30%);\\n}\\n.pic {\\n  border-radius: 50%;\\n  box-shadow: 0 0 0 6px #a8501f;\\n}");', solution: `.tile {
  border-radius: 28px;
  box-shadow: 0 22px 52px rgb(0 0 0 / 30%);
}
.pic {
  border-radius: 50%;
  box-shadow: 0 0 0 6px #a8501f;
}`, hint: { en: 'First step: **`.tile`**: corners `28px`, shadow `0 22px 52px rgb(0 0 0 / 30%)`', hi: 'Pehla kadam: **`.tile`**: kone `28px`, shadow `0 22px 52px rgb(0 0 0 / 30%)`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.tile\`, \`.pic\`

The numbers and colours, not in order: \`0 23px 54px rgb(0 0 0 / 31%)\`, \`23px 23px 0 #0f7f69\`, \`30px\`, \`37px 0\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.tile\`, \`.pic\`

Number aur rang, bina kram ke: \`0 23px 54px rgb(0 0 0 / 31%)\`, \`23px 23px 0 #0f7f69\`, \`30px\`, \`37px 0\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #eefaf5;
    color: #0f3d36;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Leaf and Water</article>
<img class="pic" src="photos/serum.jpg" alt="Bottle of serum" width="180">`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 37px 0;\\n  box-shadow: 0 23px 54px rgb(0 0 0 / 31%);\\n}\\n.pic {\\n  border-radius: 30px;\\n  box-shadow: 23px 23px 0 #0f7f69;\\n}");', solution: `.tile {
  border-radius: 37px 0;
  box-shadow: 0 23px 54px rgb(0 0 0 / 31%);
}
.pic {
  border-radius: 30px;
  box-shadow: 23px 23px 0 #0f7f69;
}`, hint: { en: 'First step: **`.tile`**: corners `37px 0`, shadow `0 23px 54px rgb(0 0 0 / 31%)`', hi: 'Pehla kadam: **`.tile`**: kone `37px 0`, shadow `0 23px 54px rgb(0 0 0 / 31%)`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.tile\`, \`.pic\`

The numbers and colours, not in order: \`0 0 0 5px white, 0 0 0 10px #8ea2ff\`, \`0 24px 56px rgb(0 0 0 / 32%)\`, \`0 60px\`, \`50% / 38%\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.tile\`, \`.pic\`

Number aur rang, bina kram ke: \`0 0 0 5px white, 0 0 0 10px #8ea2ff\`, \`0 24px 56px rgb(0 0 0 / 32%)\`, \`0 60px\`, \`50% / 38%\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #0f1230;
    color: #e9ebff;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">Dark Valley</article>
<img class="pic" src="photos/stars.jpg" alt="Galaxies" width="180">`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 50% / 38%;\\n  box-shadow: 0 24px 56px rgb(0 0 0 / 32%);\\n}\\n.pic {\\n  border-radius: 0 60px;\\n  box-shadow: 0 0 0 5px white, 0 0 0 10px #8ea2ff;\\n}");', solution: `.tile {
  border-radius: 50% / 38%;
  box-shadow: 0 24px 56px rgb(0 0 0 / 32%);
}
.pic {
  border-radius: 0 60px;
  box-shadow: 0 0 0 5px white, 0 0 0 10px #8ea2ff;
}`, hint: { en: 'First step: **`.tile`**: corners `50% / 38%`, shadow `0 24px 56px rgb(0 0 0 / 32%)`', hi: 'Pehla kadam: **`.tile`**: kone `50% / 38%`, shadow `0 24px 56px rgb(0 0 0 / 32%)`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.tile\`, \`.pic\`

The numbers and colours, not in order: \`0 25px 58px rgb(0 0 0 / 33%)\`, \`18px\`, \`27px 49px 27px 69px\`, \`inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.tile\`, \`.pic\`

Number aur rang, bina kram ke: \`0 25px 58px rgb(0 0 0 / 33%)\`, \`18px\`, \`27px 49px 27px 69px\`, \`inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%)\`` }, html: `<style data-cs>
@layer base {
  .tile {
    width: 220px;
    margin: 20px;
    padding: 40px 20px;
    background: #fbf5ea;
    color: #3b2a1a;
    text-align: center;
    font: 700 20px system-ui, sans-serif;
  }
  .pic {
    margin: 20px;
    height: 180px;
    object-fit: cover;
  }
}
</style>
<article class="tile">The Table, issue 9</article>
<img class="pic" src="photos/coffee.jpg" alt="Eight cups of coffee" width="180">`, starter: '', test: 'return sheet(".tile {\\n  border-radius: 27px 49px 27px 69px;\\n  box-shadow: 0 25px 58px rgb(0 0 0 / 33%);\\n}\\n.pic {\\n  border-radius: 18px;\\n  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);\\n}");', solution: `.tile {
  border-radius: 27px 49px 27px 69px;
  box-shadow: 0 25px 58px rgb(0 0 0 / 33%);
}
.pic {
  border-radius: 18px;
  box-shadow: inset 0 0 20px black, 0 10px 30px rgb(0 0 0 / 30%);
}`, hint: { en: 'First step: **`.tile`**: corners `27px 49px 27px 69px`, shadow `0 25px 58px rgb(0 0 0 / 33%)`', hi: 'Pehla kadam: **`.tile`**: kone `27px 49px 27px 69px`, shadow `0 25px 58px rgb(0 0 0 / 33%)`' } } },
  ],
};
