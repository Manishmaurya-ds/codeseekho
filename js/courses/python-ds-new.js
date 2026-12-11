// Python › Data science (detailed): NumPy, pandas, visualisation, statistics, machine learning and AI.
import numpyArrays from './python/ds/l1-numpy-arrays.js';
import numpyMaths from './python/ds/l2-numpy-maths.js';
import pandasFrames from './python/ds/l3-pandas-dataframes.js';
import pandasCleaning from './python/ds/l4-pandas-cleaning.js';
import pandasGrouping from './python/ds/l5-pandas-grouping.js';
import charts from './python/ds/l6-charts.js';
import statistics from './python/ds/l7-statistics.js';
import mlRegression from './python/ds/l8-ml-regression.js';
import mlClassification from './python/ds/l9-ml-classification.js';
import mlWorkflow from './python/ds/l10-ml-workflow.js';
import mlUnsupervised from './python/ds/l11-ml-unsupervised.js';
import neuralNets from './python/ds/l12-neural-networks.js';
import nlp from './python/ds/l13-nlp.js';
import roadmap from './python/ds/l0-roadmap.js';
import dsProject from './python/ds/l14-project.js';

export const pyNumpy = {
  title: { en: 'NumPy: fast arrays for data and AI', hi: 'NumPy: data aur AI ke liye tez arrays' },
  lessons: [numpyArrays, numpyMaths],
};

export const pyPandas = {
  title: { en: 'pandas: working with tables of data', hi: 'pandas: data ki tables ke saath kaam' },
  lessons: [pandasFrames, pandasCleaning, pandasGrouping],
};

export const pyCharts = {
  title: { en: 'Data visualisation and statistics', hi: 'Data visualisation aur statistics' },
  lessons: [charts, statistics],
};

export const pyML = {
  title: { en: 'Machine learning with scikit-learn', hi: 'scikit-learn se machine learning' },
  lessons: [mlRegression, mlClassification, mlWorkflow, mlUnsupervised],
};

export const pyDsMap = {
  title: { en: 'Data science: the map', hi: 'Data science: naqsha' },
  lessons: [roadmap],
};

export const pyAI = {
  title: { en: 'AI: neural networks and language', hi: 'AI: neural networks aur bhasha' },
  lessons: [neuralNets, nlp, dsProject],
};

// Older short data-science lessons that the detailed lessons replace.
export const dsReplaces = ['numpy-deep', 'pandas', 'pandas-clean', 'pandas-analysis', 'matplotlib', 'visualization', 'statistics-scipy', 'ml-basics-sklearn', 'ml-workflow', 'neural-networks', 'nlp-ai-apps', 'data-analysis-project', 'ds-workflow-tools'];
