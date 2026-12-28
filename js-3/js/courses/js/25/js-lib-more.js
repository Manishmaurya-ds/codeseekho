export default {
  id: 'js-lib-more',
  title: { en: 'Other libraries that you will meet', hi: 'Aur libraries jo milengi' },
  blocks: [
    { en: `A library is loaded with one line in the page, or with \`npm install\` and \`import\`. The famous ones:

| Library | For |
|---|---|
| **jQuery** | old websites (still in very many): \`$('.x').hide()\` |
| **Lodash** | helpers for lists and objects |
| **Day.js**, date-fns, Luxon | dates |
| **Chart.js**, ECharts, **D3** | charts; D3 for everything you can imagine |
| **Three.js**, Babylon.js | 3D |
| **Leaflet**, MapLibre | maps |
| **GSAP**, Motion | animation |
| **Zod**, Valibot | check data |
| **Axios** | \`fetch\` with more comfort |
| **Socket.IO** | live connections |
| **Svelte**, **Solid**, **Angular**, Alpine, htmx, Lit | other ways to build interfaces |
| **TensorFlow.js**, Transformers.js | machine learning in the browser |
| **Electron**, Tauri; Capacitor, Expo | programs for the computer; apps for phones |

Before you take one, ask: Can the browser do it by itself by now? When was the last update? How big is it? Which license?

The page of this lesson loads its libraries from a public server (CDN), so you need the network.`, hi: `Library page ki ek line se load hoti hai, ya \`npm install\` aur \`import\` se. Mashhoor:

| Library | Kiske liye |
|---|---|
| **jQuery** | purani websites (abhi bhi bahut): \`$('.x').hide()\` |
| **Lodash** | lists aur objects ke helpers |
| **Day.js**, date-fns, Luxon | dates |
| **Chart.js**, ECharts, **D3** | charts; D3 jo soch sako |
| **Three.js**, Babylon.js | 3D |
| **Leaflet**, MapLibre | maps |
| **GSAP**, Motion | animation |
| **Zod**, Valibot | data jaanch |
| **Axios** | zyada suvidha wala \`fetch\` |
| **Socket.IO** | live connections |
| **Svelte**, **Solid**, **Angular**, Alpine, htmx, Lit | interfaces banane ke aur tareeke |
| **TensorFlow.js**, Transformers.js | browser mein machine learning |
| **Electron**, Tauri; Capacitor, Expo | computer ke programs; phone apps |

Lene se pehle poocho: Kya browser ab khud karta hai? Aakhri update kab? Kitni badi? Kaunsa license?

Is lesson ka page libraries public server (CDN) se load karta hai, isliye network chahiye.` },
    { title: { en: 'A chart with Chart.js', hi: 'Chart.js se chart' }, code: `new Chart(document.querySelector('#chart'), {
  type: 'bar',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      { label: 'Tea', data: [12, 19, 9, 15, 22], backgroundColor: '#0f766e', borderRadius: 6 },
      { label: 'Coffee', data: [8, 11, 14, 10, 17], backgroundColor: '#f59e0b', borderRadius: 6 },
    ],
  },
  options: { responsive: true, plugins: { title: { display: true, text: 'Cups sold' } } },
});`, html: `<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.js"></script>
<div style="max-width:420px"><canvas id="chart"></canvas></div>` },
    { title: { en: 'The same with jQuery and without', hi: 'jQuery ke saath aur bina' }, code: `$('#menu li').addClass('item').first().css('font-weight', 700);
$('#go').on('click', () => $('.hot').fadeOut(200));

// without jQuery
const items = document.querySelectorAll('#menu li');
items.forEach((li) => li.classList.add('item'));
console.log($('#menu li').length, items.length);`, html: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="menu"><li>Tea</li><li class="hot">Coffee</li><li>Lassi</li></ul><button id="go">Hide the hot one</button><p id="out"></p>` },
    { exercise: { task: { en: 'With jQuery: a click on an `li` writes its text into `#out` and gives it (only it) the class `on`.', hi: 'jQuery se: `li` par click uska text `#out` mein likhe aur sirf use class `on` de.' }, html: `<script src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"></script>
<ul id="menu"><li>Tea</li><li class="hot">Coffee</li><li>Lassi</li></ul><button id="go">Hide the hot one</button><p id="out"></p>`, starter: '', solution: `$('#menu').on('click', 'li', function () {
  $('#menu li').removeClass('on');
  $(this).addClass('on');
  $('#out').text($(this).text());
});`, test: `return jsx({"do":[["click","li:nth-child(3)"],["x","[see('#out'), see('.on')]"],["click","li:nth-child(1)"],["x","[see('#out'), document.querySelectorAll('.on').length]"]],"src":[["/\\\\$\\\\(/","Use jQuery here","Yahan jQuery use karo"]]},["[\\"Lassi\\", \\"Lassi\\"]","[\\"Tea\\", 1]"]);` } },
    { title: { en: 'D3: data becomes elements', hi: 'D3: data se elements' }, code: `const data = [{ city: 'Pune', n: 30 }, { city: 'Goa', n: 80 }, { city: 'Agra', n: 45 }, { city: 'Surat', n: 60 }];
const x = d3.scaleBand().domain(data.map((d) => d.city)).range([30, 310]).padding(0.25);
const y = d3.scaleLinear().domain([0, d3.max(data, (d) => d.n)]).nice().range([150, 10]);
const svg = d3.select('#pic');

svg.selectAll('rect').data(data).join('rect')
  .attr('x', (d) => x(d.city)).attr('width', x.bandwidth())
  .attr('y', 150).attr('height', 0).attr('rx', 5).attr('fill', '#6366f1')
  .transition().duration(700).delay((d, i) => i * 90)
  .attr('y', (d) => y(d.n)).attr('height', (d) => 150 - y(d.n));
svg.append('g').attr('transform', 'translate(0,150)').call(d3.axisBottom(x));
svg.append('g').attr('transform', 'translate(30,0)').call(d3.axisLeft(y).ticks(4));`, html: `<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"></script>
<svg id="pic" width="320" height="180"></svg>` },
    { exercise: { task: { en: 'With D3: one `<circle>` per number in `[10, 25, 40]`: `cx` = 60, 140, 220, `cy` = 90, `r` = the number.', hi: 'D3 se: `[10, 25, 40]` ke har number ka `<circle>`: `cx` = 60, 140, 220, `cy` = 90, `r` = number.' }, html: `<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"></script>
<svg id="pic" width="320" height="180"></svg>`, starter: '', solution: `d3.select('#pic')
  .selectAll('circle')
  .data([10, 25, 40])
  .join('circle')
  .attr('cx', (d, i) => 60 + i * 80)
  .attr('cy', 90)
  .attr('r', (d) => d);`, test: `return jsx({"do":[["x","[...document.querySelectorAll('circle')].map((c) => [c.getAttribute('cx'), c.getAttribute('cy'), c.getAttribute('r')])"]],"src":[["/d3\\\\./","Use D3","D3 use karo"]]},["[[\\"60\\", \\"90\\", \\"10\\"], [\\"140\\", \\"90\\", \\"25\\"], [\\"220\\", \\"90\\", \\"40\\"]]"]);` } },
    { title: { en: 'Three.js: a turning cube (copy it into a page of your own)', hi: 'Three.js: ghoomta cube (apne page mein copy karo)' }, code: `import * as THREE from 'three';

const canvas = document.querySelector('#scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
const scene = new THREE.Scene();
scene.background = new THREE.Color('#0b1220');
const camera = new THREE.PerspectiveCamera(45, canvas.width / canvas.height, 0.1, 100);
camera.position.set(2.5, 2, 4);
camera.lookAt(0, 0, 0);

const cube = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5), new THREE.MeshStandardMaterial({ color: '#f97316', roughness: 0.4 }));
const sun = new THREE.DirectionalLight('#ffffff', 3);
sun.position.set(3, 5, 4);
scene.add(cube, sun, new THREE.AmbientLight('#88aaff', 0.6));

renderer.setAnimationLoop((time) => {
  cube.rotation.set(time / 1500, time / 1000, 0);
  renderer.render(scene, camera);
});`, run: false },
    { quiz: [{ q: { en: 'You need the difference of two dates in days. Do you load a library?', hi: 'Do dates ka fark dinon mein chahiye. Library load karoge?' }, options: [{ en: 'No: one line of JavaScript does it', hi: 'Nahi: ek line JavaScript kaafi' }, { en: 'Yes, always', hi: 'Haan, hamesha' }, { en: `Dates don't work without libraries`, hi: 'Library bina dates nahi chalte' }], answer: 0, why: { en: 'Every library costs loading time and care.', hi: 'Har library loading time aur dekhbhaal maangti hai.' } }] },
  ],
};
