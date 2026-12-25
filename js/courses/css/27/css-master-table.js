export default {
  id: 'css-master-table',
  title: { en: 'Master: Tables', hi: 'Master: Tables' },
  blocks: [
    { en: '`border-collapse: collapse` joins the double lines. Then `padding`, a line below each row, numbers on the right with `tabular-nums`, and a light under the mouse.', hi: '`border-collapse: collapse` double lines jodta hai. Phir `padding`, har row ke neeche line, number right mein `tabular-nums` ke saath, mouse ke neeche roshni.' },
    { title: { en: 'The pattern', hi: 'Pattern' }, code: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 8px 13px;
  text-align: left;
  border-bottom: 2px solid #ffd6df;
}
thead th {
  background: #571430;
  color: #fff1f4;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #ffd6df;
}`, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>CAT COURT</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Judge</td>
      <td>168</td>
    </tr>
    <tr>
      <td>Appeal</td>
      <td>252</td>
    </tr>
    <tr>
      <td>Costs</td>
      <td>336</td>
    </tr>
  </tbody>
</table>` },
    { how: { en: `- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`8px 13px\` air inside, text on the left, line below \`2px solid #ffd6df\`
- **\`thead th\`**: ground \`#571430\`, letters \`#fff1f4\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#ffd6df\``, hi: `- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`8px 13px\` hawa, text left mein, neeche line \`2px solid #ffd6df\`
- **\`thead th\`**: zameen \`#571430\`, akshar \`#fff1f4\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#ffd6df\`` } },
    { h: { en: 'Level 1: fill the gaps', hi: 'Level 1: khaali jagah bharo' } },
    { en: 'Three words are missing. Read the plan, then the code.', hi: 'Teen shabd gayab hain. Plan padho, phir code.' },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`8px 12px\` air inside, text on the left, line below \`1px solid #ffd6df\`
- **\`thead th\`**: ground \`#c92a5f\`, letters \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#ffd6df\``, hi: `Teen khaali jagah bharo. Plan:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`8px 12px\` hawa, text left mein, neeche line \`1px solid #ffd6df\`
- **\`thead th\`**: zameen \`#c92a5f\`, akshar \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#ffd6df\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Studio Fern</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Hands, forty minutes</td>
      <td>42</td>
    </tr>
    <tr>
      <td>Face, one hour</td>
      <td>63</td>
    </tr>
    <tr>
      <td>Only the chair and tea</td>
      <td>84</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  width: 100%;
  ___: collapse;
}
th, td {
  padding: 8px 12px;
  text-align: left;
  border-bottom: ___;
}
thead th {
  background: #c92a5f;
  color: #ffffff;
}
td:last-child, th:last-child {
  ___: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #ffd6df;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 8px 12px;\\n  text-align: left;\\n  border-bottom: 1px solid #ffd6df;\\n}\\nthead th {\\n  background: #c92a5f;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #ffd6df;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 8px 12px;
  text-align: left;
  border-bottom: 1px solid #ffd6df;
}
thead th {
  background: #c92a5f;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #ffd6df;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`9px 13px\` air inside, text on the left, line below \`2px solid #eeeeee\`
- **\`thead th\`**: ground \`#111111\`, letters \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:nth-child(even)\`**: ground \`#eeeeee\``, hi: `Teen khaali jagah bharo. Plan:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`9px 13px\` hawa, text left mein, neeche line \`2px solid #eeeeee\`
- **\`thead th\`**: zameen \`#111111\`, akshar \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:nth-child(even)\`**: zameen \`#eeeeee\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Quiet Desk</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>An hour</td>
      <td>48</td>
    </tr>
    <tr>
      <td>A day with tea</td>
      <td>72</td>
    </tr>
    <tr>
      <td>A month, your own lamp</td>
      <td>96</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 9px 13px;
  text-align: ___;
  border-bottom: 2px solid #eeeeee;
}
thead th {
  background: #111111;
  ___: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: ___;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 9px 13px;\\n  text-align: left;\\n  border-bottom: 2px solid #eeeeee;\\n}\\nthead th {\\n  background: #111111;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:nth-child(even) {\\n  background: #eeeeee;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 9px 13px;
  text-align: left;
  border-bottom: 2px solid #eeeeee;
}
thead th {
  background: #111111;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #eeeeee;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`10px 14px\` air inside, text on the left, line below \`1px solid #cdeee2\`
- **\`thead th\`**: ground \`#0f7f69\`, letters \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#cdeee2\``, hi: `Teen khaali jagah bharo. Plan:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`10px 14px\` hawa, text left mein, neeche line \`1px solid #cdeee2\`
- **\`thead th\`**: zameen \`#0f7f69\`, akshar \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#cdeee2\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Hack the Drain</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Sat</td>
      <td>54</td>
    </tr>
    <tr>
      <td>Sun</td>
      <td>81</td>
    </tr>
    <tr>
      <td>Mon</td>
      <td>108</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  width: 100%;
  ___: collapse;
}
th, td {
  padding: 10px 14px;
  text-align: left;
  border-bottom: 1px solid #cdeee2;
}
thead th {
  ___: #0f7f69;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: ___;
}
tbody tr:hover {
  background: #cdeee2;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 10px 14px;\\n  text-align: left;\\n  border-bottom: 1px solid #cdeee2;\\n}\\nthead th {\\n  background: #0f7f69;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #cdeee2;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 10px 14px;
  text-align: left;
  border-bottom: 1px solid #cdeee2;
}
thead th {
  background: #0f7f69;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #cdeee2;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `Fill the three gaps. The plan:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`11px 15px\` air inside, text on the left, line below \`2px solid #dde2e9\`
- **\`thead th\`**: ground \`#1f2733\`, letters \`#f3f4f6\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#dde2e9\``, hi: `Teen khaali jagah bharo. Plan:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`11px 15px\` hawa, text left mein, neeche line \`2px solid #dde2e9\`
- **\`thead th\`**: zameen \`#1f2733\`, akshar \`#f3f4f6\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#dde2e9\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Meridian</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Watch, black</td>
      <td>60</td>
    </tr>
    <tr>
      <td>Ring, one line</td>
      <td>90</td>
    </tr>
    <tr>
      <td>Night Jasmine</td>
      <td>120</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  ___: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 11px 15px;
  text-align: ___;
  border-bottom: 2px solid #dde2e9;
}
thead th {
  background: #1f2733;
  color: #f3f4f6;
}
td:last-child, th:last-child {
  text-align: ___;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #dde2e9;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 11px 15px;\\n  text-align: left;\\n  border-bottom: 2px solid #dde2e9;\\n}\\nthead th {\\n  background: #1f2733;\\n  color: #f3f4f6;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #dde2e9;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 11px 15px;
  text-align: left;
  border-bottom: 2px solid #dde2e9;
}
thead th {
  background: #1f2733;
  color: #f3f4f6;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #dde2e9;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { h: { en: 'Level 2: half is ready', hi: 'Level 2: aadha taiyaar' } },
    { en: 'Some lines are there, the rest is only described.', hi: 'Kuch lines hain, baaki sirf shabdon mein.' },
    { exercise: { task: { en: `These lines are still missing:

- **\`table\`**: \`border-collapse: collapse\`
- **\`th, td\`**: text on the left
- **\`thead th\`**: ground \`#b34a25\`
- **\`td:last-child, th:last-child\`**: text on the right
- **\`tbody tr:nth-child(even)\`**: ground \`#f2d8ca\``, hi: `Ye lines abhi baaki hain:

- **\`table\`**: \`border-collapse: collapse\`
- **\`th, td\`**: text left mein
- **\`thead th\`**: zameen \`#b34a25\`
- **\`td:last-child, th:last-child\`**: text right mein
- **\`tbody tr:nth-child(even)\`**: zameen \`#f2d8ca\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Morning Box</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Croissants</td>
      <td>66</td>
    </tr>
    <tr>
      <td>Coffee for two</td>
      <td>99</td>
    </tr>
    <tr>
      <td>Everything</td>
      <td>132</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  width: 100%;
}
th, td {
  padding: 12px 16px;
  border-bottom: 1px solid #f2d8ca;
}
thead th {
  color: #ffffff;
}
td:last-child, th:last-child {
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 12px 16px;\\n  text-align: left;\\n  border-bottom: 1px solid #f2d8ca;\\n}\\nthead th {\\n  background: #b34a25;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:nth-child(even) {\\n  background: #f2d8ca;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #f2d8ca;
}
thead th {
  background: #b34a25;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #f2d8ca;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`table\`**: \`100%\` wide
- **\`th, td\`**: \`13px 12px\` air inside, line below \`2px solid #e8d6f0\`
- **\`thead th\`**: letters \`#f7f1fa\`
- **\`td:last-child, th:last-child\`**: all digits equally wide`, hi: `Ye lines abhi baaki hain:

- **\`table\`**: \`100%\` chauda
- **\`th, td\`**: andar \`13px 12px\` hawa, neeche line \`2px solid #e8d6f0\`
- **\`thead th\`**: akshar \`#f7f1fa\`
- **\`td:last-child, th:last-child\`**: saare digit barabar chaude` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Maison Dusk</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>First</td>
      <td>72</td>
    </tr>
    <tr>
      <td>Then</td>
      <td>108</td>
    </tr>
    <tr>
      <td>Last</td>
      <td>144</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  border-collapse: collapse;
}
th, td {
  text-align: left;
}
thead th {
  background: #371645;
}
td:last-child, th:last-child {
  text-align: right;
}
tbody tr:hover {
  background: #e8d6f0;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 13px 12px;\\n  text-align: left;\\n  border-bottom: 2px solid #e8d6f0;\\n}\\nthead th {\\n  background: #371645;\\n  color: #f7f1fa;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #e8d6f0;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 13px 12px;
  text-align: left;
  border-bottom: 2px solid #e8d6f0;
}
thead th {
  background: #371645;
  color: #f7f1fa;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #e8d6f0;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`table\`**: \`border-collapse: collapse\`
- **\`th, td\`**: text on the left
- **\`thead th\`**: ground \`#0f7ea8\`
- **\`td:last-child, th:last-child\`**: text on the right
- **\`tbody tr:hover\`**: ground \`#cfe7f2\``, hi: `Ye lines abhi baaki hain:

- **\`table\`**: \`border-collapse: collapse\`
- **\`th, td\`**: text left mein
- **\`thead th\`**: zameen \`#0f7ea8\`
- **\`td:last-child, th:last-child\`**: text right mein
- **\`tbody tr:hover\`**: zameen \`#cfe7f2\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>House Tidewater</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Rooms</td>
      <td>78</td>
    </tr>
    <tr>
      <td>Kitchen</td>
      <td>117</td>
    </tr>
    <tr>
      <td>Way</td>
      <td>156</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  width: 100%;
}
th, td {
  padding: 14px 13px;
  border-bottom: 1px solid #cfe7f2;
}
thead th {
  color: #ffffff;
}
td:last-child, th:last-child {
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 14px 13px;\\n  text-align: left;\\n  border-bottom: 1px solid #cfe7f2;\\n}\\nthead th {\\n  background: #0f7ea8;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #cfe7f2;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 14px 13px;
  text-align: left;
  border-bottom: 1px solid #cfe7f2;
}
thead th {
  background: #0f7ea8;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #cfe7f2;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `These lines are still missing:

- **\`table\`**: \`100%\` wide
- **\`th, td\`**: \`8px 14px\` air inside, line below \`2px solid #163530\`
- **\`thead th\`**: letters \`#0c1f1a\`
- **\`td:last-child, th:last-child\`**: all digits equally wide`, hi: `Ye lines abhi baaki hain:

- **\`table\`**: \`100%\` chauda
- **\`th, td\`**: andar \`8px 14px\` hawa, neeche line \`2px solid #163530\`
- **\`thead th\`**: akshar \`#0c1f1a\`
- **\`td:last-child, th:last-child\`**: saare digit barabar chaude` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Moss and Fern</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Cabin</td>
      <td>84</td>
    </tr>
    <tr>
      <td>Walk</td>
      <td>126</td>
    </tr>
    <tr>
      <td>Night</td>
      <td>168</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  border-collapse: collapse;
}
th, td {
  text-align: left;
}
thead th {
  background: #e4f3ec;
}
td:last-child, th:last-child {
  text-align: right;
}
tbody tr:nth-child(even) {
  background: #163530;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 8px 14px;\\n  text-align: left;\\n  border-bottom: 2px solid #163530;\\n}\\nthead th {\\n  background: #e4f3ec;\\n  color: #0c1f1a;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:nth-child(even) {\\n  background: #163530;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 8px 14px;
  text-align: left;
  border-bottom: 2px solid #163530;
}
thead th {
  background: #e4f3ec;
  color: #0c1f1a;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #163530;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { h: { en: 'Level 3: find the mistakes', hi: 'Level 3: galtiyan dhoondho' } },
    { en: 'Two typing mistakes are hiding. Nothing is missing.', hi: 'Do typing galtiyan chhupi hain. Kuch gayab nahi.' },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`9px 15px\` air inside, text on the left, line below \`1px solid #d9e6d2\`
- **\`thead th\`**: ground \`#3c7a45\`, letters \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#d9e6d2\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`9px 15px\` hawa, text left mein, neeche line \`1px solid #d9e6d2\`
- **\`thead th\`**: zameen \`#3c7a45\`, akshar \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#d9e6d2\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Green Letters</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>The oldest one stands behind the bank</td>
      <td>90</td>
    </tr>
    <tr>
      <td>Two of them bloom at night</td>
      <td>135</td>
    </tr>
    <tr>
      <td>One is missing since March</td>
      <td>180</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 9px 15px;
  tex-align: left;
  border-bottom: 1px solid #d9e6d2;
}
thead th {
  background: #3c7a45;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric tabular-nums;
}
tbody tr:hover {
  background: #d9e6d2;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 9px 15px;\\n  text-align: left;\\n  border-bottom: 1px solid #d9e6d2;\\n}\\nthead th {\\n  background: #3c7a45;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #d9e6d2;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 9px 15px;
  text-align: left;
  border-bottom: 1px solid #d9e6d2;
}
thead th {
  background: #3c7a45;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #d9e6d2;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`10px 16px\` air inside, text on the left, line below \`2px solid #f2d8ca\`
- **\`thead th\`**: ground \`#4a2415\`, letters \`#fbf1eb\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#f2d8ca\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`10px 16px\` hawa, text left mein, neeche line \`2px solid #f2d8ca\`
- **\`thead th\`**: zameen \`#4a2415\`, akshar \`#fbf1eb\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#f2d8ca\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Good Hands</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Every nail has a name</td>
      <td>96</td>
    </tr>
    <tr>
      <td>Apprentices sweep for a year</td>
      <td>144</td>
    </tr>
    <tr>
      <td>The oldest saw is the sharpest</td>
      <td>192</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 10px 16px;
  text-align: left;
  border-bottom: "2px solid #f2d8ca";
}
thead th {
  background: #4a2415;
  color: #fbf1eb;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background = #f2d8ca;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 10px 16px;\\n  text-align: left;\\n  border-bottom: 2px solid #f2d8ca;\\n}\\nthead th {\\n  background: #4a2415;\\n  color: #fbf1eb;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #f2d8ca;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 10px 16px;
  text-align: left;
  border-bottom: 2px solid #f2d8ca;
}
thead th {
  background: #4a2415;
  color: #fbf1eb;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #f2d8ca;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`11px 12px\` air inside, text on the left, line below \`1px solid #e8d6f0\`
- **\`thead th\`**: ground \`#8a35a8\`, letters \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:nth-child(even)\`**: ground \`#e8d6f0\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`11px 12px\` hawa, text left mein, neeche line \`1px solid #e8d6f0\`
- **\`thead th\`**: zameen \`#8a35a8\`, akshar \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:nth-child(even)\`**: zameen \`#e8d6f0\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Letterbox</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>10 letters</td>
      <td>102</td>
    </tr>
    <tr>
      <td>41 countries</td>
      <td>153</td>
    </tr>
    <tr>
      <td>Slowly</td>
      <td>204</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  widths: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 11px 12px;
  text-align: left;
  border-bottom: 1px solid #e8d6f0;
}
thead th {
  background #8a35a8;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #e8d6f0;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 11px 12px;\\n  text-align: left;\\n  border-bottom: 1px solid #e8d6f0;\\n}\\nthead th {\\n  background: #8a35a8;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:nth-child(even) {\\n  background: #e8d6f0;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 11px 12px;
  text-align: left;
  border-bottom: 1px solid #e8d6f0;
}
thead th {
  background: #8a35a8;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #e8d6f0;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { exercise: { task: { en: `Two mistakes are in this code. This is what it should do:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`12px 13px\` air inside, text on the left, line below \`2px solid #d5e3ff\`
- **\`thead th\`**: ground \`#10264f\`, letters \`#f0f6ff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#d5e3ff\``, hi: `Is code mein do galtiyan hain. Ye karna chahiye tha:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`12px 13px\` hawa, text left mein, neeche line \`2px solid #d5e3ff\`
- **\`thead th\`**: zameen \`#10264f\`, akshar \`#f0f6ff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#d5e3ff\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>WALK WALK WALK</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>10:00</td>
      <td>108</td>
    </tr>
    <tr>
      <td>11:00</td>
      <td>162</td>
    </tr>
    <tr>
      <td>20:00</td>
      <td>216</td>
    </tr>
  </tbody>
</table>`, starter: `table {
  width: 100%;
  border-collapse: "collapse";
}
th, td {
  padding: 12px 13px;
  text-align: left;
  border-bottom: 2px solid #d5e3ff;
}
thead th {
  background: #10264f;
  color = #f0f6ff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #d5e3ff;
}`, test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 12px 13px;\\n  text-align: left;\\n  border-bottom: 2px solid #d5e3ff;\\n}\\nthead th {\\n  background: #10264f;\\n  color: #f0f6ff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #d5e3ff;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 12px 13px;
  text-align: left;
  border-bottom: 2px solid #d5e3ff;
}
thead th {
  background: #10264f;
  color: #f0f6ff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #d5e3ff;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { h: { en: 'Level 4: from words to CSS', hi: 'Level 4: shabdon se CSS' } },
    { en: 'An empty editor and a design sheet. As in real work.', hi: 'Khaali editor aur design sheet. Asli kaam jaisa.' },
    { result: 12 },
    { exercise: { task: { en: `Write everything:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`13px 14px\` air inside, text on the left, line below \`1px solid #ffd6df\`
- **\`thead th\`**: ground \`#c92a5f\`, letters \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#ffd6df\``, hi: `Sab likho:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`13px 14px\` hawa, text left mein, neeche line \`1px solid #ffd6df\`
- **\`thead th\`**: zameen \`#c92a5f\`, akshar \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#ffd6df\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>CAT COURT</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Judge</td>
      <td>114</td>
    </tr>
    <tr>
      <td>Appeal</td>
      <td>171</td>
    </tr>
    <tr>
      <td>Costs</td>
      <td>228</td>
    </tr>
  </tbody>
</table>`, starter: '', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 13px 14px;\\n  text-align: left;\\n  border-bottom: 1px solid #ffd6df;\\n}\\nthead th {\\n  background: #c92a5f;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #ffd6df;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 13px 14px;
  text-align: left;
  border-bottom: 1px solid #ffd6df;
}
thead th {
  background: #c92a5f;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #ffd6df;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { result: 13 },
    { exercise: { task: { en: `Write everything:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`14px 15px\` air inside, text on the left, line below \`2px solid #d5e3ff\`
- **\`thead th\`**: ground \`#10264f\`, letters \`#f0f6ff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:nth-child(even)\`**: ground \`#d5e3ff\``, hi: `Sab likho:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`14px 15px\` hawa, text left mein, neeche line \`2px solid #d5e3ff\`
- **\`thead th\`**: zameen \`#10264f\`, akshar \`#f0f6ff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:nth-child(even)\`**: zameen \`#d5e3ff\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Pulse</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>42</td>
      <td>120</td>
    </tr>
    <tr>
      <td>Air</td>
      <td>180</td>
    </tr>
    <tr>
      <td>Bridge</td>
      <td>240</td>
    </tr>
  </tbody>
</table>`, starter: '', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 14px 15px;\\n  text-align: left;\\n  border-bottom: 2px solid #d5e3ff;\\n}\\nthead th {\\n  background: #10264f;\\n  color: #f0f6ff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:nth-child(even) {\\n  background: #d5e3ff;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 14px 15px;
  text-align: left;
  border-bottom: 2px solid #d5e3ff;
}
thead th {
  background: #10264f;
  color: #f0f6ff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #d5e3ff;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { result: 14 },
    { exercise: { task: { en: `Write everything:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`8px 16px\` air inside, text on the left, line below \`1px solid #f0e0c8\`
- **\`thead th\`**: ground \`#a8501f\`, letters \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#f0e0c8\``, hi: `Sab likho:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`8px 16px\` hawa, text left mein, neeche line \`1px solid #f0e0c8\`
- **\`thead th\`**: zameen \`#a8501f\`, akshar \`#ffffff\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#f0e0c8\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Kitchen Table</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Lemon rice</td>
      <td>126</td>
    </tr>
    <tr>
      <td>Fish with raw mango</td>
      <td>189</td>
    </tr>
    <tr>
      <td>Banana, burnt sugar</td>
      <td>252</td>
    </tr>
  </tbody>
</table>`, starter: '', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 8px 16px;\\n  text-align: left;\\n  border-bottom: 1px solid #f0e0c8;\\n}\\nthead th {\\n  background: #a8501f;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #f0e0c8;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 8px 16px;
  text-align: left;
  border-bottom: 1px solid #f0e0c8;
}
thead th {
  background: #a8501f;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #f0e0c8;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { result: 15 },
    { exercise: { task: { en: `Write everything:

- **\`table\`**: \`100%\` wide, \`border-collapse: collapse\`
- **\`th, td\`**: \`9px 12px\` air inside, text on the left, line below \`2px solid #e8d6f0\`
- **\`thead th\`**: ground \`#371645\`, letters \`#f7f1fa\`
- **\`td:last-child, th:last-child\`**: text on the right, all digits equally wide
- **\`tbody tr:hover\`**: ground \`#e8d6f0\``, hi: `Sab likho:

- **\`table\`**: \`100%\` chauda, \`border-collapse: collapse\`
- **\`th, td\`**: andar \`9px 12px\` hawa, text left mein, neeche line \`2px solid #e8d6f0\`
- **\`thead th\`**: zameen \`#371645\`, akshar \`#f7f1fa\`
- **\`td:last-child, th:last-child\`**: text right mein, saare digit barabar chaude
- **\`tbody tr:hover\`**: zameen \`#e8d6f0\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Drawing Room</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>One evening</td>
      <td>132</td>
    </tr>
    <tr>
      <td>Ten evenings</td>
      <td>198</td>
    </tr>
    <tr>
      <td>Children, Saturday</td>
      <td>264</td>
    </tr>
  </tbody>
</table>`, starter: '', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 9px 12px;\\n  text-align: left;\\n  border-bottom: 2px solid #e8d6f0;\\n}\\nthead th {\\n  background: #371645;\\n  color: #f7f1fa;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #e8d6f0;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 9px 12px;
  text-align: left;
  border-bottom: 2px solid #e8d6f0;
}
thead th {
  background: #371645;
  color: #f7f1fa;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #e8d6f0;
}`, hint: { en: 'Properties: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`', hi: 'Ye properties lagengi: `width`, `border-collapse`, `padding`, `text-align`, `border-bottom`, `background`, `color`, `font-variant-numeric`' } } },
    { h: { en: 'Level 5: only the picture', hi: 'Level 5: sirf picture' } },
    { en: 'You see the finished thing and a heap of numbers. Which number belongs where? If you can do this, you are a master of this skill.', hi: 'Taiyaar cheez dikhti hai aur numbers ka dher. Kaunsa number kahan? Ye kar liya to is skill ke master ho.' },
    { result: 16 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`table\`, \`th, td\`, \`thead th\`, \`td:last-child, th:last-child\`, \`tbody tr:nth-child(even)\`

The numbers and colours, not in order: \`#2459d6\`, \`#d5e3ff\`, \`#ffffff\`, \`100%\`, \`10px 13px\`, \`1px solid #d5e3ff\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`table\`, \`th, td\`, \`thead th\`, \`td:last-child, th:last-child\`, \`tbody tr:nth-child(even)\`

Number aur rang, bina kram ke: \`#2459d6\`, \`#d5e3ff\`, \`#ffffff\`, \`100%\`, \`10px 13px\`, \`1px solid #d5e3ff\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Lift-off</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>T-3 h</td>
      <td>138</td>
    </tr>
    <tr>
      <td>T-1 h</td>
      <td>207</td>
    </tr>
    <tr>
      <td>T+0</td>
      <td>276</td>
    </tr>
  </tbody>
</table>`, starter: '', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 10px 13px;\\n  text-align: left;\\n  border-bottom: 1px solid #d5e3ff;\\n}\\nthead th {\\n  background: #2459d6;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:nth-child(even) {\\n  background: #d5e3ff;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 10px 13px;
  text-align: left;
  border-bottom: 1px solid #d5e3ff;
}
thead th {
  background: #2459d6;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #d5e3ff;
}`, hint: { en: 'First step: **`table`**: `100%` wide, `border-collapse: collapse`', hi: 'Pehla kadam: **`table`**: `100%` chauda, `border-collapse: collapse`' } } },
    { result: 17 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`table\`, \`th, td\`, \`thead th\`, \`td:last-child, th:last-child\`, \`tbody tr:hover\`

The numbers and colours, not in order: \`#4a2415\`, \`#f2d8ca\`, \`#fbf1eb\`, \`100%\`, \`11px 14px\`, \`2px solid #f2d8ca\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`table\`, \`th, td\`, \`thead th\`, \`td:last-child, th:last-child\`, \`tbody tr:hover\`

Number aur rang, bina kram ke: \`#4a2415\`, \`#f2d8ca\`, \`#fbf1eb\`, \`100%\`, \`11px 14px\`, \`2px solid #f2d8ca\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Red Market</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Sat</td>
      <td>144</td>
    </tr>
    <tr>
      <td>Sun</td>
      <td>216</td>
    </tr>
    <tr>
      <td>Rain</td>
      <td>288</td>
    </tr>
  </tbody>
</table>`, starter: '', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 11px 14px;\\n  text-align: left;\\n  border-bottom: 2px solid #f2d8ca;\\n}\\nthead th {\\n  background: #4a2415;\\n  color: #fbf1eb;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #f2d8ca;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 11px 14px;
  text-align: left;
  border-bottom: 2px solid #f2d8ca;
}
thead th {
  background: #4a2415;
  color: #fbf1eb;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #f2d8ca;
}`, hint: { en: 'First step: **`table`**: `100%` wide, `border-collapse: collapse`', hi: 'Pehla kadam: **`table`**: `100%` chauda, `border-collapse: collapse`' } } },
    { result: 18 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`table\`, \`th, td\`, \`thead th\`, \`td:last-child, th:last-child\`, \`tbody tr:hover\`

The numbers and colours, not in order: \`#8a35a8\`, \`#e8d6f0\`, \`#ffffff\`, \`100%\`, \`12px 15px\`, \`1px solid #e8d6f0\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`table\`, \`th, td\`, \`thead th\`, \`td:last-child, th:last-child\`, \`tbody tr:hover\`

Number aur rang, bina kram ke: \`#8a35a8\`, \`#e8d6f0\`, \`#ffffff\`, \`100%\`, \`12px 15px\`, \`1px solid #e8d6f0\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Paper and Lead</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Twelve colours</td>
      <td>150</td>
    </tr>
    <tr>
      <td>Letter set</td>
      <td>225</td>
    </tr>
    <tr>
      <td>One good pencil</td>
      <td>300</td>
    </tr>
  </tbody>
</table>`, starter: '', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 12px 15px;\\n  text-align: left;\\n  border-bottom: 1px solid #e8d6f0;\\n}\\nthead th {\\n  background: #8a35a8;\\n  color: #ffffff;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:hover {\\n  background: #e8d6f0;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #e8d6f0;
}
thead th {
  background: #8a35a8;
  color: #ffffff;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:hover {
  background: #e8d6f0;
}`, hint: { en: 'First step: **`table`**: `100%` wide, `border-collapse: collapse`', hi: 'Pehla kadam: **`table`**: `100%` chauda, `border-collapse: collapse`' } } },
    { result: 19 },
    { exercise: { task: { en: `Build what you see above. Nobody tells you the words this time.

Rules for: \`table\`, \`th, td\`, \`thead th\`, \`td:last-child, th:last-child\`, \`tbody tr:nth-child(even)\`

The numbers and colours, not in order: \`#3b2a1a\`, \`#f0e0c8\`, \`#fbf5ea\`, \`100%\`, \`13px 16px\`, \`2px solid #f0e0c8\``, hi: `Upar jo dikhta hai wo banao. Is baar shabd koi nahi batayega.

Rules inke liye: \`table\`, \`th, td\`, \`thead th\`, \`td:last-child, th:last-child\`, \`tbody tr:nth-child(even)\`

Number aur rang, bina kram ke: \`#3b2a1a\`, \`#f0e0c8\`, \`#fbf5ea\`, \`100%\`, \`13px 16px\`, \`2px solid #f0e0c8\`` }, html: `<style data-cs>
@layer base {
  table {
    max-width: 420px;
    font: 16px/1.4 system-ui, sans-serif;
    color: #1f2937;
  }
}
</style>
<table>
  <thead>
    <tr>
      <th>Butterfield</th>
      <th>+</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Butter</td>
      <td>156</td>
    </tr>
    <tr>
      <td>Time</td>
      <td>234</td>
    </tr>
    <tr>
      <td>Shelf</td>
      <td>312</td>
    </tr>
  </tbody>
</table>`, starter: '', test: 'return sheet("table {\\n  width: 100%;\\n  border-collapse: collapse;\\n}\\nth, td {\\n  padding: 13px 16px;\\n  text-align: left;\\n  border-bottom: 2px solid #f0e0c8;\\n}\\nthead th {\\n  background: #3b2a1a;\\n  color: #fbf5ea;\\n}\\ntd:last-child, th:last-child {\\n  text-align: right;\\n  font-variant-numeric: tabular-nums;\\n}\\ntbody tr:nth-child(even) {\\n  background: #f0e0c8;\\n}");', solution: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: 13px 16px;
  text-align: left;
  border-bottom: 2px solid #f0e0c8;
}
thead th {
  background: #3b2a1a;
  color: #fbf5ea;
}
td:last-child, th:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
tbody tr:nth-child(even) {
  background: #f0e0c8;
}`, hint: { en: 'First step: **`table`**: `100%` wide, `border-collapse: collapse`', hi: 'Pehla kadam: **`table`**: `100%` chauda, `border-collapse: collapse`' } } },
  ],
};
