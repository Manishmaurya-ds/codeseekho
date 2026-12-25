export default {
  id: 'scope-rule',
  title: { en: 'Styles for one corner of the page: @scope', hi: 'Page ke ek kone ke styles: @scope' },
  blocks: [
    { en: '`@scope (.card)` says: the rules in here are only for things **inside of a `.card`**. With `to (.comments)` you even draw a lower border: "from the card, but not into the comments". Inside, `:scope` is the card itself.', hi: '`@scope (.card)` kehta hai: ye rules sirf `.card` ke **andar** ki cheezon ke liye. `to (.comments)` se neeche ki had bhi: "card se, par comments ke andar nahi". Andar `:scope` card khud hai.' },
    { title: { en: 'Light selectors, and still exact', hi: 'Halke selector, phir bhi sateek' }, code: `@scope (.card) to (.comments) {
  :scope { background: #eef4ff; padding: 16px; }
  h3 { color: crimson; }
}`, html: `<article class="card">
  <h3>Slow boats</h3>
  <p>Four mornings on the water.</p>
  <div class="comments"><h3>Comments</h3><p>I slept so well.</p></div>
</article>
<h3>Outside</h3>` },
    { how: { en: 'The heading of the card is crimson. "Comments" and "Outside" are not, although the selector is only `h3`.', hi: 'Card ki heading crimson. "Comments" aur "Outside" nahi, jabki selector sirf `h3` hai.' } },
    { exercise: { task: { en: 'Inside of `.card`, all paragraphs are `gray`. Use `@scope`.', hi: '`.card` ke andar saare paragraph `gray`. `@scope` use karo.' }, html: `<article class="card">
  <h3>Slow boats</h3>
  <p>Four mornings on the water.</p>
  <div class="comments"><h3>Comments</h3><p>I slept so well.</p></div>
</article>
<h3>Outside</h3>`, starter: '', test: 'return sheet("@scope (.card) {\\n  p { color: gray; }\\n}");', solution: `@scope (.card) {
  p { color: gray; }
}` } },
    { exercise: { task: { en: 'From `.card` down to `.comments`: `h3` is `teal`, and the card itself (`:scope`) has `border: 2px solid teal`.', hi: '`.card` se `.comments` tak: `h3` `teal`, aur card khud (`:scope`) par `border: 2px solid teal`.' }, html: `<article class="card">
  <h3>Slow boats</h3>
  <p>Four mornings on the water.</p>
  <div class="comments"><h3>Comments</h3><p>I slept so well.</p></div>
</article>
<h3>Outside</h3>`, starter: '', test: 'return sheet("@scope (.card) to (.comments) {\\n  h3 { color: teal; }\\n  :scope { border: 2px solid teal; }\\n}");', solution: `@scope (.card) to (.comments) {
  h3 { color: teal; }
  :scope { border: 2px solid teal; }
}` } },
    { exercise: { task: { en: 'Only for the comments: `p` is slanted (`font-style: italic`).', hi: 'Sirf comments ke liye: `p` tirchha (`font-style: italic`).' }, html: `<article class="card">
  <h3>Slow boats</h3>
  <p>Four mornings on the water.</p>
  <div class="comments"><h3>Comments</h3><p>I slept so well.</p></div>
</article>
<h3>Outside</h3>`, starter: '', test: 'return sheet("@scope (.comments) {\\n  p { font-style: italic; }\\n}");', solution: `@scope (.comments) {
  p { font-style: italic; }
}` } },
    { quiz: [{ q: { en: 'What does `to (.comments)` do?', hi: '`to (.comments)` kya karta hai?' }, options: [{ en: 'The rules hold only in the comments', hi: 'Rules sirf comments mein' }, { en: 'The rules stop where the comments begin', hi: 'Rules wahan rukte hain jahan comments shuru' }, { en: 'It moves the comments to the end', hi: 'Comments ko ant mein le jaata hai' }], answer: 1, why: { en: 'It is the lower border of the scope.', hi: 'Ye scope ki neeche wali had hai.' } }] },
  ],
};
