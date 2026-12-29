// The big practice part of the SQL course, in this order.
import p01 from './more/p01.js';
import p02 from './more/p02.js';
import p03 from './more/p03.js';
import p04 from './more/p04.js';

const L = Object.fromEntries([...p01, ...p02, ...p03, ...p04].map((l) => [l.id, l]));
const section = (title, ids) => ({ title, lessons: ids.map((id) => L[id]) });

export const practiceSections = [
  section({"en":"PostgreSQL in depth","hi":"PostgreSQL gehraai se"}, ["pg-first","pg-types","pg-dates","pg-text","pg-regex","pg-agg","pg-window","pg-lateral","pg-arrays","pg-json","pg-dml","pg-ddl","pg-views","pg-functions","pg-triggers","pg-procedures","pg-transactions","pg-roles","pg-recursive","pg-search","pg-pivot","pg-explain","pg-catalog"]),
  section({"en":"Database theory with small programs","hi":"Database theory, chhote programs ke saath"}, ["th-algebra","th-er","th-fd","th-cover","th-nf","th-mvd","th-storage","th-index","th-schedule","th-locks","th-recovery","th-cost"]),
  section({"en":"Python and databases","hi":"Python aur databases"}, ["db-sqlite","db-sqlite-write","db-sqlite-more","db-psycopg","db-psycopg-write","db-psycopg-more","db-mysql","db-pandas","db-sqlalchemy"]),
  section({"en":"Practice database: the bank","hi":"Practice database: Bank"}, ["bank-look","bank-count","bank-join","bank-sub","bank-win","bank-boss","bank-change"]),
  section({"en":"Practice database: food delivery","hi":"Practice database: Food delivery"}, ["food-look","food-count","food-join","food-sub","food-win","food-boss","food-change"]),
  section({"en":"Practice database: the hospital","hi":"Practice database: Hospital"}, ["hospital-look","hospital-count","hospital-join","hospital-sub","hospital-win","hospital-boss","hospital-change"]),
  section({"en":"Practice database: movies","hi":"Practice database: Movies"}, ["movies-look","movies-count","movies-join","movies-sub","movies-win","movies-boss","movies-change"]),
  section({"en":"Practice database: the school","hi":"Practice database: School"}, ["school-look","school-count","school-join","school-sub","school-win","school-boss","school-change"]),
  section({"en":"Practice database: the company","hi":"Practice database: Company"}, ["company-look","company-count","company-join","company-sub","company-win","company-boss","company-change"]),
  section({"en":"Practice database: the cricket league","hi":"Practice database: Cricket league"}, ["cricket-look","cricket-count","cricket-join","cricket-sub","cricket-win","cricket-boss","cricket-change"]),
  section({"en":"Practice database: the railway","hi":"Practice database: Railway"}, ["railway-look","railway-count","railway-join","railway-sub","railway-win","railway-boss","railway-change"]),
  section({"en":"Practice database: cab rides","hi":"Practice database: Cab rides"}, ["cabs-look","cabs-count","cabs-join","cabs-sub","cabs-win","cabs-boss","cabs-change"]),
  section({"en":"Practice database: the social network","hi":"Practice database: Social network"}, ["social-look","social-count","social-join","social-sub","social-win","social-boss","social-change"]),
  section({"en":"Practice database: hotels (PostgreSQL)","hi":"Practice database: Hotels (PostgreSQL)"}, ["hotels-look","hotels-count","hotels-join","hotels-sub","hotels-win","hotels-boss","hotels-change"]),
  section({"en":"Practice database: event tickets (PostgreSQL)","hi":"Practice database: Event tickets (PostgreSQL)"}, ["events-look","events-count","events-join","events-sub","events-win","events-boss","events-change"]),
  section({"en":"Practice database: the warehouse (PostgreSQL)","hi":"Practice database: Godaam (PostgreSQL)"}, ["warehouse-look","warehouse-count","warehouse-join","warehouse-sub","warehouse-win","warehouse-boss","warehouse-change"]),
  section({"en":"Practice database: music streaming (PostgreSQL)","hi":"Practice database: Music streaming (PostgreSQL)"}, ["music-look","music-count","music-join","music-sub","music-win","music-boss","music-change"]),
  section({"en":"Practice database: the airline (PostgreSQL)","hi":"Practice database: Airline (PostgreSQL)"}, ["airline-look","airline-count","airline-join","airline-sub","airline-win","airline-boss","airline-change"]),
  section({"en":"Practice database: the phone company (PostgreSQL)","hi":"Practice database: Phone company (PostgreSQL)"}, ["telecom-look","telecom-count","telecom-join","telecom-sub","telecom-win","telecom-boss","telecom-change"]),
  section({"en":"Find the mistake: 157 broken queries","hi":"Galti dhoondho: 157 tooti hui queries"}, ["bug-edge","bug-logic","bug-null","bug-order","bug-group","bug-join","bug-sub","bug-window","bug-error","bug-change","bug-mix"]),
  section({"en":"Practical exam (OPPE style): queries and Python programs","hi":"Practical exam (OPPE style): queries aur Python programs"}, ["ex-how","ex-flisdb-a","ex-flisdb-b","ex-flisdb-py","ex-lisdb-a","ex-lisdb-b","ex-lisdb-py","ex-university-a","ex-university-b","ex-university-py","ex-eshop-a","ex-eshop-b","ex-eshop-py","ex-paper-01","ex-paper-02","ex-paper-03","ex-paper-04","ex-paper-05","ex-paper-06","ex-paper-07","ex-paper-08","ex-paper-09","ex-paper-10","ex-paper-11","ex-paper-12","ex-paper-13","ex-paper-14","ex-paper-15","ex-paper-16","ex-paper-17","ex-paper-18","ex-paper-19","ex-paper-20","ex-paper-21","ex-paper-22","ex-paper-23","ex-paper-24"]),
  section({"en":"Interview patterns: the problems that come again and again","hi":"Interview patterns: jo sawaal baar-baar aate hain"}, ["iv-nth","iv-dups","iv-gaps","iv-running","iv-pivot","iv-cohort","iv-overlap","iv-graph","iv-mix"]),
];
