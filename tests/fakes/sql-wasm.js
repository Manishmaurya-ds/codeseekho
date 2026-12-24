// Stand-in for sql.js in browser tests: runs SQL with real SQLite on the test server.
window.initSqlJs = async () => ({
  Database: class {
    constructor() { this.pre = []; this.changed = 0; }
    run(sql) { this.pre.push(sql); }
    exec(sql) {
      const x = new XMLHttpRequest();
      x.open('POST', '/__sql', false);
      x.send(JSON.stringify({ pre: this.pre, sql }));
      const r = JSON.parse(x.responseText);
      if (r.error) throw new Error(r.error);
      this.changed = r.changed;
      return r.results;
    }
    create_function() {}                       // the test server has no extra functions
    create_aggregate() {}
    /** One statement object per result, like sql.js: getColumnNames, step, get, free. */
    iterateStatements(sql) {
      return this.exec(sql).map((r) => {
        let i = -1;
        return { getColumnNames: () => r.columns, step: () => { i += 1; return i < r.values.length; }, get: () => r.values[i], free() {} };
      });
    }
    getRowsModified() { return this.changed; }
    close() {}
  },
});
