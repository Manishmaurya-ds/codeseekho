// Python › Concurrency, the internet and packaging: threads/processes, asyncio, web and APIs, packages and
// virtual environments, GUIs and games. Detailed lessons that replace the older short ecosystem lessons.
import concurrency from './python/ecosystem/l1-concurrency.js';
import asyncioLesson from './python/ecosystem/l2-asyncio.js';
import web from './python/ecosystem/l3-web.js';
import packages from './python/ecosystem/l4-packages.js';
import guiGames from './python/ecosystem/l5-gui-games.js';
import libraries from './python/ecosystem/l6-libraries.js';

export const pyEcosystemNew = {
  title: { en: 'Concurrency, the internet and packaging', hi: 'Concurrency, internet aur packaging' },
  lessons: [concurrency, asyncioLesson, web, packages, guiGames, libraries],
};
