export default {
  id: 'css-master-trans',
  title: { en: 'Master: Soft changes', hi: 'Master: Naram badlav' },
  blocks: [
    { en: '`transition: background-color 0.3s` belongs to the normal state, not to `:hover`. Cheap and smooth: `translate`, `scale`, `rotate`, `opacity`.', hi: '`transition: background-color 0.3s` aam haalat par, `:hover` par nahi. Sasta aur smooth: `translate`, `scale`, `rotate`, `opacity`.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `.c {
  transition: scale 0.3s;
}
.c:hover {
  scale: 1.06;
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: grayscale(0);
}`, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #fbefad;
    color: #3a3204;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: grayscale(1);
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/shapes.jpg" alt="Shapes">
  <b>SHAPE CLUB</b>
</a>` },
    { how: { en: `- **\`.c\`**: \`scale\` changes in \`0.3s\`
- **\`.c:hover\`**: size times \`1.06\`
- **\`.c img\`**: \`filter\` changes in \`0.4s\`
- **\`.c:hover img\`**: filter \`grayscale(0)\``, hi: `- **\`.c\`**: \`scale\` \`0.3s\` mein badle
- **\`.c:hover\`**: size \`1.06\` guna
- **\`.c img\`**: \`filter\` \`0.4s\` mein badle
- **\`.c:hover img\`**: filter \`grayscale(0)\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.c\`**: \`translate\` changes in \`0.2s\`
- **\`.c:hover\`**: moved by \`0 -6px\`
- **\`.c img\`**: \`filter\` changes in \`0.4s\`
- **\`.c:hover img\`**: filter \`brightness(1.15)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.c\`**: \`translate\` \`0.2s\` mein badle
- **\`.c:hover\`**: \`0 -6px\` khiska
- **\`.c img\`**: \`filter\` \`0.4s\` mein badle
- **\`.c:hover img\`**: filter \`brightness(1.15)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #1f2450;
    color: #e9ebff;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <b>Backstage</b>
</a>`, starter: `.c {
  transition: translate 0.2s;
}
.c:hover {
  ___: 0 -6px;
}
.c img {
  transition: ___;
}
.c:hover img {
  ___: brightness(1.15);
}`, test: 'return sheet(".c {\\n  transition: translate 0.2s;\\n}\\n.c:hover {\\n  translate: 0 -6px;\\n}\\n.c img {\\n  transition: filter 0.4s;\\n}\\n.c:hover img {\\n  filter: brightness(1.15);\\n}");', solution: `.c {
  transition: translate 0.2s;
}
.c:hover {
  translate: 0 -6px;
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: brightness(1.15);
}`, hint: { en: 'Properties: `transition`, `translate`, `filter`', hi: 'Ye properties lagengi: `transition`, `translate`, `filter`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.c\`**: \`scale\` changes in \`0.3s ease-out\`
- **\`.c:hover\`**: size times \`1.04\`
- **\`.c img\`**: \`filter\` changes in \`0.6s\`
- **\`.c:hover img\`**: filter \`grayscale(0)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.c\`**: \`scale\` \`0.3s ease-out\` mein badle
- **\`.c:hover\`**: size \`1.04\` guna
- **\`.c img\`**: \`filter\` \`0.6s\` mein badle
- **\`.c:hover img\`**: filter \`grayscale(0)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #24262d;
    color: #f1efe9;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: grayscale(1);
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/coffee.jpg" alt="Eight cups of coffee">
  <b>Night Shift</b>
</a>`, starter: `.c {
  ___: scale 0.3s ease-out;
}
.c:hover {
  scale: ___;
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
  filter: ___;
}`, test: 'return sheet(".c {\\n  transition: scale 0.3s ease-out;\\n}\\n.c:hover {\\n  scale: 1.04;\\n}\\n.c img {\\n  transition: filter 0.6s;\\n}\\n.c:hover img {\\n  filter: grayscale(0);\\n}");', solution: `.c {
  transition: scale 0.3s ease-out;
}
.c:hover {
  scale: 1.04;
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
  filter: grayscale(0);
}`, hint: { en: 'Properties: `transition`, `scale`, `filter`', hi: 'Ye properties lagengi: `transition`, `scale`, `filter`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.c\`**: \`rotate\` changes in \`0.4s ease-in-out\`
- **\`.c:hover\`**: turned by \`-4deg\`
- **\`.c img\`**: \`filter\` changes in \`0.3s\`
- **\`.c:hover img\`**: filter \`saturate(1.6)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.c\`**: \`rotate\` \`0.4s ease-in-out\` mein badle
- **\`.c:hover\`**: \`-4deg\` ghooma
- **\`.c img\`**: \`filter\` \`0.3s\` mein badle
- **\`.c:hover img\`**: filter \`saturate(1.6)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #f2d8ca;
    color: #4a2415;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/cameras.jpg" alt="Old cameras">
  <b>Photo Kiosk</b>
</a>`, starter: `.c {
  transition: rotate 0.4s ease-in-out;
}
.c:hover {
  ___: -4deg;
}
.c img {
  transition: ___;
}
.c:hover img {
  ___: saturate(1.6);
}`, test: 'return sheet(".c {\\n  transition: rotate 0.4s ease-in-out;\\n}\\n.c:hover {\\n  rotate: -4deg;\\n}\\n.c img {\\n  transition: filter 0.3s;\\n}\\n.c:hover img {\\n  filter: saturate(1.6);\\n}");', solution: `.c {
  transition: rotate 0.4s ease-in-out;
}
.c:hover {
  rotate: -4deg;
}
.c img {
  transition: filter 0.3s;
}
.c:hover img {
  filter: saturate(1.6);
}`, hint: { en: 'Properties: `transition`, `rotate`, `filter`', hi: 'Ye properties lagengi: `transition`, `rotate`, `filter`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`.c\`**: \`box-shadow\` changes in \`0.25s\`
- **\`.c:hover\`**: shadow \`0 17px 37px rgb(0 0 0 / 30%)\`
- **\`.c img\`**: \`filter\` changes in \`0.4s\`
- **\`.c:hover img\`**: filter \`contrast(1.2)\``, hi: `Teen khaali jagah bharo. Plan:

- **\`.c\`**: \`box-shadow\` \`0.25s\` mein badle
- **\`.c:hover\`**: shadow \`0 17px 37px rgb(0 0 0 / 30%)\`
- **\`.c img\`**: \`filter\` \`0.4s\` mein badle
- **\`.c:hover img\`**: filter \`contrast(1.2)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #ffdcc6;
    color: #5a2a14;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/croissant.jpg" alt="Croissant on a board">
  <b>Bread Fair</b>
</a>`, starter: `.c {
  ___: box-shadow 0.25s;
}
.c:hover {
  box-shadow: ___;
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: ___;
}`, test: 'return sheet(".c {\\n  transition: box-shadow 0.25s;\\n}\\n.c:hover {\\n  box-shadow: 0 17px 37px rgb(0 0 0 / 30%);\\n}\\n.c img {\\n  transition: filter 0.4s;\\n}\\n.c:hover img {\\n  filter: contrast(1.2);\\n}");', solution: `.c {
  transition: box-shadow 0.25s;
}
.c:hover {
  box-shadow: 0 17px 37px rgb(0 0 0 / 30%);
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: contrast(1.2);
}`, hint: { en: 'Properties: `transition`, `box-shadow`, `filter`', hi: 'Ye properties lagengi: `transition`, `box-shadow`, `filter`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`.c:hover\`**: moved by \`0 -10px\`
- **\`.c:hover img\`**: filter \`brightness(1.15)\``, hi: `Ye lines abhi baaki hain:

- **\`.c:hover\`**: \`0 -10px\` khiska
- **\`.c:hover img\`**: filter \`brightness(1.15)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #f0e0c8;
    color: #3b2a1a;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/cup.jpg" alt="Cup of tea">
  <b>Kiln Street</b>
</a>`, starter: `.c {
  transition: translate 0.5s ease-out;
}
.c:hover {
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
}`, test: 'return sheet(".c {\\n  transition: translate 0.5s ease-out;\\n}\\n.c:hover {\\n  translate: 0 -10px;\\n}\\n.c img {\\n  transition: filter 0.6s;\\n}\\n.c:hover img {\\n  filter: brightness(1.15);\\n}");', solution: `.c {
  transition: translate 0.5s ease-out;
}
.c:hover {
  translate: 0 -10px;
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
  filter: brightness(1.15);
}`, hint: { en: 'Properties: `transition`, `translate`, `filter`', hi: 'Ye properties lagengi: `transition`, `translate`, `filter`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.c\`**: \`scale\` changes in \`0.2s ease-in-out\`
- **\`.c img\`**: \`filter\` changes in \`0.3s\``, hi: `Ye lines abhi baaki hain:

- **\`.c\`**: \`scale\` \`0.2s ease-in-out\` mein badle
- **\`.c img\`**: \`filter\` \`0.3s\` mein badle` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #d9e6d2;
    color: #1f3324;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: grayscale(1);
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/sacks.jpg" alt="Sacks">
  <b>Grain and Berry</b>
</a>`, starter: `.c {
}
.c:hover {
  scale: 1.08;
}
.c img {
}
.c:hover img {
  filter: grayscale(0);
}`, test: 'return sheet(".c {\\n  transition: scale 0.2s ease-in-out;\\n}\\n.c:hover {\\n  scale: 1.08;\\n}\\n.c img {\\n  transition: filter 0.3s;\\n}\\n.c:hover img {\\n  filter: grayscale(0);\\n}");', solution: `.c {
  transition: scale 0.2s ease-in-out;
}
.c:hover {
  scale: 1.08;
}
.c img {
  transition: filter 0.3s;
}
.c:hover img {
  filter: grayscale(0);
}`, hint: { en: 'Properties: `transition`, `scale`, `filter`', hi: 'Ye properties lagengi: `transition`, `scale`, `filter`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.c:hover\`**: turned by \`-4deg\`
- **\`.c:hover img\`**: filter \`saturate(1.6)\``, hi: `Ye lines abhi baaki hain:

- **\`.c:hover\`**: \`-4deg\` ghooma
- **\`.c:hover img\`**: filter \`saturate(1.6)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #d9e6d2;
    color: #1f3324;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/larch.jpg" alt="Yellow trees">
  <b>Trailhead</b>
</a>`, starter: `.c {
  transition: rotate 0.3s;
}
.c:hover {
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
}`, test: 'return sheet(".c {\\n  transition: rotate 0.3s;\\n}\\n.c:hover {\\n  rotate: -4deg;\\n}\\n.c img {\\n  transition: filter 0.4s;\\n}\\n.c:hover img {\\n  filter: saturate(1.6);\\n}");', solution: `.c {
  transition: rotate 0.3s;
}
.c:hover {
  rotate: -4deg;
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: saturate(1.6);
}`, hint: { en: 'Properties: `transition`, `rotate`, `filter`', hi: 'Ye properties lagengi: `transition`, `rotate`, `filter`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`.c\`**: \`box-shadow\` changes in \`0.4s ease-out\`
- **\`.c img\`**: \`filter\` changes in \`0.6s\``, hi: `Ye lines abhi baaki hain:

- **\`.c\`**: \`box-shadow\` \`0.4s ease-out\` mein badle
- **\`.c img\`**: \`filter\` \`0.6s\` mein badle` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #24262d;
    color: #f1efe9;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/headphones.jpg" alt="Headphones">
  <b>Silence Works</b>
</a>`, starter: `.c {
}
.c:hover {
  box-shadow: 0 21px 41px rgb(0 0 0 / 30%);
}
.c img {
}
.c:hover img {
  filter: contrast(1.2);
}`, test: 'return sheet(".c {\\n  transition: box-shadow 0.4s ease-out;\\n}\\n.c:hover {\\n  box-shadow: 0 21px 41px rgb(0 0 0 / 30%);\\n}\\n.c img {\\n  transition: filter 0.6s;\\n}\\n.c:hover img {\\n  filter: contrast(1.2);\\n}");', solution: `.c {
  transition: box-shadow 0.4s ease-out;
}
.c:hover {
  box-shadow: 0 21px 41px rgb(0 0 0 / 30%);
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
  filter: contrast(1.2);
}`, hint: { en: 'Properties: `transition`, `box-shadow`, `filter`', hi: 'Ye properties lagengi: `transition`, `box-shadow`, `filter`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.c\`**: \`translate\` changes in \`0.25s ease-in-out\`
- **\`.c:hover\`**: moved by \`0 -14px\`
- **\`.c img\`**: \`filter\` changes in \`0.3s\`
- **\`.c:hover img\`**: filter \`brightness(1.15)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.c\`**: \`translate\` \`0.25s ease-in-out\` mein badle
- **\`.c:hover\`**: \`0 -14px\` khiska
- **\`.c img\`**: \`filter\` \`0.3s\` mein badle
- **\`.c:hover img\`**: filter \`brightness(1.15)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #f2d8ca;
    color: #4a2415;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/cafe.jpg" alt="Small cafe">
  <b>Corner Seven</b>
</a>`, starter: `.c {
  transition translate 0.25s ease-in-out;
}
.c:hover {
  translate: 0 -14px;
}
.c img {
  trasition: filter 0.3s;
}
.c:hover img {
  filter: brightness(1.15);
}`, test: 'return sheet(".c {\\n  transition: translate 0.25s ease-in-out;\\n}\\n.c:hover {\\n  translate: 0 -14px;\\n}\\n.c img {\\n  transition: filter 0.3s;\\n}\\n.c:hover img {\\n  filter: brightness(1.15);\\n}");', solution: `.c {
  transition: translate 0.25s ease-in-out;
}
.c:hover {
  translate: 0 -14px;
}
.c img {
  transition: filter 0.3s;
}
.c:hover img {
  filter: brightness(1.15);
}`, hint: { en: 'Properties: `transition`, `translate`, `filter`', hi: 'Ye properties lagengi: `transition`, `translate`, `filter`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.c\`**: \`scale\` changes in \`0.5s\`
- **\`.c:hover\`**: size times \`1.06\`
- **\`.c img\`**: \`filter\` changes in \`0.4s\`
- **\`.c:hover img\`**: filter \`grayscale(0)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.c\`**: \`scale\` \`0.5s\` mein badle
- **\`.c:hover\`**: size \`1.06\` guna
- **\`.c img\`**: \`filter\` \`0.4s\` mein badle
- **\`.c:hover img\`**: filter \`grayscale(0)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #eeeeee;
    color: #111111;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: grayscale(1);
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/car.jpg" alt="Red car in the dark">
  <b>Night Drive</b>
</a>`, starter: `.c {
  transition: scale 0.5s;
}
.c:hover {
  scale = 1.06;
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: "grayscale(0)";
}`, test: 'return sheet(".c {\\n  transition: scale 0.5s;\\n}\\n.c:hover {\\n  scale: 1.06;\\n}\\n.c img {\\n  transition: filter 0.4s;\\n}\\n.c:hover img {\\n  filter: grayscale(0);\\n}");', solution: `.c {
  transition: scale 0.5s;
}
.c:hover {
  scale: 1.06;
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: grayscale(0);
}`, hint: { en: 'Properties: `transition`, `scale`, `filter`', hi: 'Ye properties lagengi: `transition`, `scale`, `filter`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.c\`**: \`rotate\` changes in \`0.2s ease-out\`
- **\`.c:hover\`**: turned by \`-4deg\`
- **\`.c img\`**: \`filter\` changes in \`0.6s\`
- **\`.c:hover img\`**: filter \`saturate(1.6)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.c\`**: \`rotate\` \`0.2s ease-out\` mein badle
- **\`.c:hover\`**: \`-4deg\` ghooma
- **\`.c img\`**: \`filter\` \`0.6s\` mein badle
- **\`.c:hover img\`**: filter \`saturate(1.6)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #e8d6f0;
    color: #371645;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/cameras.jpg" alt="Old cameras">
  <b>Old Glass</b>
</a>`, starter: `.c {
  transition rotate 0.2s ease-out;
}
.c:hover {
  rotate: -4deg;
}
.c img {
  trasition: filter 0.6s;
}
.c:hover img {
  filter: saturate(1.6);
}`, test: 'return sheet(".c {\\n  transition: rotate 0.2s ease-out;\\n}\\n.c:hover {\\n  rotate: -4deg;\\n}\\n.c img {\\n  transition: filter 0.6s;\\n}\\n.c:hover img {\\n  filter: saturate(1.6);\\n}");', solution: `.c {
  transition: rotate 0.2s ease-out;
}
.c:hover {
  rotate: -4deg;
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
  filter: saturate(1.6);
}`, hint: { en: 'Properties: `transition`, `rotate`, `filter`', hi: 'Ye properties lagengi: `transition`, `rotate`, `filter`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`.c\`**: \`box-shadow\` changes in \`0.3s ease-in-out\`
- **\`.c:hover\`**: shadow \`0 25px 45px rgb(0 0 0 / 30%)\`
- **\`.c img\`**: \`filter\` changes in \`0.3s\`
- **\`.c:hover img\`**: filter \`contrast(1.2)\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`.c\`**: \`box-shadow\` \`0.3s ease-in-out\` mein badle
- **\`.c:hover\`**: shadow \`0 25px 45px rgb(0 0 0 / 30%)\`
- **\`.c img\`**: \`filter\` \`0.3s\` mein badle
- **\`.c:hover img\`**: filter \`contrast(1.2)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #ffdcc6;
    color: #5a2a14;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/croissant.jpg" alt="Croissant on a board">
  <b>Oven</b>
</a>`, starter: `.c {
  transition: box-shadow 0.3s ease-in-out;
}
.c:hover {
  box-shadow = 0 25px 45px rgb(0 0 0 / 30%);
}
.c img {
  transition: filter 0.3s;
}
.c:hover img {
  filter: "contrast(1.2)";
}`, test: 'return sheet(".c {\\n  transition: box-shadow 0.3s ease-in-out;\\n}\\n.c:hover {\\n  box-shadow: 0 25px 45px rgb(0 0 0 / 30%);\\n}\\n.c img {\\n  transition: filter 0.3s;\\n}\\n.c:hover img {\\n  filter: contrast(1.2);\\n}");', solution: `.c {
  transition: box-shadow 0.3s ease-in-out;
}
.c:hover {
  box-shadow: 0 25px 45px rgb(0 0 0 / 30%);
}
.c img {
  transition: filter 0.3s;
}
.c:hover img {
  filter: contrast(1.2);
}`, hint: { en: 'Properties: `transition`, `box-shadow`, `filter`', hi: 'Ye properties lagengi: `transition`, `box-shadow`, `filter`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`.c\`**: \`translate\` changes in \`0.4s\`
- **\`.c:hover\`**: moved by \`0 -18px\`
- **\`.c img\`**: \`filter\` changes in \`0.4s\`
- **\`.c:hover img\`**: filter \`brightness(1.15)\``, hi: `Sab likho:

- **\`.c\`**: \`translate\` \`0.4s\` mein badle
- **\`.c:hover\`**: \`0 -18px\` khiska
- **\`.c img\`**: \`filter\` \`0.4s\` mein badle
- **\`.c:hover img\`**: filter \`brightness(1.15)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #fbefad;
    color: #3a3204;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/shapes.jpg" alt="Shapes">
  <b>SHAPE CLUB</b>
</a>`, starter: '', test: 'return sheet(".c {\\n  transition: translate 0.4s;\\n}\\n.c:hover {\\n  translate: 0 -18px;\\n}\\n.c img {\\n  transition: filter 0.4s;\\n}\\n.c:hover img {\\n  filter: brightness(1.15);\\n}");', solution: `.c {
  transition: translate 0.4s;
}
.c:hover {
  translate: 0 -18px;
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: brightness(1.15);
}`, hint: { en: 'Properties: `transition`, `translate`, `filter`', hi: 'Ye properties lagengi: `transition`, `translate`, `filter`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`.c\`**: \`scale\` changes in \`0.25s ease-out\`
- **\`.c:hover\`**: size times \`1.04\`
- **\`.c img\`**: \`filter\` changes in \`0.6s\`
- **\`.c:hover img\`**: filter \`grayscale(0)\``, hi: `Sab likho:

- **\`.c\`**: \`scale\` \`0.25s ease-out\` mein badle
- **\`.c:hover\`**: size \`1.04\` guna
- **\`.c img\`**: \`filter\` \`0.6s\` mein badle
- **\`.c:hover img\`**: filter \`grayscale(0)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #d5e3ff;
    color: #10264f;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: grayscale(1);
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/code.jpg" alt="Code on a screen">
  <b>BUG ZOO</b>
</a>`, starter: '', test: 'return sheet(".c {\\n  transition: scale 0.25s ease-out;\\n}\\n.c:hover {\\n  scale: 1.04;\\n}\\n.c img {\\n  transition: filter 0.6s;\\n}\\n.c:hover img {\\n  filter: grayscale(0);\\n}");', solution: `.c {
  transition: scale 0.25s ease-out;
}
.c:hover {
  scale: 1.04;
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
  filter: grayscale(0);
}`, hint: { en: 'Properties: `transition`, `scale`, `filter`', hi: 'Ye properties lagengi: `transition`, `scale`, `filter`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`.c\`**: \`rotate\` changes in \`0.5s ease-in-out\`
- **\`.c:hover\`**: turned by \`-4deg\`
- **\`.c img\`**: \`filter\` changes in \`0.3s\`
- **\`.c:hover img\`**: filter \`saturate(1.6)\``, hi: `Sab likho:

- **\`.c\`**: \`rotate\` \`0.5s ease-in-out\` mein badle
- **\`.c:hover\`**: \`-4deg\` ghooma
- **\`.c img\`**: \`filter\` \`0.3s\` mein badle
- **\`.c:hover img\`**: filter \`saturate(1.6)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #24262d;
    color: #f1efe9;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/villa.jpg" alt="House with a pool">
  <b>Lumen</b>
</a>`, starter: '', test: 'return sheet(".c {\\n  transition: rotate 0.5s ease-in-out;\\n}\\n.c:hover {\\n  rotate: -4deg;\\n}\\n.c img {\\n  transition: filter 0.3s;\\n}\\n.c:hover img {\\n  filter: saturate(1.6);\\n}");', solution: `.c {
  transition: rotate 0.5s ease-in-out;
}
.c:hover {
  rotate: -4deg;
}
.c img {
  transition: filter 0.3s;
}
.c:hover img {
  filter: saturate(1.6);
}`, hint: { en: 'Properties: `transition`, `rotate`, `filter`', hi: 'Ye properties lagengi: `transition`, `rotate`, `filter`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`.c\`**: \`box-shadow\` changes in \`0.2s\`
- **\`.c:hover\`**: shadow \`0 29px 49px rgb(0 0 0 / 30%)\`
- **\`.c img\`**: \`filter\` changes in \`0.4s\`
- **\`.c:hover img\`**: filter \`contrast(1.2)\``, hi: `Sab likho:

- **\`.c\`**: \`box-shadow\` \`0.2s\` mein badle
- **\`.c:hover\`**: shadow \`0 29px 49px rgb(0 0 0 / 30%)\`
- **\`.c img\`**: \`filter\` \`0.4s\` mein badle
- **\`.c:hover img\`**: filter \`contrast(1.2)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #d5e3ff;
    color: #10264f;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/spacewalk.jpg" alt="Astronaut">
  <b>Outside</b>
</a>`, starter: '', test: 'return sheet(".c {\\n  transition: box-shadow 0.2s;\\n}\\n.c:hover {\\n  box-shadow: 0 29px 49px rgb(0 0 0 / 30%);\\n}\\n.c img {\\n  transition: filter 0.4s;\\n}\\n.c:hover img {\\n  filter: contrast(1.2);\\n}");', solution: `.c {
  transition: box-shadow 0.2s;
}
.c:hover {
  box-shadow: 0 29px 49px rgb(0 0 0 / 30%);
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: contrast(1.2);
}`, hint: { en: 'Properties: `transition`, `box-shadow`, `filter`', hi: 'Ye properties lagengi: `transition`, `box-shadow`, `filter`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.c\`, \`.c:hover\`, \`.c img\`, \`.c:hover img\`

The numbers and colours, not in order: \`0 -22px\`, \`brightness(1.15)\`, \`filter 0.6s\`, \`translate 0.3s ease-out\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.c\`, \`.c:hover\`, \`.c img\`, \`.c:hover img\`

Number aur rang, bina kram ke: \`0 -22px\`, \`brightness(1.15)\`, \`filter 0.6s\`, \`translate 0.3s ease-out\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #cfe7f2;
    color: #0b3954;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/sea.jpg" alt="Calm sea">
  <b>Harbour Boats</b>
</a>`, starter: '', test: 'return sheet(".c {\\n  transition: translate 0.3s ease-out;\\n}\\n.c:hover {\\n  translate: 0 -22px;\\n}\\n.c img {\\n  transition: filter 0.6s;\\n}\\n.c:hover img {\\n  filter: brightness(1.15);\\n}");', solution: `.c {
  transition: translate 0.3s ease-out;
}
.c:hover {
  translate: 0 -22px;
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
  filter: brightness(1.15);
}`, hint: { en: 'First step: **`.c`**: `translate` changes in `0.3s ease-out`', hi: 'Pehla kadam: **`.c`**: `translate` `0.3s ease-out` mein badle' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.c\`, \`.c:hover\`, \`.c img\`, \`.c:hover img\`

The numbers and colours, not in order: \`1.08\`, \`filter 0.3s\`, \`grayscale(0)\`, \`scale 0.4s ease-in-out\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.c\`, \`.c:hover\`, \`.c img\`, \`.c:hover img\`

Number aur rang, bina kram ke: \`1.08\`, \`filter 0.3s\`, \`grayscale(0)\`, \`scale 0.4s ease-in-out\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #ffd6df;
    color: #571430;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: grayscale(1);
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/guitar.jpg" alt="Guitar player">
  <b>Red Thread</b>
</a>`, starter: '', test: 'return sheet(".c {\\n  transition: scale 0.4s ease-in-out;\\n}\\n.c:hover {\\n  scale: 1.08;\\n}\\n.c img {\\n  transition: filter 0.3s;\\n}\\n.c:hover img {\\n  filter: grayscale(0);\\n}");', solution: `.c {
  transition: scale 0.4s ease-in-out;
}
.c:hover {
  scale: 1.08;
}
.c img {
  transition: filter 0.3s;
}
.c:hover img {
  filter: grayscale(0);
}`, hint: { en: 'First step: **`.c`**: `scale` changes in `0.4s ease-in-out`', hi: 'Pehla kadam: **`.c`**: `scale` `0.4s ease-in-out` mein badle' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.c\`, \`.c:hover\`, \`.c img\`, \`.c:hover img\`

The numbers and colours, not in order: \`-4deg\`, \`filter 0.4s\`, \`rotate 0.25s\`, \`saturate(1.6)\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.c\`, \`.c:hover\`, \`.c img\`, \`.c:hover img\`

Number aur rang, bina kram ke: \`-4deg\`, \`filter 0.4s\`, \`rotate 0.25s\`, \`saturate(1.6)\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #eeeeee;
    color: #111111;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/city.jpg" alt="Crossing from above">
  <b>Night Run</b>
</a>`, starter: '', test: 'return sheet(".c {\\n  transition: rotate 0.25s;\\n}\\n.c:hover {\\n  rotate: -4deg;\\n}\\n.c img {\\n  transition: filter 0.4s;\\n}\\n.c:hover img {\\n  filter: saturate(1.6);\\n}");', solution: `.c {
  transition: rotate 0.25s;
}
.c:hover {
  rotate: -4deg;
}
.c img {
  transition: filter 0.4s;
}
.c:hover img {
  filter: saturate(1.6);
}`, hint: { en: 'First step: **`.c`**: `rotate` changes in `0.25s`', hi: 'Pehla kadam: **`.c`**: `rotate` `0.25s` mein badle' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`.c\`, \`.c:hover\`, \`.c img\`, \`.c:hover img\`

The numbers and colours, not in order: \`0 33px 53px rgb(0 0 0 / 30%)\`, \`box-shadow 0.5s ease-out\`, \`contrast(1.2)\`, \`filter 0.6s\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`.c\`, \`.c:hover\`, \`.c img\`, \`.c:hover img\`

Number aur rang, bina kram ke: \`0 33px 53px rgb(0 0 0 / 30%)\`, \`box-shadow 0.5s ease-out\`, \`contrast(1.2)\`, \`filter 0.6s\`` }, html: `<style data-cs>
@layer base {
  .c {
    display: block;
    width: 240px;
    margin: 20px;
    border-radius: 18px;
    overflow: hidden;
    background: #d5e3ff;
    color: #10264f;
    font: 17px system-ui, sans-serif;
    text-decoration: none;
  }
  .c img {
    display: block;
    width: 100%;
    height: 160px;
    object-fit: cover;
    filter: none;
  }
  .c b {
    display: block;
    padding: 14px;
  }
}
</style>
<a class="c" href="#x">
  <img src="photos/headphones.jpg" alt="Headphones">
  <b>Second Life</b>
</a>`, starter: '', test: 'return sheet(".c {\\n  transition: box-shadow 0.5s ease-out;\\n}\\n.c:hover {\\n  box-shadow: 0 33px 53px rgb(0 0 0 / 30%);\\n}\\n.c img {\\n  transition: filter 0.6s;\\n}\\n.c:hover img {\\n  filter: contrast(1.2);\\n}");', solution: `.c {
  transition: box-shadow 0.5s ease-out;
}
.c:hover {
  box-shadow: 0 33px 53px rgb(0 0 0 / 30%);
}
.c img {
  transition: filter 0.6s;
}
.c:hover img {
  filter: contrast(1.2);
}`, hint: { en: 'First step: **`.c`**: `box-shadow` changes in `0.5s ease-out`', hi: 'Pehla kadam: **`.c`**: `box-shadow` `0.5s ease-out` mein badle' } } },
  ],
};
