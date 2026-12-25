export default {
  id: 'remember',
  title: { en: 'Remember things: storage, database, tabs that talk', hi: 'Yaad rakhna: storage, database, aapas mein baat karte tabs' },
  blocks: [
    { en: `Four places where a page can keep something:

| Place | Size | Good for |
|---|---|---|
| the address: \`?size=8#red\` | short | a state that can be shared and bookmarked |
| \`sessionStorage\` | 5 MB | this tab only, until it is closed |
| \`localStorage\` | 5 MB, texts only | settings, a draft, a small list |
| \`indexedDB\` | hundreds of MB | photos, big lists, offline apps |

\`localStorage\` holds only text. Objects go in with \`JSON.stringify\` and come out with \`JSON.parse\`. Private windows may refuse, so put it into \`try … catch\`.

With \`new BroadcastChannel('shop')\` two open tabs of the same site can talk to each other.`, hi: `Chaar jagah jahan page kuch rakh sakta hai:

| Jagah | Size | Kis liye |
|---|---|---|
| address: \`?size=8#red\` | chhota | haalat jo share aur bookmark ho sake |
| \`sessionStorage\` | 5 MB | sirf ye tab, band hone tak |
| \`localStorage\` | 5 MB, sirf text | settings, draft, chhoti list |
| \`indexedDB\` | sau-sau MB | photos, badi lists, offline apps |

\`localStorage\` sirf text rakhta hai. Object \`JSON.stringify\` se andar, \`JSON.parse\` se bahar. Private window mana kar sakti hai, isliye \`try … catch\` mein rakho.

\`new BroadcastChannel('shop')\` se ek site ke do khule tabs aapas mein baat kar sakte hain.` },
    { title: { en: 'A draft that survives', hi: 'Draft jo bacha rehta hai' }, code: `<textarea id="t" rows="4" style="width: 100%" placeholder="Write, then press Run on another day" aria-label="Draft"></textarea>
<p id="state"></p>
<script>
  const read = (key, other) => { try { return JSON.parse(localStorage.getItem(key)) ?? other; } catch (e) { return other; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } };
  t.value = read('draft', '');
  let timer;
  t.oninput = () => {
    clearTimeout(timer);
    state.textContent = 'Writing …';
    timer = setTimeout(() => { state.textContent = write('draft', t.value) ? 'Saved' : 'Could not save'; }, 400);
  };
</script>` },
    { how: { en: `1. \`read\` and \`write\` are two helpers for every project: they take care of JSON and of errors. \`??\` gives the other value when nothing is stored.
2. The timer waits 400 milliseconds after the last letter. That is called debouncing: it does not save at every single key.
3. In this preview the memory is emptied at every run. On your own site it stays.`, hi: `1. \`read\` aur \`write\` har project ke do helper hain: JSON aur errors khud sambhalte hain. Kuch na ho to \`??\` doosri value deta hai.
2. Timer aakhri akshar ke 400 millisecond baad tak rukta hai. Ise debouncing kehte hain: har key par save nahi.
3. Is preview mein har Run par memory khaali hoti hai. Tumhari apni site par rehti hai.` } },
    { exercise: { task: { en: '`load(key, other)`: gives the stored object, or `other` when nothing is there or the text is broken.', hi: '`load(key, other)`: rakha hua object de, kuch na ho ya text toota ho to `other`.' }, starter: `<p>Memory</p>
<script>
  function load(key, other) {

  }
</script>`, test: `return ck([["js:(localStorage.setItem('a', '{\\"n\\":5}'), load('a', 0).n === 5)","A stored object should come back.","Rakha object wapas aaye."],["js:load('nothing', 'x') === 'x'","Nothing stored: give other.","Kuch na ho: other do."],["js:(localStorage.setItem('b', '{broken'), load('b', 7) === 7)","Broken text: give other, no error.","Toota text: other do, error nahi."]]);`, solution: `<p>Memory</p>
<script>
  function load(key, other) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? other;
    } catch (e) {
      return other;
    }
  }
</script>` } },
    { exercise: { task: { en: `State in the address: \`toQuery({ size: 8, colour: 'red' })\` gives \`?size=8&colour=red\`. Values that are empty are left out.`, hi: `Address mein haalat: \`toQuery({ size: 8, colour: 'red' })\` de \`?size=8&colour=red\`. Khaali values chhodo.` }, starter: `<p>Filters</p>
<script>
  function toQuery(state) {

  }
</script>`, test: `return ck([["js:toQuery({ size: 8, colour: 'red' }) === '?size=8&colour=red'","The example should give ?size=8&colour=red","Example se ?size=8&colour=red aaye"],["js:toQuery({ size: '', q: 'red shoe' }).replace('%20', '+') === '?q=red+shoe'","Leave out empty values and encode spaces.","Khaali values chhodo, space encode karo."]]);`, solution: `<p>Filters</p>
<script>
  function toQuery(state) {
    const q = new URLSearchParams();
    for (const [key, value] of Object.entries(state)) if (value !== '') q.set(key, value);
    return '?' + q;
  }
</script>` } },
    { exercise: { task: { en: 'Wait for a pause: `debounce(fn, ms)` gives a function that runs `fn` only when nobody has called it for `ms` milliseconds.', hi: 'Rukne ka intezaar: `debounce(fn, ms)` aisa function de jo `fn` tabhi chalaye jab `ms` millisecond tak koi na bulaye.' }, starter: `<input aria-label="Search">
<script>
  function debounce(fn, ms) {

  }
</script>`, test: `return ck([["js:(() => { const a = setTimeout, b = clearTimeout; let jobs = {}, id = 0, got = []; window.setTimeout = (f, t) => { jobs[++id] = [f, t]; return id; }; window.clearTimeout = (i) => { delete jobs[i]; }; try { const d = debounce((x) => got.push(x), 300); d('a'); d('b'); d('c'); const left = Object.values(jobs); left.forEach(([f]) => f()); return left.length === 1 && left[0][1] === 300 && got.join() === 'c'; } finally { window.setTimeout = a; window.clearTimeout = b; } })()","Three quick calls should run fn once, with the last value.","Teen jaldi calls par fn ek baar, aakhri value ke saath."]]);`, solution: `<input aria-label="Search">
<script>
  function debounce(fn, ms) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  }
</script>` } },
  ],
};
