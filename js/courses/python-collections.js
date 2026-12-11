// Python › Tuples, sets and dictionaries: every method, counting/grouping patterns, nested data, practice.
import tuples from './python/collections/l1-tuples.js';
import sets from './python/collections/l2-sets.js';
import dictBasics from './python/collections/l3-dict-basics.js';
import dictMethods from './python/collections/l4-dict-methods.js';
import counting from './python/collections/l5-counting.js';
import nestedJson from './python/collections/l6-nested-json.js';

export const pyCollections = {
  title: { en: 'Tuples, sets and dictionaries', hi: 'Tuples, sets aur dictionaries' },
  lessons: [tuples, sets, dictBasics, dictMethods, counting, nestedJson],
  // Old short lessons that the new ones replace completely.
  replaces: ['tuples-sets'],
};
