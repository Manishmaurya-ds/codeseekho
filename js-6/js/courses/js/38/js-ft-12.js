export default {
  id: 'js-ft-12',
  title: { en: 'Final exam 2: the energy monitor', hi: 'Final exam 2: energy monitor' },
  blocks: [
    { result: 0 },
    { exercise: { task: { en: 'The data in the code are watts per hour of the day and room. **1.** Fill `#room` with `All rooms` and each room (values `all`, `Kitchen` …). **2.** `series(room)` gives the watts per hour (`all`: the sum of all rooms). **3.** `#now` shows the last value, for example `1,230 W`. **4.** `#facts` contains three `<div><dt>…</dt><dd>…</dd></div>`: `Peak` (`14:00`, the hour with the biggest value, the first one), `Total` (`4.2 kWh`, sum / 1000 with one digit), `Cost` (`₹34`, 8 rupees per kWh, rounded). **5.** Draw one bar per hour into `#chart`; the highest one fills 180 of the 200 pixels, the others in proportion, the peak in another colour. **6.** Another room draws everything anew.', hi: 'Code ka data: har room, har ghante ke watts. **1.** `#room` mein `All rooms` aur har room (values `all`, `Kitchen` …). **2.** `series(room)` har ghante ke watts de (`all`: saare rooms ka jod). **3.** `#now` aakhri value, jaise `1,230 W`. **4.** `#facts` mein teen `<div><dt>…</dt><dd>…</dd></div>`: `Peak` (`14:00`, sabse badi value ka ghanta, pehla), `Total` (`4.2 kWh`, jod / 1000, ek digit), `Cost` (`₹34`, 8 rupees per kWh, rounded). **5.** `#chart` mein har ghante ka ek bar; sabse uncha 200 mein se 180 pixels, baaki proportion mein, peak doosre rang mein. **6.** Doosra room sab naya banaye.' }, html: `<style data-cs>
@layer base {
  body { margin: 0; font-family: system-ui, sans-serif; background: #0e1a24; color: #e6eef3; }
  main { max-width: 520px; margin: auto; padding: 22px; }
  header { display: flex; justify-content: space-between; align-items: end; margin-bottom: 16px; } header p { margin: 0; color: #8fa6b5; } h1 { margin: 4px 0 0; font-size: 2.4rem; font-weight: 650; letter-spacing: -.02em; }
  select { font: inherit; padding: 9px 12px; border-radius: 9px; border: 1px solid #2d4657; background: #152633; color: inherit; }
  canvas { width: 100%; background: #152633; border-radius: 14px; display: block; }
  dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 16px 0 0; } dl div { background: #152633; border-radius: 12px; padding: 12px; } dt { color: #8fa6b5; font-size: .85rem; } dd { margin: 4px 0 0; font-size: 1.2rem; font-weight: 600; }
}
</style>
<main>
  <header><div><p>Home energy</p><h1 id="now">0 W</h1></div><select id="room" aria-label="Room"></select></header>
  <canvas id="chart" width="480" height="200" role="img" aria-label="Energy per hour"></canvas>
  <dl id="facts"></dl>
</main>`, starter: `const start = 8; // the first value belongs to 08:00
const rooms = {
  Kitchen: [300, 900, 250, 200, 1200, 1500, 400, 200, 250, 900],
  Office: [100, 350, 420, 430, 300, 380, 420, 410, 200, 90],
  Bedroom: [60, 20, 20, 20, 20, 20, 700, 720, 80, 240],
};`, solution: `const start = 8; // the first value belongs to 08:00
const rooms = {
  Kitchen: [300, 900, 250, 200, 1200, 1500, 400, 200, 250, 900],
  Office: [100, 350, 420, 430, 300, 380, 420, 410, 200, 90],
  Bedroom: [60, 20, 20, 20, 20, 20, 700, 720, 80, 240],
};
const $ = (selector) => document.querySelector(selector);
const PRICE = 8;

function series(room) {
  if (room !== 'all') return rooms[room];
  const all = Object.values(rooms);
  return all[0].map((_, i) => all.reduce((sum, list) => sum + list[i], 0));
}

function drawChart(list, peak) {
  const canvas = $('#chart');
  const c = canvas.getContext('2d');
  c.clearRect(0, 0, canvas.width, canvas.height);
  const step = canvas.width / list.length;
  list.forEach((x, i) => {
    const height = (x / list[peak]) * 180;
    c.fillStyle = i === peak ? '#ffb454' : '#3fa7c9';
    c.beginPath();
    c.roundRect(
      i * step + 6,
      canvas.height - height,
      step - 12,
      height,
      [6, 6, 0, 0],
    );
    c.fill();
  });
}

function draw() {
  const list = series($('#room').value);
  const peak = list.indexOf(Math.max(...list));
  const total = list.reduce((a, b) => a + b, 0) / 1000;
  $('#now').textContent = \`\${list.at(-1).toLocaleString('en-IN')} W\`;
  const facts = {
    Peak: \`\${String(start + peak).padStart(2, '0')}:00\`,
    Total: \`\${total.toFixed(1)} kWh\`,
    Cost: \`₹\${Math.round(total * PRICE)}\`,
  };
  $('#facts').replaceChildren(
    ...Object.entries(facts).map(([name, value]) => {
      const div = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = name;
      dd.textContent = value;
      div.append(dt, dd);
      return div;
    }),
  );
  drawChart(list, peak);
}

$('#room').append(
  new Option('All rooms', 'all'),
  ...Object.keys(rooms).map((r) => new Option(r, r)),
);
$('#room').addEventListener('change', draw);
draw();`, test: `return jsx({"do":[["x","[...document.querySelectorAll('#room option')].map((o) => [o.textContent, o.value])"],["x","[series('all'), series('Office').length]"],["x","[see('#now'), [...document.querySelectorAll('#facts div')].map((d) => [...d.children].map((x) => x.textContent))]"],["x","(() => { const c = document.querySelector('#chart').getContext('2d'); const alpha = (x, y) => c.getImageData(x, y, 1, 1).data[3] > 0; const peak = 5 * 48 + 24; return [alpha(peak, 30), alpha(peak, 10), alpha(24, 60), alpha(24, 190)]; })()"],["pick","#room","Bedroom"],["x","[see('#now'), [...document.querySelectorAll('#facts dd')].map((d) => d.textContent)]"]]},["[[\\"All rooms\\", \\"all\\"], [\\"Kitchen\\", \\"Kitchen\\"], [\\"Office\\", \\"Office\\"], [\\"Bedroom\\", \\"Bedroom\\"]]","[[460, 1270, 690, 650, 1520, 1900, 1520, 1330, 530, 1230], 10]","[\\"1,230 W\\", [[\\"Peak\\", \\"13:00\\"], [\\"Total\\", \\"11.1 kWh\\"], [\\"Cost\\", \\"₹89\\"]]]","[true, false, false, true]","[\\"240 W\\", [\\"15:00\\", \\"1.9 kWh\\", \\"₹15\\"]]"]);` } },
  ],
};
