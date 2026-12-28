export default {
  id: 'js-git-tools',
  title: { en: 'Working in a team: git in a nutshell', hi: 'Team mein kaam: git chhote mein' },
  blocks: [
    { en: `Every company uses **git**. The daily commands:

\`\`\`
git clone <address>         copy a project
git switch -c new-button    a branch of your own
git status                  what has changed?
git add .                   choose the changes
git commit -m "Add button"  save them with a message
git push                    send to the server
git pull                    get the work of the others
git merge main              put branches together
git log --oneline           the history
\`\`\`

Then you open a **pull request**: others read the code before it goes to \`main\`. Small commits, messages in the form "Add …", "Fix …".`, hi: `Har company **git** use karti hai. Roz ke commands:

\`\`\`
git clone <address>         project copy
git switch -c new-button    apni branch
git status                  kya badla?
git add .                   badlaav chuno
git commit -m "Add button"  message ke saath save
git push                    server par bhejo
git pull                    doosron ka kaam lao
git merge main              branches jodo
git log --oneline           history
\`\`\`

Phir **pull request**: \`main\` mein jaane se pehle doosre code padhte hain. Chhote commits, messages "Add …", "Fix …" jaise.` },
    { exercise: { task: { en: `Write the function \`diffLines\`. A tiny \`git diff\`: lines only in the old text with \`-\`, only in the new one with \`+\` (first all old, then all new).

- \`diffLines('a\\nb\\nc', 'a\\nc\\nd')\` → \`["- b", "+ d"]\`
- \`diffLines('x', 'x')\` → \`[]\``, hi: `Function \`diffLines\` likho. Chhota \`git diff\`: sirf purane text ki lines \`-\`, sirf naye ki \`+\` (pehle purani, phir nayi).

- \`diffLines('a\\nb\\nc', 'a\\nc\\nd')\` → \`["- b", "+ d"]\`
- \`diffLines('x', 'x')\` → \`[]\`` }, starter: `function diffLines(before, after) {
  
}`, solution: `function diffLines(before, after) {
  const a = before.split('\\n');
  const b = after.split('\\n');
  return [
    ...a.filter((l) => !b.includes(l)).map((l) => \`- \${l}\`),
    ...b.filter((l) => !a.includes(l)).map((l) => \`+ \${l}\`),
  ];
}`, test: `return jsx({"f":"diffLines","args":["'a\\\\nb\\\\nc', 'a\\\\nc\\\\nd'","'x', 'x'"]},["[\\"- b\\", \\"+ d\\"]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`mergeThree\`. A tiny merge: \`base\`, \`mine\`, \`theirs\` are objects. Who changed a key wins; if both changed it differently, the value is \`'CONFLICT'\`.

- \`mergeThree({ a: 1, b: 1, c: 1 }, { a: 2, b: 1, c: 5 }, { a: 1, b: 3, c: 6 })\` → \`{ a: 2, b: 3, c: "CONFLICT" }\`
- \`mergeThree({ x: 1 }, { x: 2 }, { x: 2 })\` → \`{ x: 2 }\``, hi: `Function \`mergeThree\` likho. Chhota merge: \`base\`, \`mine\`, \`theirs\` objects. Jisne key badli wo jeete; dono ne alag badli toh \`'CONFLICT'\`.

- \`mergeThree({ a: 1, b: 1, c: 1 }, { a: 2, b: 1, c: 5 }, { a: 1, b: 3, c: 6 })\` → \`{ a: 2, b: 3, c: "CONFLICT" }\`
- \`mergeThree({ x: 1 }, { x: 2 }, { x: 2 })\` → \`{ x: 2 }\`` }, starter: `function mergeThree(base, mine, theirs) {
  
}`, solution: `function mergeThree(base, mine, theirs) {
  return Object.fromEntries(
    Object.keys(base).map((k) => [
      k,
      mine[k] === theirs[k] || theirs[k] === base[k]
        ? mine[k]
        : mine[k] === base[k]
          ? theirs[k]
          : 'CONFLICT',
    ]),
  );
}`, test: 'return jsx({"f":"mergeThree","args":["{ a: 1, b: 1, c: 1 }, { a: 2, b: 1, c: 5 }, { a: 1, b: 3, c: 6 }","{ x: 1 }, { x: 2 }, { x: 2 }"]},["{ a: 2, b: 3, c: \\"CONFLICT\\" }","{ x: 2 }"]);' } },
    { quiz: [{ q: { en: 'What is a pull request for?', hi: 'Pull request kis liye?' }, options: [{ en: 'Others look at the changes before they are taken over', hi: 'Badlaav lene se pehle doosre dekhte hain' }, { en: 'To download files', hi: 'Files download karne ke liye' }, { en: 'To delete a branch', hi: 'Branch delete karne ke liye' }], answer: 0, why: { en: 'Four eyes see more than two.', hi: 'Chaar aankhein do se zyada dekhti hain.' } }] },
  ],
};
