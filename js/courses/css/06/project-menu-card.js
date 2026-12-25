export default {
  id: 'project-menu-card',
  title: { en: 'Project: the menu of a small café', hi: 'Project: chhote café ka menu' },
  blocks: [
    { en: 'Only letters and air, no picture at all. Good typography is enough to make people hungry.', hi: 'Sirf akshar aur hawa, koi picture nahi. Achhi typography se hi bhookh lag jaati hai.' },
    { result: 5 },
    { exercise: { task: { en: '**Step 1.** `.menu`: at most `400px` wide, padding `40px 28px`, background `#15302b`, letters `#f6e9cf`, everything in the middle, font `17px/1.6 Georgia, serif`.', hi: '**Step 1.** `.menu`: zyada se zyada `400px`, padding `40px 28px`, background `#15302b`, akshar `#f6e9cf`, sab beech mein, font `17px/1.6 Georgia, serif`.' }, html: `<section class="menu">
  <h1>Monsoon Mug</h1>
  <p class="since">Coffee for slow rain</p>
  <h2>Hot</h2>
  <dl><dt>Filter coffee</dt><dd>60</dd><dt>Ginger chai</dt><dd>40</dd></dl>
  <h2>Sweet</h2>
  <dl><dt>Banana bread</dt><dd>120</dd><dt>Rose pudding</dt><dd>110</dd></dl>
  <p class="foot">Ask for the cake of the day. There is always one.</p>
</section>`, starter: '/* Step 1: write here */', test: 'return sheet(".menu {\\n  max-width: 400px;\\n  padding: 40px 28px;\\n  background: #15302b;\\n  color: #f6e9cf;\\n  text-align: center;\\n  font: 17px/1.6 Georgia, serif;\\n}");', solution: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}` } },
    { exercise: { task: { en: '**Step 2.** `h1`: no margin, `44px` big, weight 400, line height 1, `letter-spacing: -1px`.', hi: '**Step 2.** `h1`: bina margin, `44px`, motai 400, line height 1, `letter-spacing: -1px`.' }, html: `<section class="menu">
  <h1>Monsoon Mug</h1>
  <p class="since">Coffee for slow rain</p>
  <h2>Hot</h2>
  <dl><dt>Filter coffee</dt><dd>60</dd><dt>Ginger chai</dt><dd>40</dd></dl>
  <h2>Sweet</h2>
  <dl><dt>Banana bread</dt><dd>120</dd><dt>Rose pudding</dt><dd>110</dd></dl>
  <p class="foot">Ask for the cake of the day. There is always one.</p>
</section>`, starter: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
/* Step 2: write here */`, test: 'return sheet(".menu {\\n  max-width: 400px;\\n  padding: 40px 28px;\\n  background: #15302b;\\n  color: #f6e9cf;\\n  text-align: center;\\n  font: 17px/1.6 Georgia, serif;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 44px;\\n  font-weight: 400;\\n  line-height: 1;\\n  letter-spacing: -1px;\\n}");', solution: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}` } },
    { exercise: { task: { en: '**Step 3.** `.since` and `.foot` are slanted and `#e0a458`.', hi: '**Step 3.** `.since` aur `.foot` tirchhe aur `#e0a458`.' }, html: `<section class="menu">
  <h1>Monsoon Mug</h1>
  <p class="since">Coffee for slow rain</p>
  <h2>Hot</h2>
  <dl><dt>Filter coffee</dt><dd>60</dd><dt>Ginger chai</dt><dd>40</dd></dl>
  <h2>Sweet</h2>
  <dl><dt>Banana bread</dt><dd>120</dd><dt>Rose pudding</dt><dd>110</dd></dl>
  <p class="foot">Ask for the cake of the day. There is always one.</p>
</section>`, starter: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}
/* Step 3: write here */`, test: 'return sheet(".menu {\\n  max-width: 400px;\\n  padding: 40px 28px;\\n  background: #15302b;\\n  color: #f6e9cf;\\n  text-align: center;\\n  font: 17px/1.6 Georgia, serif;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 44px;\\n  font-weight: 400;\\n  line-height: 1;\\n  letter-spacing: -1px;\\n}\\n.since, .foot {\\n  font-style: italic;\\n  color: #e0a458;\\n}");', solution: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}
.since, .foot {
  font-style: italic;
  color: #e0a458;
}` } },
    { exercise: { task: { en: '**Step 4.** `h2`: `14px`, weight 400, capitals, `4px` between the letters, margin `36px 0 8px`.', hi: '**Step 4.** `h2`: `14px`, motai 400, bade akshar, beech mein `4px`, margin `36px 0 8px`.' }, html: `<section class="menu">
  <h1>Monsoon Mug</h1>
  <p class="since">Coffee for slow rain</p>
  <h2>Hot</h2>
  <dl><dt>Filter coffee</dt><dd>60</dd><dt>Ginger chai</dt><dd>40</dd></dl>
  <h2>Sweet</h2>
  <dl><dt>Banana bread</dt><dd>120</dd><dt>Rose pudding</dt><dd>110</dd></dl>
  <p class="foot">Ask for the cake of the day. There is always one.</p>
</section>`, starter: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}
.since, .foot {
  font-style: italic;
  color: #e0a458;
}
/* Step 4: write here */`, test: 'return sheet(".menu {\\n  max-width: 400px;\\n  padding: 40px 28px;\\n  background: #15302b;\\n  color: #f6e9cf;\\n  text-align: center;\\n  font: 17px/1.6 Georgia, serif;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 44px;\\n  font-weight: 400;\\n  line-height: 1;\\n  letter-spacing: -1px;\\n}\\n.since, .foot {\\n  font-style: italic;\\n  color: #e0a458;\\n}\\nh2 {\\n  font-size: 14px;\\n  font-weight: 400;\\n  text-transform: uppercase;\\n  letter-spacing: 4px;\\n  margin: 36px 0 8px;\\n}");', solution: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}
.since, .foot {
  font-style: italic;
  color: #e0a458;
}
h2 {
  font-size: 14px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 4px;
  margin: 36px 0 8px;
}` } },
    { exercise: { task: { en: '**Step 5.** The names of the dishes (`dt`) are `22px` big, with small capitals.', hi: '**Step 5.** Khaane ke naam (`dt`) `22px`, chhote bade-akshar.' }, html: `<section class="menu">
  <h1>Monsoon Mug</h1>
  <p class="since">Coffee for slow rain</p>
  <h2>Hot</h2>
  <dl><dt>Filter coffee</dt><dd>60</dd><dt>Ginger chai</dt><dd>40</dd></dl>
  <h2>Sweet</h2>
  <dl><dt>Banana bread</dt><dd>120</dd><dt>Rose pudding</dt><dd>110</dd></dl>
  <p class="foot">Ask for the cake of the day. There is always one.</p>
</section>`, starter: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}
.since, .foot {
  font-style: italic;
  color: #e0a458;
}
h2 {
  font-size: 14px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 4px;
  margin: 36px 0 8px;
}
/* Step 5: write here */`, test: 'return sheet(".menu {\\n  max-width: 400px;\\n  padding: 40px 28px;\\n  background: #15302b;\\n  color: #f6e9cf;\\n  text-align: center;\\n  font: 17px/1.6 Georgia, serif;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 44px;\\n  font-weight: 400;\\n  line-height: 1;\\n  letter-spacing: -1px;\\n}\\n.since, .foot {\\n  font-style: italic;\\n  color: #e0a458;\\n}\\nh2 {\\n  font-size: 14px;\\n  font-weight: 400;\\n  text-transform: uppercase;\\n  letter-spacing: 4px;\\n  margin: 36px 0 8px;\\n}\\ndt {\\n  font-size: 22px;\\n  font-variant: small-caps;\\n}");', solution: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}
.since, .foot {
  font-style: italic;
  color: #e0a458;
}
h2 {
  font-size: 14px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 4px;
  margin: 36px 0 8px;
}
dt {
  font-size: 22px;
  font-variant: small-caps;
}` } },
    { exercise: { task: { en: '**Step 6.** The prices (`dd`): margin `0 0 14px`, colour `#e0a458`, old style digits, and a `₹` before each one (`dd::before`).', hi: '**Step 6.** Daam (`dd`): margin `0 0 14px`, rang `#e0a458`, purane digit, har ek ke aage `₹` (`dd::before`).' }, html: `<section class="menu">
  <h1>Monsoon Mug</h1>
  <p class="since">Coffee for slow rain</p>
  <h2>Hot</h2>
  <dl><dt>Filter coffee</dt><dd>60</dd><dt>Ginger chai</dt><dd>40</dd></dl>
  <h2>Sweet</h2>
  <dl><dt>Banana bread</dt><dd>120</dd><dt>Rose pudding</dt><dd>110</dd></dl>
  <p class="foot">Ask for the cake of the day. There is always one.</p>
</section>`, starter: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}
.since, .foot {
  font-style: italic;
  color: #e0a458;
}
h2 {
  font-size: 14px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 4px;
  margin: 36px 0 8px;
}
dt {
  font-size: 22px;
  font-variant: small-caps;
}
/* Step 6: write here */`, test: 'return sheet(".menu {\\n  max-width: 400px;\\n  padding: 40px 28px;\\n  background: #15302b;\\n  color: #f6e9cf;\\n  text-align: center;\\n  font: 17px/1.6 Georgia, serif;\\n}\\nh1 {\\n  margin: 0;\\n  font-size: 44px;\\n  font-weight: 400;\\n  line-height: 1;\\n  letter-spacing: -1px;\\n}\\n.since, .foot {\\n  font-style: italic;\\n  color: #e0a458;\\n}\\nh2 {\\n  font-size: 14px;\\n  font-weight: 400;\\n  text-transform: uppercase;\\n  letter-spacing: 4px;\\n  margin: 36px 0 8px;\\n}\\ndt {\\n  font-size: 22px;\\n  font-variant: small-caps;\\n}\\ndd {\\n  margin: 0 0 14px;\\n  color: #e0a458;\\n  font-variant-numeric: oldstyle-nums;\\n}\\ndd::before {\\n  content: \\"₹\\";\\n}");', solution: `.menu {
  max-width: 400px;
  padding: 40px 28px;
  background: #15302b;
  color: #f6e9cf;
  text-align: center;
  font: 17px/1.6 Georgia, serif;
}
h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -1px;
}
.since, .foot {
  font-style: italic;
  color: #e0a458;
}
h2 {
  font-size: 14px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 4px;
  margin: 36px 0 8px;
}
dt {
  font-size: 22px;
  font-variant: small-caps;
}
dd {
  margin: 0 0 14px;
  color: #e0a458;
  font-variant-numeric: oldstyle-nums;
}
dd::before {
  content: "₹";
}` } },
  ],
};
