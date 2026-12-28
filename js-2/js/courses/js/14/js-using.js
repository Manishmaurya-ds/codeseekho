export default {
  id: 'js-using',
  title: { en: 'using: tidy up by itself', hi: 'using: khud saaf ho jaana' },
  blocks: [
    { en: `Whoever opens something (a file, a connection, a lock) must close it again, also after an error. Since 2025 there is a keyword for it: \`using x = …\`. At the end of the block \`x[Symbol.dispose]()\` is called automatically. For things that take time to close: \`await using\` and \`Symbol.asyncDispose\`.

\`DisposableStack\` collects several clean-ups: \`stack.defer(fn)\`, \`stack.use(thing)\`, \`stack.adopt(value, fn)\`. They run in reverse order. (Safari does not know \`using\` yet; \`try … finally\` does the same job everywhere.)`, hi: `Jo kuch khole (file, connection, lock) use band bhi kare, error ke baad bhi. 2025 se iske liye keyword: \`using x = …\`. Block ke ant mein \`x[Symbol.dispose]()\` khud bulaya jaata hai. Band hone mein time lage toh \`await using\` aur \`Symbol.asyncDispose\`.

\`DisposableStack\` kai safaaiyan jodta hai: \`stack.defer(fn)\`, \`stack.use(thing)\`, \`stack.adopt(value, fn)\`. Ulte order mein chalti hain. (Safari \`using\` abhi nahi jaanta; \`try … finally\` har jagah yahi karta hai.)` },
    { title: { en: 'The door closes itself', hi: 'Darwaza khud band' }, code: `function openDoor(name) {
  console.log('open', name);
  return { name, [Symbol.dispose]() { console.log('close', name); } };
}
{
  using a = openDoor('A');
  using b = openDoor('B');
  console.log('inside', a.name, b.name);
}
console.log('outside');

const stack = new DisposableStack();
stack.defer(() => console.log('last'));
stack.defer(() => console.log('first'));
stack.dispose();
console.log(stack.disposed);` },
    { exercise: { task: { en: 'Write `lock(state)`: sets `state.locked = true` and gives an object that sets it to false again with `[Symbol.dispose]`.', hi: '`lock(state)` likho: `state.locked = true` kare aur object de jo `[Symbol.dispose]` se phir false kare.' }, starter: '', solution: `function lock(state) {
  state.locked = true;
  return {
    [Symbol.dispose]() {
      state.locked = false;
    },
  };
}`, test: 'return jsx({"do":[["x","(() => { const s = { locked: false }; const l = lock(s); const inside = s.locked; l[Symbol.dispose](); return [inside, s.locked]; })()"]]},["[true, false]"]);' } },
  ],
};
