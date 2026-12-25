export default {
  id: 'project-price-card',
  title: { en: 'Project: a price card like on real sites', hi: 'Project: asli site jaisa price card' },
  blocks: [
    { en: 'Box, air, edge, shadow: everything from this chapter in one card.', hi: 'Box, hawa, kinara, shadow: is chapter ka sab ek card mein.' },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** Everything counts with its border (`*`, `border-box`). `.plan`: at most `320px`, margin `30px auto`, padding `32px`, white ground, corners `28px`, letters `#1d2440`, font `17px/1.5 system-ui`.', hi: '**Step 1.** Sab border ginkar (`*`, `border-box`). `.plan`: zyada se zyada `320px`, margin `30px auto`, padding `32px`, zameen `white`, kone `28px`, akshar `#1d2440`, font `17px/1.5 system-ui`.' }, html: `<section class="plan">
  <p class="flag">Most loved</p>
  <h2>Studio</h2>
  <p class="price">₹799 <small>a month</small></p>
  <ul><li>Ten projects</li><li>Your own address</li><li>Real people who answer</li></ul>
  <button>Take it</button>
</section>`, starter: '/* Step 1: write here */', test: 'return sheet("* {\\n  box-sizing: border-box;\\n}\\n.plan {\\n  max-width: 320px;\\n  margin: 30px auto;\\n  padding: 32px;\\n  background: white;\\n  border-radius: 28px;\\n  color: #1d2440;\\n  font: 17px/1.5 system-ui;\\n}");', solution: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}` } },
    { exercise: { task: { en: '**Step 2.** The edge and two shadows: `border: 1px solid #e3e7f3`, shadows `0 2px 4px rgb(29 36 64 / 8%)` and `0 24px 60px rgb(29 36 64 / 16%)`.', hi: '**Step 2.** Kinara aur do shadow: `border: 1px solid #e3e7f3`, shadow `0 2px 4px rgb(29 36 64 / 8%)` aur `0 24px 60px rgb(29 36 64 / 16%)`.' }, html: `<section class="plan">
  <p class="flag">Most loved</p>
  <h2>Studio</h2>
  <p class="price">₹799 <small>a month</small></p>
  <ul><li>Ten projects</li><li>Your own address</li><li>Real people who answer</li></ul>
  <button>Take it</button>
</section>`, starter: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
/* Step 2: write here */`, test: 'return sheet("* {\\n  box-sizing: border-box;\\n}\\n.plan {\\n  max-width: 320px;\\n  margin: 30px auto;\\n  padding: 32px;\\n  background: white;\\n  border-radius: 28px;\\n  color: #1d2440;\\n  font: 17px/1.5 system-ui;\\n}\\n.plan {\\n  border: 1px solid #e3e7f3;\\n  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);\\n}");', solution: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}` } },
    { exercise: { task: { en: '**Step 3.** The flag sits on the upper edge: as wide as its text, margin `-46px auto 20px`, padding `6px 16px`, ground `#ffcf5c`, corners `99px`, `14px` big, bold (700).', hi: '**Step 3.** Flag upar ke kinare par: text jitna chauda, margin `-46px auto 20px`, padding `6px 16px`, zameen `#ffcf5c`, kone `99px`, `14px`, bold (700).' }, html: `<section class="plan">
  <p class="flag">Most loved</p>
  <h2>Studio</h2>
  <p class="price">₹799 <small>a month</small></p>
  <ul><li>Ten projects</li><li>Your own address</li><li>Real people who answer</li></ul>
  <button>Take it</button>
</section>`, starter: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}
/* Step 3: write here */`, test: 'return sheet("* {\\n  box-sizing: border-box;\\n}\\n.plan {\\n  max-width: 320px;\\n  margin: 30px auto;\\n  padding: 32px;\\n  background: white;\\n  border-radius: 28px;\\n  color: #1d2440;\\n  font: 17px/1.5 system-ui;\\n}\\n.plan {\\n  border: 1px solid #e3e7f3;\\n  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);\\n}\\n.flag {\\n  width: fit-content;\\n  margin: -46px auto 20px;\\n  padding: 6px 16px;\\n  background: #ffcf5c;\\n  border-radius: 99px;\\n  font-size: 14px;\\n  font-weight: 700;\\n}");', solution: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}
.flag {
  width: fit-content;
  margin: -46px auto 20px;
  padding: 6px 16px;
  background: #ffcf5c;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 700;
}` } },
    { exercise: { task: { en: '**Step 4.** `h2` without margin. `.price`: margin `4px 0 20px`, `44px`, weight 800, line height 1.1; the `small` in it `16px` and weight 400.', hi: '**Step 4.** `h2` bina margin. `.price`: margin `4px 0 20px`, `44px`, motai 800, line height 1.1; uska `small` `16px`, motai 400.' }, html: `<section class="plan">
  <p class="flag">Most loved</p>
  <h2>Studio</h2>
  <p class="price">₹799 <small>a month</small></p>
  <ul><li>Ten projects</li><li>Your own address</li><li>Real people who answer</li></ul>
  <button>Take it</button>
</section>`, starter: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}
.flag {
  width: fit-content;
  margin: -46px auto 20px;
  padding: 6px 16px;
  background: #ffcf5c;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 700;
}
/* Step 4: write here */`, test: 'return sheet("* {\\n  box-sizing: border-box;\\n}\\n.plan {\\n  max-width: 320px;\\n  margin: 30px auto;\\n  padding: 32px;\\n  background: white;\\n  border-radius: 28px;\\n  color: #1d2440;\\n  font: 17px/1.5 system-ui;\\n}\\n.plan {\\n  border: 1px solid #e3e7f3;\\n  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);\\n}\\n.flag {\\n  width: fit-content;\\n  margin: -46px auto 20px;\\n  padding: 6px 16px;\\n  background: #ffcf5c;\\n  border-radius: 99px;\\n  font-size: 14px;\\n  font-weight: 700;\\n}\\nh2 {\\n  margin: 0;\\n}\\n.price {\\n  margin: 4px 0 20px;\\n  font-size: 44px;\\n  font-weight: 800;\\n  line-height: 1.1;\\n}\\n.price small {\\n  font-size: 16px;\\n  font-weight: 400;\\n}");', solution: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}
.flag {
  width: fit-content;
  margin: -46px auto 20px;
  padding: 6px 16px;
  background: #ffcf5c;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 700;
}
h2 {
  margin: 0;
}
.price {
  margin: 4px 0 20px;
  font-size: 44px;
  font-weight: 800;
  line-height: 1.1;
}
.price small {
  font-size: 16px;
  font-weight: 400;
}` } },
    { exercise: { task: { en: '**Step 5.** The list has no points and no padding, margin `0 0 28px`. Each entry has `10px 0` padding and a line above, `1px solid #e3e7f3`.', hi: '**Step 5.** List bina point aur padding, margin `0 0 28px`. Har entry par `10px 0` padding aur upar line `1px solid #e3e7f3`.' }, html: `<section class="plan">
  <p class="flag">Most loved</p>
  <h2>Studio</h2>
  <p class="price">₹799 <small>a month</small></p>
  <ul><li>Ten projects</li><li>Your own address</li><li>Real people who answer</li></ul>
  <button>Take it</button>
</section>`, starter: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}
.flag {
  width: fit-content;
  margin: -46px auto 20px;
  padding: 6px 16px;
  background: #ffcf5c;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 700;
}
h2 {
  margin: 0;
}
.price {
  margin: 4px 0 20px;
  font-size: 44px;
  font-weight: 800;
  line-height: 1.1;
}
.price small {
  font-size: 16px;
  font-weight: 400;
}
/* Step 5: write here */`, test: 'return sheet("* {\\n  box-sizing: border-box;\\n}\\n.plan {\\n  max-width: 320px;\\n  margin: 30px auto;\\n  padding: 32px;\\n  background: white;\\n  border-radius: 28px;\\n  color: #1d2440;\\n  font: 17px/1.5 system-ui;\\n}\\n.plan {\\n  border: 1px solid #e3e7f3;\\n  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);\\n}\\n.flag {\\n  width: fit-content;\\n  margin: -46px auto 20px;\\n  padding: 6px 16px;\\n  background: #ffcf5c;\\n  border-radius: 99px;\\n  font-size: 14px;\\n  font-weight: 700;\\n}\\nh2 {\\n  margin: 0;\\n}\\n.price {\\n  margin: 4px 0 20px;\\n  font-size: 44px;\\n  font-weight: 800;\\n  line-height: 1.1;\\n}\\n.price small {\\n  font-size: 16px;\\n  font-weight: 400;\\n}\\nul {\\n  list-style: none;\\n  padding: 0;\\n  margin: 0 0 28px;\\n}\\nli {\\n  padding: 10px 0;\\n  border-top: 1px solid #e3e7f3;\\n}");', solution: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}
.flag {
  width: fit-content;
  margin: -46px auto 20px;
  padding: 6px 16px;
  background: #ffcf5c;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 700;
}
h2 {
  margin: 0;
}
.price {
  margin: 4px 0 20px;
  font-size: 44px;
  font-weight: 800;
  line-height: 1.1;
}
.price small {
  font-size: 16px;
  font-weight: 400;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
}
li {
  padding: 10px 0;
  border-top: 1px solid #e3e7f3;
}` } },
    { exercise: { task: { en: '**Step 6.** The button fills the whole width, padding `16px`, no border, corners `16px`, ground `#3a5bd9`, letters `white`, font `inherit`; in focus a ring `3px solid #ffcf5c`, `3px` away (`:focus-visible`).', hi: '**Step 6.** Button poori chaudai, padding `16px`, bina border, kone `16px`, zameen `#3a5bd9`, akshar `white`, font `inherit`; focus par ring `3px solid #ffcf5c`, `3px` door (`:focus-visible`).' }, html: `<section class="plan">
  <p class="flag">Most loved</p>
  <h2>Studio</h2>
  <p class="price">₹799 <small>a month</small></p>
  <ul><li>Ten projects</li><li>Your own address</li><li>Real people who answer</li></ul>
  <button>Take it</button>
</section>`, starter: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}
.flag {
  width: fit-content;
  margin: -46px auto 20px;
  padding: 6px 16px;
  background: #ffcf5c;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 700;
}
h2 {
  margin: 0;
}
.price {
  margin: 4px 0 20px;
  font-size: 44px;
  font-weight: 800;
  line-height: 1.1;
}
.price small {
  font-size: 16px;
  font-weight: 400;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
}
li {
  padding: 10px 0;
  border-top: 1px solid #e3e7f3;
}
/* Step 6: write here */`, test: 'return sheet("* {\\n  box-sizing: border-box;\\n}\\n.plan {\\n  max-width: 320px;\\n  margin: 30px auto;\\n  padding: 32px;\\n  background: white;\\n  border-radius: 28px;\\n  color: #1d2440;\\n  font: 17px/1.5 system-ui;\\n}\\n.plan {\\n  border: 1px solid #e3e7f3;\\n  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);\\n}\\n.flag {\\n  width: fit-content;\\n  margin: -46px auto 20px;\\n  padding: 6px 16px;\\n  background: #ffcf5c;\\n  border-radius: 99px;\\n  font-size: 14px;\\n  font-weight: 700;\\n}\\nh2 {\\n  margin: 0;\\n}\\n.price {\\n  margin: 4px 0 20px;\\n  font-size: 44px;\\n  font-weight: 800;\\n  line-height: 1.1;\\n}\\n.price small {\\n  font-size: 16px;\\n  font-weight: 400;\\n}\\nul {\\n  list-style: none;\\n  padding: 0;\\n  margin: 0 0 28px;\\n}\\nli {\\n  padding: 10px 0;\\n  border-top: 1px solid #e3e7f3;\\n}\\nbutton {\\n  width: 100%;\\n  padding: 16px;\\n  border: 0;\\n  border-radius: 16px;\\n  background: #3a5bd9;\\n  color: white;\\n  font: inherit;\\n}\\nbutton:focus-visible {\\n  outline: 3px solid #ffcf5c;\\n  outline-offset: 3px;\\n}");', solution: `* {
  box-sizing: border-box;
}
.plan {
  max-width: 320px;
  margin: 30px auto;
  padding: 32px;
  background: white;
  border-radius: 28px;
  color: #1d2440;
  font: 17px/1.5 system-ui;
}
.plan {
  border: 1px solid #e3e7f3;
  box-shadow: 0 2px 4px rgb(29 36 64 / 8%), 0 24px 60px rgb(29 36 64 / 16%);
}
.flag {
  width: fit-content;
  margin: -46px auto 20px;
  padding: 6px 16px;
  background: #ffcf5c;
  border-radius: 99px;
  font-size: 14px;
  font-weight: 700;
}
h2 {
  margin: 0;
}
.price {
  margin: 4px 0 20px;
  font-size: 44px;
  font-weight: 800;
  line-height: 1.1;
}
.price small {
  font-size: 16px;
  font-weight: 400;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0 0 28px;
}
li {
  padding: 10px 0;
  border-top: 1px solid #e3e7f3;
}
button {
  width: 100%;
  padding: 16px;
  border: 0;
  border-radius: 16px;
  background: #3a5bd9;
  color: white;
  font: inherit;
}
button:focus-visible {
  outline: 3px solid #ffcf5c;
  outline-offset: 3px;
}` } },
  ],
};
