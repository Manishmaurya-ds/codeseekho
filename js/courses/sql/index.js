// The detailed SQL course: one folder per section, one file per lesson.
import intro from './start/l1-intro.js';
import select from './start/l2-select.js';
import types from './start/l3-types.js';
import where from './filtering/l1-where.js';
import andOr from './filtering/l2-and-or-not.js';
import inBetween from './filtering/l3-in-between.js';
import like from './filtering/like.js';
import nulls from './filtering/l5-null.js';
import caseWhen from './filtering/l6-case.js';
import orderBy from './sorting/l1-order-by.js';
import limit from './sorting/l2-limit.js';
import distinct from './sorting/l3-distinct.js';
import strings from './functions/l1-strings.js';
import cleaning from './functions/l2-cleaning.js';
import numbers from './functions/l3-numbers.js';
import dates from './functions/l4-dates.js';
import aggregates from './aggregate/l1-aggregates.js';
import groupBy from './aggregate/l2-group-by.js';
import having from './aggregate/l3-having.js';
import conditional from './aggregate/l4-conditional.js';
import concatStats from './aggregate/l5-concat-stats-dupes.js';
import rollup from './aggregate/l6-rollup.js';
import innerJoin from './joins/l1-inner-join.js';
import outerJoins from './joins/l2-outer-joins.js';
import multiJoins from './joins/l3-multi-table.js';
import selfJoin from './joins/l4-self-join.js';
import crossJoins from './joins/l5-cross-non-equi.js';
import joinsAgg from './joins/l6-joins-aggregation.js';
import scalarSub from './subqueries/l1-scalar.js';
import inSub from './subqueries/l2-in-subqueries.js';
import existsSub from './subqueries/l3-correlated-exists.js';
import derived from './subqueries/l4-derived-tables.js';
import cte from './subqueries/l5-cte.js';
import recursive from './subqueries/l6-recursive.js';
import winRank from './windows/l1-ranking.js';
import winAgg from './windows/l2-aggregates-frames.js';
import winOffset from './windows/l3-offset.js';
import winPatterns from './windows/l4-patterns.js';
import setOps from './sets/l1-set-operations.js';
import insert from './changing/l1-insert.js';
import updateDelete from './changing/l2-update-delete.js';
import upsert from './changing/l3-upsert.js';
import createTable from './design/l1-create-table.js';
import keys from './design/l2-keys-constraints.js';
import alterDrop from './design/l3-alter-drop-temp.js';
import normalization from './design/l4-normalization.js';
import views from './advanced/l1-views.js';
import indexes from './advanced/l2-indexes.js';
import transactions from './advanced/l3-transactions.js';
import triggers from './advanced/l4-triggers.js';
import json from './advanced/l5-json.js';
import regex from './advanced/l6-regex.js';
import procedures from './advanced/l7-procedures.js';
import security from './advanced/l8-security.js';
import metadata from './advanced/l9-metadata-order.js';
import admin from './advanced/l10-admin.js';
import interviewEasy from './practice/l1-interview-easy.js';
import interviewMedium from './practice/l2-interview-medium.js';
import interviewHard from './practice/l3-interview-hard.js';
import interview from './practice/l4-interview.js';
import caseStudies from './practice/l5-case-studies.js';
import { practiceSections } from './extra.js';

export const sqlSections = [
  { title: { en: 'Getting started', hi: 'Shuruaat' }, lessons: [intro, select, types] },
  { title: { en: 'Filtering rows', hi: 'Rows filter karna' }, lessons: [where, andOr, inBetween, like, nulls, caseWhen] },
  { title: { en: 'Sorting and limiting', hi: 'Sorting aur limit' }, lessons: [orderBy, limit, distinct] },
  { title: { en: 'Functions: text, numbers and dates', hi: 'Functions: text, numbers aur dates' }, lessons: [strings, cleaning, numbers, dates] },
  { title: { en: 'Summarising data', hi: 'Data ka saar' }, lessons: [aggregates, groupBy, having, conditional, concatStats, rollup] },
  { title: { en: 'Joining tables', hi: 'Tables jodna' }, lessons: [innerJoin, outerJoins, multiJoins, selfJoin, crossJoins, joinsAgg] },
  { title: { en: 'Subqueries and CTEs', hi: 'Subqueries aur CTEs' }, lessons: [scalarSub, inSub, existsSub, derived, cte, recursive] },
  { title: { en: 'Window functions', hi: 'Window functions' }, lessons: [winRank, winAgg, winOffset, winPatterns] },
  { title: { en: 'Combining results', hi: 'Results jodna' }, lessons: [setOps] },
  { title: { en: 'Changing data', hi: 'Data badalna' }, lessons: [insert, updateDelete, upsert] },
  { title: { en: 'Designing tables', hi: 'Tables design karna' }, lessons: [createTable, keys, alterDrop, normalization] },
  { title: { en: 'Advanced SQL', hi: 'Advanced SQL' }, lessons: [views, indexes, transactions, triggers, json, regex, procedures, security, metadata, admin] },
  { title: { en: 'Practice and interviews', hi: 'Practice aur interviews' }, lessons: [interviewEasy, interviewMedium, interviewHard, interview, caseStudies] },
  ...practiceSections,
];

// Old short lessons whose topics are now covered by the detailed lessons above.
export const sqlReplaces = ['operators-case-like'];
