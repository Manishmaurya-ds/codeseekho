export default {
  id: 'js-al-sort',
  title: { en: 'Sorting algorithms by hand', hi: 'Sorting algorithms haath se' },
  blocks: [
    { en: `In daily work you use \`sort\` (it is O(n log n) and stable). But whoever has built the famous ones understands loops, recursion and cost for ever:

- **Bubble**, **selection**, **insertion**: simple, O(n²). Insertion is very good for nearly sorted lists.
- **Merge**: split, sort the halves, zip them together. O(n log n), always.
- **Quick**: choose a pivot, smaller ones left, bigger ones right. Fast in practice.
- **Counting / radix**: no comparing at all, for whole numbers in a small range: O(n)

In the exercises \`sort\` and \`toSorted\` are forbidden.`, hi: `Roz \`sort\` use karte ho (O(n log n), stable). Par mashhoor wale khud banane wala loops, recursion aur cost hamesha samajhta hai:

- **Bubble**, **selection**, **insertion**: simple, O(n²). Lagbhag sorted list par insertion bahut achha.
- **Merge**: baanto, aadhe sort, jodo. O(n log n), hamesha.
- **Quick**: pivot chuno, chhote baayein, bade daayein. Practice mein tez.
- **Counting / radix**: koi comparison nahi, chhoti range ke poore numbers: O(n)

Exercises mein \`sort\` aur \`toSorted\` mana.` },
    { title: { en: 'Watch bubble sort work', hi: 'Bubble sort ko kaam karte dekho' }, code: `const list = [5, 2, 4, 1];
for (let end = list.length - 1; end > 0; end--) {
  for (let i = 0; i < end; i++) {
    if (list[i] > list[i + 1]) [list[i], list[i + 1]] = [list[i + 1], list[i]];
  }
  console.log(list.join(' '));
}` },
    { exercise: { task: { en: `Write the function \`cocktailSort\`. Bubble sort in both directions: once to the right, once back to the left, until nothing changes. Sort the list itself.

- \`cocktailSort([5, 1, 4, 2])\` ⟶ \`[1, 2, 4, 5]\`
- \`cocktailSort([1, 2, 3])\` ⟶ \`[1, 2, 3]\``, hi: `Function \`cocktailSort\` likho. Bubble sort dono taraf: ek baar daayein, ek baar wapas baayein, jab tak kuch na badle. Isi list ko sort karo.

- \`cocktailSort([5, 1, 4, 2])\` ⟶ \`[1, 2, 4, 5]\`
- \`cocktailSort([1, 2, 3])\` ⟶ \`[1, 2, 3]\`` }, starter: `function cocktailSort(list) {
  
}`, solution: `function cocktailSort(list) {
  let a = 0;
  let b = list.length - 1;
  let changed = true;
  while (changed && a < b) {
    changed = false;
    for (let i = a; i < b; i++)
      if (list[i] > list[i + 1]) {
        [list[i], list[i + 1]] = [list[i + 1], list[i]];
        changed = true;
      }
    b--;
    for (let i = b; i > a; i--)
      if (list[i - 1] > list[i]) {
        [list[i - 1], list[i]] = [list[i], list[i - 1]];
        changed = true;
      }
    a++;
  }
}`, test: 'return jsx({"f":"cocktailSort","args":["[5, 1, 4, 2]","[1, 2, 3]","[2, 3, 4, 1]"],"mut":0,"src":[["!/sort\\\\(/","Do it without sort","Bina sort ke karo"]]},["[1, 2, 4, 5]","[1, 2, 3]","[1, 2, 3, 4]"]);' } },
    { exercise: { task: { en: `Write the function \`selectionSort\`. Selection sort: put the smallest of the rest at the next place.

- \`selectionSort([3, 1, 2])\` ⟶ \`[1, 2, 3]\`
- \`selectionSort([9, 8, 7, 1])\` ⟶ \`[1, 7, 8, 9]\``, hi: `Function \`selectionSort\` likho. Selection sort: bache hue ka sabse chhota agli jagah.

- \`selectionSort([3, 1, 2])\` ⟶ \`[1, 2, 3]\`
- \`selectionSort([9, 8, 7, 1])\` ⟶ \`[1, 7, 8, 9]\`` }, starter: `function selectionSort(list) {
  
}`, solution: `function selectionSort(list) {
  for (let i = 0; i < list.length; i++) {
    let min = i;
    for (let j = i + 1; j < list.length; j++)
      if (list[j] < list[min]) min = j;
    [list[i], list[min]] = [list[min], list[i]];
  }
}`, test: 'return jsx({"f":"selectionSort","args":["[3, 1, 2]","[9, 8, 7, 1]"],"mut":0,"src":[["!/\\\\.sort|toSorted/","Do it without sort","Bina sort ke karo"]]},["[1, 2, 3]","[1, 7, 8, 9]"]);' } },
    { exercise: { task: { en: `Write the function \`insertionSort\`. Insertion sort: push each entry to the left as long as the neighbour is bigger.

- \`insertionSort([3, 1, 2])\` ⟶ \`[1, 2, 3]\`
- \`insertionSort([2, 1])\` ⟶ \`[1, 2]\``, hi: `Function \`insertionSort\` likho. Insertion sort: har entry ko baayein khiskao jab tak padosi bada ho.

- \`insertionSort([3, 1, 2])\` ⟶ \`[1, 2, 3]\`
- \`insertionSort([2, 1])\` ⟶ \`[1, 2]\`` }, starter: `function insertionSort(list) {
  
}`, solution: `function insertionSort(list) {
  for (let i = 1; i < list.length; i++) {
    const x = list[i];
    let j = i;
    while (j > 0 && list[j - 1] > x) {
      list[j] = list[j - 1];
      j--;
    }
    list[j] = x;
  }
}`, test: 'return jsx({"f":"insertionSort","args":["[3, 1, 2]","[2, 1]","[1, 1, 0]"],"mut":0,"src":[["!/\\\\.sort|toSorted/","Do it without sort","Bina sort ke karo"]]},["[1, 2, 3]","[1, 2]","[0, 1, 1]"]);' } },
    { exercise: { task: { en: `Write the function \`mergeMany\`. Several sorted lists become one sorted list: always take the smallest of all the first entries.

- \`mergeMany([[1, 4, 9], [2, 3], [0]])\` → \`[0, 1, 2, 3, 4, 9]\`
- \`mergeMany([[], [1]])\` → \`[1]\``, hi: `Function \`mergeMany\` likho. Kai sorted lists ek sorted list: hamesha saari pehli entries mein sabse chhoti lo.

- \`mergeMany([[1, 4, 9], [2, 3], [0]])\` → \`[0, 1, 2, 3, 4, 9]\`
- \`mergeMany([[], [1]])\` → \`[1]\`` }, starter: `function mergeMany(lists) {
  
}`, solution: `function mergeMany(lists) {
  const at = lists.map(() => 0);
  const out = [];
  for (;;) {
    let best = -1;
    lists.forEach((l, i) => {
      if (
        at[i] < l.length &&
        (best < 0 || l[at[i]] < lists[best][at[best]])
      )
        best = i;
    });
    if (best < 0) return out;
    out.push(lists[best][at[best]++]);
  }
}`, test: 'return jsx({"f":"mergeMany","args":["[[1, 4, 9], [2, 3], [0]]","[[], [1]]","[]"],"src":[["!/\\\\.sort|toSorted/","Do it without sort","Bina sort ke karo"]]},["[0, 1, 2, 3, 4, 9]","[1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`mergeSort\`. The whole merge sort (recursive), as a new list.

- \`mergeSort([5, 2, 9, 1, 5])\` → \`[1, 2, 5, 5, 9]\`
- \`mergeSort([])\` → \`[]\``, hi: `Function \`mergeSort\` likho. Poora merge sort (recursive), nayi list.

- \`mergeSort([5, 2, 9, 1, 5])\` → \`[1, 2, 5, 5, 9]\`
- \`mergeSort([])\` → \`[]\`` }, starter: `function mergeSort(list) {
  
}`, solution: `function mergeSort(list) {
  if (list.length < 2) return [...list];
  const m = list.length >> 1;
  const a = mergeSort(list.slice(0, m));
  const b = mergeSort(list.slice(m));
  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length)
    out.push(
      j >= b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++],
    );
  return out;
}`, test: 'return jsx({"f":"mergeSort","args":["[5, 2, 9, 1, 5]","[]","[2, 1]"],"src":[["!/\\\\.sort|toSorted/","Do it without sort","Bina sort ke karo"]]},["[1, 2, 5, 5, 9]","[]","[1, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`quickSort\`. Quick sort as a new list: pivot, smaller, equal, bigger.

- \`quickSort([3, 6, 1, 3, 2])\` → \`[1, 2, 3, 3, 6]\`
- \`quickSort([1])\` → \`[1]\``, hi: `Function \`quickSort\` likho. Quick sort nayi list mein: pivot, chhote, barabar, bade.

- \`quickSort([3, 6, 1, 3, 2])\` → \`[1, 2, 3, 3, 6]\`
- \`quickSort([1])\` → \`[1]\`` }, starter: `function quickSort(list) {
  
}`, solution: `function quickSort(list) {
  if (list.length < 2) return [...list];
  const p = list[list.length >> 1];
  return [
    ...quickSort(list.filter((x) => x < p)),
    ...list.filter((x) => x === p),
    ...quickSort(list.filter((x) => x > p)),
  ];
}`, test: 'return jsx({"f":"quickSort","args":["[3, 6, 1, 3, 2]","[1]","[2, 2, 1]"],"src":[["!/\\\\.sort|toSorted/","Do it without sort","Bina sort ke karo"]]},["[1, 2, 3, 3, 6]","[1]","[1, 2, 2]"]);' } },
    { exercise: { task: { en: `Write the function \`countingSort\`. Whole numbers from 0 to \`max\`: count each one, then write them in order.

- \`countingSort([3, 0, 2, 3, 1], 3)\` → \`[0, 1, 2, 3, 3]\`
- \`countingSort([], 5)\` → \`[]\``, hi: `Function \`countingSort\` likho. 0 se \`max\` ke poore numbers: gino, phir order mein likho.

- \`countingSort([3, 0, 2, 3, 1], 3)\` → \`[0, 1, 2, 3, 3]\`
- \`countingSort([], 5)\` → \`[]\`` }, starter: `function countingSort(list, max) {
  
}`, solution: `function countingSort(list, max) {
  const n = Array(max + 1).fill(0);
  for (const x of list) n[x]++;
  return n.flatMap((c, x) => Array(c).fill(x));
}`, test: 'return jsx({"f":"countingSort","args":["[3, 0, 2, 3, 1], 3","[], 5"],"src":[["!/\\\\.sort|toSorted/","Do it without sort","Bina sort ke karo"]]},["[0, 1, 2, 3, 3]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`radixSort\`. Sort whole numbers ≥ 0 digit by digit from the right, with ten buckets each time.

- \`radixSort([170, 45, 75, 90, 2, 24, 802, 66])\` → \`[2, 24, 45, 66, 75, 90, 170, 802]\`
- \`radixSort([10, 1])\` → \`[1, 10]\``, hi: `Function \`radixSort\` likho. Poore numbers ≥ 0 daayein se digit by digit, har baar das buckets.

- \`radixSort([170, 45, 75, 90, 2, 24, 802, 66])\` → \`[2, 24, 45, 66, 75, 90, 170, 802]\`
- \`radixSort([10, 1])\` → \`[1, 10]\`` }, starter: `function radixSort(list) {
  
}`, solution: `function radixSort(list) {
  let out = [...list];
  const max = Math.max(0, ...list);
  for (let p = 1; p <= max; p *= 10) {
    const b = Array.from({ length: 10 }, () => []);
    for (const x of out) b[Math.floor(x / p) % 10].push(x);
    out = b.flat();
  }
  return out;
}`, test: 'return jsx({"f":"radixSort","args":["[170, 45, 75, 90, 2, 24, 802, 66]","[10, 1]","[]"],"src":[["!/\\\\.sort|toSorted/","Do it without sort","Bina sort ke karo"]]},["[2, 24, 45, 66, 75, 90, 170, 802]","[1, 10]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`dutchFlag\`. Only the values 0, 1 and 2: sort them in **one** pass with three pointers.

- \`dutchFlag([2, 0, 1, 2, 0])\` ⟶ \`[0, 0, 1, 2, 2]\`
- \`dutchFlag([1, 0])\` ⟶ \`[0, 1]\``, hi: `Function \`dutchFlag\` likho. Sirf 0, 1, 2: teen pointers se **ek** pass mein sort.

- \`dutchFlag([2, 0, 1, 2, 0])\` ⟶ \`[0, 0, 1, 2, 2]\`
- \`dutchFlag([1, 0])\` ⟶ \`[0, 1]\`` }, starter: `function dutchFlag(list) {
  
}`, solution: `function dutchFlag(list) {
  let low = 0;
  let i = 0;
  let high = list.length - 1;
  while (i <= high) {
    if (list[i] === 0) {
      [list[i], list[low]] = [list[low], list[i]];
      low++;
      i++;
    } else if (list[i] === 2) {
      [list[i], list[high]] = [list[high], list[i]];
      high--;
    } else i++;
  }
}`, test: 'return jsx({"f":"dutchFlag","args":["[2, 0, 1, 2, 0]","[1, 0]","[]"],"mut":0},["[0, 0, 1, 2, 2]","[0, 1]","[]"]);' } },
    { exercise: { task: { en: `Write the function \`kthSmallest\`. The k-th smallest number (k from 1) without sorting everything: quick select.

- \`kthSmallest([7, 2, 9, 4], 2)\` → \`4\`
- \`kthSmallest([5], 1)\` → \`5\``, hi: `Function \`kthSmallest\` likho. k-va sabse chhota number (k 1 se), poora sort kiye bina: quick select.

- \`kthSmallest([7, 2, 9, 4], 2)\` → \`4\`
- \`kthSmallest([5], 1)\` → \`5\`` }, starter: `function kthSmallest(list, k) {
  
}`, solution: `function kthSmallest(list, k) {
  const p = list[list.length >> 1];
  const a = list.filter((x) => x < p);
  const same = list.filter((x) => x === p).length;
  if (k <= a.length) return kthSmallest(a, k);
  if (k <= a.length + same) return p;
  return kthSmallest(
    list.filter((x) => x > p),
    k - a.length - same,
  );
}`, test: 'return jsx({"f":"kthSmallest","args":["[7, 2, 9, 4], 2","[5], 1","[3, 3, 1], 3"]},["4","5","3"]);' } },
    { exercise: { task: { en: `Write the function \`inversions\`. How many pairs stand in the wrong order (\`i < j\`, \`list[i] > list[j]\`)? With merge sort in O(n log n).

- \`inversions([2, 4, 1, 3])\` → \`3\`
- \`inversions([1, 2])\` → \`0\``, hi: `Function \`inversions\` likho. Kitne pairs galat order mein (\`i < j\`, \`list[i] > list[j]\`)? Merge sort se O(n log n).

- \`inversions([2, 4, 1, 3])\` → \`3\`
- \`inversions([1, 2])\` → \`0\`` }, starter: `function inversions(list) {
  
}`, solution: `function inversions(list) {
  const go = (l) => {
    if (l.length < 2) return [l, 0];
    const m = l.length >> 1;
    const [a, x] = go(l.slice(0, m));
    const [b, y] = go(l.slice(m));
    const out = [];
    let n = x + y;
    let i = 0;
    let j = 0;
    while (i < a.length || j < b.length) {
      if (j >= b.length || (i < a.length && a[i] <= b[j])) out.push(a[i++]);
      else {
        n += a.length - i;
        out.push(b[j++]);
      }
    }
    return [out, n];
  };
  return go(list)[1];
}`, test: 'return jsx({"f":"inversions","args":["[2, 4, 1, 3]","[1, 2]","[3, 2, 1]"]},["3","0","3"]);' } },
  ],
};
