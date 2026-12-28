export default {
  id: 'js-rare-temporal',
  title: { en: 'Temporal: every type once', hi: 'Temporal: har type ek baar' },
  blocks: [
    { en: `Six types, one idea: say exactly **what** you mean. A birthday is a \`PlainDate\`, a yearly holiday a \`PlainMonthDay\`, a card's expiry a \`PlainYearMonth\`, a flight a \`ZonedDateTime\`, a log entry an \`Instant\`.`, hi: 'Chhe types, ek idea: theek batao **kya** matlab. Birthday `PlainDate`, har saal ki chhutti `PlainMonthDay`, card ki expiry `PlainYearMonth`, flight `ZonedDateTime`, log entry `Instant`.' },
    { exercise: { task: { en: `Write the function \`cardExpires\`. A card is valid up to the last day of \`'2027-02'\`. Which day is this? (\`PlainYearMonth\`, \`daysInMonth\`, \`toPlainDate({ day })\`)

- \`cardExpires('2027-02')\` → \`"2027-02-28"\`
- \`cardExpires('2028-02')\` → \`"2028-02-29"\``, hi: `Function \`cardExpires\` likho. Card \`'2027-02'\` ke aakhri din tak valid. Kaunsa din? (\`PlainYearMonth\`, \`daysInMonth\`, \`toPlainDate({ day })\`)

- \`cardExpires('2027-02')\` → \`"2027-02-28"\`
- \`cardExpires('2028-02')\` → \`"2028-02-29"\`` }, starter: `function cardExpires(text) {
  
}`, solution: `function cardExpires(text) {
  const m = Temporal.PlainYearMonth.from(text);
  return m.toPlainDate({ day: m.daysInMonth }).toString();
}`, test: `return jsx({"f":"cardExpires","args":["'2027-02'","'2028-02'","'2026-12'"]},["\\"2027-02-28\\"","\\"2028-02-29\\"","\\"2026-12-31\\""]);` } },
    { exercise: { task: { en: `Write the function \`holidayWeekday\`. A holiday \`'01-26'\` (\`PlainMonthDay\`): on which weekday (1 = Monday) does it fall in \`year\`?

- \`holidayWeekday('01-26', 2026)\` → \`1\`
- \`holidayWeekday('08-15', 2027)\` → \`7\``, hi: `Function \`holidayWeekday\` likho. Chhutti \`'01-26'\` (\`PlainMonthDay\`): \`year\` mein kis weekday (1 = Monday) ko?

- \`holidayWeekday('01-26', 2026)\` → \`1\`
- \`holidayWeekday('08-15', 2027)\` → \`7\`` }, starter: `function holidayWeekday(text, year) {
  
}`, solution: `function holidayWeekday(text, year) {
  return Temporal.PlainMonthDay.from(text).toPlainDate({ year }).dayOfWeek;
}`, test: `return jsx({"f":"holidayWeekday","args":["'01-26', 2026","'08-15', 2027"]},["1","7"]);` } },
    { exercise: { task: { en: `Write the function \`instantOf\`. From milliseconds to an \`Instant\` and to its text (\`fromEpochMilliseconds\`).

- \`instantOf(0)\` → \`"1970-01-01T00:00:00Z"\`
- \`instantOf(1767225600000)\` → \`"2026-01-01T00:00:00Z"\``, hi: `Function \`instantOf\` likho. Milliseconds se \`Instant\` aur uska text (\`fromEpochMilliseconds\`).

- \`instantOf(0)\` → \`"1970-01-01T00:00:00Z"\`
- \`instantOf(1767225600000)\` → \`"2026-01-01T00:00:00Z"\`` }, starter: `function instantOf(ms) {
  
}`, solution: `function instantOf(ms) {
  return Temporal.Instant.fromEpochMilliseconds(ms).toString();
}`, test: 'return jsx({"f":"instantOf","args":["0","1767225600000"]},["\\"1970-01-01T00:00:00Z\\"","\\"2026-01-01T00:00:00Z\\""]);' } },
    { exercise: { task: { en: `Write the function \`landingTime\`. A plane takes off at local time \`start\` (\`'2026-07-01T22:00[Asia/Kolkata]'\`), flies \`hours\` hours and lands in \`zone\`. Local time of landing \`'06:00'\`.

- \`landingTime('2026-07-01T22:00[Asia/Kolkata]', 9, 'Europe/London')\` → \`"02:30"\`
- \`landingTime('2026-07-01T22:00[Asia/Kolkata]', 3, 'Asia/Dubai')\` → \`"23:30"\``, hi: `Function \`landingTime\` likho. Plane local time \`start\` (\`'2026-07-01T22:00[Asia/Kolkata]'\`) par udta hai, \`hours\` ghante, \`zone\` mein utarta hai. Wahan ka time \`'06:00'\`.

- \`landingTime('2026-07-01T22:00[Asia/Kolkata]', 9, 'Europe/London')\` → \`"02:30"\`
- \`landingTime('2026-07-01T22:00[Asia/Kolkata]', 3, 'Asia/Dubai')\` → \`"23:30"\`` }, starter: `function landingTime(start, hours, zone) {
  
}`, solution: `function landingTime(start, hours, zone) {
  return Temporal.ZonedDateTime.from(start)
    .add({ hours })
    .withTimeZone(zone)
    .toPlainTime()
    .toString({ smallestUnit: 'minute' });
}`, test: `return jsx({"f":"landingTime","args":["'2026-07-01T22:00[Asia/Kolkata]', 9, 'Europe/London'","'2026-07-01T22:00[Asia/Kolkata]', 3, 'Asia/Dubai'"]},["\\"02:30\\"","\\"23:30\\""]);` } },
    { exercise: { task: { en: `Write the function \`lengthOfDay\`. Twice a year a day in Europe has 23 or 25 hours. \`hoursInDay\` of a date in a time zone.

- \`lengthOfDay('2026-03-29', 'Europe/Berlin')\` → \`23\`
- \`lengthOfDay('2026-10-25', 'Europe/Berlin')\` → \`25\``, hi: `Function \`lengthOfDay\` likho. Saal mein do baar Europe mein din 23 ya 25 ghante ka. Time zone mein date ka \`hoursInDay\`.

- \`lengthOfDay('2026-03-29', 'Europe/Berlin')\` → \`23\`
- \`lengthOfDay('2026-10-25', 'Europe/Berlin')\` → \`25\`` }, starter: `function lengthOfDay(date, zone) {
  
}`, solution: `function lengthOfDay(date, zone) {
  return Temporal.PlainDate.from(date).toZonedDateTime(zone).hoursInDay;
}`, test: `return jsx({"f":"lengthOfDay","args":["'2026-03-29', 'Europe/Berlin'","'2026-10-25', 'Europe/Berlin'","'2026-03-29', 'Asia/Kolkata'"]},["23","25","24"]);` } },
    { exercise: { task: { en: `Write the function \`startOfDayUtc\`. When does the day \`date\` begin in \`zone\`, in world time? (\`toZonedDateTime(zone)\`, \`toInstant()\`)

- \`startOfDayUtc('2026-01-01', 'Asia/Kolkata')\` → \`"2025-12-31T18:30:00Z"\`
- \`startOfDayUtc('2026-01-01', 'UTC')\` → \`"2026-01-01T00:00:00Z"\``, hi: `Function \`startOfDayUtc\` likho. \`zone\` mein din \`date\` world time mein kab shuru? (\`toZonedDateTime(zone)\`, \`toInstant()\`)

- \`startOfDayUtc('2026-01-01', 'Asia/Kolkata')\` → \`"2025-12-31T18:30:00Z"\`
- \`startOfDayUtc('2026-01-01', 'UTC')\` → \`"2026-01-01T00:00:00Z"\`` }, starter: `function startOfDayUtc(date, zone) {
  
}`, solution: `function startOfDayUtc(date, zone) {
  return Temporal.PlainDate.from(date)
    .toZonedDateTime(zone)
    .toInstant()
    .toString();
}`, test: `return jsx({"f":"startOfDayUtc","args":["'2026-01-01', 'Asia/Kolkata'","'2026-01-01', 'UTC'"]},["\\"2025-12-31T18:30:00Z\\"","\\"2026-01-01T00:00:00Z\\""]);` } },
    { exercise: { task: { en: `Write the function \`isoWeekOf\`. \`'2026-W53'\`: the ISO week together with its own year (\`yearOfWeek\`, \`weekOfYear\`; 1 January often belongs to the old year).

- \`isoWeekOf('2027-01-01')\` → \`"2026-W53"\`
- \`isoWeekOf('2026-01-01')\` → \`"2026-W01"\``, hi: `Function \`isoWeekOf\` likho. \`'2026-W53'\`: ISO week apne saal ke saath (\`yearOfWeek\`, \`weekOfYear\`; 1 January aksar purane saal ka).

- \`isoWeekOf('2027-01-01')\` → \`"2026-W53"\`
- \`isoWeekOf('2026-01-01')\` → \`"2026-W01"\`` }, starter: `function isoWeekOf(text) {
  
}`, solution: `function isoWeekOf(text) {
  const d = Temporal.PlainDate.from(text);
  return \`\${d.yearOfWeek}-W\${String(d.weekOfYear).padStart(2, '0')}\`;
}`, test: `return jsx({"f":"isoWeekOf","args":["'2027-01-01'","'2026-01-01'","'2026-07-15'"]},["\\"2026-W53\\"","\\"2026-W01\\"","\\"2026-W29\\""]);` } },
    { exercise: { task: { en: `Write the function \`tidyDuration\`. 135 minutes as hours and minutes: \`Temporal.Duration.from({ minutes }).round({ largestUnit: 'hours' })\`, as \`[hours, minutes]\`.

- \`tidyDuration(135)\` → \`[2, 15]\`
- \`tidyDuration(59)\` → \`[0, 59]\``, hi: `Function \`tidyDuration\` likho. 135 minutes ko hours aur minutes mein: \`Temporal.Duration.from({ minutes }).round({ largestUnit: 'hours' })\`, \`[hours, minutes]\`.

- \`tidyDuration(135)\` → \`[2, 15]\`
- \`tidyDuration(59)\` → \`[0, 59]\`` }, starter: `function tidyDuration(minutes) {
  
}`, solution: `function tidyDuration(minutes) {
  const d = Temporal.Duration.from({ minutes }).round({
    largestUnit: 'hours',
  });
  return [d.hours, d.minutes];
}`, test: 'return jsx({"f":"tidyDuration","args":["135","59","1500"]},["[2, 15]","[0, 59]","[25, 0]"]);' } },
    { exercise: { task: { en: `Write the function \`backInTime\`. The opposite duration (\`negated\`), as text: \`'PT2H'\` → \`'-PT2H'\`; an empty one stays (\`blank\`).

- \`backInTime('PT2H')\` → \`"-PT2H"\`
- \`backInTime('-P1D')\` → \`"P1D"\``, hi: `Function \`backInTime\` likho. Ulti duration (\`negated\`) text mein: \`'PT2H'\` → \`'-PT2H'\`; khaali waisi hi (\`blank\`).

- \`backInTime('PT2H')\` → \`"-PT2H"\`
- \`backInTime('-P1D')\` → \`"P1D"\`` }, starter: `function backInTime(text) {
  
}`, solution: `function backInTime(text) {
  const d = Temporal.Duration.from(text);
  return (d.blank ? d : d.negated()).toString();
}`, test: `return jsx({"f":"backInTime","args":["'PT2H'","'-P1D'","'PT0S'"]},["\\"-PT2H\\"","\\"P1D\\"","\\"PT0S\\""]);` } },
    { exercise: { task: { en: `Write the function \`sameEvening\`. Join a date and a time to one type (\`toPlainDateTime\`) and add minutes.

- \`sameEvening('2026-05-01', '23:30', 45)\` → \`"2026-05-02T00:15:00"\`
- \`sameEvening('2026-05-01', '10:00', 5)\` → \`"2026-05-01T10:05:00"\``, hi: `Function \`sameEvening\` likho. Date aur time ko ek type mein jodo (\`toPlainDateTime\`), minutes add.

- \`sameEvening('2026-05-01', '23:30', 45)\` → \`"2026-05-02T00:15:00"\`
- \`sameEvening('2026-05-01', '10:00', 5)\` → \`"2026-05-01T10:05:00"\`` }, starter: `function sameEvening(date, time, minutes) {
  
}`, solution: `function sameEvening(date, time, minutes) {
  return Temporal.PlainDate.from(date)
    .toPlainDateTime(Temporal.PlainTime.from(time))
    .add({ minutes })
    .toString();
}`, test: `return jsx({"f":"sameEvening","args":["'2026-05-01', '23:30', 45","'2026-05-01', '10:00', 5"]},["\\"2026-05-02T00:15:00\\"","\\"2026-05-01T10:05:00\\""]);` } },
    { exercise: { task: { en: `Write the function \`yearFacts\`. \`[daysInYear, monthsInYear, inLeapYear]\` of a date.

- \`yearFacts('2024-05-01')\` → \`[366, 12, true]\`
- \`yearFacts('2026-05-01')\` → \`[365, 12, false]\``, hi: `Function \`yearFacts\` likho. Date ka \`[daysInYear, monthsInYear, inLeapYear]\`.

- \`yearFacts('2024-05-01')\` → \`[366, 12, true]\`
- \`yearFacts('2026-05-01')\` → \`[365, 12, false]\`` }, starter: `function yearFacts(text) {
  
}`, solution: `function yearFacts(text) {
  const d = Temporal.PlainDate.from(text);
  return [d.daysInYear, d.monthsInYear, d.inLeapYear];
}`, test: `return jsx({"f":"yearFacts","args":["'2024-05-01'","'2026-05-01'"]},["[366, 12, true]","[365, 12, false]"]);` } },
    { exercise: { task: { en: `Write the function \`emperorYear\`. Japan counts the years by its emperors. \`withCalendar('japanese')\`: \`[era, eraYear]\`.

- \`emperorYear('2026-05-01')\` → \`["reiwa", 8]\`
- \`emperorYear('2000-01-01')\` → \`["heisei", 12]\``, hi: `Function \`emperorYear\` likho. Japan saal samraat ke hisaab se ginta hai. \`withCalendar('japanese')\`: \`[era, eraYear]\`.

- \`emperorYear('2026-05-01')\` → \`["reiwa", 8]\`
- \`emperorYear('2000-01-01')\` → \`["heisei", 12]\`` }, starter: `function emperorYear(text) {
  
}`, solution: `function emperorYear(text) {
  const d = Temporal.PlainDate.from(text).withCalendar('japanese');
  return [d.era, d.eraYear];
}`, test: `return jsx({"f":"emperorYear","args":["'2026-05-01'","'2000-01-01'"]},["[\\"reiwa\\", 8]","[\\"heisei\\", 12]"]);` } },
    { exercise: { task: { en: `Write the function \`nextClockChange\`. When is the next change between summer and winter time in \`zone\` after \`date\`? \`getTimeZoneTransition('next')\`, only the date; never: \`null\`.

- \`nextClockChange('2026-01-01', 'Europe/Berlin')\` → \`"2026-03-29"\`
- \`nextClockChange('2026-05-01', 'America/New_York')\` → \`"2026-11-01"\``, hi: `Function \`nextClockChange\` likho. \`zone\` mein \`date\` ke baad summer/winter time ka agla badlaav? \`getTimeZoneTransition('next')\`, sirf date; kabhi nahi: \`null\`.

- \`nextClockChange('2026-01-01', 'Europe/Berlin')\` → \`"2026-03-29"\`
- \`nextClockChange('2026-05-01', 'America/New_York')\` → \`"2026-11-01"\`` }, starter: `function nextClockChange(date, zone) {
  
}`, solution: `function nextClockChange(date, zone) {
  return (
    Temporal.PlainDate.from(date)
      .toZonedDateTime(zone)
      .getTimeZoneTransition('next')
      ?.toPlainDate()
      .toString() ?? null
  );
}`, test: `return jsx({"f":"nextClockChange","args":["'2026-01-01', 'Europe/Berlin'","'2026-05-01', 'America/New_York'","'2026-01-01', 'Asia/Kolkata'"]},["\\"2026-03-29\\"","\\"2026-11-01\\"","null"]);` } },
    { exercise: { task: { en: `Write the function \`nanoClock\`. Temporal counts billionths of a second: microseconds and nanoseconds of a time \`'10:00:00.123456789'\` as a list.

- \`nanoClock('10:00:00.123456789')\` → \`[456, 789]\`
- \`nanoClock('10:00')\` → \`[0, 0]\``, hi: `Function \`nanoClock\` likho. Temporal second ke arabve hisse ginta hai: time \`'10:00:00.123456789'\` ke microseconds aur nanoseconds list mein.

- \`nanoClock('10:00:00.123456789')\` → \`[456, 789]\`
- \`nanoClock('10:00')\` → \`[0, 0]\`` }, starter: `function nanoClock(text) {
  
}`, solution: `function nanoClock(text) {
  const t = Temporal.PlainTime.from(text);
  return [t.microsecond, t.nanosecond];
}`, test: `return jsx({"f":"nanoClock","args":["'10:00:00.123456789'","'10:00'"]},["[456, 789]","[0, 0]"]);` } },
  ],
};
