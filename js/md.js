// A tiny Markdown subset for lesson text: paragraphs, ### headings, lists, > notes, **bold**, *italic*, `code`,
// [links](url) and simple | tables |. Input is escaped first, so lesson text can never inject HTML.
import { esc } from './ui.js';

function inline(s) {
  // Code comes out first, so that a * or [ inside `code` is never read as formatting.
  const code = [];
  return esc(s)
    .replace(/`([^`]+)`/g, (m, x) => `\u0001${code.push(x) - 1}\u0001`)
    .replace(/\*\*((?:[^*]|\*(?!\*))+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[^)\s]*)\)/g, (m, text, url) =>
      `<a href="${url}"${url.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}>${text}</a>`)
    .replace(/\u0001(\d+)\u0001/g, (m, k) => `<code>${code[k]}</code>`);
}

export function md(src) {
  const lines = String(src).replace(/\r/g, '').trim().split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }
    let m;
    if (/^```/.test(line)) {
      const lang = line.slice(3).trim();
      const body = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i])) { body.push(lines[i]); i += 1; }
      i += 1;
      out.push(`<pre class="md-code" data-lang="${esc(lang)}"><code>${esc(body.join('\n'))}</code></pre>`);
    } else if ((m = line.match(/^(#{2,4})\s+(.*)/))) {
      const lvl = Math.min(m[1].length + 1, 4);
      out.push(`<h${lvl}>${inline(m[2])}</h${lvl}>`);
      i += 1;
    } else if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i += 1; }
      out.push(`<ul>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`);
    } else if (/^\s*\d+[.)]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+[.)]\s+/, '')); i += 1; }
      out.push(`<ol>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</ol>`);
    } else if (/^>\s?/.test(line)) {
      const body = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { body.push(lines[i].replace(/^>\s?/, '')); i += 1; }
      out.push(`<blockquote>${inline(body.join(' '))}</blockquote>`);
    } else if (/^\|.*\|\s*$/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) { rows.push(lines[i]); i += 1; }
      // \| inside a cell is a literal pipe, not a column break.
      const cells = (r) => r.trim().slice(1, -1).replace(/\\\|/g, '\u0000').split('|').map((c) => c.trim().replace(/\u0000/g, '|'));
      const head = cells(rows[0]);
      const body = rows.slice(rows[1] && /^\|[\s:-]+\|/.test(rows[1]) ? 2 : 1).map(cells);
      out.push(`<div class="md-table"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${
        body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else {
      // The first line is always taken: a line like "|x| is a size" is no table and must not stop us.
      const para = [line];
      i += 1;
      while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|\s*[-*]\s+|\s*\d+[.)]\s+|>|\||```)/.test(lines[i])) { para.push(lines[i]); i += 1; }
      out.push(`<p>${inline(para.join(' '))}</p>`);
    }
  }
  return out.join('\n');
}
