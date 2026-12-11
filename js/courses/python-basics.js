// Python › Getting started, rebuilt in the detailed format. Lessons not yet rebuilt keep their old version.
import print from './python/basics/l1-print.js';
import variables from './python/basics/l2-variables.js';
import dataTypes from './python/basics/l3-data-types.js';
import input from './python/basics/l4-input.js';
import operators from './python/basics/l5-operators.js';
import numbersMath from './python/basics/l6-numbers-math.js';

const rebuilt = [print, variables, dataTypes, input, operators, numbersMath];
const ORDER = ['first-program', 'variables', 'data-types', 'input', 'operators', 'numbers-math'];

/** Swap the old Getting started lessons for detailed ones (same ids keep learners' progress). */
export function upgradeGettingStarted(section) {
  const pick = (id) => rebuilt.find((l) => l.id === id) || section.lessons.find((l) => l.id === id);
  const ordered = ORDER.map(pick).filter(Boolean);
  const rest = section.lessons.filter((l) => !ORDER.includes(l.id));
  section.lessons = [...ordered, ...rest];
  return section;
}
