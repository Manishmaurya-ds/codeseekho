// Python › Classes and objects (OOP): classes, class/static methods and properties, inheritance, magic methods,
// dataclasses/enums/abstract classes, and class-design practice.
import classes from './python/oop/l1-classes.js';
import classTools from './python/oop/l2-class-attributes-methods.js';
import inheritance from './python/oop/l3-inheritance.js';
import magic from './python/oop/l4-magic-methods.js';
import dataEnumAbc from './python/oop/l5-dataclasses-enums-abc.js';
import oopPractice from './python/oop/l6-practice.js';
import internals from './python/oop/l7-internals.js';
import patterns from './python/oop/l8-design-patterns.js';

export const pyOopBasics = {
  title: { en: 'Classes and objects (OOP)', hi: 'Classes aur objects (OOP)' },
  // Older short lessons that these detailed lessons replace (removed wherever they appear).
  replaces: ['oop-inheritance', 'dunder-methods', 'enum-dataclasses', 'oop-advanced'],
  lessons: [classes, classTools, inheritance, magic, dataEnumAbc, oopPractice, internals, patterns],
};
