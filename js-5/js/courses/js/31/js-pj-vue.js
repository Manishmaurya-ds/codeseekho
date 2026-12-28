export default {
  id: 'js-pj-vue',
  title: { en: 'Vue apps', hi: 'Vue apps' },
  blocks: [
    { en: 'The same kind of apps with Vue 3 (Composition API): `ref`, `computed`, `watch` and a template. Your object is called `App`.', hi: 'Wahi tarah ke apps Vue 3 (Composition API) se: `ref`, `computed`, `watch` aur template. Tumhara object `App` hai.' },
    { h: { en: 'Currency converter', hi: 'Currency converter' } },
    { exercise: { task: { en: '`RATES` = rupees for one unit. `App`: a number field (`v-model.number`, start 10), two selects (`v-model`, options from `RATES`, start `USD` and `INR`), a button `Swap`, and `<p>` with the result, two digits: `835.00 INR`. An empty field counts 0.', hi: '`RATES` = ek unit ke rupees. `App`: number field (`v-model.number`, shuru 10), do selects (`v-model`, options `RATES` se, shuru `USD` aur `INR`), button `Swap`, aur `<p>` mein result do digits: `835.00 INR`. Khaali field 0.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 22px; background: #0c2b24; color: #e6fff6; font-family: system-ui, sans-serif; } .box { max-width: 330px; margin: auto; padding: 24px; border-radius: 26px; background: #133d33; } label { display: grid; gap: 6px; margin-bottom: 14px; color: #8fcab8; } input, select { padding: 14px; border: 0; border-radius: 14px; background: #0c2b24; color: inherit; font: inherit; font-size: 20px; } p { margin: 6px 0 0; font-size: 34px; color: #ffd866; } button { padding: 9px 16px; border: 0; border-radius: 99px; background: #ffd866; font: inherit; }
}
</style>
`, starter: `import { computed, ref } from 'vue';

const RATES = { INR: 1, USD: 83.5, EUR: 90.25, JPY: 0.55 };

const App = {
  setup() {
    return {};
  },
  template: \`<div class="box"></div>\`,
};`, solution: `import { computed, ref } from 'vue';

const RATES = { INR: 1, USD: 83.5, EUR: 90.25, JPY: 0.55 };

const App = {
  setup() {
    const amount = ref(10);
    const from = ref('USD');
    const to = ref('INR');
    const result = computed(() =>
      (
        ((Number(amount.value) || 0) * RATES[from.value]) /
        RATES[to.value]
      ).toFixed(2),
    );
    function swap() {
      [from.value, to.value] = [to.value, from.value];
    }
    return { amount, from, to, result, swap, names: Object.keys(RATES) };
  },
  template: \`
    <div class="box">
      <label>Amount <input type="number" v-model.number="amount"></label>
      <label>From <select v-model="from"><option v-for="n in names" :key="n">{{ n }}</option></select></label>
      <label>To <select v-model="to"><option v-for="n in names" :key="n">{{ n }}</option></select></label>
      <button @click="swap">Swap</button>
      <p>{{ result }} {{ to }}</p>
    </div>\`,
};`, test: 'return jsx({"do":[["see","p"],["input","input","200"],["pick","label:nth-of-type(3) select","EUR"],["see","p"],["click","button"],["see","p"],["input","input",""],["see","p"]]},["\\"835.00 INR\\"","\\"185.04 EUR\\"","\\"216.17 USD\\"","\\"0.00 USD\\""]);' } },
    { h: { en: 'Gallery with filter and favourites', hi: 'Filter aur favourites wali gallery' } },
    { exercise: { task: { en: '`PICS` is given. `nav` has the buttons `All`, each kind and `Favourites (1)`; the chosen one has `on`. `.grid` shows `<figure><img :src :alt><figcaption>sea</figcaption><button>♡</button></figure>`; the heart switches (`♥`, class `on`). The favourites are stored as JSON under `fav` with `watch` (`deep` or a new list each time) and loaded at the start.', hi: '`PICS` diya hai. `nav` mein buttons `All`, har kind aur `Favourites (1)`; chuna `on`. `.grid` `<figure><img :src :alt><figcaption>sea</figcaption><button>♡</button></figure>`; heart palte (`♥`, class `on`). Favourites `watch` se JSON mein `fav` ke neeche (`deep` ya har baar nayi list), shuru mein load.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 16px; background: #f7f4ef; color: #26211a; font-family: 'Avenir Next', system-ui, sans-serif; } nav { display: flex; gap: 6px; margin-bottom: 14px; flex-wrap: wrap; } nav button { padding: 8px 15px; border: 0; border-radius: 99px; background: white; font: inherit; } nav .on { background: #26211a; color: white; } .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } figure { position: relative; margin: 0; } figure img { display: block; width: 100%; height: 130px; border-radius: 16px; object-fit: cover; } figure button { position: absolute; top: 8px; right: 8px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: white; font-size: 18px; } figure .on { background: #e11d48; color: white; } figcaption { padding: 5px 4px; }
}
</style>
`, starter: `import { computed, ref, watch } from 'vue';

const PICS = [
  { name: 'sea', kind: 'Nature' },
  { name: 'city', kind: 'Places' },
  { name: 'forest', kind: 'Nature' },
  { name: 'villa', kind: 'Places' },
];

const App = {
  setup() {
    return {};
  },
  template: \`<div class="grid"></div>\`,
};`, solution: `import { computed, ref, watch } from 'vue';

const PICS = [
  { name: 'sea', kind: 'Nature' },
  { name: 'city', kind: 'Places' },
  { name: 'forest', kind: 'Nature' },
  { name: 'villa', kind: 'Places' },
];

const App = {
  setup() {
    const kind = ref('All');
    const fav = ref(JSON.parse(localStorage.getItem('fav')) ?? []);
    const kinds = [
      'All',
      ...new Set(PICS.map((p) => p.kind)),
      'Favourites',
    ];
    const shown = computed(() =>
      PICS.filter(
        (p) =>
          kind.value === 'All' ||
          p.kind === kind.value ||
          (kind.value === 'Favourites' && fav.value.includes(p.name)),
      ),
    );
    function heart(name) {
      fav.value = fav.value.includes(name)
        ? fav.value.filter((n) => n !== name)
        : [...fav.value, name];
    }
    watch(fav, (list) => localStorage.setItem('fav', JSON.stringify(list)));
    return { kind, kinds, fav, shown, heart };
  },
  template: \`
    <nav>
      <button v-for="k in kinds" :key="k" :class="{ on: k === kind }" @click="kind = k">{{ k }}<template v-if="k === 'Favourites'"> ({{ fav.length }})</template></button>
    </nav>
    <div class="grid">
      <figure v-for="p in shown" :key="p.name">
        <img :src="'photos/' + p.name + '.jpg'" :alt="p.name">
        <figcaption>{{ p.name }}</figcaption>
        <button :class="{ on: fav.includes(p.name) }" @click="heart(p.name)">{{ fav.includes(p.name) ? '♥' : '♡' }}</button>
      </figure>
    </div>\`,
};`, test: `return jsx({"do":[["x","[see('nav button'), see('figcaption')]"],["click","figure:nth-child(3) button"],["click","figure:nth-child(1) button"],["click","nav button:nth-child(4)"],["x","[see('nav .on'), see('figcaption'), localStorage.getItem('fav')]"],["click","figure:nth-child(1) button"],["x","[see('figcaption'), see('nav .on')]"],["click","nav button:nth-child(3)"],["see","figcaption"]]},["[[\\"All\\", \\"Nature\\", \\"Places\\", \\"Favourites (0)\\"], [\\"sea\\", \\"city\\", \\"forest\\", \\"villa\\"]]","[\\"Favourites (2)\\", [\\"sea\\", \\"forest\\"], \\"[\\\\\\"forest\\\\\\",\\\\\\"sea\\\\\\"]\\"]","[\\"forest\\", \\"Favourites (1)\\"]","[\\"city\\", \\"villa\\"]"]);` } },
    { h: { en: 'Invoice with lines', hi: 'Lines wala invoice' } },
    { exercise: { task: { en: `State \`lines\` (\`reactive\` or \`ref\`), start \`[{ text: 'Logo design', pieces: 1, price: 4000 }]\`. Each line: \`<div class="line">\` with three inputs (\`v-model\`, the numbers with \`.number\`), \`<b>\` with the amount and a button \`✕\`. \`<button class="add">+ Line</button>\` adds an empty one (\`pieces: 1, price: 0\`). \`<dl>\`: \`<dt>Net</dt><dd>₹4,000</dd>\`, \`<dt>GST 18%</dt><dd>₹720</dd>\`, \`<dt>Total</dt><dd>₹4,720</dd>\` (rounded, \`en-IN\`). A button \`Print\` calls \`window.print()\`.`, hi: `State \`lines\` (\`reactive\` ya \`ref\`), shuru \`[{ text: 'Logo design', pieces: 1, price: 4000 }]\`. Har line: \`<div class="line">\` teen inputs (\`v-model\`, numbers \`.number\`), \`<b>\` mein amount, button \`✕\`. \`<button class="add">+ Line</button>\` khaali line jode (\`pieces: 1, price: 0\`). \`<dl>\`: \`<dt>Net</dt><dd>₹4,000</dd>\`, \`<dt>GST 18%</dt><dd>₹720</dd>\`, \`<dt>Total</dt><dd>₹4,720</dd>\` (round, \`en-IN\`). Button \`Print\` \`window.print()\` bulaye.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; padding: 18px; background: #dfe5ee; color: #1b2330; font-family: system-ui, sans-serif; } .paper { max-width: 420px; margin: auto; padding: 24px; background: white; } h2 { margin: 0 0 16px; font-weight: 500; letter-spacing: 1px; } .line { display: grid; grid-template-columns: 1fr 52px 74px 70px 26px; gap: 8px; align-items: center; padding: 6px 0; border-bottom: 1px solid #dfe5ee; } .line input { min-width: 0; padding: 7px 4px; border: 0; background: none; font: inherit; } .line b { text-align: right; font-weight: 500; } button { border: 0; background: none; color: #3057b5; font: inherit; } .add { margin: 12px 0; } dl { display: grid; grid-template-columns: 1fr auto; gap: 6px; } dd { margin: 0; text-align: right; } dt:last-of-type, dd:last-of-type { font-size: 21px; font-weight: 700; } @media print { button { display: none; } body { background: white; } }
}
</style>
`, starter: `import { ref } from 'vue';

const App = {
  setup() {
    return {};
  },
  template: \`<p>Your page</p>\`,
};`, solution: `import { computed, ref } from 'vue';

const App = {
  setup() {
    const lines = ref([{ text: 'Logo design', pieces: 1, price: 4000 }]);
    const net = computed(() =>
      lines.value.reduce((s, l) => s + (l.pieces || 0) * (l.price || 0), 0),
    );
    const money = (n) => \`₹\${Math.round(n).toLocaleString('en-IN')}\`;
    const print = () => window.print();
    return { lines, net, money, print };
  },
  template: \`
    <div class="paper">
      <h2>INVOICE</h2>
      <div class="line" v-for="(l, i) in lines" :key="i">
        <input v-model="l.text" placeholder="What?">
        <input type="number" v-model.number="l.pieces">
        <input type="number" v-model.number="l.price">
        <b>{{ money((l.pieces || 0) * (l.price || 0)) }}</b>
        <button @click="lines.splice(i, 1)">✕</button>
      </div>
      <button class="add" @click="lines.push({ text: '', pieces: 1, price: 0 })">+ Line</button>
      <dl>
        <dt>Net</dt><dd>{{ money(net) }}</dd>
        <dt>GST 18%</dt><dd>{{ money(net * 0.18) }}</dd>
        <dt>Total</dt><dd>{{ money(net * 1.18) }}</dd>
      </dl>
      <button @click="print">Print</button>
    </div>\`,
};`, test: `return jsx({"do":[["x","[see('.line b'), see('dd')]"],["click",".add"],["input",".line:nth-of-type(2) input:nth-of-type(1)","Website"],["input",".line:nth-of-type(2) input:nth-of-type(2)","3"],["input",".line:nth-of-type(2) input:nth-of-type(3)","5000"],["x","[see('.line b'), see('dd')]"],["click",".line:nth-of-type(1) button"],["x","[see('dd'), document.querySelectorAll('.line').length]"],["x","(() => { let n = 0; window.print = () => n++; [...document.querySelectorAll('button')].at(-1).click(); return n; })()"]]},["[\\"₹4,000\\", [\\"₹4,000\\", \\"₹720\\", \\"₹4,720\\"]]","[[\\"₹4,000\\", \\"₹15,000\\"], [\\"₹19,000\\", \\"₹3,420\\", \\"₹22,420\\"]]","[[\\"₹15,000\\", \\"₹2,700\\", \\"₹17,700\\"], 1]","1"]);` } },
    { h: { en: 'Breathing timer', hi: 'Saans ka timer' } },
    { exercise: { task: { en: '`PHASES` is given (names with milliseconds). The button `Start` begins, `.ball` shows the name of the phase and has the style `scale` 1.3 for `Breathe in` and `Hold`, otherwise 0.8; before the start it says `Ready` (scale 1). After the last phase it begins again, `<p>Round 2</p>` counts. `Stop` ends everything (`Ready`, no `<p>`). No timer may go on after `Stop` or when the app is unmounted (`onUnmounted`).', hi: '`PHASES` diya hai (naam, milliseconds). Button `Start` shuru kare, `.ball` phase ka naam dikhaye, style `scale` `Breathe in` aur `Hold` par 1.3, warna 0.8; shuru se pehle `Ready` (scale 1). Aakhri phase ke baad phir se, `<p>Round 2</p>` gine. `Stop` sab khatam (`Ready`, `<p>` nahi). `Stop` ya app hatne ke baad (`onUnmounted`) koi timer na chale.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { margin: 0; min-height: 320px; display: grid; place-items: center; background: linear-gradient(#0b3954, #087e8b); color: white; font-family: system-ui, sans-serif; text-align: center; } .ball { display: grid; place-items: center; width: 150px; height: 150px; margin: 0 auto 26px; border-radius: 50%; background: #ffffff2e; font-size: 22px; transition: scale .3s; } button { padding: 12px 26px; border: 0; border-radius: 99px; background: white; color: #0b3954; font: inherit; font-weight: 700; }
}
</style>
`, starter: `import { computed, onUnmounted, ref } from 'vue';

const PHASES = [
  ['Breathe in', 60],
  ['Hold', 40],
  ['Breathe out', 60],
];

const App = {
  setup() {
    return {};
  },
  template: \`<div class="ball">Ready</div>\`,
};`, solution: `import { computed, onUnmounted, ref } from 'vue';

const PHASES = [
  ['Breathe in', 60],
  ['Hold', 40],
  ['Breathe out', 60],
];

const App = {
  setup() {
    const step = ref(-1);
    let timer;
    const running = computed(() => step.value >= 0);
    const phase = computed(() =>
      running.value ? PHASES[step.value % PHASES.length][0] : 'Ready',
    );
    const scale = computed(() =>
      !running.value ? 1 : phase.value === 'Breathe out' ? 0.8 : 1.3,
    );
    const round = computed(
      () => Math.floor(step.value / PHASES.length) + 1,
    );
    function next() {
      step.value++;
      timer = setTimeout(next, PHASES[step.value % PHASES.length][1]);
    }
    function stop() {
      clearTimeout(timer);
      step.value = -1;
    }
    onUnmounted(stop);
    return { running, phase, scale, round, next, stop };
  },
  template: \`
    <div>
      <div class="ball" :style="{ scale }">{{ phase }}</div>
      <p v-if="running">Round {{ round }}</p>
      <button @click="running ? stop() : next()">{{ running ? 'Stop' : 'Start' }}</button>
    </div>\`,
};`, test: `return jsx({"do":[["x","[see('.ball'), see('button')]"],["click","button"],["x","[see('.ball'), see('p'), document.querySelector('.ball').style.scale]"],["wait","75"],["see",".ball"],["wait","145"],["see","p"],["click","button"],["wait","80"],["x","[see('.ball'), document.querySelectorAll('p').length, see('button')]"]]},["[\\"Ready\\", \\"Start\\"]","[\\"Breathe in\\", \\"Round 1\\", \\"1.3\\"]","\\"Hold\\"","\\"Round 2\\"","[\\"Ready\\", 0, \\"Start\\"]"]);` } },
  ],
};
