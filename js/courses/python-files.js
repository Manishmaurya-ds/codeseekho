// Python › Files: reading/writing text, CSV and JSON files, paths with pathlib and os.
import readWrite from './python/files/l1-read-write.js';
import csvJson from './python/files/l2-csv-json-paths.js';
import binaryArchives from './python/files/l3-binary-archives.js';
import sqlitePy from './python/files/l4-sqlite.js';
import formatsText from './python/files/l5-formats-text.js';

export const pyFiles = {
  title: { en: 'Files', hi: 'Files' },
  lessons: [readWrite, csvJson, binaryArchives, sqlitePy, formatsText],
};
