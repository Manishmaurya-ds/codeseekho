/** All lessons (objects with an id and blocks) that a lesson file exports: one lesson, a section or a list of sections. */
export function lessonsIn(module) {
  const out = [];
  const look = (x) => {
    if (Array.isArray(x)) x.forEach(look);
    else if (x && typeof x === 'object') {
      if (x.id && Array.isArray(x.blocks)) out.push(x);
      else if (Array.isArray(x.lessons)) x.lessons.forEach(look);
      else if (Array.isArray(x.sections)) x.sections.forEach(look);
    }
  };
  Object.values(module).forEach(look);
  return out;
}
