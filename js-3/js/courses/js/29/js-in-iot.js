export default {
  id: 'js-in-iot',
  title: { en: 'Smart home, science, space', hi: 'Smart home, science, space' },
  blocks: [
    { exercise: { task: { en: `Write the function \`thermostat\`. Heating on below \`goal − 0.5\`, off above \`goal + 0.5\`, otherwise it stays as it is. States for all temperatures.

- \`thermostat([18, 20, 20.4, 20.6, 20], 20)\` → \`[true, true, true, false, false]\`
- \`thermostat([], 5)\` → \`[]\``, hi: `Function \`thermostat\` likho. \`goal − 0.5\` se neeche heating on, \`goal + 0.5\` se upar off, warna jaisa hai. Saare temperatures ki state.

- \`thermostat([18, 20, 20.4, 20.6, 20], 20)\` → \`[true, true, true, false, false]\`
- \`thermostat([], 5)\` → \`[]\`` }, starter: `function thermostat(l, goal) {
  
}`, solution: `function thermostat(l, goal) {
  let on = false;
  return l.map((t) => {
    if (t < goal - 0.5) on = true;
    else if (t > goal + 0.5) on = false;
    return on;
  });
}`, test: 'return jsx({"f":"thermostat","args":["[18, 20, 20.4, 20.6, 20], 20","[], 5"]},["[true, true, true, false, false]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`automations\`. Rules \`{ if: [sensor, '>' or '<', value], do }\`: what is to be done with these sensor values?

- \`automations([{ if: ['temp', '>', 28], do: 'fan on' }, { if: ['light', '<', 10], do: 'lamp on' }], { temp: 30, light: 50 })\` → \`["fan on"]\`
- \`automations([], {})\` → \`[]\``, hi: `Function \`automations\` likho. Rules \`{ if: [sensor, '>' ya '<', value], do }\`: in sensor values par kya karna?

- \`automations([{ if: ['temp', '>', 28], do: 'fan on' }, { if: ['light', '<', 10], do: 'lamp on' }], { temp: 30, light: 50 })\` → \`["fan on"]\`
- \`automations([], {})\` → \`[]\`` }, starter: `function automations(rules, s) {
  
}`, solution: `function automations(rules, s) {
  return rules
    .filter(({ if: [k, op, v] }) => (op === '>' ? s[k] > v : s[k] < v))
    .map((r) => r.do);
}`, test: `return jsx({"f":"automations","args":["[{ if: ['temp', '>', 28], do: 'fan on' }, { if: ['light', '<', 10], do: 'lamp on' }], { temp: 30, light: 50 }","[], {}"]},["[\\"fan on\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`sceneMix\`. Scenes set lamps \`{ lamp: percent }\`; several scenes at once: the brightest wins.

- \`sceneMix([{ a: 20, b: 80 }, { a: 50 }])\` → \`{ a: 50, b: 80 }\`
- \`sceneMix([])\` → \`{}\``, hi: `Function \`sceneMix\` likho. Scenes lamps set karte \`{ lamp: percent }\`; kai saath: sabse tez jeetta hai.

- \`sceneMix([{ a: 20, b: 80 }, { a: 50 }])\` → \`{ a: 50, b: 80 }\`
- \`sceneMix([])\` → \`{}\`` }, starter: `function sceneMix(scenes) {
  
}`, solution: `function sceneMix(scenes) {
  return scenes.reduce((o, s) => {
    for (const [k, v] of Object.entries(s)) o[k] = Math.max(o[k] ?? 0, v);
    return o;
  }, {});
}`, test: 'return jsx({"f":"sceneMix","args":["[{ a: 20, b: 80 }, { a: 50 }]","[]"]},["{ a: 50, b: 80 }","{}"]);' } },
    { exercise: { task: { en: `Write the function \`sensorHealth\`. Last message per device in seconds ago: over 3 × its interval → \`'offline'\`, over 1.5 × → \`'late'\`, otherwise \`'ok'\`.

- \`sensorHealth({ door: [10, 60], temp: [100, 60], cam: [500, 60] })\` → \`{ door: "ok", temp: "late", cam: "offline" }\`
- \`sensorHealth({})\` → \`{}\``, hi: `Function \`sensorHealth\` likho. Har device ka aakhri message kitne seconds pehle: interval ka 3 × se zyada \`'offline'\`, 1.5 × se \`'late'\`, warna \`'ok'\`.

- \`sensorHealth({ door: [10, 60], temp: [100, 60], cam: [500, 60] })\` → \`{ door: "ok", temp: "late", cam: "offline" }\`
- \`sensorHealth({})\` → \`{}\`` }, starter: `function sensorHealth(d) {
  
}`, solution: `function sensorHealth(d) {
  return Object.fromEntries(
    Object.entries(d).map(([k, [ago, every]]) => [
      k,
      ago > every * 3 ? 'offline' : ago > every * 1.5 ? 'late' : 'ok',
    ]),
  );
}`, test: 'return jsx({"f":"sensorHealth","args":["{ door: [10, 60], temp: [100, 60], cam: [500, 60] }","{}"]},[["{ door: \\"ok\\", temp: \\"late\\", cam: \\"offline\\" }","{ cam: \\"offline\\", door: \\"ok\\", temp: \\"late\\" }"],"{}"]);' } },
    { exercise: { task: { en: `Write the function \`mqttMatch\`. Topics: \`home/+/temp\` (\`+\` one level), \`home/#\` (\`#\` everything below). Does the topic fit?

- \`mqttMatch('home/+/temp', 'home/kitchen/temp')\` → \`true\`
- \`mqttMatch('home/#', 'home/a/b/c')\` → \`true\``, hi: `Function \`mqttMatch\` likho. Topics: \`home/+/temp\` (\`+\` ek level), \`home/#\` (\`#\` neeche sab). Topic fit?

- \`mqttMatch('home/+/temp', 'home/kitchen/temp')\` → \`true\`
- \`mqttMatch('home/#', 'home/a/b/c')\` → \`true\`` }, starter: `function mqttMatch(filter, topic) {
  
}`, solution: `function mqttMatch(filter, topic) {
  const f = filter.split('/');
  const t = topic.split('/');
  for (let i = 0; i < f.length; i++) {
    if (f[i] === '#') return true;
    if (i >= t.length || (f[i] !== '+' && f[i] !== t[i])) return false;
  }
  return f.length === t.length;
}`, test: `return jsx({"f":"mqttMatch","args":["'home/+/temp', 'home/kitchen/temp'","'home/#', 'home/a/b/c'","'home/+', 'home/a/b'"]},["true","true","false"]);` } },
    { exercise: { task: { en: `Write the function \`halfLife\`. What is left of \`amount\` after \`t\` with the half-life \`h\`, two digits.

- \`halfLife(100, 10, 5)\` → \`25\`
- \`halfLife(80, 3, 12)\` → \`67.27\``, hi: `Function \`halfLife\` likho. Half-life \`h\` ke saath \`t\` baad \`amount\` ka kitna bacha, do digits.

- \`halfLife(100, 10, 5)\` → \`25\`
- \`halfLife(80, 3, 12)\` → \`67.27\`` }, starter: `function halfLife(amount, t, h) {
  
}`, solution: `function halfLife(amount, t, h) {
  return Math.round(amount * 0.5 ** (t / h) * 100) / 100;
}`, test: 'return jsx({"f":"halfLife","args":["100, 10, 5","80, 3, 12"]},["25","67.27"]);' } },
    { exercise: { task: { en: `Write the function \`orbitTime\`. Kepler: distance from the sun in AU → years for one orbit: \`a ** 1.5\`, two digits.

- \`orbitTime(1)\` → \`1\`
- \`orbitTime(5.2)\` → \`11.86\``, hi: `Function \`orbitTime\` likho. Kepler: sun se doori AU → ek chakkar ke saal: \`a ** 1.5\`, do digits.

- \`orbitTime(1)\` → \`1\`
- \`orbitTime(5.2)\` → \`11.86\`` }, starter: `function orbitTime(a) {
  
}`, solution: `function orbitTime(a) {
  return Math.round(a ** 1.5 * 100) / 100;
}`, test: 'return jsx({"f":"orbitTime","args":["1","5.2","0.39"]},["1","11.86","0.24"]);' } },
    { exercise: { task: { en: `Write the function \`molarMass\`. Mass of a formula such as \`'H2O'\` or \`'C6H12O6'\` with \`{ H: 1, C: 12, O: 16 }\`.

- \`molarMass('H2O', { H: 1, O: 16 })\` → \`18\`
- \`molarMass('C6H12O6', { C: 12, H: 1, O: 16 })\` → \`180\``, hi: `Function \`molarMass\` likho. \`'H2O'\` ya \`'C6H12O6'\` jaise formula ka mass, \`{ H: 1, C: 12, O: 16 }\` ke saath.

- \`molarMass('H2O', { H: 1, O: 16 })\` → \`18\`
- \`molarMass('C6H12O6', { C: 12, H: 1, O: 16 })\` → \`180\`` }, starter: `function molarMass(f, m) {
  
}`, solution: `function molarMass(f, m) {
  return [...f.matchAll(/([A-Z][a-z]?)(\\d*)/g)].reduce(
    (s, [, e, n]) => s + m[e] * (Number(n) || 1),
    0,
  );
}`, test: `return jsx({"f":"molarMass","args":["'H2O', { H: 1, O: 16 }","'C6H12O6', { C: 12, H: 1, O: 16 }"]},["18","180"]);` } },
    { exercise: { task: { en: `Write the function \`dnaPair\`. The other strand of DNA (A–T, C–G), read backwards.

- \`dnaPair('ATGC')\` → \`"GCAT"\`
- \`dnaPair('AAC')\` → \`"GTT"\``, hi: `Function \`dnaPair\` likho. DNA ki doosri strand (A–T, C–G), ulti padhi.

- \`dnaPair('ATGC')\` → \`"GCAT"\`
- \`dnaPair('AAC')\` → \`"GTT"\`` }, starter: `function dnaPair(d) {
  
}`, solution: `function dnaPair(d) {
  return [...d]
    .reverse()
    .map((c) => ({ A: 'T', T: 'A', C: 'G', G: 'C' })[c])
    .join('');
}`, test: `return jsx({"f":"dnaPair","args":["'ATGC'","'AAC'"]},["\\"GCAT\\"","\\"GTT\\""]);` } },
    { exercise: { task: { en: `Write the function \`codons\`. Protein from RNA: three letters each by the table, stop at \`'stop'\`.

- \`codons('AUGUUUUAAUUU', { AUG: 'M', UUU: 'F', UAA: 'stop' })\` → \`"MF"\`
- \`codons('AUG', { AUG: 'M' })\` → \`"M"\``, hi: `Function \`codons\` likho. RNA se protein: teen-teen letters table se, \`'stop'\` par ruko.

- \`codons('AUGUUUUAAUUU', { AUG: 'M', UUU: 'F', UAA: 'stop' })\` → \`"MF"\`
- \`codons('AUG', { AUG: 'M' })\` → \`"M"\`` }, starter: `function codons(rna, table) {
  
}`, solution: `function codons(rna, table) {
  let out = '';
  for (let i = 0; i + 3 <= rna.length; i += 3) {
    const a = table[rna.slice(i, i + 3)];
    if (a === 'stop') break;
    out += a;
  }
  return out;
}`, test: `return jsx({"f":"codons","args":["'AUGUUUUAAUUU', { AUG: 'M', UUU: 'F', UAA: 'stop' }","'AUG', { AUG: 'M' }"]},["\\"MF\\"","\\"M\\""]);` } },
    { exercise: { task: { en: `Write the function \`errorBar\`. Measured values: average ± standard error (\`s / √n\`, s with n − 1) as \`'5.0 ± 0.6'\`.

- \`errorBar([4, 5, 6])\` → \`"5.0 ± 0.6"\`
- \`errorBar([10, 10])\` → \`"10.0 ± 0.0"\``, hi: `Function \`errorBar\` likho. Naape values: average ± standard error (\`s / √n\`, s mein n − 1) \`'5.0 ± 0.6'\` jaisa.

- \`errorBar([4, 5, 6])\` → \`"5.0 ± 0.6"\`
- \`errorBar([10, 10])\` → \`"10.0 ± 0.0"\`` }, starter: `function errorBar(v) {
  
}`, solution: `function errorBar(v) {
  const m = v.reduce((a, b) => a + b) / v.length;
  const s = Math.sqrt(
    v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1),
  );
  return \`\${m.toFixed(1)} ± \${(s / Math.sqrt(v.length)).toFixed(1)}\`;
}`, test: 'return jsx({"f":"errorBar","args":["[4, 5, 6]","[10, 10]"]},["\\"5.0 ± 0.6\\"","\\"10.0 ± 0.0\\""]);' } },
    { exercise: { task: { en: `Write the function \`planetWeight\`. Weight on other planets with factors \`{ Mars: 0.38 }\`, one digit, sorted from light to heavy.

- \`planetWeight(60, { Mars: 0.38, Jupiter: 2.53, Moon: 0.17 })\` → \`[["Moon", 10.2], ["Mars", 22.8], ["Jupiter", 151.8]]\`
- \`planetWeight(1, {})\` → \`[]\``, hi: `Function \`planetWeight\` likho. Doosre planets par wazan, factors \`{ Mars: 0.38 }\`, ek digit, halke se bhaari.

- \`planetWeight(60, { Mars: 0.38, Jupiter: 2.53, Moon: 0.17 })\` → \`[["Moon", 10.2], ["Mars", 22.8], ["Jupiter", 151.8]]\`
- \`planetWeight(1, {})\` → \`[]\`` }, starter: `function planetWeight(kg, f) {
  
}`, solution: `function planetWeight(kg, f) {
  return Object.entries(f)
    .map(([p, x]) => [p, Math.round(kg * x * 10) / 10])
    .sort((a, b) => a[1] - b[1]);
}`, test: 'return jsx({"f":"planetWeight","args":["60, { Mars: 0.38, Jupiter: 2.53, Moon: 0.17 }","1, {}"]},["[[\\"Moon\\", 10.2], [\\"Mars\\", 22.8], [\\"Jupiter\\", 151.8]]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`launchWindow\`. Allowed: wind under 10, clouds under 50, no lightning. First hour of \`[{ hour, wind, clouds, lightning }]\` from which on it stays good for 2 hours; otherwise null.

- \`launchWindow([{ hour: 1, wind: 1, clouds: 1, lightning: true }])\` → \`null\``, hi: `Function \`launchWindow\` likho. Allowed: hawa 10 se kam, baadal 50 se kam, bijli nahi. \`[{ hour, wind, clouds, lightning }]\` ka pehla ghanta jahan se 2 ghante achha; warna null.

- \`launchWindow([{ hour: 1, wind: 1, clouds: 1, lightning: true }])\` → \`null\`` }, starter: `function launchWindow(l) {
  
}`, solution: `function launchWindow(l) {
  const ok = (h) => h && h.wind < 10 && h.clouds < 50 && !h.lightning;
  return l.find((h, i) => ok(h) && ok(l[i + 1]))?.hour ?? null;
}`, test: 'return jsx({"f":"launchWindow","args":["[{ hour: 6, wind: 12, clouds: 10, lightning: false }, { hour: 7, wind: 5, clouds: 10, lightning: false }, { hour: 8, wind: 6, clouds: 20, lightning: false }]","[{ hour: 1, wind: 1, clouds: 1, lightning: true }]"]},["7","null"]);' } },
    { exercise: { task: { en: `Write the function \`tideNext\`. High water every 12 h 25 min: the next one (minutes of the day) after \`now\`, last one at \`last\`. As \`'14:05'\`; the next day with \`' +1'\`.

- \`tideNext(100, 200)\` → \`"14:05"\`
- \`tideNext(700, 1000)\` → \`"00:05 +1"\``, hi: `Function \`tideNext\` likho. High tide har 12 h 25 min: \`now\` ke baad agla, aakhri \`last\` par (din ke minutes). \`'14:05'\`; agle din \`' +1'\`.

- \`tideNext(100, 200)\` → \`"14:05"\`
- \`tideNext(700, 1000)\` → \`"00:05 +1"\`` }, starter: `function tideNext(last, now) {
  
}`, solution: `function tideNext(last, now) {
  let t = last;
  while (t <= now) t += 745;
  const d = Math.floor(t / 1440);
  t %= 1440;
  return \`\${String(Math.floor(t / 60)).padStart(2, '0')}:\${String(t % 60).padStart(2, '0')}\${d ? \` +\${d}\` : ''}\`;
}`, test: 'return jsx({"f":"tideNext","args":["100, 200","700, 1000"]},["\\"14:05\\"","\\"00:05 +1\\""]);' } },
  ],
};
