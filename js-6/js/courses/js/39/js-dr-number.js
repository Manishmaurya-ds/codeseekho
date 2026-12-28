export default {
  id: 'js-dr-number',
  title: { en: 'Speed drills: numbers and Math', hi: 'Speed drills: numbers aur Math' },
  blocks: [
    { exercise: { task: { en: `Write the function \`gapBetween\`. \`Math.abs\`: How far apart are two numbers?

- \`gapBetween(3, 10)\` → \`7\`
- \`gapBetween(-2, -5)\` → \`3\``, hi: `Function \`gapBetween\` likho. \`Math.abs\`: Do numbers kitne door?

- \`gapBetween(3, 10)\` → \`7\`
- \`gapBetween(-2, -5)\` → \`3\`` }, starter: `function gapBetween(a, b) {
  
}`, solution: `function gapBetween(a, b) {
  return Math.abs(a - b);
}`, test: 'return jsx({"f":"gapBetween","args":["3, 10","-2, -5"],"src":[["/Math\\\\.abs/","Use `Math.abs` here","Yahan `Math.abs` use karo"]]},["7","3"]);' } },
    { exercise: { task: { en: `Write the function \`cubeEdge\`. \`Math.cbrt\`: The edge of a cube with the volume \`v\`.

- \`cubeEdge(27)\` → \`3\`
- \`cubeEdge(8)\` → \`2\``, hi: `Function \`cubeEdge\` likho. \`Math.cbrt\`: Volume \`v\` wale cube ka kinaara.

- \`cubeEdge(27)\` → \`3\`
- \`cubeEdge(8)\` → \`2\`` }, starter: `function cubeEdge(v) {
  
}`, solution: `function cubeEdge(v) {
  return Math.cbrt(v);
}`, test: 'return jsx({"f":"cubeEdge","args":["27","8"],"src":[["/Math\\\\.cbrt/","Use `Math.cbrt` here","Yahan `Math.cbrt` use karo"]]},["3","2"]);' } },
    { exercise: { task: { en: `Write the function \`busesFor\`. \`Math.ceil\`: How many buses with 40 seats for \`n\` people?

- \`busesFor(81)\` → \`3\`
- \`busesFor(40)\` → \`1\``, hi: `Function \`busesFor\` likho. \`Math.ceil\`: \`n\` logon ke liye 40 seat wali kitni buses?

- \`busesFor(81)\` → \`3\`
- \`busesFor(40)\` → \`1\`` }, starter: `function busesFor(n) {
  
}`, solution: `function busesFor(n) {
  return Math.ceil(n / 40);
}`, test: 'return jsx({"f":"busesFor","args":["81","40","0"],"src":[["/Math\\\\.ceil/","Use `Math.ceil` here","Yahan `Math.ceil` use karo"]]},["3","1","0"]);' } },
    { exercise: { task: { en: `Write the function \`fullBoxes\`. \`Math.floor\`: How many full boxes of 6 eggs?

- \`fullBoxes(20)\` → \`3\`
- \`fullBoxes(5)\` → \`0\``, hi: `Function \`fullBoxes\` likho. \`Math.floor\`: 6 ande wale kitne poore dibbe?

- \`fullBoxes(20)\` → \`3\`
- \`fullBoxes(5)\` → \`0\`` }, starter: `function fullBoxes(n) {
  
}`, solution: `function fullBoxes(n) {
  return Math.floor(n / 6);
}`, test: 'return jsx({"f":"fullBoxes","args":["20","5"],"src":[["/Math\\\\.floor/","Use `Math.floor` here","Yahan `Math.floor` use karo"]]},["3","0"]);' } },
    { exercise: { task: { en: `Write the function \`wholeRupees\`. \`Math.round\`: Round a price to whole rupees.

- \`wholeRupees(19.5)\` → \`20\`
- \`wholeRupees(19.49)\` → \`19\``, hi: `Function \`wholeRupees\` likho. \`Math.round\`: Price poore rupees mein round.

- \`wholeRupees(19.5)\` → \`20\`
- \`wholeRupees(19.49)\` → \`19\`` }, starter: `function wholeRupees(p) {
  
}`, solution: `function wholeRupees(p) {
  return Math.round(p);
}`, test: 'return jsx({"f":"wholeRupees","args":["19.5","19.49"],"src":[["/Math\\\\.round/","Use `Math.round` here","Yahan `Math.round` use karo"]]},["20","19"]);' } },
    { exercise: { task: { en: `Write the function \`cutDecimals\`. \`Math.trunc\`: Cut off the decimals, also below zero.

- \`cutDecimals(4.9)\` → \`4\`
- \`cutDecimals(-4.9)\` → \`-4\``, hi: `Function \`cutDecimals\` likho. \`Math.trunc\`: Decimals kaato, zero se neeche bhi.

- \`cutDecimals(4.9)\` → \`4\`
- \`cutDecimals(-4.9)\` → \`-4\`` }, starter: `function cutDecimals(x) {
  
}`, solution: `function cutDecimals(x) {
  return Math.trunc(x);
}`, test: 'return jsx({"f":"cutDecimals","args":["4.9","-4.9"],"src":[["/Math\\\\.trunc/","Use `Math.trunc` here","Yahan `Math.trunc` use karo"]]},["4","-4"]);' } },
    { exercise: { task: { en: `Write the function \`moveDirection\`. \`Math.sign\`: \`1\` up, \`-1\` down, \`0\` stays: from \`a\` to \`b\`.

- \`moveDirection(3, 9)\` → \`1\`
- \`moveDirection(9, 3)\` → \`-1\``, hi: `Function \`moveDirection\` likho. \`Math.sign\`: \`1\` upar, \`-1\` neeche, \`0\` wahi: \`a\` se \`b\`.

- \`moveDirection(3, 9)\` → \`1\`
- \`moveDirection(9, 3)\` → \`-1\`` }, starter: `function moveDirection(a, b) {
  
}`, solution: `function moveDirection(a, b) {
  return Math.sign(b - a);
}`, test: 'return jsx({"f":"moveDirection","args":["3, 9","9, 3","1, 1"],"src":[["/Math\\\\.sign/","Use `Math.sign` here","Yahan `Math.sign` use karo"]]},["1","-1","0"]);' } },
    { exercise: { task: { en: `Write the function \`atLeastZero\`. \`Math.max\`: Never below 0.

- \`atLeastZero(-5)\` → \`0\`
- \`atLeastZero(7)\` → \`7\``, hi: `Function \`atLeastZero\` likho. \`Math.max\`: 0 se neeche kabhi nahi.

- \`atLeastZero(-5)\` → \`0\`
- \`atLeastZero(7)\` → \`7\`` }, starter: `function atLeastZero(x) {
  
}`, solution: `function atLeastZero(x) {
  return Math.max(0, x);
}`, test: 'return jsx({"f":"atLeastZero","args":["-5","7"],"src":[["/Math\\\\.max/","Use `Math.max` here","Yahan `Math.max` use karo"]]},["0","7"]);' } },
    { exercise: { task: { en: `Write the function \`atMostHundred\`. \`Math.min\`: Never above 100.

- \`atMostHundred(120)\` → \`100\`
- \`atMostHundred(80)\` → \`80\``, hi: `Function \`atMostHundred\` likho. \`Math.min\`: 100 se upar kabhi nahi.

- \`atMostHundred(120)\` → \`100\`
- \`atMostHundred(80)\` → \`80\`` }, starter: `function atMostHundred(x) {
  
}`, solution: `function atMostHundred(x) {
  return Math.min(100, x);
}`, test: 'return jsx({"f":"atMostHundred","args":["120","80"],"src":[["/Math\\\\.min/","Use `Math.min` here","Yahan `Math.min` use karo"]]},["100","80"]);' } },
    { exercise: { task: { en: `Write the function \`sideOfField\`. \`Math.sqrt\`: The side of a square field with \`a\` m².

- \`sideOfField(144)\` → \`12\`
- \`sideOfField(2.25)\` → \`1.5\``, hi: `Function \`sideOfField\` likho. \`Math.sqrt\`: \`a\` m² ke square field ki side.

- \`sideOfField(144)\` → \`12\`
- \`sideOfField(2.25)\` → \`1.5\`` }, starter: `function sideOfField(a) {
  
}`, solution: `function sideOfField(a) {
  return Math.sqrt(a);
}`, test: 'return jsx({"f":"sideOfField","args":["144","2.25"],"src":[["/Math\\\\.sqrt/","Use `Math.sqrt` here","Yahan `Math.sqrt` use karo"]]},["12","1.5"]);' } },
    { exercise: { task: { en: `Write the function \`throughRoom\`. \`Math.hypot\`: The longest straight line through a room (length, width, height).

- \`throughRoom(2, 3, 6)\` → \`7\`
- \`throughRoom(1, 0, 0)\` → \`1\``, hi: `Function \`throughRoom\` likho. \`Math.hypot\`: Room (length, width, height) ki sabse lambi seedhi line.

- \`throughRoom(2, 3, 6)\` → \`7\`
- \`throughRoom(1, 0, 0)\` → \`1\`` }, starter: `function throughRoom(a, b, c) {
  
}`, solution: `function throughRoom(a, b, c) {
  return Math.hypot(a, b, c);
}`, test: 'return jsx({"f":"throughRoom","args":["2, 3, 6","1, 0, 0"],"src":[["/Math\\\\.hypot/","Use `Math.hypot` here","Yahan `Math.hypot` use karo"]]},["7","1"]);' } },
    { exercise: { task: { en: `Write the function \`halvingRounds\`. \`Math.log2\`: How many times can 1024 be halved until 1? For any power of two.

- \`halvingRounds(1024)\` → \`10\`
- \`halvingRounds(1)\` → \`0\``, hi: `Function \`halvingRounds\` likho. \`Math.log2\`: 1024 kitni baar aadha hokar 1? Kisi bhi power of two ke liye.

- \`halvingRounds(1024)\` → \`10\`
- \`halvingRounds(1)\` → \`0\`` }, starter: `function halvingRounds(n) {
  
}`, solution: `function halvingRounds(n) {
  return Math.log2(n);
}`, test: 'return jsx({"f":"halvingRounds","args":["1024","1"],"src":[["/Math\\\\.log2/","Use `Math.log2` here","Yahan `Math.log2` use karo"]]},["10","0"]);' } },
    { exercise: { task: { en: `Write the function \`zerosBehind\`. \`Math.log10\`: How many zeros has 1000? For powers of ten.

- \`zerosBehind(1000)\` → \`3\`
- \`zerosBehind(1)\` → \`0\``, hi: `Function \`zerosBehind\` likho. \`Math.log10\`: 1000 mein kitne zeros? Powers of ten ke liye.

- \`zerosBehind(1000)\` → \`3\`
- \`zerosBehind(1)\` → \`0\`` }, starter: `function zerosBehind(n) {
  
}`, solution: `function zerosBehind(n) {
  return Math.log10(n);
}`, test: 'return jsx({"f":"zerosBehind","args":["1000","1"],"src":[["/Math\\\\.log10/","Use `Math.log10` here","Yahan `Math.log10` use karo"]]},["3","0"]);' } },
    { exercise: { task: { en: `Write the function \`yearsToDouble\`. \`Math.log\`: After how many years does money double at \`p\` percent a year? One digit.

- \`yearsToDouble(7)\` → \`10.2\`
- \`yearsToDouble(100)\` → \`1\``, hi: `Function \`yearsToDouble\` likho. \`Math.log\`: \`p\` percent par paisa kitne saal mein double? Ek digit.

- \`yearsToDouble(7)\` → \`10.2\`
- \`yearsToDouble(100)\` → \`1\`` }, starter: `function yearsToDouble(p) {
  
}`, solution: `function yearsToDouble(p) {
  return Math.round((Math.log(2) / Math.log(1 + p / 100)) * 10) / 10;
}`, test: 'return jsx({"f":"yearsToDouble","args":["7","100"],"src":[["/Math\\\\.log\\\\(/","Use `Math.log` here","Yahan `Math.log` use karo"]]},["10.2","1"]);' } },
    { exercise: { task: { en: `Write the function \`growthAfter\`. \`Math.exp\`: Continuous growth: \`e\` to the power of (rate · time), 3 digits.

- \`growthAfter(0.1, 5)\` → \`1.649\`
- \`growthAfter(0, 9)\` → \`1\``, hi: `Function \`growthAfter\` likho. \`Math.exp\`: Lagataar badhna: \`e\` ki power (rate · time), 3 digits.

- \`growthAfter(0.1, 5)\` → \`1.649\`
- \`growthAfter(0, 9)\` → \`1\`` }, starter: `function growthAfter(rate, time) {
  
}`, solution: `function growthAfter(rate, time) {
  return Number(Math.exp(rate * time).toFixed(3));
}`, test: 'return jsx({"f":"growthAfter","args":["0.1, 5","0, 9"],"src":[["/Math\\\\.exp/","Use `Math.exp` here","Yahan `Math.exp` use karo"]]},["1.649","1"]);' } },
    { exercise: { task: { en: `Write the function \`waveHeight\`. \`Math.sin\`: The height of a wave at \`deg\` degrees, 2 digits.

- \`waveHeight(90)\` → \`1\`
- \`waveHeight(30)\` → \`0.5\``, hi: `Function \`waveHeight\` likho. \`Math.sin\`: \`deg\` degrees par wave ki height, 2 digits.

- \`waveHeight(90)\` → \`1\`
- \`waveHeight(30)\` → \`0.5\`` }, starter: `function waveHeight(deg) {
  
}`, solution: `function waveHeight(deg) {
  return Math.round(Math.sin((deg * Math.PI) / 180) * 100) / 100;
}`, test: 'return jsx({"f":"waveHeight","args":["90","30","0"],"src":[["/Math\\\\.sin/","Use `Math.sin` here","Yahan `Math.sin` use karo"]]},["1","0.5","0"]);' } },
    { exercise: { task: { en: `Write the function \`shadowPart\`. \`Math.cos\`: The cosine of \`deg\` degrees, 2 digits.

- \`shadowPart(60)\` → \`0.5\`
- \`shadowPart(0)\` → \`1\``, hi: `Function \`shadowPart\` likho. \`Math.cos\`: \`deg\` degrees ka cosine, 2 digits.

- \`shadowPart(60)\` → \`0.5\`
- \`shadowPart(0)\` → \`1\`` }, starter: `function shadowPart(deg) {
  
}`, solution: `function shadowPart(deg) {
  return Math.round(Math.cos((deg * Math.PI) / 180) * 100) / 100;
}`, test: 'return jsx({"f":"shadowPart","args":["60","0"],"src":[["/Math\\\\.cos/","Use `Math.cos` here","Yahan `Math.cos` use karo"]]},["0.5","1"]);' } },
    { exercise: { task: { en: `Write the function \`treeHeight\`. \`Math.tan\`: You stand \`d\` metres from a tree and see its top at \`deg\` degrees: height, one digit.

- \`treeHeight(10, 45)\` → \`10\`
- \`treeHeight(20, 30)\` → \`11.5\``, hi: `Function \`treeHeight\` likho. \`Math.tan\`: Ped se \`d\` metre door, chhoti \`deg\` degrees par: height, ek digit.

- \`treeHeight(10, 45)\` → \`10\`
- \`treeHeight(20, 30)\` → \`11.5\`` }, starter: `function treeHeight(d, deg) {
  
}`, solution: `function treeHeight(d, deg) {
  return Math.round(d * Math.tan((deg * Math.PI) / 180) * 10) / 10;
}`, test: 'return jsx({"f":"treeHeight","args":["10, 45","20, 30"],"src":[["/Math\\\\.tan/","Use `Math.tan` here","Yahan `Math.tan` use karo"]]},["10","11.5"]);' } },
    { exercise: { task: { en: `Write the function \`slopeAngle\`. \`Math.atan2\`: The angle of the direction (dx, dy) in whole degrees.

- \`slopeAngle(1, 1)\` → \`45\`
- \`slopeAngle(0, 5)\` → \`90\``, hi: `Function \`slopeAngle\` likho. \`Math.atan2\`: Direction (dx, dy) ka angle poore degrees mein.

- \`slopeAngle(1, 1)\` → \`45\`
- \`slopeAngle(0, 5)\` → \`90\`` }, starter: `function slopeAngle(dx, dy) {
  
}`, solution: `function slopeAngle(dx, dy) {
  return Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
}`, test: 'return jsx({"f":"slopeAngle","args":["1, 1","0, 5","-1, 0"],"src":[["/Math\\\\.atan2/","Use `Math.atan2` here","Yahan `Math.atan2` use karo"]]},["45","90","180"]);' } },
    { exercise: { task: { en: `Write the function \`angleFromSides\`. \`Math.acos\`: A ladder of length \`c\` stands \`a\` away from the wall: the angle to the ground, whole degrees.

- \`angleFromSides(1, 2)\` → \`60\`
- \`angleFromSides(3, 5)\` → \`53\``, hi: `Function \`angleFromSides\` likho. \`Math.acos\`: Length \`c\` ki seedhi deewar se \`a\` door: zameen se angle, poore degrees.

- \`angleFromSides(1, 2)\` → \`60\`
- \`angleFromSides(3, 5)\` → \`53\`` }, starter: `function angleFromSides(a, c) {
  
}`, solution: `function angleFromSides(a, c) {
  return Math.round((Math.acos(a / c) * 180) / Math.PI);
}`, test: 'return jsx({"f":"angleFromSides","args":["1, 2","3, 5"],"src":[["/Math\\\\.acos/","Use `Math.acos` here","Yahan `Math.acos` use karo"]]},["60","53"]);' } },
    { exercise: { task: { en: `Write the function \`isWhole\`. \`Number.isInteger\`: Is it a whole number?

- \`isWhole(4)\` → \`true\`
- \`isWhole(4.5)\` → \`false\``, hi: `Function \`isWhole\` likho. \`Number.isInteger\`: Kya poora number?

- \`isWhole(4)\` → \`true\`
- \`isWhole(4.5)\` → \`false\`` }, starter: `function isWhole(x) {
  
}`, solution: `function isWhole(x) {
  return Number.isInteger(x);
}`, test: `return jsx({"f":"isWhole","args":["4","4.5","'4'"],"src":[["/Number\\\\.isInteger/","Use \`Number.isInteger\` here","Yahan \`Number.isInteger\` use karo"]]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`isUsableNumber\`. \`Number.isFinite\`: A real number, not \`NaN\`, \`Infinity\` or a text?

- \`isUsableNumber(5)\` → \`true\`
- \`isUsableNumber(Infinity)\` → \`false\``, hi: `Function \`isUsableNumber\` likho. \`Number.isFinite\`: Asli number, \`NaN\`, \`Infinity\` ya text nahi?

- \`isUsableNumber(5)\` → \`true\`
- \`isUsableNumber(Infinity)\` → \`false\`` }, starter: `function isUsableNumber(x) {
  
}`, solution: `function isUsableNumber(x) {
  return Number.isFinite(x);
}`, test: `return jsx({"f":"isUsableNumber","args":["5","Infinity","'5'"],"src":[["/Number\\\\.isFinite/","Use \`Number.isFinite\` here","Yahan \`Number.isFinite\` use karo"]]},["true","false","false"]);` } },
    { exercise: { task: { en: `Write the function \`countNaN\`. \`Number.isNaN\`: How many \`NaN\` are in the list?

- \`countNaN([NaN, 1, 'x', NaN])\` → \`2\`
- \`countNaN([])\` → \`0\``, hi: `Function \`countNaN\` likho. \`Number.isNaN\`: List mein kitne \`NaN\`?

- \`countNaN([NaN, 1, 'x', NaN])\` → \`2\`
- \`countNaN([])\` → \`0\`` }, starter: `function countNaN(l) {
  
}`, solution: `function countNaN(l) {
  return l.filter((x) => Number.isNaN(x)).length;
}`, test: `return jsx({"f":"countNaN","args":["[NaN, 1, 'x', NaN]","[]"],"src":[["/Number\\\\.isNaN/","Use \`Number.isNaN\` here","Yahan \`Number.isNaN\` use karo"]]},["2","0"]);` } },
    { exercise: { task: { en: `Write the function \`isExactId\`. \`Number.isSafeInteger\`: Can the id be stored exactly as a number?

- \`isExactId(9007199254740991)\` → \`true\`
- \`isExactId(9007199254740992)\` → \`false\``, hi: `Function \`isExactId\` likho. \`Number.isSafeInteger\`: Kya id number mein exact rakhi ja sakti hai?

- \`isExactId(9007199254740991)\` → \`true\`
- \`isExactId(9007199254740992)\` → \`false\`` }, starter: `function isExactId(id) {
  
}`, solution: `function isExactId(id) {
  return Number.isSafeInteger(id);
}`, test: 'return jsx({"f":"isExactId","args":["9007199254740991","9007199254740992"],"src":[["/Number\\\\.isSafeInteger/","Use `Number.isSafeInteger` here","Yahan `Number.isSafeInteger` use karo"]]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`priceFromText\`. \`Number.parseFloat\`: \`'12.50 rupees'\` → 12.5.

- \`priceFromText('12.50 rupees')\` → \`12.5\`
- \`priceFromText('free')\` → \`NaN\``, hi: `Function \`priceFromText\` likho. \`Number.parseFloat\`: \`'12.50 rupees'\` → 12.5.

- \`priceFromText('12.50 rupees')\` → \`12.5\`
- \`priceFromText('free')\` → \`NaN\`` }, starter: `function priceFromText(t) {
  
}`, solution: `function priceFromText(t) {
  return Number.parseFloat(t);
}`, test: `return jsx({"f":"priceFromText","args":["'12.50 rupees'","'free'"],"src":[["/Number\\\\.parseFloat/","Use \`Number.parseFloat\` here","Yahan \`Number.parseFloat\` use karo"]]},["12.5","NaN"]);` } },
    { exercise: { task: { en: `Write the function \`colorPart\`. \`Number.parseInt\`: Two hexadecimal digits as a number.

- \`colorPart('ff')\` → \`255\`
- \`colorPart('0a')\` → \`10\``, hi: `Function \`colorPart\` likho. \`Number.parseInt\`: Do hexadecimal digits number mein.

- \`colorPart('ff')\` → \`255\`
- \`colorPart('0a')\` → \`10\`` }, starter: `function colorPart(t) {
  
}`, solution: `function colorPart(t) {
  return Number.parseInt(t, 16);
}`, test: `return jsx({"f":"colorPart","args":["'ff'","'0a'"],"src":[["/Number\\\\.parseInt/","Use \`Number.parseInt\` here","Yahan \`Number.parseInt\` use karo"]]},["255","10"]);` } },
    { exercise: { task: { en: `Write the function \`almostSame\`. \`Number.EPSILON\`: Are two decimals equal except for the rounding error?

- \`almostSame(0.3, 0.30000000000000004)\` → \`true\`
- \`almostSame(0.3, 0.31)\` → \`false\``, hi: `Function \`almostSame\` likho. \`Number.EPSILON\`: Rounding error chhodkar do decimals barabar?

- \`almostSame(0.3, 0.30000000000000004)\` → \`true\`
- \`almostSame(0.3, 0.31)\` → \`false\`` }, starter: `function almostSame(a, b) {
  
}`, solution: `function almostSame(a, b) {
  return Math.abs(a - b) < Number.EPSILON;
}`, test: 'return jsx({"f":"almostSame","args":["0.3, 0.30000000000000004","0.3, 0.31"],"src":[["/Number\\\\.EPSILON/","Use `Number.EPSILON` here","Yahan `Number.EPSILON` use karo"]]},["true","false"]);' } },
    { exercise: { task: { en: `Write the function \`twoPlaces\`. \`toFixed\`: Always two digits after the point, as text.

- \`twoPlaces(5)\` → \`"5.00"\`
- \`twoPlaces(3.14159)\` → \`"3.14"\``, hi: `Function \`twoPlaces\` likho. \`toFixed\`: Point ke baad hamesha do digits, text mein.

- \`twoPlaces(5)\` → \`"5.00"\`
- \`twoPlaces(3.14159)\` → \`"3.14"\`` }, starter: `function twoPlaces(x) {
  
}`, solution: `function twoPlaces(x) {
  return x.toFixed(2);
}`, test: 'return jsx({"f":"twoPlaces","args":["5","3.14159"],"src":[["/\\\\.toFixed\\\\(/","Use `toFixed` here","Yahan `toFixed` use karo"]]},["\\"5.00\\"","\\"3.14\\""]);' } },
    { exercise: { task: { en: `Write the function \`threeImportant\`. \`toPrecision\`: Three important digits, as text.

- \`threeImportant(123.456)\` → \`"123"\`
- \`threeImportant(0.0012345)\` → \`"0.00123"\``, hi: `Function \`threeImportant\` likho. \`toPrecision\`: Teen zaroori digits, text mein.

- \`threeImportant(123.456)\` → \`"123"\`
- \`threeImportant(0.0012345)\` → \`"0.00123"\`` }, starter: `function threeImportant(x) {
  
}`, solution: `function threeImportant(x) {
  return x.toPrecision(3);
}`, test: 'return jsx({"f":"threeImportant","args":["123.456","0.0012345"],"src":[["/\\\\.toPrecision\\\\(/","Use `toPrecision` here","Yahan `toPrecision` use karo"]]},["\\"123\\"","\\"0.00123\\""]);' } },
    { exercise: { task: { en: `Write the function \`scienceText\`. \`toExponential\`: \`123456\` → \`'1.23e+5'\`.

- \`scienceText(123456)\` → \`"1.23e+5"\`
- \`scienceText(0.00042)\` → \`"4.20e-4"\``, hi: `Function \`scienceText\` likho. \`toExponential\`: \`123456\` → \`'1.23e+5'\`.

- \`scienceText(123456)\` → \`"1.23e+5"\`
- \`scienceText(0.00042)\` → \`"4.20e-4"\`` }, starter: `function scienceText(x) {
  
}`, solution: `function scienceText(x) {
  return x.toExponential(2);
}`, test: 'return jsx({"f":"scienceText","args":["123456","0.00042"],"src":[["/\\\\.toExponential\\\\(/","Use `toExponential` here","Yahan `toExponential` use karo"]]},["\\"1.23e+5\\"","\\"4.20e-4\\""]);' } },
    { exercise: { task: { en: `Write the function \`inBase\`. \`toString\`: The number in the system \`base\` (2–36).

- \`inBase(255, 16)\` → \`"ff"\`
- \`inBase(5, 2)\` → \`"101"\``, hi: `Function \`inBase\` likho. \`toString\`: Number system \`base\` (2–36) mein.

- \`inBase(255, 16)\` → \`"ff"\`
- \`inBase(5, 2)\` → \`"101"\`` }, starter: `function inBase(n, base) {
  
}`, solution: `function inBase(n, base) {
  return n.toString(base);
}`, test: 'return jsx({"f":"inBase","args":["255, 16","5, 2"],"src":[["/\\\\.toString\\\\(/","Use `toString` here","Yahan `toString` use karo"]]},["\\"ff\\"","\\"101\\""]);' } },
    { exercise: { task: { en: `Write the function \`exactFactor\`. \`BigInt\`: \`n!\` exactly as text, with BigInt.

- \`exactFactor(25)\` → \`"15511210043330985984000000"\`
- \`exactFactor(0)\` → \`"1"\``, hi: `Function \`exactFactor\` likho. \`BigInt\`: \`n!\` exact, text mein, BigInt se.

- \`exactFactor(25)\` → \`"15511210043330985984000000"\`
- \`exactFactor(0)\` → \`"1"\`` }, starter: `function exactFactor(n) {
  
}`, solution: `function exactFactor(n) {
  let p = 1n;
  for (let i = 2n; i <= BigInt(n); i++) p *= i;
  return String(p);
}`, test: 'return jsx({"f":"exactFactor","args":["25","0"],"src":[["/BigInt\\\\(/","Use `BigInt` here","Yahan `BigInt` use karo"]]},["\\"15511210043330985984000000\\"","\\"1\\""]);' } },
    { exercise: { task: { en: `Write the function \`wrap8\`. \`BigInt.asIntN\`: What does a number become in 8 bits with a sign? (\`asIntN(8, …)\`) As a number.

- \`wrap8(200)\` → \`-56\`
- \`wrap8(100)\` → \`100\``, hi: `Function \`wrap8\` likho. \`BigInt.asIntN\`: 8 bits signed mein number kya banta hai? (\`asIntN(8, …)\`) Number mein.

- \`wrap8(200)\` → \`-56\`
- \`wrap8(100)\` → \`100\`` }, starter: `function wrap8(n) {
  
}`, solution: `function wrap8(n) {
  return Number(BigInt.asIntN(8, BigInt(n)));
}`, test: 'return jsx({"f":"wrap8","args":["200","100","-129"],"src":[["/BigInt\\\\.asIntN/","Use `BigInt.asIntN` here","Yahan `BigInt.asIntN` use karo"]]},["-56","100","127"]);' } },
  ],
};
