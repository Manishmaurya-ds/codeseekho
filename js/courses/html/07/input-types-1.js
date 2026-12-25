export default {
  id: 'input-types-1',
  title: { en: 'Input types: text, numbers, dates', hi: 'Input types: text, number, tareekh' },
  blocks: [
    { en: `The \`type\` decides what a field looks like, which keyboard a phone shows and what is allowed.

| Type | For |
|---|---|
| \`text\` | a short text |
| \`email\` | mail address, checks \`@\` |
| \`password\` | dots instead of letters |
| \`tel\` | phone number, number keys |
| \`url\` | web address |
| \`search\` | search, with an x to clear |
| \`number\` | numbers, with arrows |
| \`range\` | a slider |
| \`date\` | day |
| \`time\` | time |
| \`datetime-local\` | day and time |
| \`month\`, \`week\` | month, week |

Limits for numbers and dates: \`min\`, \`max\` and \`step\`.`, hi: `\`type\` tay karta hai field kaisa dikhega, phone kaunsa keyboard dikhayega aur kya allowed hai.

| Type | Kis liye |
|---|---|
| \`text\` | chhota text |
| \`email\` | mail address, \`@\` check |
| \`password\` | aksharon ki jagah dots |
| \`tel\` | phone number, number keys |
| \`url\` | web address |
| \`search\` | search, saaf karne ke x ke saath |
| \`number\` | number, arrows ke saath |
| \`range\` | slider |
| \`date\` | din |
| \`time\` | samay |
| \`datetime-local\` | din aur samay |
| \`month\`, \`week\` | mahina, hafta |

Number aur tareekh ki hadd: \`min\`, \`max\` aur \`step\`.` },
    { title: { en: 'A booking', hi: 'Booking' }, code: `<form>
  <p><label>Phone <input type="tel" name="phone" placeholder="98765 43210"></label></p>
  <p><label>Day <input type="date" name="day" min="2026-12-01" max="2026-12-31"></label></p>
  <p><label>Time <input type="time" name="time" step="1800"></label></p>
  <p><label>Guests <input type="number" name="guests" min="1" max="8" value="2"></label></p>
  <p><label>How spicy? <input type="range" name="spicy" min="0" max="10" step="1" value="4"></label></p>
  <button>Book a table</button>
</form>` },
    { how: { en: `1. \`date\` opens a calendar. \`min\` and \`max\` allow only December 2026. The value is always year-month-day.
2. \`step="1800"\` for a time means steps of 1800 seconds: half hours.
3. \`number\` allows 1 to 8, \`value\` is the start value.
4. \`range\` shows a slider, but not the number.`, hi: `1. \`date\` calendar kholta hai. \`min\` aur \`max\` sirf December 2026 allow karte hain. Value hamesha saal-mahina-din.
2. Time ka \`step="1800"\` matlab 1800 second: aadhe ghante ke step.
3. \`number\` 1 se 8 allow karta hai, \`value\` shuru ki value.
4. \`range\` slider dikhata hai, par number nahi.` } },
    { warn: { en: `Don't use \`number\` for a phone number, a PIN or a card number: it drops zeros at the start and shows arrows. Use \`tel\`, or \`text\` with \`inputmode="numeric"\`.`, hi: 'Phone number, PIN ya card number ke liye `number` mat use karo: shuru ke zero hat jaate hain aur arrows dikhte hain. `tel` lo, ya `inputmode="numeric"` wala `text`.' } },
    { quiz: [{ q: { en: '? Which type for a PIN code such as 011001?', hi: '011001 jaise PIN code ke liye kaunsa type?' }, options: ['`number`', { en: '`text` with `inputmode="numeric"`', hi: '`inputmode="numeric"` wala `text`' }, '`date`', '`range`'], answer: 1, why: { en: '`number` would turn it into 11001.', hi: '`number` ise 11001 bana deta.' } }, { q: { en: '? What does `step="5"` do on a number field?', hi: 'Number field par `step="5"` kya karta hai?' }, options: [{ en: 'Allows 5 digits', hi: '5 digit allow' }, { en: 'Allows only steps of 5', hi: 'Sirf 5 ke step allow' }, { en: 'Begins at 5', hi: '5 se shuru' }, { en: 'Waits 5 seconds', hi: '5 second rukta hai' }], answer: 1, why: { en: 'With `min="0"`: 0, 5, 10, 15 …', hi: '`min="0"` ke saath: 0, 5, 10, 15 …' } }] },
    { exercise: { task: { en: 'Write a field for a mail address with the label `Mail`, id and name `mail`.', hi: 'Mail address ka field likho, label `Mail`, id aur name `mail`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel for=\\"mail\\">Mail\\u003c/label>\\n\\u003cinput type=\\"email\\" id=\\"mail\\" name=\\"mail\\">");', solution: `<label for="mail">Mail</label>
<input type="email" id="mail" name="mail">` } },
    { exercise: { task: { en: 'Write a number field `qty` (label around it: `Quantity `) from 1 to 10, starting at 1.', hi: 'Number field `qty` likho (bahar label: `Quantity `), 1 se 10 tak, shuru 1 se.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Quantity \\u003cinput type=\\"number\\" name=\\"qty\\" min=\\"1\\" max=\\"10\\" value=\\"1\\">\\u003c/label>");', solution: '<label>Quantity <input type="number" name="qty" min="1" max="10" value="1"></label>' } },
    { exercise: { task: { en: 'Write a field for a birthday (`born`, label around it: `Birthday `). The latest day is 31 December 2020.', hi: 'Birthday ka field likho (`born`, bahar label: `Birthday `). Aakhri din 31 December 2020.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Birthday \\u003cinput type=\\"date\\" name=\\"born\\" max=\\"2020-12-31\\">\\u003c/label>");', solution: '<label>Birthday <input type="date" name="born" max="2020-12-31"></label>' } },
    { exercise: { task: { en: 'Write a slider `volume` (label around it: `Volume `) from 0 to 100 in steps of 10, starting at 50.', hi: 'Slider `volume` likho (bahar label: `Volume `), 0 se 100, 10 ke step, shuru 50.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Volume \\u003cinput type=\\"range\\" name=\\"volume\\" min=\\"0\\" max=\\"100\\" step=\\"10\\" value=\\"50\\">\\u003c/label>");', solution: '<label>Volume <input type="range" name="volume" min="0" max="100" step="10" value="50"></label>' } },
    { exercise: { task: { en: 'The phone field drops the zero at the start. Use the better type.', hi: 'Phone field shuru ka zero hata deta hai. Behtar type lagao.' }, starter: '<label>Phone <input type="number" name="phone"></label>', test: 'return same("\\u003clabel>Phone \\u003cinput type=\\"tel\\" name=\\"phone\\">\\u003c/label>");', solution: '<label>Phone <input type="tel" name="phone"></label>' } },
    { exercise: { task: { en: 'Write a time field `start` (label around it: `Start `) that allows only full hours from 09:00 to 18:00 (step in seconds).', hi: 'Time field `start` likho (bahar label: `Start `) jo 09:00 se 18:00 tak sirf poore ghante allow kare (step seconds mein).' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003clabel>Start \\u003cinput type=\\"time\\" name=\\"start\\" min=\\"09:00\\" max=\\"18:00\\" step=\\"3600\\">\\u003c/label>");', solution: '<label>Start <input type="time" name="start" min="09:00" max="18:00" step="3600"></label>' } },
    { exercise: { task: { en: 'Prices may have two decimals. Let the field accept steps of 0.01, not below 0.', hi: 'Daam mein do decimal ho sakte hain. Field 0.01 ke step le, 0 se kam nahi.' }, starter: '<label>Price <input type="number" name="price"></label>', test: 'return same("\\u003clabel>Price \\u003cinput type=\\"number\\" name=\\"price\\" min=\\"0\\" step=\\"0.01\\">\\u003c/label>");', solution: '<label>Price <input type="number" name="price" min="0" step="0.01"></label>' } },
    { exercise: { task: { en: 'Choose the right types: a website, a meeting with day and time, a month.', hi: 'Sahi types chuno: website, din aur samay wali meeting, mahina.' }, starter: `<label>Website <input type="text" name="site"></label>
<label>Meeting <input type="text" name="meet"></label>
<label>Card valid until <input type="text" name="valid"></label>`, test: 'return same("\\u003clabel>Website \\u003cinput type=\\"url\\" name=\\"site\\">\\u003c/label>\\n\\u003clabel>Meeting \\u003cinput type=\\"datetime-local\\" name=\\"meet\\">\\u003c/label>\\n\\u003clabel>Card valid until \\u003cinput type=\\"month\\" name=\\"valid\\">\\u003c/label>");', solution: `<label>Website <input type="url" name="site"></label>
<label>Meeting <input type="datetime-local" name="meet"></label>
<label>Card valid until <input type="month" name="valid"></label>` } },
  ],
};
