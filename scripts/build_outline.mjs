// Writes js/courses/outline.js: names, sections and lesson titles of all courses, without the lesson text.
// The site loads only this small file at the start; a lesson is fetched when it is opened.
// Run it after every change of a course:   node scripts/build_outline.mjs        (add --check to compare only)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'js', 'courses');

// Lessons that live in a file of their own, or in a part with a few lessons, can be fetched alone.
const { lessonsIn } = await import('../js/courses/find.js');
const own = new Map();
const walk = async (dir) => {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, f.name);
    if (f.isDirectory()) await walk(full);
    else if (f.name.endsWith('.js') && dir !== root && !/^(index|kit|extra)\.js$/.test(f.name)) {
      for (const x of lessonsIn(await import(full))) own.set(x.id, (own.get(x.id) || []).concat({ file: `./${path.relative(root, full).replaceAll('\\', '/')}`, text: JSON.stringify(x.blocks) }));
    }
  }
};
await walk(root);
// Only now the whole courses: some of them add blocks to a lesson, and then its own file isn't enough.
const { COURSES } = await import('../js/courses/full.js');

// Other lessons come in a file with a whole section (js/courses/*.js). Each such file is tried alone, in a fresh process.
const entry = new Set([...COURSES.map((c) => `${c.id}.js`), 'full.js', 'index.js', 'outline.js']);
const finder = `import(process.argv[1]).then(async (m) => { const { lessonsIn } = await import(process.argv[2]);
  console.log(JSON.stringify(lessonsIn(m).map((l) => [l.id, JSON.stringify(l.blocks)]))); });`;
const lone = new Set(COURSES.flatMap((c) => c.lessons).filter((l) => !(own.get(l.id) || []).some((o) => o.text === JSON.stringify(l.blocks))).map((l) => l.id));
const group = new Map();
for (const f of fs.readdirSync(root).filter((x) => x.endsWith('.js') && !entry.has(x))) {
  const found = JSON.parse(execFileSync('node', ['-e', finder, path.join(root, f), path.join(root, 'find.js')], { maxBuffer: 1 << 28 }));
  for (const [id, text] of found) if (lone.has(id)) group.set(id, (group.get(id) || []).concat({ file: `./${f}`, text }));
}

const outline = COURSES.map((c) => {
  const { sections, lessons, ...rest } = c;
  return {
    ...rest,
    src: `./${c.id}.js`,
    sections: sections.map((s) => ({
      title: s.title,
      lessons: s.lessons.map((l) => {
        const hit = [...(own.get(l.id) || []), ...(group.get(l.id) || [])].find((o) => o.text === JSON.stringify(l.blocks));
        const examples = l.blocks.filter((b) => b.code !== undefined).length;
        const questions = l.blocks.reduce((n, b) => n + (b.exercise ? 1 : 0) + (b.quiz ? b.quiz.length : 0), 0);
        const known = new Set(['id', 'title', 'blocks', 'course', 'section', 'index', 'key']);
        const odd = Object.keys(l).filter((k) => !known.has(k));
        if (odd.length) throw new Error(`${l.key}: unknown fields ${odd}`);
        return {
          id: l.id, title: l.title,
          ...(l.blocks.some((b) => b.h) ? { n: [examples, questions] } : {}),
          ...(l.blocks.some((b) => b.exercise) ? { x: 1 } : {}),
          ...(hit ? { src: hit.file } : {}),
        };
      }),
    })),
  };
});
const text = `// Made by scripts/build_outline.mjs: don't edit by hand.\nexport default ${JSON.stringify(outline)};\n`;
const file = path.join(root, 'outline.js');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(file, 'utf8') !== text) { console.error('outline.js is out of date: run node scripts/build_outline.mjs'); process.exit(1); }
  console.log('outline.js is up to date');
} else {
  fs.writeFileSync(file, text);
  const all = outline.flatMap((c) => c.sections.flatMap((s) => s.lessons));
  console.log(`${all.length} lessons, ${all.filter((l) => l.src).length} with a file of their own, ${Math.round(text.length / 1024)} KB`);
}
