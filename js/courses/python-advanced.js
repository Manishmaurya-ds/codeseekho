// Python › Advanced Python: iterators and generators, decorators, context managers, type hints, testing.
import iterGen from './python/advanced/l1-iterators-generators.js';
import decorators from './python/advanced/l2-decorators.js';
import contextManagers from './python/advanced/l3-context-managers.js';
import typeHints from './python/advanced/l4-type-hints.js';
import testing from './python/advanced/l5-testing-debugging.js';
import performance from './python/advanced/l6-performance.js';
import pitfalls from './python/advanced/l7-pitfalls.js';
import introspection from './python/advanced/l8-introspection.js';

export const pyAdvanced = {
  title: { en: 'Advanced Python: generators, decorators and more', hi: 'Advanced Python: generators, decorators aur bahut kuch' },
  // Older short lessons that these detailed lessons replace (removed wherever they appear).
  replaces: ['generators', 'decorators', 'context-managers', 'type-hints-exceptions', 'testing', 'debugging-logging'],
  lessons: [iterGen, decorators, contextManagers, typeHints, testing, performance, pitfalls, introspection],
};
