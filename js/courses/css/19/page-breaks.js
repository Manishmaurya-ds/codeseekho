export default {
  id: 'page-breaks',
  title: { en: 'Where a new page begins', hi: 'Naya page kahan shuru' },
  blocks: [
    { en: `| You write | It means |
|---|---|
| \`break-before: page\` | start on a new page |
| \`break-after: page\` | after me a new page |
| \`break-inside: avoid\` | do not cut me |
| \`break-before: right\` | on the next right page, like a chapter |
| \`orphans: 3\`, \`widows: 3\` | never fewer than 3 lines alone |

The old names \`page-break-before\`, \`page-break-after\`, \`page-break-inside\` still work.`, hi: `| Likhte ho | Matlab |
|---|---|
| \`break-before: page\` | naye page par shuru |
| \`break-after: page\` | mere baad naya page |
| \`break-inside: avoid\` | mujhe mat kaato |
| \`break-before: right\` | agle right page par, chapter jaisa |
| \`orphans: 3\`, \`widows: 3\` | 3 se kam lines akeli nahi |

Purane naam \`page-break-before\`, \`page-break-after\`, \`page-break-inside\` ab bhi chalte hain.` },
    { exercise: { task: { en: 'After the cover comes a new page.', hi: 'Cover ke baad naya page.' }, html: '<div class="cover">Tide School</div><h2>Boats</h2><p>First text.</p><figure><img src="photos/sea.jpg" alt="Sea" width="200"><figcaption>High water</figcaption></figure><h2>Dates</h2><table><tr><td>May</td><td>9</td></tr></table>', starter: '', test: 'return sheet(".cover {\\n  break-after: page;\\n}");', solution: `.cover {
  break-after: page;
}` } },
    { exercise: { task: { en: 'Every `h2` starts a new page, but no `h2` may stand alone at the foot: `break-after: avoid`.', hi: 'Har `h2` naye page par, par `h2` neeche akela na ho: `break-after: avoid`.' }, html: '<div class="cover">Tide School</div><h2>Boats</h2><p>First text.</p><figure><img src="photos/sea.jpg" alt="Sea" width="200"><figcaption>High water</figcaption></figure><h2>Dates</h2><table><tr><td>May</td><td>9</td></tr></table>', starter: '', test: 'return sheet("h2 {\\n  break-before: page;\\n  break-after: avoid;\\n}");', solution: `h2 {
  break-before: page;
  break-after: avoid;
}` } },
    { exercise: { task: { en: 'Pictures with captions and rows of tables are never cut (`figure`, `tr`).', hi: 'Caption wali pictures aur table rows kabhi na katen (`figure`, `tr`).' }, html: '<div class="cover">Tide School</div><h2>Boats</h2><p>First text.</p><figure><img src="photos/sea.jpg" alt="Sea" width="200"><figcaption>High water</figcaption></figure><h2>Dates</h2><table><tr><td>May</td><td>9</td></tr></table>', starter: '', test: 'return sheet("figure, tr {\\n  break-inside: avoid;\\n}");', solution: `figure, tr {
  break-inside: avoid;
}` } },
    { exercise: { task: { en: 'The old names, for old programs: `h2` with `page-break-before: always` and `page-break-after: avoid`, `figure` with `page-break-inside: avoid`.', hi: 'Purane program ke liye purane naam: `h2` par `page-break-before: always`, `page-break-after: avoid`, `figure` par `page-break-inside: avoid`.' }, html: '<div class="cover">Tide School</div><h2>Boats</h2><p>First text.</p><figure><img src="photos/sea.jpg" alt="Sea" width="200"><figcaption>High water</figcaption></figure><h2>Dates</h2><table><tr><td>May</td><td>9</td></tr></table>', starter: '', test: 'return sheet("h2 {\\n  page-break-before: always;\\n  page-break-after: avoid;\\n}\\nfigure {\\n  page-break-inside: avoid;\\n}");', solution: `h2 {
  page-break-before: always;
  page-break-after: avoid;
}
figure {
  page-break-inside: avoid;
}` } },
  ],
};
