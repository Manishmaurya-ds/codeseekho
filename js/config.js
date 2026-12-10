// Settings you may want to change. Everything else in the site is static files.
export const CONFIG = {
  // Python runs in the visitor's browser with Pyodide (https://pyodide.org).
  pyodideBase: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
  // SQL runs in the visitor's browser with sql.js (SQLite compiled to WebAssembly).
  sqljsBase: 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.12.0/',
  // Doubt chat: URL of the small chat server in server/ (it keeps the Gemini key secret).
  // Leave empty to show "Doubt chat is coming soon".
  chatApi: '',
  siteName: 'CodeSeekho',
  github: 'https://github.com/Manishmaurya-ds/codeseekho',
};
