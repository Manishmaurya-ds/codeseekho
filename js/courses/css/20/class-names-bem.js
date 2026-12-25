export default {
  id: 'class-names-bem',
  title: { en: 'Names that nobody has to explain: BEM', hi: 'Naam jo samjhane na padein: BEM' },
  blocks: [
    { en: `In a team everybody must understand every class. **BEM** is a way to name them: **B**lock, **E**lement, **M**odifier.

| Part | Looks like | Example |
|---|---|---|
| Block: a thing on its own | \`card\` | \`.card\` |
| Element: a part of it | block + two underscores | \`.card__title\` |
| Modifier: another version | block + two hyphens | \`.card--sold\` |

Every selector is one class. So all weigh the same, and nothing fights.`, hi: `Team mein har class sabko samajh aani chahiye. **BEM** naam rakhne ka tareeka hai: **B**lock, **E**lement, **M**odifier.

| Hissa | Aisa dikhta | Example |
|---|---|---|
| Block: apne aap mein cheez | \`card\` | \`.card\` |
| Element: uska hissa | block + do underscore | \`.card__title\` |
| Modifier: doosra roop | block + do hyphen | \`.card--sold\` |

Har selector ek class. Sabka wazan barabar, koi ladai nahi.` },
    { exercise: { task: { en: 'Block `card`: padding `20px`, border `1px solid silver`. Element title: `22px`. Element price: `crimson`. Modifier sold: `opacity: 0.5`.', hi: 'Block `card`: padding `20px`, border `1px solid silver`. Element title: `22px`. Element price: `crimson`. Modifier sold: `opacity: 0.5`.' }, html: `<article class="card"><h3 class="card__title">Brass lamp</h3><p class="card__price">₹2,100</p></article>
<article class="card card--sold"><h3 class="card__title">Paper lamp</h3><p class="card__price">₹700</p></article>
<button class="btn btn--ghost">More</button>`, starter: '', test: 'return sheet(".card {\\n  padding: 20px;\\n  border: 1px solid silver;\\n}\\n.card__title {\\n  font-size: 22px;\\n}\\n.card__price {\\n  color: crimson;\\n}\\n.card--sold {\\n  opacity: 0.5;\\n}");', solution: `.card {
  padding: 20px;
  border: 1px solid silver;
}
.card__title {
  font-size: 22px;
}
.card__price {
  color: crimson;
}
.card--sold {
  opacity: 0.5;
}` } },
    { exercise: { task: { en: 'A sold card also has a price with a line through it: an element inside of a modifier: `.card--sold .card__price`.', hi: 'Biki hui card ki keemat kati ho: modifier ke andar element: `.card--sold .card__price`.' }, html: `<article class="card"><h3 class="card__title">Brass lamp</h3><p class="card__price">₹2,100</p></article>
<article class="card card--sold"><h3 class="card__title">Paper lamp</h3><p class="card__price">₹700</p></article>
<button class="btn btn--ghost">More</button>`, starter: '', test: 'return sheet(".card--sold .card__price {\\n  text-decoration: line-through;\\n}");', solution: `.card--sold .card__price {
  text-decoration: line-through;
}` } },
    { exercise: { task: { en: 'With nesting BEM is shorter to keep together: write `.btn` with padding `12px 24px`, and nested in it `&.btn--ghost` with a see-through ground (`background: none`).', hi: 'Nesting se BEM ek jagah: `.btn` par padding `12px 24px`, andar `&.btn--ghost`, zameen paardarshi (`background: none`).' }, html: `<article class="card"><h3 class="card__title">Brass lamp</h3><p class="card__price">₹2,100</p></article>
<article class="card card--sold"><h3 class="card__title">Paper lamp</h3><p class="card__price">₹700</p></article>
<button class="btn btn--ghost">More</button>`, starter: '', test: 'return sheet(".btn {\\n  padding: 12px 24px;\\n  &.btn--ghost {\\n    background: none;\\n  }\\n}");', solution: `.btn {
  padding: 12px 24px;
  &.btn--ghost {
    background: none;
  }
}` } },
    { quiz: [{ q: { en: 'What is the BEM name for the picture in the block `profile`?', hi: 'Block `profile` ki picture ka BEM naam?' }, options: ['`.profile .img`', '`.profile__picture`', '`.profile--picture`', '`.picture-in-profile`'], answer: 1, why: { en: 'Two underscores: a part. Two hyphens: another version.', hi: 'Do underscore: hissa. Do hyphen: doosra roop.' } }] },
  ],
};
