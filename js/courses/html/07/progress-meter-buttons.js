export default {
  id: 'progress-meter-buttons',
  title: { en: 'Progress, meter and beautiful fields', hi: 'Progress, meter aur sundar fields' },
  blocks: [
    { en: `- \`<progress value="3" max="10">\`: how far is something? Without \`value\` it moves without end: "please wait".
- \`<meter value="0.7" min="0" max="1">\`: a measured value, such as battery or rating. With \`low\`, \`high\` and \`optimum\` it changes its colour.

Write the value as text between the tags or next to it, so that everybody gets it.`, hi: `- \`<progress value="3" max="10">\`: kaam kitna hua? Bina \`value\` ke lagataar chalta hai: "please wait".
- \`<meter value="0.7" min="0" max="1">\`: maapi hui value, jaise battery ya rating. \`low\`, \`high\` aur \`optimum\` se rang badalta hai.

Value ko tags ke beech ya bagal mein text se bhi likho, taaki sabko mile.` },
    { title: { en: 'Bars', hi: 'Bars' }, code: `<p>Download: <progress value="65" max="100">65%</progress> 65%</p>
<p>Please wait: <progress></progress></p>
<p>Battery: <meter value="15" min="0" max="100" low="20" high="60" optimum="100">15%</meter> 15%</p>
<p>Battery: <meter value="80" min="0" max="100" low="20" high="60" optimum="100">80%</meter> 80%</p>` },
    { how: { en: `1. \`progress\` is for a job that is running.
2. \`optimum="100"\` says that high is good. 15 is below \`low\`, so the bar is red. 80 is above \`high\`: green.`, hi: `1. \`progress\` chalte hue kaam ke liye.
2. \`optimum="100"\` batata hai zyada achha hai. 15 \`low\` se kam, isliye laal. 80 \`high\` se upar: hara.` } },
    { title: { en: 'A form that looks expensive', hi: 'Mehenga dikhne wala form' }, code: `<style>
  * { box-sizing: border-box; }
  body { background: #f4f1ec; font-family: Georgia, serif; }
  form { max-width: 360px; margin: 24px auto; background: white; padding: 32px; border-radius: 22px; box-shadow: 0 24px 60px rgb(50 35 20 / 14%); }
  label { display: block; font-size: 14px; color: #7a7066; margin-top: 18px; }
  input { width: 100%; padding: 12px 0; font: inherit; font-size: 18px; border: 0; border-bottom: 1px solid #cfc6ba; background: transparent; }
  input:focus { outline: none; border-bottom: 2px solid #b08d57; }
  .send { width: 100%; margin-top: 28px; padding: 16px; font: inherit; border: 0; border-radius: 999px; background: #1c1917; color: white; cursor: pointer; }
  .send:hover { background: #b08d57; }
  input[type="checkbox"] { width: 20px; height: 20px; accent-color: #b08d57; }
</style>
<form>
  <h2>Reserve a table</h2>
  <label>Name <input name="n" autocomplete="name"></label>
  <label>Guests <input type="number" name="g" value="2" min="1"></label>
  <label><input type="checkbox" name="w"> Window seat</label>
  <button class="send">Reserve</button>
</form>` },
    { how: { en: `1. The label stands above its field (\`display: block\`) and is small and quiet.
2. Only a line below the field instead of a box. On \`:focus\` it turns gold, so everybody sees where they are typing.
3. \`accent-color\` colours checkboxes, radios and sliders with one line.
4. \`font: inherit\` is needed, because fields don't take the font of the page by themselves.`, hi: `1. Label field ke upar (\`display: block\`), chhota aur shaant.
2. Box ki jagah sirf neeche line. \`:focus\` par sunehri ho jaati hai, pata chalta hai kahan likh rahe ho.
3. \`accent-color\` ek line mein checkbox, radio aur slider rangta hai.
4. \`font: inherit\` zaroori hai, kyunki fields page ka font khud nahi lete.` } },
    { quiz: [{ q: { en: '? Your phone battery is at 40%. Which element?', hi: 'Phone battery 40% hai. Kaunsa element?' }, options: ['`<progress>`', '`<meter>`', '`<range>`', '`<output>`'], answer: 1, why: { en: 'It is a measured value, not a running job.', hi: 'Ye maapi hui value hai, chalta kaam nahi.' } }, { q: { en: '? How do you colour a checkbox quickly?', hi: 'Checkbox ko jaldi rang kaise dein?' }, options: ['`color`', '`background`', '`accent-color`', '`border`'], answer: 2, why: { en: 'It also works for `radio`, `range` and `progress`.', hi: '`radio`, `range` aur `progress` par bhi chalta hai.' } }] },
    { exercise: { task: { en: 'Write a progress bar with 7 of 20 (text inside: `7 of 20`).', hi: '20 mein se 7 wala progress bar likho (andar text: `7 of 20`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cprogress value=\\"7\\" max=\\"20\\">7 of 20\\u003c/progress>");', solution: '<progress value="7" max="20">7 of 20</progress>' } },
    { exercise: { task: { en: 'Write a waiting bar without a value (text inside: `Loading`).', hi: 'Bina value ka waiting bar likho (andar text: `Loading`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cprogress>Loading\\u003c/progress>");', solution: '<progress>Loading</progress>' } },
    { exercise: { task: { en: 'Write a meter for a rating of 4.2 between 0 and 5 (text inside: `4.2 of 5`).', hi: '0 se 5 mein 4.2 rating ka meter likho (andar text: `4.2 of 5`).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmeter value=\\"4.2\\" min=\\"0\\" max=\\"5\\">4.2 of 5\\u003c/meter>");', solution: '<meter value="4.2" min="0" max="5">4.2 of 5</meter>' } },
    { exercise: { task: { en: 'The water tank: 90 of 100, below 30 is low, above 80 is high, and best is 50. Write the meter with the text `90%` inside.', hi: 'Paani ki tanki: 100 mein se 90, 30 se kam low, 80 se upar high, sabse achha 50. Meter likho, andar text `90%`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003cmeter value=\\"90\\" min=\\"0\\" max=\\"100\\" low=\\"30\\" high=\\"80\\" optimum=\\"50\\">90%\\u003c/meter>");', solution: '<meter value="90" min="0" max="100" low="30" high="80" optimum="50">90%</meter>' } },
    { exercise: { task: { en: 'Style the fields: `input` 100% wide (with `box-sizing: border-box`), 14 pixels of padding, border `1px solid #ccc`, corners 10 pixels. On focus the border colour is `#0f62d6`.', hi: 'Fields ko style do: `input` 100% chauda (`box-sizing: border-box`), 14 pixel padding, border `1px solid #ccc`, kone 10 pixel. Focus par border rang `#0f62d6`.' }, starter: `<style>

</style>
<label>Name <input name="name"></label>`, test: 'return same("\\u003cstyle>\\n  input { width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid #ccc; border-radius: 10px; }\\n  input:focus { border-color: #0f62d6; }\\n\\u003c/style>\\n\\u003clabel>Name \\u003cinput name=\\"name\\">\\u003c/label>");', solution: `<style>
  input { width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid #ccc; border-radius: 10px; }
  input:focus { border-color: #0f62d6; }
</style>
<label>Name <input name="name"></label>` } },
    { exercise: { task: { en: 'Colour the checkbox and the slider `seagreen` with one property for all `input`.', hi: 'Ek property se saare `input` ke checkbox aur slider ko `seagreen` karo.' }, starter: `<style>

</style>
<input type="checkbox" checked aria-label="Music">
<input type="range" value="70" aria-label="Volume">`, test: 'return same("\\u003cstyle>\\n  input { accent-color: seagreen; }\\n\\u003c/style>\\n\\u003cinput type=\\"checkbox\\" checked aria-label=\\"Music\\">\\n\\u003cinput type=\\"range\\" value=\\"70\\" aria-label=\\"Volume\\">");', solution: `<style>
  input { accent-color: seagreen; }
</style>
<input type="checkbox" checked aria-label="Music">
<input type="range" value="70" aria-label="Volume">` } },
    { exercise: { task: { en: 'Buttons in the font of the page: `button` inherits the font, has 12 and 28 pixels of padding, no border, background `#1c1917`, text `white`, `cursor: pointer`.', hi: 'Button page ke font mein: `button` font inherit kare, padding 12 aur 28 pixel, border `0`, background `#1c1917`, text `white`, `cursor: pointer`.' }, starter: `<style>
  body { font-family: Georgia, serif; font-size: 20px; }
</style>
<button>Continue</button>`, test: 'return same("\\u003cstyle>\\n  body { font-family: Georgia, serif; font-size: 20px; }\\n  button { font: inherit; padding: 12px 28px; border: 0; background: #1c1917; color: white; cursor: pointer; }\\n\\u003c/style>\\n\\u003cbutton>Continue\\u003c/button>");', solution: `<style>
  body { font-family: Georgia, serif; font-size: 20px; }
  button { font: inherit; padding: 12px 28px; border: 0; background: #1c1917; color: white; cursor: pointer; }
</style>
<button>Continue</button>` } },
  ],
};
