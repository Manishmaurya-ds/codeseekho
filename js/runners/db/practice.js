// The database of the first SQL lessons, for PostgreSQL with real dates.
import { SEED, TABLES } from '../sql-seed.js';

export default {
  about: { en: 'The practice database of the first SQL lessons: students, shop, company.', hi: 'Pehle SQL lessons ka practice database: students, shop, company.' },
  tables: TABLES,
  seed: SEED,
  pg: SEED.replace(/\b(\w+_on|\w+_date) TEXT/g, '$1 DATE'),
};
