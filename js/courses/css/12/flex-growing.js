export default {
  id: 'flex-growing',
  title: { en: 'Who gets the free room: grow, shrink, basis', hi: 'Khaali jagah kise: grow, shrink, basis' },
  blocks: [
    { en: `The children share the room by three numbers, \`flex: grow shrink basis\`:

- **basis**: the size at the start
- **grow**: how greedy it is, if there is room left (0: not at all)
- **shrink**: how willingly it gives, if there is too little (0: never)

Learn three short forms: \`flex: 1\` (all equal), \`flex: none\` (stay as you are), \`flex: 0 0 200px\` (exactly 200).`, hi: `Bachche jagah teen number se baant-te hain, \`flex: grow shrink basis\`:

- **basis**: shuru ka size
- **grow**: jagah bachi ho to kitna laalchi (0: bilkul nahi)
- **shrink**: jagah kam ho to kitna deta hai (0: kabhi nahi)

Teen chhote roop yaad rakho: \`flex: 1\` (sab barabar), \`flex: none\` (jaise ho waise), \`flex: 0 0 200px\` (bilkul 200).` },
    { title: { en: 'B takes twice as much of the free room as A', hi: 'B khaali jagah ka A se dugna' }, code: `.a { flex: 1; }
.b { flex: 2; }`, html: `<style data-cs>
@layer base {
  .line { display: flex; gap: 6px; background: #eef4ff; padding: 6px; }
  .line b { padding: 16px; background: #1d6fd1; color: white; }
  .line .b { background: #c4541a; } .line .c { background: #14764c; }
}
</style>
<div class="line"><b class="a">A</b><b class="b">B</b><b class="c">C</b></div>` },
    { how: { en: 'C stays as wide as its letter. What is left is cut into three parts: one for A, two for B.', hi: 'C apne akshar jitna. Bachi jagah ke teen hisse: ek A, do B.' } },
    { exercise: { task: { en: 'All three (`.line b`) are equally wide.', hi: 'Teeno (`.line b`) barabar chaude.' }, html: `<style data-cs>
@layer base {
  .line { display: flex; gap: 6px; background: #eef4ff; padding: 6px; }
  .line b { padding: 16px; background: #1d6fd1; color: white; }
  .line .b { background: #c4541a; } .line .c { background: #14764c; }
}
</style>
<div class="line"><b class="a">A</b><b class="b">B</b><b class="c">C</b></div>`, starter: '', test: 'return sheet(".line b {\\n  flex: 1;\\n}");', solution: `.line b {
  flex: 1;
}` } },
    { exercise: { task: { en: 'B takes everything that is left, A and C stay small.', hi: 'B bachi saari jagah le, A aur C chhote.' }, html: `<style data-cs>
@layer base {
  .line { display: flex; gap: 6px; background: #eef4ff; padding: 6px; }
  .line b { padding: 16px; background: #1d6fd1; color: white; }
  .line .b { background: #c4541a; } .line .c { background: #14764c; }
}
</style>
<div class="line"><b class="a">A</b><b class="b">B</b><b class="c">C</b></div>`, starter: '', test: 'return sheet(".b {\\n  flex: 1;\\n}");', solution: `.b {
  flex: 1;
}` } },
    { exercise: { task: { en: 'A is exactly `120px` wide and never changes (`0 0 120px`), C grows.', hi: 'A bilkul `120px`, kabhi na badle (`0 0 120px`), C badhe.' }, html: `<style data-cs>
@layer base {
  .line { display: flex; gap: 6px; background: #eef4ff; padding: 6px; }
  .line b { padding: 16px; background: #1d6fd1; color: white; }
  .line .b { background: #c4541a; } .line .c { background: #14764c; }
}
</style>
<div class="line"><b class="a">A</b><b class="b">B</b><b class="c">C</b></div>`, starter: '', test: 'return sheet(".a {\\n  flex: 0 0 120px;\\n}\\n.c {\\n  flex: 1;\\n}");', solution: `.a {
  flex: 0 0 120px;
}
.c {
  flex: 1;
}` } },
    { exercise: { task: { en: 'In single words: `.a` with `flex-grow: 3`, `.b` with `flex-grow: 1`, both start at `flex-basis: 40px`.', hi: 'Alag shabdon mein: `.a` `flex-grow: 3`, `.b` `flex-grow: 1`, dono `flex-basis: 40px` se.' }, html: `<style data-cs>
@layer base {
  .line { display: flex; gap: 6px; background: #eef4ff; padding: 6px; }
  .line b { padding: 16px; background: #1d6fd1; color: white; }
  .line .b { background: #c4541a; } .line .c { background: #14764c; }
}
</style>
<div class="line"><b class="a">A</b><b class="b">B</b><b class="c">C</b></div>`, starter: '', test: 'return sheet(".a {\\n  flex-grow: 3;\\n  flex-basis: 40px;\\n}\\n.b {\\n  flex-grow: 1;\\n  flex-basis: 40px;\\n}");', solution: `.a {
  flex-grow: 3;
  flex-basis: 40px;
}
.b {
  flex-grow: 1;
  flex-basis: 40px;
}` } },
    { exercise: { task: { en: 'All want `400px` (`flex-basis`), but only B and C give in: A has `flex-shrink: 0`.', hi: 'Sab `400px` chahte hain (`flex-basis`), par sirf B aur C jhukte hain: A par `flex-shrink: 0`.' }, html: `<style data-cs>
@layer base {
  .line { display: flex; gap: 6px; background: #eef4ff; padding: 6px; }
  .line b { padding: 16px; background: #1d6fd1; color: white; }
  .line .b { background: #c4541a; } .line .c { background: #14764c; }
}
</style>
<div class="line"><b class="a">A</b><b class="b">B</b><b class="c">C</b></div>`, starter: '', test: 'return sheet(".line b {\\n  flex-basis: 400px;\\n}\\n.a {\\n  flex-shrink: 0;\\n}");', solution: `.line b {
  flex-basis: 400px;
}
.a {
  flex-shrink: 0;
}` } },
    { quiz: [{ q: { en: '`flex: 1` for three children in 600 pixels, without gaps. How wide is each?', hi: '600 pixel mein teen bachche `flex: 1`, bina gap. Har ek kitna?' }, options: ['600', '200', { en: 'It depends on the text', hi: 'Text par' }], answer: 1, why: { en: '`flex: 1` starts at 0 and shares everything equally.', hi: '`flex: 1` 0 se shuru, sab barabar baant-ta hai.' } }] },
    { warn: { en: 'A long word or a wide picture can stop shrinking: a Flex child is never smaller than its content. `min-width: 0` allows it.', hi: 'Lamba shabd ya chaudi picture sikudna rok sakti hai: Flex ka bachcha apne content se chhota nahi hota. `min-width: 0` ijaazat deta hai.' } },
  ],
};
