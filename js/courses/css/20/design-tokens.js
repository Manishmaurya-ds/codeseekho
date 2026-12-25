export default {
  id: 'design-tokens',
  title: { en: 'Design tokens: the vocabulary of a brand', hi: 'Design tokens: brand ki shabdavali' },
  blocks: [
    { en: `A design system names its decisions: colours, distances, sizes, corners, shadows. These names are **tokens**, in CSS they are variables. Two floors:

1. **Raw** values: \`--blue-600: #2952cc\`.
2. **Meaning**: \`--action: var(--blue-600)\`.

Components only use the second floor. A new brand or a dark mode then changes only the meanings.`, hi: `Design system apne faisle ko naam deta hai: rang, doori, size, kone, shadow. Ye naam **tokens** hain, CSS mein variables. Do manzil:

1. **Kachchi** values: \`--blue-600: #2952cc\`.
2. **Matlab**: \`--action: var(--blue-600)\`.

Components sirf doosri manzil use karte hain. Naya brand ya dark mode sirf matlab badalta hai.` },
    { result: 3 },
    { exercise: { task: { en: '**Step 1.** First floor in `:root`: `--blue-600: #2952cc`, `--ink-900: #101828`, `--sand-50: #fbf6ee`, `--space-2: 0.5rem`, `--space-4: 1rem`, `--space-6: 1.5rem`, `--radius-l: 20px`.', hi: '**Step 1.** Pehli manzil `:root` mein: `--blue-600: #2952cc`, `--ink-900: #101828`, `--sand-50: #fbf6ee`, `--space-2: 0.5rem`, `--space-4: 1rem`, `--space-6: 1.5rem`, `--radius-l: 20px`.' }, html: '<section class="panel"><h2>Your order</h2><p>Two cups, one jug.</p><button>Pay in the shop</button></section>', starter: '/* Step 1: write here */', test: 'return ck(["loose",["src:/--blue-600:\\\\s*#2952cc/i","The token --blue-600 is missing or has another value","Token --blue-600 nahi hai ya value alag hai"],["src:/--ink-900:\\\\s*#101828/i","The token --ink-900 is missing or has another value","Token --ink-900 nahi hai ya value alag hai"],["src:/--sand-50:\\\\s*#fbf6ee/i","The token --sand-50 is missing or has another value","Token --sand-50 nahi hai ya value alag hai"],["src:/--space-2:\\\\s*0?\\\\.5rem/","The token --space-2 is missing or has another value","Token --space-2 nahi hai ya value alag hai"],["src:/--space-4:\\\\s*1rem/","The token --space-4 is missing or has another value","Token --space-4 nahi hai ya value alag hai"],["src:/--space-6:\\\\s*1\\\\.5rem/","The token --space-6 is missing or has another value","Token --space-6 nahi hai ya value alag hai"],["src:/--radius-l:\\\\s*20px/","The token --radius-l is missing or has another value","Token --radius-l nahi hai ya value alag hai"]]);', solution: `:root {
  --blue-600: #2952cc;
  --ink-900: #101828;
  --sand-50: #fbf6ee;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-l: 20px;
}` } },
    { exercise: { task: { en: '**Step 2.** Second floor: `--ground`, `--text` and `--action` point to sand, ink and blue.', hi: '**Step 2.** Doosri manzil: `--ground`, `--text`, `--action` sand, ink aur blue ki taraf.' }, html: '<section class="panel"><h2>Your order</h2><p>Two cups, one jug.</p><button>Pay in the shop</button></section>', starter: `:root {
  --blue-600: #2952cc;
  --ink-900: #101828;
  --sand-50: #fbf6ee;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-l: 20px;
}
/* Step 2: write here */`, test: 'return ck(["loose",["src:/--ground:\\\\s*var\\\\(\\\\s*--sand-50\\\\s*\\\\)/","--ground should point to --sand-50 with var()","--ground var() se --sand-50 ki taraf ho"],["src:/--text:\\\\s*var\\\\(\\\\s*--ink-900\\\\s*\\\\)/","--text should point to --ink-900 with var()","--text var() se --ink-900 ki taraf ho"],["src:/--action:\\\\s*var\\\\(\\\\s*--blue-600\\\\s*\\\\)/","--action should point to --blue-600 with var()","--action var() se --blue-600 ki taraf ho"]]);', solution: `:root {
  --blue-600: #2952cc;
  --ink-900: #101828;
  --sand-50: #fbf6ee;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-l: 20px;
}
:root {
  --ground: var(--sand-50);
  --text: var(--ink-900);
  --action: var(--blue-600);
}` } },
    { exercise: { task: { en: '**Step 3.** The component uses only meanings and distances: `.panel` ground, text, padding `--space-6`, corners `--radius-l`. Its button: ground `--action`, letters `--ground`, padding `--space-2 --space-4`, border 0.', hi: '**Step 3.** Component sirf matlab aur doori use kare: `.panel` ground, text, padding `--space-6`, kone `--radius-l`. Button: zameen `--action`, akshar `--ground`, padding `--space-2 --space-4`, border 0.' }, html: '<section class="panel"><h2>Your order</h2><p>Two cups, one jug.</p><button>Pay in the shop</button></section>', starter: `:root {
  --blue-600: #2952cc;
  --ink-900: #101828;
  --sand-50: #fbf6ee;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-l: 20px;
}
:root {
  --ground: var(--sand-50);
  --text: var(--ink-900);
  --action: var(--blue-600);
}
/* Step 3: write here */`, test: 'return sheet(":root {\\n  --blue-600: #2952cc;\\n  --ink-900: #101828;\\n  --sand-50: #fbf6ee;\\n  --space-2: 0.5rem;\\n  --space-4: 1rem;\\n  --space-6: 1.5rem;\\n  --radius-l: 20px;\\n}\\n:root {\\n  --ground: var(--sand-50);\\n  --text: var(--ink-900);\\n  --action: var(--blue-600);\\n}\\n.panel {\\n  background: var(--ground);\\n  color: var(--text);\\n  padding: var(--space-6);\\n  border-radius: var(--radius-l);\\n}\\n.panel button {\\n  background: var(--action);\\n  color: var(--ground);\\n  padding: var(--space-2) var(--space-4);\\n  border: 0;\\n}") && ck(["loose",["src:/\\\\.panel\\\\s*\\\\{[^}]*var\\\\(--ground\\\\)/","Use var(--ground), not the colour itself","Rang nahi, var(--ground) use karo"]]);', solution: `:root {
  --blue-600: #2952cc;
  --ink-900: #101828;
  --sand-50: #fbf6ee;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-l: 20px;
}
:root {
  --ground: var(--sand-50);
  --text: var(--ink-900);
  --action: var(--blue-600);
}
.panel {
  background: var(--ground);
  color: var(--text);
  padding: var(--space-6);
  border-radius: var(--radius-l);
}
.panel button {
  background: var(--action);
  color: var(--ground);
  padding: var(--space-2) var(--space-4);
  border: 0;
}` } },
    { exercise: { task: { en: '**Step 4.** Dark mode in three lines: `[data-theme="dark"]` with `--ground: #14121f`, `--text: #efeaff`, `--action: #8fa8ff`.', hi: '**Step 4.** Dark mode teen lines mein: `[data-theme="dark"]` par `--ground: #14121f`, `--text: #efeaff`, `--action: #8fa8ff`.' }, html: '<section class="panel"><h2>Your order</h2><p>Two cups, one jug.</p><button>Pay in the shop</button></section>', starter: `:root {
  --blue-600: #2952cc;
  --ink-900: #101828;
  --sand-50: #fbf6ee;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-l: 20px;
}
:root {
  --ground: var(--sand-50);
  --text: var(--ink-900);
  --action: var(--blue-600);
}
.panel {
  background: var(--ground);
  color: var(--text);
  padding: var(--space-6);
  border-radius: var(--radius-l);
}
.panel button {
  background: var(--action);
  color: var(--ground);
  padding: var(--space-2) var(--space-4);
  border: 0;
}
<!-- Step 4: write here -->`, test: 'return ck(["loose",["src:/\\\\[data-theme=\\"?dark\\"?\\\\]\\\\s*\\\\{[^}]*--ground:\\\\s*#14121f/i","In the dark --ground is #14121f","Andhere mein --ground #14121f"],["src:/\\\\[data-theme=\\"?dark\\"?\\\\]\\\\s*\\\\{[^}]*--text:\\\\s*#efeaff/i","In the dark --text is #efeaff","Andhere mein --text #efeaff"],["src:/\\\\[data-theme=\\"?dark\\"?\\\\]\\\\s*\\\\{[^}]*--action:\\\\s*#8fa8ff/i","In the dark --action is #8fa8ff","Andhere mein --action #8fa8ff"]]);', solution: `:root {
  --blue-600: #2952cc;
  --ink-900: #101828;
  --sand-50: #fbf6ee;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --radius-l: 20px;
}
:root {
  --ground: var(--sand-50);
  --text: var(--ink-900);
  --action: var(--blue-600);
}
.panel {
  background: var(--ground);
  color: var(--text);
  padding: var(--space-6);
  border-radius: var(--radius-l);
}
.panel button {
  background: var(--action);
  color: var(--ground);
  padding: var(--space-2) var(--space-4);
  border: 0;
}
[data-theme="dark"] {
  --ground: #14121f;
  --text: #efeaff;
  --action: #8fa8ff;
}` } },
    { quiz: [{ q: { en: 'A component says `background: var(--blue-600)`. What is wrong with that?', hi: 'Component mein `background: var(--blue-600)`. Isme kya galat?' }, options: [{ en: 'Variables cannot be colours', hi: 'Variable rang nahi ho sakta' }, { en: 'In dark mode it stays the same blue: it should use a meaning like `--action`', hi: 'Dark mode mein wahi blue rahega: `--action` jaisa matlab use karna tha' }, { en: 'Nothing', hi: 'Kuch nahi' }], answer: 1, why: { en: 'Raw tokens never change, meanings do.', hi: 'Kachche tokens nahi badalte, matlab badalte hain.' } }] },
  ],
};
