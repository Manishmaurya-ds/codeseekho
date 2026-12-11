// Python › Making decisions: comparisons, if, else, elif, nested conditions, and/or/not, truthiness and
// conditional expressions, written in the detailed format (explanations, many solved examples, quick checks
// and practice exercises).
import l1 from './python/conditions/l1-comparisons.js';
import l2 from './python/conditions/l2-if.js';
import l3 from './python/conditions/l3-if-else.js';
import l4 from './python/conditions/l4-elif.js';
import l5 from './python/conditions/l5-nested.js';
import l6 from './python/conditions/l6-logic.js';
import l7 from './python/conditions/l7-truthy.js';
import l8 from './python/conditions/l8-practice.js';
import l9 from './python/conditions/l9-match-walrus.js';
import more from './python/conditions/more-practice.js';

const lessons = [l1, l2, l3, l4, l5, l6, l7, l8, l9];
for (const l of lessons) {
  if (more[l.id]) l.blocks.push({ h: { en: 'More coding practice', hi: 'Aur coding practice' } }, ...more[l.id]);
}

export const pyConditions = {
  title: { en: 'Making decisions', hi: 'Faisle lena' },
  lessons,
};
