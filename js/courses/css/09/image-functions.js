export default {
  id: 'image-functions',
  title: { en: 'Sharp pictures and mixed pictures', hi: 'Tez pictures aur mili pictures' },
  blocks: [
    { en: `Functions that give a picture:

| Function | What it does |
|---|---|
| \`image-set("a.png" 1x, "b.png" 2x)\` | the right file for each screen, also by type: \`type("image/avif")\` |
| \`cross-fade(url(a) 30%, url(b))\` | two pictures mixed |
| \`element(#id)\` | a living copy of another element (only Firefox) |
| \`paint(name)\` | a picture painted by your own JavaScript (Houdini) |`, hi: `Function jo picture dete hain:

| Function | Kya karta hai |
|---|---|
| \`image-set("a.png" 1x, "b.png" 2x)\` | har screen ke liye sahi file, type se bhi: \`type("image/avif")\` |
| \`cross-fade(url(a) 30%, url(b))\` | do pictures mili hui |
| \`element(#id)\` | doosre element ki zinda copy (sirf Firefox) |
| \`paint(name)\` | tumhare JavaScript se bani picture (Houdini) |` },
    { exercise: { task: { en: '`pics/hill-400.jpg` for normal, `pics/hill-800.jpg` for sharp (2x) screens; size `cover`.', hi: 'Normal screen ke liye `pics/hill-400.jpg`, tez (2x) ke liye `pics/hill-800.jpg`; size `cover`.' }, html: `<style data-cs>
@layer base {
  .pic { height: 200px; }
}
</style>
<div class="pic"></div>`, starter: '', test: 'return sheet(".pic {\\n  background-image: image-set(\\"pics/hill-400.jpg\\" 1x, \\"pics/hill-800.jpg\\" 2x);\\n  background-size: cover;\\n}");', solution: `.pic {
  background-image: image-set("pics/hill-400.jpg" 1x, "pics/hill-800.jpg" 2x);
  background-size: cover;
}` } },
    { exercise: { task: { en: 'By type: `pics/beach.webp` with `type("image/webp")`, otherwise `pics/beach.jpg` with `type("image/jpeg")`; size `cover`.', hi: 'Type se: `pics/beach.webp` `type("image/webp")` ke saath, warna `pics/beach.jpg` `type("image/jpeg")` ke saath; size `cover`.' }, html: `<style data-cs>
@layer base {
  .pic { height: 200px; }
}
</style>
<div class="pic"></div>`, starter: '', test: 'return sheet(".pic {\\n  background-image: image-set(\\"pics/beach.webp\\" type(\\"image/webp\\"), \\"pics/beach.jpg\\" type(\\"image/jpeg\\"));\\n  background-size: cover;\\n}");', solution: `.pic {
  background-image: image-set("pics/beach.webp" type("image/webp"), "pics/beach.jpg" type("image/jpeg"));
  background-size: cover;
}` } },
    { exercise: { task: { en: 'Two photos half and half: `cross-fade(url("photos/sea.jpg"), url("photos/city.jpg") 50%)`, size `cover`.', hi: 'Do photos aadhi-aadhi: `cross-fade(url("photos/sea.jpg"), url("photos/city.jpg") 50%)`, size `cover`.' }, html: `<style data-cs>
@layer base {
  .pic { height: 200px; }
}
</style>
<div class="pic"></div>`, starter: '', test: 'return sheet(".pic {\\n  background-image: cross-fade(url(\\"photos/sea.jpg\\"), url(\\"photos/city.jpg\\") 50%);\\n  background-size: cover;\\n}");', solution: `.pic {
  background-image: cross-fade(url("photos/sea.jpg"), url("photos/city.jpg") 50%);
  background-size: cover;
}` } },
    { exercise: { task: { en: 'Your own painter with the name `stars`: `paint(stars)`; before it a line with the plain colour `navy` for browsers without it.', hi: 'Apna painter naam `stars`: `paint(stars)`; pehle saada rang `navy` ki line un browser ke liye jinme nahi.' }, html: `<style data-cs>
@layer base {
  .pic { height: 200px; }
}
</style>
<div class="pic"></div>`, starter: '', test: 'return ck(["loose",["src:/background:\\\\s*navy[\\\\s\\\\S]*paint\\\\(\\\\s*stars\\\\s*\\\\)/","First navy, then paint(stars)","Pehle navy, phir paint(stars)"]]);', solution: `.pic {
  background: navy;
  background: paint(stars);
}` } },
  ],
};
