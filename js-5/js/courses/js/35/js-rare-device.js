export default {
  id: 'js-rare-device',
  title: { en: 'The device: everything a page may ask for', hi: 'Device: page kya-kya maang sakta hai' },
  blocks: [
    { en: `A browser can do far more than show pages. Most of these commands ask the user for permission first, need \`https\`, and exist only in some browsers. The rule for all: **ask whether it is there, have a plan B, and call it only after a click.**

| What | How |
|---|---|
| choose, save files | \`showOpenFilePicker()\`, \`showSaveFilePicker()\` |
| talk between tabs | \`new BroadcastChannel('cart')\` |
| cookies, the new way | \`await cookieStore.get('name')\`, \`cookieStore.set(…)\` |
| old commands on your page | \`new ReportingObserver(list => …)\` |
| video in a small window | \`video.requestPictureInPicture()\` |
| permissions | \`await navigator.permissions.query({ name: 'geolocation' })\` |
| battery | \`await navigator.getBattery()\` |
| browser, processor, memory | \`navigator.userAgentData\`, \`hardwareConcurrency\`, \`deviceMemory\` |
| game controller | \`navigator.getGamepads()\`, class \`Gamepad\` |
| tilting the phone | \`DeviceOrientationEvent\` (\`alpha\`, \`beta\`, \`gamma\`) |
| Bluetooth, USB, serial port, keyboards | \`navigator.bluetooth\`, \`usb\`, \`serial\`, \`hid\` |
| NFC stickers | \`new NDEFReader().scan()\` |
| QR codes and barcodes | \`new BarcodeDetector({ formats: ['qr_code'] })\` |
| pages without a reload | \`navigation.addEventListener('navigate', …)\` |
| old workers | \`importScripts('a.js')\` |
| own form fields | \`this.attachInternals()\` gives \`ElementInternals\` |`, hi: `Browser pages dikhane se bahut zyada kar sakta hai. Zyadatar commands pehle user se permission, \`https\` maangte hain aur sirf kuch browsers mein hain. Sabka rule: **pehle poochho hai ya nahi, plan B rakho, aur sirf click ke baad bulao.**

| Kya | Kaise |
|---|---|
| files chuno, save karo | \`showOpenFilePicker()\`, \`showSaveFilePicker()\` |
| tabs ke beech baat | \`new BroadcastChannel('cart')\` |
| cookies, naya tareeka | \`await cookieStore.get('name')\`, \`cookieStore.set(…)\` |
| page par purane commands | \`new ReportingObserver(list => …)\` |
| chhoti window mein video | \`video.requestPictureInPicture()\` |
| permissions | \`await navigator.permissions.query({ name: 'geolocation' })\` |
| battery | \`await navigator.getBattery()\` |
| browser, processor, memory | \`navigator.userAgentData\`, \`hardwareConcurrency\`, \`deviceMemory\` |
| game controller | \`navigator.getGamepads()\`, class \`Gamepad\` |
| phone jhukana | \`DeviceOrientationEvent\` (\`alpha\`, \`beta\`, \`gamma\`) |
| Bluetooth, USB, serial port, keyboards | \`navigator.bluetooth\`, \`usb\`, \`serial\`, \`hid\` |
| NFC stickers | \`new NDEFReader().scan()\` |
| QR codes, barcodes | \`new BarcodeDetector({ formats: ['qr_code'] })\` |
| bina reload ke pages | \`navigation.addEventListener('navigate', …)\` |
| purane workers | \`importScripts('a.js')\` |
| apne form fields | \`this.attachInternals()\` \`ElementInternals\` deta hai |` },
    { exercise: { task: { en: `Write the function \`canUse\`. Which of these features does a browser object have? \`canUse({ share: f, usb: undefined }, ['share', 'usb', 'bluetooth'])\` → only those that are really there.

- \`canUse({ share: 1, usb: undefined }, ['share', 'usb', 'bluetooth'])\` → \`["share"]\`
- \`canUse({}, ['share'])\` → \`[]\``, hi: `Function \`canUse\` likho. Browser object mein kaunse features? \`canUse({ share: f, usb: undefined }, ['share', 'usb', 'bluetooth'])\` → sirf jo sach mein hain.

- \`canUse({ share: 1, usb: undefined }, ['share', 'usb', 'bluetooth'])\` → \`["share"]\`
- \`canUse({}, ['share'])\` → \`[]\`` }, starter: `function canUse(nav, names) {
  
}`, solution: `function canUse(nav, names) {
  return names.filter((n) => nav[n] !== undefined);
}`, test: `return jsx({"f":"canUse","args":["{ share: 1, usb: undefined }, ['share', 'usb', 'bluetooth']","{}, ['share']"]},["[\\"share\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`tiltToMove\`. A ball game with the tilted phone: \`gamma\` (−90…90, left/right) becomes a speed from −1 to 1; between −5 and 5 nothing (a shaky hand), from 45 on full speed.

- \`tiltToMove(0)\` → \`0\`
- \`tiltToMove(25)\` → \`0.5\``, hi: `Function \`tiltToMove\` likho. Phone jhukakar ball game: \`gamma\` (−90…90, left/right) −1 se 1 speed bane; −5 se 5 kuch nahi (kaanpta haath), 45 se full speed.

- \`tiltToMove(0)\` → \`0\`
- \`tiltToMove(25)\` → \`0.5\`` }, starter: `function tiltToMove(gamma) {
  
}`, solution: `function tiltToMove(gamma) {
  return Math.abs(gamma) < 5
    ? 0
    : Math.sign(gamma) * Math.min(1, (Math.abs(gamma) - 5) / 40);
}`, test: 'return jsx({"f":"tiltToMove","args":["0","25","-60","4"]},["0","0.5","-1","0"]);' } },
    { exercise: { task: { en: `Write the function \`padButtons\`. A game controller gives buttons \`[{ pressed }, …]\` 60 times a second. A jump should happen only at the moment of pressing: places that are pressed now, but were not in the picture before.

- \`padButtons([false, true, true], [true, true, false])\` → \`[0]\`
- \`padButtons([true, false], [true, true, true])\` → \`[1, 2]\``, hi: `Function \`padButtons\` likho. Game controller 60 baar second buttons \`[{ pressed }, …]\` deta hai. Jump sirf dabane ke pal: jo ab dabe hain par pichhli tasveer mein nahi the.

- \`padButtons([false, true, true], [true, true, false])\` → \`[0]\`
- \`padButtons([true, false], [true, true, true])\` → \`[1, 2]\`` }, starter: `function padButtons(before, now) {
  
}`, solution: `function padButtons(before, now) {
  return now.flatMap((p, i) => (p && !before[i] ? [i] : []));
}`, test: 'return jsx({"f":"padButtons","args":["[false, true, true], [true, true, false]","[true, false], [true, true, true]"]},["[0]","[1, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`deviceClass\`. Decide how much a page may demand: \`cores\` (\`hardwareConcurrency\`), \`memory\` in GB (\`deviceMemory\`, may be undefined: count as 4), \`saveData\`. \`'light'\` if saveData, cores ≤ 2 or memory ≤ 2; \`'full'\` from 8 cores and 8 GB; otherwise \`'normal'\`.

- \`deviceClass(8, 8, false)\` → \`"full"\`
- \`deviceClass(8, 8, true)\` → \`"light"\``, hi: `Function \`deviceClass\` likho. Page kitna maang sakta hai: \`cores\` (\`hardwareConcurrency\`), \`memory\` GB (\`deviceMemory\`, undefined ho sakta: 4 maano), \`saveData\`. \`'light'\` agar saveData, cores ≤ 2 ya memory ≤ 2; 8 cores aur 8 GB se \`'full'\`; warna \`'normal'\`.

- \`deviceClass(8, 8, false)\` → \`"full"\`
- \`deviceClass(8, 8, true)\` → \`"light"\`` }, starter: `function deviceClass(cores, memory = 4, saveData = false) {
  
}`, solution: `function deviceClass(cores, memory = 4, saveData = false) {
  return saveData || cores <= 2 || memory <= 2
    ? 'light'
    : cores >= 8 && memory >= 8
      ? 'full'
      : 'normal';
}`, test: 'return jsx({"f":"deviceClass","args":["8, 8, false","8, 8, true","4, undefined, false","2, 8, false"]},["\\"full\\"","\\"light\\"","\\"normal\\"","\\"light\\""]);' } },
    { exercise: { task: { en: `Write the function \`tabMessages\`. Two tabs with a \`BroadcastChannel\`: everybody except the sender gets a message. Steps \`[tab, text]\`; what has each of \`tabs\` received at the end?

- \`tabMessages(['A', 'B', 'C'], [['A', 'hi'], ['B', 'yes']])\` → \`{ A: ["yes"], B: ["hi"], C: ["hi", "yes"] }\`
- \`tabMessages(['A'], [['A', 'x']])\` → \`{ A: [] }\``, hi: `Function \`tabMessages\` likho. \`BroadcastChannel\` se do tabs: bhejne wale ke siva sabko message. Steps \`[tab, text]\`; ant mein har \`tabs\` ko kya mila?

- \`tabMessages(['A', 'B', 'C'], [['A', 'hi'], ['B', 'yes']])\` → \`{ A: ["yes"], B: ["hi"], C: ["hi", "yes"] }\`
- \`tabMessages(['A'], [['A', 'x']])\` → \`{ A: [] }\`` }, starter: `function tabMessages(tabs, steps) {
  
}`, solution: `function tabMessages(tabs, steps) {
  return Object.fromEntries(
    tabs.map((t) => [
      t,
      steps.filter(([from]) => from !== t).map(([, text]) => text),
    ]),
  );
}`, test: `return jsx({"f":"tabMessages","args":["['A', 'B', 'C'], [['A', 'hi'], ['B', 'yes']]","['A'], [['A', 'x']]"]},["{ A: [\\"yes\\"], B: [\\"hi\\"], C: [\\"hi\\", \\"yes\\"] }","{ A: [] }"]);` } },
    { exercise: { task: { en: `Write the function \`readNfc\`. An NFC sticker with a web address saves the beginning as one byte: 1 \`http://www.\`, 2 \`https://www.\`, 3 \`http://\`, 4 \`https://\`, 0 nothing; then the text in UTF-8. Read the bytes.

- \`readNfc([4, 116, 101, 97, 46, 105, 110])\` → \`"https://tea.in"\`
- \`readNfc([0, 97])\` → \`"a"\``, hi: `Function \`readNfc\` likho. Web address wala NFC sticker shuruaat ek byte mein rakhta hai: 1 \`http://www.\`, 2 \`https://www.\`, 3 \`http://\`, 4 \`https://\`, 0 kuch nahi; phir UTF-8 text. Bytes padho.

- \`readNfc([4, 116, 101, 97, 46, 105, 110])\` → \`"https://tea.in"\`
- \`readNfc([0, 97])\` → \`"a"\`` }, starter: `function readNfc([kind, ...rest]) {
  
}`, solution: `function readNfc([kind, ...rest]) {
  return (
    ['', 'http://www.', 'https://www.', 'http://', 'https://'][kind] +
    new TextDecoder().decode(new Uint8Array(rest))
  );
}`, test: 'return jsx({"f":"readNfc","args":["[4, 116, 101, 97, 46, 105, 110]","[0, 97]"]},["\\"https://tea.in\\"","\\"a\\""]);' } },
    { quiz: [{ q: { en: 'A page wants to read a QR code, but `BarcodeDetector` does not exist in this browser. What does a good page do?', hi: 'Page QR code padhna chahta hai, par is browser mein `BarcodeDetector` nahi. Achha page kya kare?' }, options: [{ en: 'Show an error and end', hi: 'Error dikhakar khatam' }, { en: 'Load a small library for it, or offer a field for typing the code', hi: 'Chhoti library load kare, ya code type karne ka field de' }, { en: 'Ask the user to buy another phone', hi: 'User ko naya phone lene ko kahe' }], answer: 1, why: { en: '*Progressive enhancement*: the page works for everybody and gets better where the device can do more.', hi: '*Progressive enhancement*: page sabke liye chale, aur jahan device zyada kar sake wahan behtar ho.' } }] },
  ],
};
