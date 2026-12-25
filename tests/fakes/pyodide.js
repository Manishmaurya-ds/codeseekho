// Stand-in for Pyodide in browser tests: runs the code with real CPython on the test server (synchronous XHR is allowed in workers).
self.loadPyodide = async () => {
  let out = () => {};
  return {
    FS: { writeFile() {} },
    setStdout(o) { out = (text) => o.write(new TextEncoder().encode(text)); },
    setStderr() {},
    async loadPackagesFromImports() {},
    async loadPackage() {},
    runPython(src) {
      if (src !== 'cs_runtime.run') return undefined;
      const fn = (code, stdin, test) => {
        const x = new XMLHttpRequest();
        x.open('POST', '/__py', false);
        x.send(JSON.stringify({ code, stdin, test }));
        const r = JSON.parse(x.responseText);
        if (r.stdout) out(r.stdout);
        return { toJs: () => r.result, destroy() {} };
      };
      fn.destroy = () => {};
      return fn;
    },
  };
};
