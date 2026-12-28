export default {
  id: 'js-al-stack',
  title: { en: 'Stack, queue, linked list, heap', hi: 'Stack, queue, linked list, heap' },
  blocks: [
    { en: `- **Stack** (last in, first out): \`push\`, \`pop\`. For brackets, undo, "the next bigger one".
- **Queue** (first in, first out): \`push\`, \`shift\` is slow for long queues; better remember the index of the head.
- **Linked list**: \`{ value, next }\`. Inserting is cheap, finding is expensive. Rare in JavaScript, common in interviews.
- **Heap** (priority queue): gives the smallest one again and again in O(log n). JavaScript has none: you write it below. Everything is in an array: children of \`i\` are at \`2i + 1\` and \`2i + 2\`.`, hi: `- **Stack** (last in, first out): \`push\`, \`pop\`. Brackets, undo, "agla bada" ke liye.
- **Queue** (first in, first out): \`push\`, lambi queue mein \`shift\` slow; head ka index yaad rakhna behtar.
- **Linked list**: \`{ value, next }\`. Daalna sasta, dhoondhna mehnga. JavaScript mein kam, interviews mein aam.
- **Heap** (priority queue): baar baar sabse chhota O(log n) mein. JavaScript mein nahi: neeche likhoge. Sab array mein: \`i\` ke bachche \`2i + 1\`, \`2i + 2\`.` },
    { exercise: { task: { en: `Write the function \`bracketsOk\`. Are all brackets \`()[]{}\` closed in the right order? Other signs don't matter.

- \`bracketsOk('a(b[c]{d})')\` → \`true\`
- \`bracketsOk('(]')\` → \`false\``, hi: `Function \`bracketsOk\` likho. Kya saare brackets \`()[]{}\` sahi order mein band? Baaki signs se fark nahi.

- \`bracketsOk('a(b[c]{d})')\` → \`true\`
- \`bracketsOk('(]')\` → \`false\`` }, starter: `function bracketsOk(text) {
  
}`, solution: `function bracketsOk(text) {
  const open = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const c of text) {
    if ('([{'.includes(c)) stack.push(c);
    else if (open[c] && stack.pop() !== open[c]) return false;
  }
  return stack.length === 0;
}`, test: `return jsx({"f":"bracketsOk","args":["'a(b[c]{d})'","'(]'","'(('","''"]},["true","false","false","true"]);` } },
    { exercise: { task: { en: `Write the function \`nextBigger\`. For each number the next bigger one on its right, otherwise −1. O(n) with a stack.

- \`nextBigger([2, 1, 2, 4, 3])\` → \`[4, 2, 4, -1, -1]\`
- \`nextBigger([5, 4])\` → \`[-1, -1]\``, hi: `Function \`nextBigger\` likho. Har number ke daayein agla bada, warna −1. Stack se O(n).

- \`nextBigger([2, 1, 2, 4, 3])\` → \`[4, 2, 4, -1, -1]\`
- \`nextBigger([5, 4])\` → \`[-1, -1]\`` }, starter: `function nextBigger(list) {
  
}`, solution: `function nextBigger(list) {
  const out = Array(list.length).fill(-1);
  const stack = [];
  list.forEach((x, i) => {
    while (stack.length && list[stack.at(-1)] < x) out[stack.pop()] = x;
    stack.push(i);
  });
  return out;
}`, test: 'return jsx({"f":"nextBigger","args":["[2, 1, 2, 4, 3]","[5, 4]","[]"]},["[4, 2, 4, -1, -1]","[-1, -1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`biggestRect\`. The biggest rectangle in a bar chart with these heights (bars of width 1).

- \`biggestRect([2, 1, 5, 6, 2, 3])\` → \`10\`
- \`biggestRect([2, 2])\` → \`4\``, hi: `Function \`biggestRect\` likho. In heights ke bar chart mein sabse bada rectangle (width 1).

- \`biggestRect([2, 1, 5, 6, 2, 3])\` → \`10\`
- \`biggestRect([2, 2])\` → \`4\`` }, starter: `function biggestRect(h) {
  
}`, solution: `function biggestRect(h) {
  const stack = [];
  let best = 0;
  for (let i = 0; i <= h.length; i++) {
    const now = h[i] ?? 0;
    while (stack.length && h[stack.at(-1)] >= now) {
      const top = h[stack.pop()];
      best = Math.max(
        best,
        top * (i - (stack.length ? stack.at(-1) + 1 : 0)),
      );
    }
    stack.push(i);
  }
  return best;
}`, test: 'return jsx({"f":"biggestRect","args":["[2, 1, 5, 6, 2, 3]","[2, 2]","[]"]},["10","4","0"]);' } },
    { exercise: { task: { en: `Write the function \`postfix\`. Calculate a term in postfix form: \`'3 4 + 2 *'\` is 14.

- \`postfix('3 4 + 2 *')\` → \`14\`
- \`postfix('5 1 2 + 4 * + 3 -')\` → \`14\``, hi: `Function \`postfix\` likho. Postfix form calculate: \`'3 4 + 2 *'\` = 14.

- \`postfix('3 4 + 2 *')\` → \`14\`
- \`postfix('5 1 2 + 4 * + 3 -')\` → \`14\`` }, starter: `function postfix(text) {
  
}`, solution: `function postfix(text) {
  const s = [];
  const ops = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => a / b,
  };
  for (const t of text.split(' ')) {
    if (ops[t]) {
      const b = s.pop();
      s.push(ops[t](s.pop(), b));
    } else s.push(Number(t));
  }
  return s[0];
}`, test: `return jsx({"f":"postfix","args":["'3 4 + 2 *'","'5 1 2 + 4 * + 3 -'","'8 2 /'"]},["14","14","4"]);` } },
    { exercise: { task: { en: `Write the function \`toPostfix\`. Turn a normal term into postfix form (numbers, \`+ - * /\`, brackets), parts separated by a space.

- \`toPostfix('3+4*2')\` → \`"3 4 2 * +"\`
- \`toPostfix('(3+4)*2')\` → \`"3 4 + 2 *"\``, hi: `Function \`toPostfix\` likho. Normal term ko postfix mein (numbers, \`+ - * /\`, brackets), beech mein space.

- \`toPostfix('3+4*2')\` → \`"3 4 2 * +"\`
- \`toPostfix('(3+4)*2')\` → \`"3 4 + 2 *"\`` }, starter: `function toPostfix(text) {
  
}`, solution: `function toPostfix(text) {
  const p = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const out = [];
  const s = [];
  for (const t of text.match(/\\d+|[-+*/()]/g)) {
    if (/\\d/.test(t)) out.push(t);
    else if (t === '(') s.push(t);
    else if (t === ')') {
      while (s.at(-1) !== '(') out.push(s.pop());
      s.pop();
    } else {
      while (s.length && p[s.at(-1)] >= p[t]) out.push(s.pop());
      s.push(t);
    }
  }
  return [...out, ...s.reverse()].join(' ');
}`, test: `return jsx({"f":"toPostfix","args":["'3+4*2'","'(3+4)*2'","'10-2-3'"]},["\\"3 4 2 * +\\"","\\"3 4 + 2 *\\"","\\"10 2 - 3 -\\""]);` } },
    { exercise: { task: { en: 'Write a class `MinHeap` with `push(x)`, `pop()` (smallest, or undefined) and `size`. No `sort`!', hi: 'Class `MinHeap` likho: `push(x)`, `pop()` (sabse chhota, ya undefined), `size`. `sort` nahi!' }, starter: '', solution: `class MinHeap {
  #a = [];
  get size() {
    return this.#a.length;
  }
  push(x) {
    const a = this.#a;
    a.push(x);
    let i = a.length - 1;
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (a[up] <= a[i]) break;
      [a[up], a[i]] = [a[i], a[up]];
      i = up;
    }
  }
  pop() {
    const a = this.#a;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        let min = i;
        for (const c of [2 * i + 1, 2 * i + 2])
          if (c < a.length && a[c] < a[min]) min = c;
        if (min === i) break;
        [a[i], a[min]] = [a[min], a[i]];
        i = min;
      }
    }
    return top;
  }
}`, test: 'return jsx({"do":[["x","(() => { const h = new MinHeap(); for (const x of [5, 3, 8, 1, 9, 2, 7]) h.push(x); const out = []; while (h.size) out.push(h.pop()); return out; })()"],["x","(() => { const h = new MinHeap(); h.push(2); h.push(2); h.push(1); return [h.pop(), h.size, h.pop(), h.pop(), h.pop() === undefined]; })()"]],"src":[["!/sort/","Do it without sort","Bina sort ke karo"]]},["[1, 2, 3, 5, 7, 8, 9]","[1, 2, 2, 2, true]"]);' } },
    { exercise: { task: { en: 'Write a class `FastQueue` with `add(x)`, `take()` and `length`, all O(1): no `shift`, no `splice`.', hi: 'Class `FastQueue` likho: `add(x)`, `take()`, `length`, sab O(1): `shift`, `splice` nahi.' }, starter: '', solution: `class FastQueue {
  #items = new Map();
  #head = 0;
  #tail = 0;
  get length() {
    return this.#tail - this.#head;
  }
  add(x) {
    this.#items.set(this.#tail++, x);
  }
  take() {
    if (!this.length) return undefined;
    const x = this.#items.get(this.#head);
    this.#items.delete(this.#head++);
    return x;
  }
}`, test: 'return jsx({"do":[["x","(() => { const q = new FastQueue(); q.add(1); q.add(2); const a = q.take(); q.add(3); return [a, q.take(), q.take(), q.take() === undefined, q.length]; })()"]],"src":[["!/shift|splice/","Do it without shift and splice","shift aur splice ke bina"]]},["[1, 2, 3, true, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`fromList\`. A list becomes a linked list \`{ value, next }\`, the end is null.

- \`fromList([1, 2])\` → \`{ value: 1, next: { value: 2, next: null } }\`
- \`fromList([7])\` → \`{ value: 7, next: null }\``, hi: `Function \`fromList\` likho. List se linked list \`{ value, next }\`, ant null.

- \`fromList([1, 2])\` → \`{ value: 1, next: { value: 2, next: null } }\`
- \`fromList([7])\` → \`{ value: 7, next: null }\`` }, starter: `function fromList(list) {
  
}`, solution: `function fromList(list) {
  return list.reduceRight((next, value) => ({ value, next }), null);
}`, test: 'return jsx({"f":"fromList","args":["[1, 2]","[7]"]},[["{ value: 1, next: { value: 2, next: null } }","{ next: { next: null, value: 2 }, value: 1 }"],["{ value: 7, next: null }","{ next: null, value: 7 }"]]);' } },
    { exercise: { task: { en: `Write the function \`reverseLinked\`. Turn a linked list round (give the new head).

- \`reverseLinked({ value: 1, next: { value: 2, next: { value: 3, next: null } } })\` → \`{ value: 3, next: { value: 2, next: { value: 1, next: null } } }\`
- \`reverseLinked(null)\` → \`null\``, hi: `Function \`reverseLinked\` likho. Linked list palto (naya head do).

- \`reverseLinked({ value: 1, next: { value: 2, next: { value: 3, next: null } } })\` → \`{ value: 3, next: { value: 2, next: { value: 1, next: null } } }\`
- \`reverseLinked(null)\` → \`null\`` }, starter: `function reverseLinked(head) {
  
}`, solution: `function reverseLinked(head) {
  let back = null;
  while (head) [head.next, back, head] = [back, head, head.next];
  return back;
}`, test: 'return jsx({"f":"reverseLinked","args":["{ value: 1, next: { value: 2, next: { value: 3, next: null } } }","null"]},[["{ value: 3, next: { value: 2, next: { value: 1, next: null } } }","{ next: { next: { next: null, value: 1 }, value: 2 }, value: 3 }"],"null"]);' } },
    { exercise: { task: { en: `Write the function \`linkedMiddle\`. The value in the middle of a linked list (with two middles the second one), with one pass: a slow and a fast pointer.

- \`linkedMiddle({ value: 1, next: { value: 2, next: { value: 3, next: null } } })\` → \`2\`
- \`linkedMiddle({ value: 7, next: { value: 9, next: null } })\` → \`9\``, hi: `Function \`linkedMiddle\` likho. Linked list ke beech ki value (do ho toh doosri), ek pass: slow aur fast pointer.

- \`linkedMiddle({ value: 1, next: { value: 2, next: { value: 3, next: null } } })\` → \`2\`
- \`linkedMiddle({ value: 7, next: { value: 9, next: null } })\` → \`9\`` }, starter: `function linkedMiddle(head) {
  
}`, solution: `function linkedMiddle(head) {
  let slow = head;
  let fast = head;
  while (fast?.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow.value;
}`, test: 'return jsx({"f":"linkedMiddle","args":["{ value: 1, next: { value: 2, next: { value: 3, next: null } } }","{ value: 7, next: { value: 9, next: null } }"]},["2","9"]);' } },
    { exercise: { task: { en: `Write the function \`hasCircle\`. \`next[i]\` tells where entry i leads (−1: end). Start at 0: do we ever run in a circle? Without a Set: slow and fast pointer.

- \`hasCircle([1, 2, 0])\` → \`true\`
- \`hasCircle([1, 2, -1])\` → \`false\``, hi: `Function \`hasCircle\` likho. \`next[i]\` batata hai entry i kahan jaati hai (−1: ant). 0 se: kya kabhi circle? Bina Set: slow aur fast pointer.

- \`hasCircle([1, 2, 0])\` → \`true\`
- \`hasCircle([1, 2, -1])\` → \`false\`` }, starter: `function hasCircle(next) {
  
}`, solution: `function hasCircle(next) {
  let slow = 0;
  let fast = 0;
  for (;;) {
    fast = next[fast];
    if (fast === -1) return false;
    fast = next[fast];
    if (fast === -1) return false;
    slow = next[slow];
    if (slow === fast) return true;
  }
}`, test: 'return jsx({"f":"hasCircle","args":["[1, 2, 0]","[1, 2, -1]","[-1]","[1, 1]"]},["true","false","false","true"]);' } },
    { exercise: { task: { en: `Write the function \`topK\`. The \`k\` most frequent entries, most frequent first; with equal numbers the one that came first.

- \`topK([1, 1, 2, 3, 3, 3], 2)\` → \`[3, 1]\`
- \`topK(['a', 'b'], 1)\` → \`["a"]\``, hi: `Function \`topK\` likho. \`k\` sabse zyada aane wali entries, zyada wali pehle; barabar ho toh jo pehle aayi.

- \`topK([1, 1, 2, 3, 3, 3], 2)\` → \`[3, 1]\`
- \`topK(['a', 'b'], 1)\` → \`["a"]\`` }, starter: `function topK(list, k) {
  
}`, solution: `function topK(list, k) {
  const m = new Map();
  for (const x of list) m.set(x, (m.get(x) ?? 0) + 1);
  return [...m]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([x]) => x);
}`, test: `return jsx({"f":"topK","args":["[1, 1, 2, 3, 3, 3], 2","['a', 'b'], 1"]},["[3, 1]","[\\"a\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`runningMedian\`. Numbers come one after the other: give the median after each. (A sorted list with binary insertion is enough.)

- \`runningMedian([5, 2, 8, 1])\` → \`[5, 3.5, 5, 3.5]\`
- \`runningMedian([3])\` → \`[3]\``, hi: `Function \`runningMedian\` likho. Numbers ek ke baad ek: har baar median. (Binary insertion wali sorted list kaafi.)

- \`runningMedian([5, 2, 8, 1])\` → \`[5, 3.5, 5, 3.5]\`
- \`runningMedian([3])\` → \`[3]\`` }, starter: `function runningMedian(stream) {
  
}`, solution: `function runningMedian(stream) {
  const s = [];
  return stream.map((x) => {
    let a = 0;
    let b = s.length;
    while (a < b) {
      const m = (a + b) >> 1;
      if (s[m] < x) a = m + 1;
      else b = m;
    }
    s.splice(a, 0, x);
    const h = s.length >> 1;
    return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
  });
}`, test: 'return jsx({"f":"runningMedian","args":["[5, 2, 8, 1]","[3]"]},["[5, 3.5, 5, 3.5]","[3]"]);' } },
  ],
};
