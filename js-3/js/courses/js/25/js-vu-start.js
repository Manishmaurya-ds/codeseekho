export default {
  id: 'js-vu-start',
  title: { en: 'Vue: the friendly one', hi: 'Vue: dost jaisa' },
  blocks: [
    { en: `**Vue** solves the same task with a different taste: HTML templates with special attributes. Many find it easier to begin with.

\`\`\`
import { createApp, ref, computed } from 'vue';

const App = {
  setup() {
    const n = ref(0);
    const double = computed(() => n.value * 2);
    return { n, double };
  },
  template: \`<button @click="n++">{{ n }} × 2 = {{ double }}</button>\`,
};
createApp(App).mount('#app');
\`\`\`

- \`ref(0)\`: a value that is watched. In the program \`n.value\`, in the template only \`n\`.
- \`{{ … }}\` text, \`:href="link"\` attribute, \`@click="fn"\` event, \`v-model="text"\` field in both directions
- \`v-if\`, \`v-else\`, \`v-show\`, \`v-for="x in list" :key="x.id"\`
- \`computed\`: calculated and remembered; \`watch(source, fn)\`: react to a change; \`onMounted(fn)\`

Real projects use files \`App.vue\` with \`<script setup>\`, \`<template>\`, \`<style scoped>\`: \`npm create vue@latest\`. Around it: **Nuxt** (server), **Pinia** (state), Vue Router.`, hi: `**Vue** wahi kaam alag taste se karta hai: special attributes wale HTML templates. Kai logon ko shuru karna aasaan lagta hai.

\`\`\`
import { createApp, ref, computed } from 'vue';

const App = {
  setup() {
    const n = ref(0);
    const double = computed(() => n.value * 2);
    return { n, double };
  },
  template: \`<button @click="n++">{{ n }} × 2 = {{ double }}</button>\`,
};
createApp(App).mount('#app');
\`\`\`

- \`ref(0)\`: nigrani wali value. Program mein \`n.value\`, template mein sirf \`n\`.
- \`{{ … }}\` text, \`:href="link"\` attribute, \`@click="fn"\` event, \`v-model="text"\` dono disha ka field
- \`v-if\`, \`v-else\`, \`v-show\`, \`v-for="x in list" :key="x.id"\`
- \`computed\`: calculate aur yaad; \`watch(source, fn)\`: badlaav par; \`onMounted(fn)\`

Asli projects \`App.vue\` files use karte hain: \`<script setup>\`, \`<template>\`, \`<style scoped>\`: \`npm create vue@latest\`. Saath mein: **Nuxt** (server), **Pinia** (state), Vue Router.` },
    { title: { en: 'A list with a filter', hi: 'Filter wali list' }, code: `import { computed, ref } from 'vue';

const App = {
  setup() {
    const query = ref('');
    const fruits = ref(['Mango', 'Banana', 'Orange', 'Mandarin']);
    const hits = computed(() => fruits.value.filter((f) => f.toLowerCase().includes(query.value.toLowerCase())));
    return { query, hits };
  },
  template: \`
    <input v-model="query" placeholder="Search">
    <ul><li v-for="f in hits" :key="f">{{ f }}</li></ul>
    <p v-if="!hits.length">Nothing found</p>\`,
};`, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } input { padding: 9px 12px; border: 1px solid #a7c7b7; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } .big { color: #b91c1c; font-weight: 700; }
}
</style>
` },
    { exercise: { task: { en: 'A counter with Vue: a button `+` and a `<p>` with the number; from 3 on the `<p>` has the class `big` (`:class`).', hi: 'Vue ka counter: button `+` aur `<p>` mein number; 3 se `<p>` par class `big` (`:class`).' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } input { padding: 9px 12px; border: 1px solid #a7c7b7; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } .big { color: #b91c1c; font-weight: 700; }
}
</style>
`, starter: `import { ref } from 'vue';

const App = {
  setup() {
    return {};
  },
  template: \`<p>Your page</p>\`,
};`, solution: `import { ref } from 'vue';

const App = {
  setup() {
    const n = ref(0);
    return { n };
  },
  template: \`<button @click="n++">+</button><p :class="{ big: n >= 3 }">{{ n }}</p>\`,
};`, test: `return jsx({"do":[["click","button"],["x","[see('p'), document.querySelector('p').className]"],["click","button"],["click","button"],["x","[see('p'), document.querySelector('p').className]"]]},["[\\"1\\", \\"\\"]","[\\"3\\", \\"big\\"]"]);` } },
    { exercise: { task: { en: '`v-model` and `computed`: two inputs `#a` and `#b` (numbers, start 2 and 3), `<p>` shows the product.', hi: '`v-model` aur `computed`: do inputs `#a`, `#b` (numbers, 2 aur 3 se), `<p>` guna dikhaye.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } input { padding: 9px 12px; border: 1px solid #a7c7b7; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } .big { color: #b91c1c; font-weight: 700; }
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
    const a = ref(2);
    const b = ref(3);
    const product = computed(() => a.value * b.value);
    return { a, b, product };
  },
  template: \`<input id="a" type="number" v-model="a"><input id="b" type="number" v-model="b"><p>{{ product }}</p>\`,
};`, test: 'return jsx({"do":[["see","p"],["input","#a","10"],["see","p"]]},["\\"6\\"","\\"30\\""]);' } },
    { exercise: { task: { en: 'A to-do list: `<form>` with input adds a `<li>`; a click on the `<span>` marks it with the class `done`; `<p>` shows `1 open`. Start empty.', hi: 'To-do list: input wala `<form>` `<li>` jode; `<span>` par click class `done`; `<p>` `1 open` dikhaye. Shuru khaali.' }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } input { padding: 9px 12px; border: 1px solid #a7c7b7; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } .big { color: #b91c1c; font-weight: 700; }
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
    const text = ref('');
    const todos = ref([]);
    const open = computed(() => todos.value.filter((t) => !t.done).length);
    function add() {
      if (text.value.trim())
        todos.value.push({ text: text.value, done: false });
      text.value = '';
    }
    return { text, todos, open, add };
  },
  template: \`
    <form @submit.prevent="add"><input v-model="text"></form>
    <ul><li v-for="t in todos" :class="{ done: t.done }"><span @click="t.done = !t.done">{{ t.text }}</span></li></ul>
    <p>{{ open }} open</p>\`,
};`, test: `return jsx({"do":[["input","input","Tea"],["submit","form"],["input","input","Milk"],["submit","form"],["x","[see('li'), see('p')]"],["click","li:nth-child(1) span"],["x","[see('.done'), see('p')]"]]},["[[\\"Tea\\", \\"Milk\\"], \\"2 open\\"]","[\\"Tea\\", \\"1 open\\"]"]);` } },
    { exercise: { task: { en: `A component with a prop and an event: \`StarButton\` gets \`name\` and tells the parent with \`emit('star', name)\`. The app shows it for \`Asha\` and \`Dev\` and writes the last one into \`<p>\`.`, hi: `Prop aur event wala component: \`StarButton\` ko \`name\` mile, \`emit('star', name)\` se parent ko bataye. App \`Asha\` aur \`Dev\` ke liye dikhaye, aakhri \`<p>\` mein.` }, lang: 'jsx', html: `<style data-cs>
@layer base {
  body { font-family: system-ui, sans-serif; } input { padding: 9px 12px; border: 1px solid #a7c7b7; border-radius: 10px; font: inherit; } button { padding: 8px 14px; border: 0; border-radius: 10px; background: #0f766e; color: white; font: inherit; } .big { color: #b91c1c; font-weight: 700; }
}
</style>
`, starter: `import { ref } from 'vue';

const App = {
  setup() {
    return {};
  },
  template: \`<p>Your page</p>\`,
};`, solution: `import { ref } from 'vue';

const StarButton = {
  props: ['name'],
  emits: ['star'],
  template: \`<button @click="$emit('star', name)">★ {{ name }}</button>\`,
};
const App = {
  components: { StarButton },
  setup() {
    const last = ref('nobody');
    return { last };
  },
  template: \`<StarButton v-for="n in ['Asha', 'Dev']" :key="n" :name="n" @star="last = $event" /><p>{{ last }}</p>\`,
};`, test: 'return jsx({"do":[["see","p"],["click","button:nth-of-type(2)"],["see","p"]]},["\\"nobody\\"","\\"Dev\\""]);' } },
    { quiz: [{ q: { en: 'In the `setup` function of Vue: how do you raise `const n = ref(0)`?', hi: 'Vue ke `setup` mein `const n = ref(0)` kaise badhaoge?' }, options: ['`n++`', '`n.value++`', '`setN(n + 1)`'], answer: 1, why: { en: 'In the program `.value`, in the template without.', hi: 'Program mein `.value`, template mein bina.' } }] },
  ],
};
