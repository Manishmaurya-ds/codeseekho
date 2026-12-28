export default {
  id: 'js-az-3',
  title: { en: 'A to Z: Date, Temporal, Intl', hi: 'A se Z: Date, Temporal, Intl' },
  blocks: [
    { h: { en: 'Date: make and read', hi: 'Date: banao aur padho' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`getFullYear\` \`getMonth\` \`getDate\` \`getDay\` \`getHours\` \`getMinutes\` \`getSeconds\` \`getMilliseconds\` | parts, local time | [Make a date and read its parts](#/c/js/js-date-make), [Calculate with dates](#/c/js/js-date-calc) |
| \`getUTCFullYear\` \`getUTCMonth\` \`getUTCDate\` \`getUTCDay\` \`getUTCHours\` \`getUTCMinutes\` \`getUTCSeconds\` \`getUTCMilliseconds\` | parts, world time | [Date: the whole toolbox, UTC included](#/c/js/js-rare-dates), [Calculate with dates](#/c/js/js-date-calc) |
| \`setFullYear\` \`setMonth\` \`setDate\` \`setHours\` \`setMinutes\` \`setSeconds\` \`setMilliseconds\` | change parts, local | [Calculate with dates](#/c/js/js-date-calc), [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |
| \`setUTCFullYear\` \`setUTCMonth\` \`setUTCDate\` \`setUTCHours\` \`setUTCMinutes\` \`setUTCSeconds\` \`setUTCMilliseconds\` | change parts, world time | [Date: the whole toolbox, UTC included](#/c/js/js-rare-dates), [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |
| \`getTime\` \`setTime\` \`valueOf\` | milliseconds since 1970 | [Calculate with dates](#/c/js/js-date-calc), [Date: the whole toolbox, UTC included](#/c/js/js-rare-dates) |
| \`getTimezoneOffset\` | minutes to world time | [Make a date and read its parts](#/c/js/js-date-make) |
| \`toISOString\` \`toJSON\` | standard text | [Practice: dates](#/c/js/js-date-practice), [Read JSON by hand](#/c/js/js-ms-json) |
| \`toDateString\` \`toTimeString\` \`toString\` \`toUTCString\` | English texts | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Temporal: the new way for dates](#/c/js/js-temporal) |
| \`toLocaleDateString\` \`toLocaleTimeString\` \`toLocaleString\` | texts for people | [Dates for people](#/c/js/js-date-format), [Numbers for people: 12,34,567.00](#/c/js/js-num-format) |
| \`toTemporalInstant\` | bridge to Temporal | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |
| \`getYear\` \`setYear\` \`toGMTString\` | old, do not use | [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2), [Old JavaScript: read it, do not write it](#/c/js/js-rare-old) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`getFullYear\` \`getMonth\` \`getDate\` \`getDay\` \`getHours\` \`getMinutes\` \`getSeconds\` \`getMilliseconds\` | hisse, local time | [Date banao aur hisse padho](#/c/js/js-date-make), [Dates ka hisaab](#/c/js/js-date-calc) |
| \`getUTCFullYear\` \`getUTCMonth\` \`getUTCDate\` \`getUTCDay\` \`getUTCHours\` \`getUTCMinutes\` \`getUTCSeconds\` \`getUTCMilliseconds\` | hisse, world time | [Date: poora toolbox, UTC ke saath](#/c/js/js-rare-dates), [Dates ka hisaab](#/c/js/js-date-calc) |
| \`setFullYear\` \`setMonth\` \`setDate\` \`setHours\` \`setMinutes\` \`setSeconds\` \`setMilliseconds\` | hisse badlo, local | [Dates ka hisaab](#/c/js/js-date-calc), [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |
| \`setUTCFullYear\` \`setUTCMonth\` \`setUTCDate\` \`setUTCHours\` \`setUTCMinutes\` \`setUTCSeconds\` \`setUTCMilliseconds\` | hisse badlo, world time | [Date: poora toolbox, UTC ke saath](#/c/js/js-rare-dates), [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |
| \`getTime\` \`setTime\` \`valueOf\` | 1970 se milliseconds | [Dates ka hisaab](#/c/js/js-date-calc), [Date: poora toolbox, UTC ke saath](#/c/js/js-rare-dates) |
| \`getTimezoneOffset\` | world time se minutes | [Date banao aur hisse padho](#/c/js/js-date-make) |
| \`toISOString\` \`toJSON\` | standard text | [Practice: dates](#/c/js/js-date-practice), [JSON haath se padho](#/c/js/js-ms-json) |
| \`toDateString\` \`toTimeString\` \`toString\` \`toUTCString\` | English texts | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Temporal: dates ka naya tareeka](#/c/js/js-temporal) |
| \`toLocaleDateString\` \`toLocaleTimeString\` \`toLocaleString\` | logon ke liye text | [Logon ke liye dates](#/c/js/js-date-format), [Logon ke liye numbers: 12,34,567.00](#/c/js/js-num-format) |
| \`toTemporalInstant\` | Temporal tak pul | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |
| \`getYear\` \`setYear\` \`toGMTString\` | purane, use mat karo | [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2), [Purana JavaScript: padho, likho mat](#/c/js/js-rare-old) |` },
    { h: { en: 'Date: functions of the class', hi: 'Date: class ke functions' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Date.now\` \`parse\` \`UTC\` | now / text / parts to milliseconds | [Make a date and read its parts](#/c/js/js-date-make), [Calculate with dates](#/c/js/js-date-calc) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Date.now\` \`parse\` \`UTC\` | abhi / text / hisson se milliseconds | [Date banao aur hisse padho](#/c/js/js-date-make), [Dates ka hisaab](#/c/js/js-date-calc) |` },
    { h: { en: 'Temporal: types', hi: 'Temporal: types' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Temporal.PlainDate\` \`PlainTime\` \`PlainDateTime\` | date, time, both | [Temporal: the new way for dates](#/c/js/js-temporal) |
| \`Temporal.PlainYearMonth\` \`PlainMonthDay\` | card expiry, yearly holiday | [Temporal: every type once](#/c/js/js-rare-temporal) |
| \`Temporal.ZonedDateTime\` \`Instant\` | moment at a place, moment in the world | [Temporal: the new way for dates](#/c/js/js-temporal) |
| \`Temporal.Duration\` \`Now\` | a length of time, the present | [Temporal: the new way for dates](#/c/js/js-temporal), [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Temporal.PlainDate\` \`PlainTime\` \`PlainDateTime\` | date, time, dono | [Temporal: dates ka naya tareeka](#/c/js/js-temporal) |
| \`Temporal.PlainYearMonth\` \`PlainMonthDay\` | card expiry, har saal ki chhutti | [Temporal: har type ek baar](#/c/js/js-rare-temporal) |
| \`Temporal.ZonedDateTime\` \`Instant\` | jagah ka pal, duniya ka pal | [Temporal: dates ka naya tareeka](#/c/js/js-temporal) |
| \`Temporal.Duration\` \`Now\` | samay ki lambai, abhi | [Temporal: dates ka naya tareeka](#/c/js/js-temporal), [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2) |` },
    { h: { en: 'Temporal: members', hi: 'Temporal: members' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`from\` \`compare\` \`with\` \`equals\` \`add\` \`subtract\` \`until\` \`since\` \`round\` \`total\` | the calculations of all types | [Temporal: the new way for dates](#/c/js/js-temporal), [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2) |
| \`year\` \`month\` \`day\` \`hour\` \`minute\` \`second\` \`millisecond\` \`microsecond\` \`nanosecond\` \`monthCode\` | the parts | [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2), [Temporal: every type once](#/c/js/js-rare-temporal) |
| \`years\` \`months\` \`weeks\` \`days\` \`hours\` \`minutes\` \`seconds\` \`milliseconds\` \`microseconds\` \`nanoseconds\` | the parts of a duration | [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2), [Temporal: the new way for dates](#/c/js/js-temporal) |
| \`dayOfWeek\` \`dayOfYear\` \`weekOfYear\` \`yearOfWeek\` \`daysInWeek\` \`daysInMonth\` \`daysInYear\` \`monthsInYear\` \`inLeapYear\` \`hoursInDay\` | facts about the calendar | [Temporal: the new way for dates](#/c/js/js-temporal), [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2) |
| \`calendarId\` \`era\` \`eraYear\` \`withCalendar\` | other calendars | [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2), [Temporal: every type once](#/c/js/js-rare-temporal) |
| \`timeZoneId\` \`offset\` \`offsetNanoseconds\` \`withTimeZone\` \`startOfDay\` \`getTimeZoneTransition\` | time zones | [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2), [Temporal: the new way for dates](#/c/js/js-temporal) |
| \`epochMilliseconds\` \`epochNanoseconds\` \`fromEpochMilliseconds\` \`fromEpochNanoseconds\` | from and to numbers | [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2), [Temporal: every type once](#/c/js/js-rare-temporal) |
| \`toPlainDate\` \`toPlainTime\` \`toPlainDateTime\` \`toPlainMonthDay\` \`toPlainYearMonth\` \`toZonedDateTime\` \`toZonedDateTimeISO\` \`toInstant\` \`withPlainTime\` | from type to type | [Temporal: every type once](#/c/js/js-rare-temporal), [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2) |
| \`instant\` \`plainDateISO\` \`plainTimeISO\` \`plainDateTimeISO\` \`zonedDateTimeISO\` | Now: the present in each type | [Temporal: now, zones and tiny units](#/c/js/js-rare-temporal2) |
| \`abs\` \`negated\` \`sign\` \`blank\` | a duration turned round, empty? | [The device: everything a page may ask for](#/c/js/js-rare-device), [Temporal: every type once](#/c/js/js-rare-temporal) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`from\` \`compare\` \`with\` \`equals\` \`add\` \`subtract\` \`until\` \`since\` \`round\` \`total\` | saare types ke hisaab | [Temporal: dates ka naya tareeka](#/c/js/js-temporal), [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2) |
| \`year\` \`month\` \`day\` \`hour\` \`minute\` \`second\` \`millisecond\` \`microsecond\` \`nanosecond\` \`monthCode\` | hisse | [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2), [Temporal: har type ek baar](#/c/js/js-rare-temporal) |
| \`years\` \`months\` \`weeks\` \`days\` \`hours\` \`minutes\` \`seconds\` \`milliseconds\` \`microseconds\` \`nanoseconds\` | duration ke hisse | [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2), [Temporal: dates ka naya tareeka](#/c/js/js-temporal) |
| \`dayOfWeek\` \`dayOfYear\` \`weekOfYear\` \`yearOfWeek\` \`daysInWeek\` \`daysInMonth\` \`daysInYear\` \`monthsInYear\` \`inLeapYear\` \`hoursInDay\` | calendar ki baatein | [Temporal: dates ka naya tareeka](#/c/js/js-temporal), [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2) |
| \`calendarId\` \`era\` \`eraYear\` \`withCalendar\` | doosre calendars | [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2), [Temporal: har type ek baar](#/c/js/js-rare-temporal) |
| \`timeZoneId\` \`offset\` \`offsetNanoseconds\` \`withTimeZone\` \`startOfDay\` \`getTimeZoneTransition\` | time zones | [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2), [Temporal: dates ka naya tareeka](#/c/js/js-temporal) |
| \`epochMilliseconds\` \`epochNanoseconds\` \`fromEpochMilliseconds\` \`fromEpochNanoseconds\` | numbers se aur tak | [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2), [Temporal: har type ek baar](#/c/js/js-rare-temporal) |
| \`toPlainDate\` \`toPlainTime\` \`toPlainDateTime\` \`toPlainMonthDay\` \`toPlainYearMonth\` \`toZonedDateTime\` \`toZonedDateTimeISO\` \`toInstant\` \`withPlainTime\` | type se type | [Temporal: har type ek baar](#/c/js/js-rare-temporal), [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2) |
| \`instant\` \`plainDateISO\` \`plainTimeISO\` \`plainDateTimeISO\` \`zonedDateTimeISO\` | Now: har type mein abhi | [Temporal: abhi, zones aur chhote units](#/c/js/js-rare-temporal2) |
| \`abs\` \`negated\` \`sign\` \`blank\` | duration ulti, khaali? | [Device: page kya-kya maang sakta hai](#/c/js/js-rare-device), [Temporal: har type ek baar](#/c/js/js-rare-temporal) |` },
    { h: { en: 'Intl: languages of the world', hi: 'Intl: duniya ki languages' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`Intl.NumberFormat\` \`DateTimeFormat\` \`RelativeTimeFormat\` \`DurationFormat\` | numbers, dates, "3 days ago", lengths | [Intl: the language box of the browser](#/c/js/js-intl) |
| \`Intl.ListFormat\` \`PluralRules\` \`Collator\` \`Segmenter\` | "a, b and c", singular/plural, sorting, words | [Intl: the language box of the browser](#/c/js/js-intl) |
| \`Intl.DisplayNames\` \`Locale\` | names of languages, a language itself | [Intl: the language box of the browser](#/c/js/js-intl) |
| \`Intl.getCanonicalLocales\` \`supportedValuesOf\` | clean tags, what is supported | [Intl: the language box of the browser](#/c/js/js-intl) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`Intl.NumberFormat\` \`DateTimeFormat\` \`RelativeTimeFormat\` \`DurationFormat\` | numbers, dates, "3 days ago", lambai | [Intl: browser ka language box](#/c/js/js-intl) |
| \`Intl.ListFormat\` \`PluralRules\` \`Collator\` \`Segmenter\` | "a, b and c", ek/kai, sorting, words | [Intl: browser ka language box](#/c/js/js-intl) |
| \`Intl.DisplayNames\` \`Locale\` | languages ke naam, khud language | [Intl: browser ka language box](#/c/js/js-intl) |
| \`Intl.getCanonicalLocales\` \`supportedValuesOf\` | saaf tags, kya supported | [Intl: browser ka language box](#/c/js/js-intl) |` },
    { h: { en: 'Intl: members', hi: 'Intl: members' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`format\` \`formatToParts\` \`formatRange\` \`formatRangeToParts\` \`select\` \`selectRange\` \`compare\` \`segment\` \`containing\` \`of\` | do the work | [Intl: the language box of the browser](#/c/js/js-intl), [Intl: the options hardly anybody uses](#/c/js/js-rare-intl) |
| \`resolvedOptions\` \`supportedLocalesOf\` | what is really used | [Intl: the options hardly anybody uses](#/c/js/js-rare-intl) |
| \`language\` \`script\` \`region\` \`baseName\` \`calendar\` \`collation\` \`numberingSystem\` \`hourCycle\` \`caseFirst\` \`numeric\` \`firstDayOfWeek\` \`variants\` | parts of a Locale | [Intl: pieces and language profiles](#/c/js/js-rare-intl2), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`maximize\` \`minimize\` \`getCalendars\` \`getCollations\` \`getHourCycles\` \`getNumberingSystems\` \`getTextInfo\` \`getTimeZones\` \`getWeekInfo\` | facts about a Locale | [Intl: pieces and language profiles](#/c/js/js-rare-intl2), [Intl: the options hardly anybody uses](#/c/js/js-rare-intl) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`format\` \`formatToParts\` \`formatRange\` \`formatRangeToParts\` \`select\` \`selectRange\` \`compare\` \`segment\` \`containing\` \`of\` | kaam karte hain | [Intl: browser ka language box](#/c/js/js-intl), [Intl: options jo shayad hi koi use karta hai](#/c/js/js-rare-intl) |
| \`resolvedOptions\` \`supportedLocalesOf\` | sach mein kya use hua | [Intl: options jo shayad hi koi use karta hai](#/c/js/js-rare-intl) |
| \`language\` \`script\` \`region\` \`baseName\` \`calendar\` \`collation\` \`numberingSystem\` \`hourCycle\` \`caseFirst\` \`numeric\` \`firstDayOfWeek\` \`variants\` | Locale ke hisse | [Intl: tukde aur language profiles](#/c/js/js-rare-intl2), [Clipboard, share, full screen, vibration …](#/c/js/js-br-clip) |
| \`maximize\` \`minimize\` \`getCalendars\` \`getCollations\` \`getHourCycles\` \`getNumberingSystems\` \`getTextInfo\` \`getTimeZones\` \`getWeekInfo\` | Locale ki baatein | [Intl: tukde aur language profiles](#/c/js/js-rare-intl2), [Intl: options jo shayad hi koi use karta hai](#/c/js/js-rare-intl) |` },
  ],
};
