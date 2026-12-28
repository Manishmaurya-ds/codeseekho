export default {
  id: 'js-ms-promise',
  title: { en: 'A promise from scratch', hi: 'Promise zero se' },
  blocks: [
    { en: 'Whoever has built a promise once is never afraid of asynchronous code again. A promise is a box with three states: `pending`, `fulfilled`, `rejected`. It changes only **once**, and it tells everybody who asked with `then`.', hi: 'Jisne ek baar promise khud banaya, use async code se dar nahi lagta. Promise teen states wala dibba: `pending`, `fulfilled`, `rejected`. Sirf **ek baar** badalta hai, aur `then` se poochhne walon ko batata hai.' },
    { exercise: { task: { en: '**Step 1.** `constructor(work)` calls `work(resolve, reject)` at once. `settle(state, value)` changes the state and the value, but only out of `pending`, and then calls all functions in `waiting`. If `work` throws an error, the vow is rejected with it.', hi: '**Step 1.** `constructor(work)` turant `work(resolve, reject)` bulaye. `settle(state, value)` state aur value badle, par sirf `pending` se, phir `waiting` ke saare functions bulaye. `work` error throw kare toh vow usi se rejected.' }, starter: `class Vow {
  state = 'pending';
  value = undefined;
  waiting = [];

  // Step 1: write here
}`, solution: `class Vow {
  state = 'pending';
  value = undefined;
  waiting = [];

  constructor(work) {
    const reject = (reason) => this.settle('rejected', reason);
    try {
      work((value) => this.settle('fulfilled', value), reject);
    } catch (error) {
      reject(error);
    }
  }

  settle(state, value) {
    if (this.state !== 'pending') return;
    this.state = state;
    this.value = value;
    for (const f of this.waiting) f();
    this.waiting = [];
  }
}`, test: `return jsx({"do":[["x","(() => { const a = new Vow((ok, no) => { ok(1); ok(2); no(3); }); const b = new Vow(() => { throw 'oops'; }); const c = new Vow(() => {}); return [a.state, a.value, b.state, b.value, c.state]; })()"]]},["[\\"fulfilled\\", 1, \\"rejected\\", \\"oops\\", \\"pending\\"]"]);` } },
    { exercise: { task: { en: '**Step 2.** `then(good, bad)` gives a **new** vow. When this one is settled, the fitting function runs (always later, with `queueMicrotask`), and its result fulfils the new vow; an error in it rejects the new one. Without a fitting function value or reason are passed on.', hi: '**Step 2.** `then(good, bad)` **naya** vow de. Ye settle ho toh sahi function chale (hamesha baad mein, `queueMicrotask` se), result naye vow ko fulfil kare; error naye ko reject. Function na ho toh value ya reason aage jaaye.' }, starter: `class Vow {
  state = 'pending';
  value = undefined;
  waiting = [];

  constructor(work) {
    const reject = (reason) => this.settle('rejected', reason);
    try {
      work((value) => this.settle('fulfilled', value), reject);
    } catch (error) {
      reject(error);
    }
  }

  settle(state, value) {
    if (this.state !== 'pending') return;
    this.state = state;
    this.value = value;
    for (const f of this.waiting) f();
    this.waiting = [];
  }

  // Step 2: write here
}`, solution: `class Vow {
  state = 'pending';
  value = undefined;
  waiting = [];

  constructor(work) {
    const reject = (reason) => this.settle('rejected', reason);
    try {
      work((value) => this.settle('fulfilled', value), reject);
    } catch (error) {
      reject(error);
    }
  }

  settle(state, value) {
    if (this.state !== 'pending') return;
    this.state = state;
    this.value = value;
    for (const f of this.waiting) f();
    this.waiting = [];
  }

  then(good, bad) {
    return new Vow((resolve, reject) => {
      const run = () =>
        queueMicrotask(() => {
          const f = this.state === 'fulfilled' ? good : bad;
          if (!f)
            return this.state === 'fulfilled'
              ? resolve(this.value)
              : reject(this.value);
          try {
            this.constructor.chain
              ? this.constructor.chain(f(this.value), resolve, reject)
              : resolve(f(this.value));
          } catch (error) {
            reject(error);
          }
        });
      if (this.state === 'pending') this.waiting.push(run);
      else run();
    });
  }
}`, test: `return jsx({"do":[["x","(async () => { const log = []; const v = new Vow((ok) => setTimeout(() => ok(5), 10)); v.then((x) => x * 2).then((x) => log.push(x)); const w = new Vow((ok) => ok(1)); w.then(() => log.push('later')); log.push('now'); new Vow((_, no) => no('bad')).then(() => log.push('never')).then(null, (e) => { log.push(e); return 'fine'; }).then((x) => log.push(x)); new Vow((ok) => ok(1)).then(() => { throw 'broken'; }).then(null, (e) => log.push(e)); await new Promise((r) => setTimeout(r, 40)); return log; })()"]]},["[\\"now\\", \\"later\\", \\"bad\\", \\"broken\\", \\"fine\\", 10]"]);` } },
    { exercise: { task: { en: '**Step 3.** `static chain(result, resolve, reject)`: if the result is itself a vow (or anything with a `then`), wait for it; otherwise `resolve(result)`. `then` uses it as soon as it exists. Also `catch(bad)` and `finally(f)` (runs `f` without a value, then passes the old value or reason on).', hi: '**Step 3.** `static chain(result, resolve, reject)`: result khud vow ho (ya `then` wala kuch bhi) toh uska intezaar; warna `resolve(result)`. `then` ise use karta hai jaise hi ho. Aur `catch(bad)`, `finally(f)` (`f` bina value chale, phir purani value ya reason aage).' }, starter: `class Vow {
  state = 'pending';
  value = undefined;
  waiting = [];

  constructor(work) {
    const reject = (reason) => this.settle('rejected', reason);
    try {
      work((value) => this.settle('fulfilled', value), reject);
    } catch (error) {
      reject(error);
    }
  }

  settle(state, value) {
    if (this.state !== 'pending') return;
    this.state = state;
    this.value = value;
    for (const f of this.waiting) f();
    this.waiting = [];
  }

  then(good, bad) {
    return new Vow((resolve, reject) => {
      const run = () =>
        queueMicrotask(() => {
          const f = this.state === 'fulfilled' ? good : bad;
          if (!f)
            return this.state === 'fulfilled'
              ? resolve(this.value)
              : reject(this.value);
          try {
            this.constructor.chain
              ? this.constructor.chain(f(this.value), resolve, reject)
              : resolve(f(this.value));
          } catch (error) {
            reject(error);
          }
        });
      if (this.state === 'pending') this.waiting.push(run);
      else run();
    });
  }

  // Step 3: write here
}`, solution: `class Vow {
  state = 'pending';
  value = undefined;
  waiting = [];

  constructor(work) {
    const reject = (reason) => this.settle('rejected', reason);
    try {
      work((value) => this.settle('fulfilled', value), reject);
    } catch (error) {
      reject(error);
    }
  }

  settle(state, value) {
    if (this.state !== 'pending') return;
    this.state = state;
    this.value = value;
    for (const f of this.waiting) f();
    this.waiting = [];
  }

  then(good, bad) {
    return new Vow((resolve, reject) => {
      const run = () =>
        queueMicrotask(() => {
          const f = this.state === 'fulfilled' ? good : bad;
          if (!f)
            return this.state === 'fulfilled'
              ? resolve(this.value)
              : reject(this.value);
          try {
            this.constructor.chain
              ? this.constructor.chain(f(this.value), resolve, reject)
              : resolve(f(this.value));
          } catch (error) {
            reject(error);
          }
        });
      if (this.state === 'pending') this.waiting.push(run);
      else run();
    });
  }

  static chain(result, resolve, reject) {
    if (typeof result?.then === 'function') result.then(resolve, reject);
    else resolve(result);
  }

  catch(bad) {
    return this.then(null, bad);
  }

  finally(f) {
    return this.then(
      (value) => {
        f();
        return value;
      },
      (reason) => {
        f();
        throw reason;
      },
    );
  }
}`, test: `return jsx({"do":[["x","(async () => { const log = []; const wait = (ms, x) => new Vow((ok) => setTimeout(() => ok(x), ms)); wait(5, 1).then((x) => wait(5, x + 1)).then((x) => log.push(x)); new Vow((_, no) => no('e')).finally(() => log.push('clean')).catch((e) => log.push(e)); wait(1, 'v').finally(() => 99).then((x) => log.push(x)); log.push(await wait(1, 'await works')); await new Promise((r) => setTimeout(r, 40)); return log; })()"]]},["[\\"clean\\", \\"e\\", \\"v\\", \\"await works\\", 2]"]);` } },
    { exercise: { task: { en: '**Step 4.** `static all(list)`: a vow with all values in the order of the list (also plain values); one rejection rejects at once; an empty list gives `[]`. `static race(list)`: the first settled one decides.', hi: '**Step 4.** `static all(list)`: saari values list ke order mein (seedhi values bhi); ek reject turant reject; khaali list `[]`. `static race(list)`: pehla settle decide kare.' }, starter: `class Vow {
  state = 'pending';
  value = undefined;
  waiting = [];

  constructor(work) {
    const reject = (reason) => this.settle('rejected', reason);
    try {
      work((value) => this.settle('fulfilled', value), reject);
    } catch (error) {
      reject(error);
    }
  }

  settle(state, value) {
    if (this.state !== 'pending') return;
    this.state = state;
    this.value = value;
    for (const f of this.waiting) f();
    this.waiting = [];
  }

  then(good, bad) {
    return new Vow((resolve, reject) => {
      const run = () =>
        queueMicrotask(() => {
          const f = this.state === 'fulfilled' ? good : bad;
          if (!f)
            return this.state === 'fulfilled'
              ? resolve(this.value)
              : reject(this.value);
          try {
            this.constructor.chain
              ? this.constructor.chain(f(this.value), resolve, reject)
              : resolve(f(this.value));
          } catch (error) {
            reject(error);
          }
        });
      if (this.state === 'pending') this.waiting.push(run);
      else run();
    });
  }

  static chain(result, resolve, reject) {
    if (typeof result?.then === 'function') result.then(resolve, reject);
    else resolve(result);
  }

  catch(bad) {
    return this.then(null, bad);
  }

  finally(f) {
    return this.then(
      (value) => {
        f();
        return value;
      },
      (reason) => {
        f();
        throw reason;
      },
    );
  }

  // Step 4: write here
}`, solution: `class Vow {
  state = 'pending';
  value = undefined;
  waiting = [];

  constructor(work) {
    const reject = (reason) => this.settle('rejected', reason);
    try {
      work((value) => this.settle('fulfilled', value), reject);
    } catch (error) {
      reject(error);
    }
  }

  settle(state, value) {
    if (this.state !== 'pending') return;
    this.state = state;
    this.value = value;
    for (const f of this.waiting) f();
    this.waiting = [];
  }

  then(good, bad) {
    return new Vow((resolve, reject) => {
      const run = () =>
        queueMicrotask(() => {
          const f = this.state === 'fulfilled' ? good : bad;
          if (!f)
            return this.state === 'fulfilled'
              ? resolve(this.value)
              : reject(this.value);
          try {
            this.constructor.chain
              ? this.constructor.chain(f(this.value), resolve, reject)
              : resolve(f(this.value));
          } catch (error) {
            reject(error);
          }
        });
      if (this.state === 'pending') this.waiting.push(run);
      else run();
    });
  }

  static chain(result, resolve, reject) {
    if (typeof result?.then === 'function') result.then(resolve, reject);
    else resolve(result);
  }

  catch(bad) {
    return this.then(null, bad);
  }

  finally(f) {
    return this.then(
      (value) => {
        f();
        return value;
      },
      (reason) => {
        f();
        throw reason;
      },
    );
  }

  static all(list) {
    return new Vow((resolve, reject) => {
      const out = [];
      let left = list.length;
      if (!left) resolve(out);
      list.forEach((x, i) => {
        Vow.chain(
          x,
          (value) => {
            out[i] = value;
            left--;
            if (!left) resolve(out);
          },
          reject,
        );
      });
    });
  }

  static race(list) {
    return new Vow((resolve, reject) => {
      for (const x of list) Vow.chain(x, resolve, reject);
    });
  }
}`, test: `return jsx({"do":[["x","(async () => { const wait = (ms, x) => new Vow((ok) => setTimeout(() => ok(x), ms)); const fail = (ms, x) => new Vow((_, no) => setTimeout(() => no(x), ms)); return [await Vow.all([wait(20, 'a'), 'b', wait(5, 'c')]), await Vow.all([]), await Vow.all([wait(20, 1), fail(5, 'bad')]).then(null, (e) => e), await Vow.race([wait(20, 'slow'), wait(5, 'fast')]), await Vow.race([wait(20, 1), fail(5, 'no')]).catch((e) => e)]; })()"]]},["[[\\"a\\", \\"b\\", \\"c\\"], [], \\"bad\\", \\"fast\\", \\"no\\"]"]);` } },
  ],
};
