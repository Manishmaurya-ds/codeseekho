export default {
  id: 'css-a-z-selectors',
  title: { en: 'All pseudo-classes and pseudo-elements', hi: 'Saare pseudo-class aur pseudo-element' },
  blocks: [
    { en: 'One colon: a state. Two colons: a part. The link leads to the lesson with the most about it.', hi: 'Ek colon: haalat. Do colon: hissa. Link us lesson par le jaata hai jahan sabse zyada hai.' },
    { en: `| Selector | Lesson |
|---|---|
| \`:active\` | [The life of a link](#/c/css/link-states) |
| \`:active-view-transition\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`:active-view-transition-type\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`:active-view-transition-type()\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::after\` | [Things that are not in the HTML: before and after](#/c/css/before-and-after) |
| \`:any-link\` | [The life of a link](#/c/css/link-states) |
| \`:autofill\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`::backdrop\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`::before\` | [Things that are not in the HTML: before and after](#/c/css/before-and-after) |
| \`:blank\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`:buffering\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`:checked\` | [Checkboxes, switches, stars](#/c/css/own-checkboxes) |
| \`::checkmark\` | [Parts inside of fields and boxes](#/c/css/control-parts) |
| \`::column\` | [The newest words of CSS](#/c/css/newest-words) |
| \`::cue\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`::cue-region\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`::cue-region()\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`::cue()\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`:current\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`:default\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:defined\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`::details-content\` | [Menus that open: details, popover, dialog](#/c/css/menus-that-open) |
| \`:dir\` | [Jump targets, languages, directions](#/c/css/target-lang-dir) |
| \`:dir()\` | [Jump targets, languages, directions](#/c/css/target-lang-dir) |
| \`:disabled\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:empty\` | [Empty elements and the root](#/c/css/empty-and-root) |
| \`:enabled\` | [Choose by attribute](#/c/css/attribute-selectors) |
| \`::field-content\` | [The newest words of CSS](#/c/css/newest-words) |
| \`::file-selector-button\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`:first\` | [The sheet: @page](#/c/css/page-rule) |
| \`:first-child\` | [The first, the last, the only one](#/c/css/first-and-last) |
| \`::first-letter\` | [Quotation marks and big first letters](#/c/css/quotes-and-caps) |
| \`::first-line\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`:first-of-type\` | [The first, the last, the only one](#/c/css/first-and-last) |
| \`:focus\` | [Project: a sign-up form like the best apps](#/c/css/project-signup) |
| \`:focus-visible\` | [Buttons that a team can live with](#/c/css/kit-buttons) |
| \`:focus-within\` | [Mouse over, clicked, in focus](#/c/css/mouse-and-keyboard) |
| \`:fullscreen\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`:future\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`::grammar-error\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`:has\` | [The parent selector: has](#/c/css/has-selector) |
| \`:has-slotted\` | [The newest words of CSS](#/c/css/newest-words) |
| \`:has()\` | [The parent selector: has](#/c/css/has-selector) |
| \`:heading\` | [The newest words of CSS](#/c/css/newest-words) |
| \`::highlight\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`::highlight()\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`:host\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`:host-context\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`:host-context()\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`:host()\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`:hover\` | [Soft changes: transition](#/c/css/first-transition) |
| \`:in-range\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:indeterminate\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`::interest-button\` | [The newest words of CSS](#/c/css/newest-words) |
| \`:invalid\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:is\` | [Not this one; one of these](#/c/css/not-is-where) |
| \`:is()\` | [Not this one; one of these](#/c/css/not-is-where) |
| \`:lang\` | [Jump targets, languages, directions](#/c/css/target-lang-dir) |
| \`:lang()\` | [Jump targets, languages, directions](#/c/css/target-lang-dir) |
| \`:last-child\` | [The first, the last, the only one](#/c/css/first-and-last) |
| \`:last-of-type\` | [The first, the last, the only one](#/c/css/first-and-last) |
| \`:left\` | [The sheet: @page](#/c/css/page-rule) |
| \`:link\` | [The life of a link](#/c/css/link-states) |
| \`:local-link\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`::marker\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`:modal\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`:muted\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`:navigation-source\` | [The newest words of CSS](#/c/css/newest-words) |
| \`:not\` | [Not this one; one of these](#/c/css/not-is-where) |
| \`:not()\` | [Not this one; one of these](#/c/css/not-is-where) |
| \`:nth-child\` | [Every second, every third: nth-child](#/c/css/count-children) |
| \`:nth-child()\` | [Every second, every third: nth-child](#/c/css/count-children) |
| \`:nth-last-child\` | [Every second, every third: nth-child](#/c/css/count-children) |
| \`:nth-last-child()\` | [Every second, every third: nth-child](#/c/css/count-children) |
| \`:nth-last-of-type\` | [Count only one kind: nth-of-type](#/c/css/count-types) |
| \`:nth-last-of-type()\` | [Count only one kind: nth-of-type](#/c/css/count-types) |
| \`:nth-of-type\` | [Count only one kind: nth-of-type](#/c/css/count-types) |
| \`:nth-of-type()\` | [Count only one kind: nth-of-type](#/c/css/count-types) |
| \`:only-child\` | [The first, the last, the only one](#/c/css/first-and-last) |
| \`:only-of-type\` | [The first, the last, the only one](#/c/css/first-and-last) |
| \`:open\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`:optional\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:out-of-range\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`::overscroll-backdrop\` | [The newest words of CSS](#/c/css/newest-words) |
| \`::overscroll-closed\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`::overscroll-open\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`::part\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`::part()\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`:past\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`:paused\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`::picker\` | [A select that you may really style](#/c/css/styled-select) |
| \`::picker-icon\` | [A select that you may really style](#/c/css/styled-select) |
| \`::picker()\` | [A select that you may really style](#/c/css/styled-select) |
| \`:picture-in-picture\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`::placeholder\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`:placeholder-shown\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:playing\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`:popover-open\` | [Come in and go out: @starting-style](#/c/css/appear-disappear) |
| \`:read-only\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:read-write\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:required\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:right\` | [The sheet: @page](#/c/css/page-rule) |
| \`:root\` | [Design tokens: the vocabulary of a brand](#/c/css/design-tokens) |
| \`:scope\` | [Styles for one corner of the page: @scope](#/c/css/scope-rule) |
| \`::scroll-button\` | [A carousel without JavaScript](#/c/css/css-carousels) |
| \`::scroll-marker\` | [A carousel without JavaScript](#/c/css/css-carousels) |
| \`::scroll-marker-group\` | [A carousel without JavaScript](#/c/css/css-carousels) |
| \`::search-text\` | [The newest words of CSS](#/c/css/newest-words) |
| \`:seeking\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`::selection\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`::slotted\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`::slotted()\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`::spelling-error\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`:stalled\` | [Open, on top, playing](#/c/css/open-and-playing) |
| \`:state\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`:state()\` | [Selectors for own elements](#/c/css/component-selectors) |
| \`:target\` | [Jump targets, languages, directions](#/c/css/target-lang-dir) |
| \`:target-current\` | [A carousel without JavaScript](#/c/css/css-carousels) |
| \`::target-text\` | [First letter, first line, marked text](#/c/css/text-part-selectors) |
| \`:target-within\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`:user-invalid\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:user-valid\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`:valid\` | [Fields that are right, wrong, ticked, off](#/c/css/form-state-selectors) |
| \`::view-transition\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-group\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-group-children\` | [The newest words of CSS](#/c/css/newest-words) |
| \`::view-transition-group()\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-image-pair\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-image-pair()\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-new\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-new()\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-old\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-old()\` | [From page to page: view transitions](#/c/css/page-transitions) |
| \`:visited\` | [The life of a link](#/c/css/link-states) |
| \`:volume-locked\` | [Selectors for special moments](#/c/css/rare-selectors) |
| \`:where\` | [Not this one; one of these](#/c/css/not-is-where) |
| \`:where()\` | [Not this one; one of these](#/c/css/not-is-where) |
| \`:xr-overlay\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |`, hi: `| Selector | Lesson |
|---|---|
| \`:active\` | [Link ki zindagi](#/c/css/link-states) |
| \`:active-view-transition\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`:active-view-transition-type\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`:active-view-transition-type()\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::after\` | [Jo HTML mein nahi: before aur after](#/c/css/before-and-after) |
| \`:any-link\` | [Link ki zindagi](#/c/css/link-states) |
| \`:autofill\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`::backdrop\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`::before\` | [Jo HTML mein nahi: before aur after](#/c/css/before-and-after) |
| \`:blank\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`:buffering\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`:checked\` | [Checkbox, switch, taare](#/c/css/own-checkboxes) |
| \`::checkmark\` | [Fields aur box ke andar ke hisse](#/c/css/control-parts) |
| \`::column\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`::cue\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`::cue-region\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`::cue-region()\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`::cue()\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`:current\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`:default\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:defined\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`::details-content\` | [Khulne wale menu: details, popover, dialog](#/c/css/menus-that-open) |
| \`:dir\` | [Jump ke target, bhasha, disha](#/c/css/target-lang-dir) |
| \`:dir()\` | [Jump ke target, bhasha, disha](#/c/css/target-lang-dir) |
| \`:disabled\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:empty\` | [Khaali elements aur root](#/c/css/empty-and-root) |
| \`:enabled\` | [Attribute se chuno](#/c/css/attribute-selectors) |
| \`::field-content\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`::file-selector-button\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`:first\` | [Kaagaz: @page](#/c/css/page-rule) |
| \`:first-child\` | [Pehla, aakhri, akela](#/c/css/first-and-last) |
| \`::first-letter\` | [Quote ke nishaan aur bada pehla akshar](#/c/css/quotes-and-caps) |
| \`::first-line\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`:first-of-type\` | [Pehla, aakhri, akela](#/c/css/first-and-last) |
| \`:focus\` | [Project: best apps jaisa sign-up form](#/c/css/project-signup) |
| \`:focus-visible\` | [Button jinke saath team reh sake](#/c/css/kit-buttons) |
| \`:focus-within\` | [Mouse upar, click, focus](#/c/css/mouse-and-keyboard) |
| \`:fullscreen\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`:future\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`::grammar-error\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`:has\` | [Parent ko chunna: has](#/c/css/has-selector) |
| \`:has-slotted\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`:has()\` | [Parent ko chunna: has](#/c/css/has-selector) |
| \`:heading\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`::highlight\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`::highlight()\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`:host\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`:host-context\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`:host-context()\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`:host()\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`:hover\` | [Naram badlaav: transition](#/c/css/first-transition) |
| \`:in-range\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:indeterminate\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`::interest-button\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`:invalid\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:is\` | [Ye nahi; inme se koi](#/c/css/not-is-where) |
| \`:is()\` | [Ye nahi; inme se koi](#/c/css/not-is-where) |
| \`:lang\` | [Jump ke target, bhasha, disha](#/c/css/target-lang-dir) |
| \`:lang()\` | [Jump ke target, bhasha, disha](#/c/css/target-lang-dir) |
| \`:last-child\` | [Pehla, aakhri, akela](#/c/css/first-and-last) |
| \`:last-of-type\` | [Pehla, aakhri, akela](#/c/css/first-and-last) |
| \`:left\` | [Kaagaz: @page](#/c/css/page-rule) |
| \`:link\` | [Link ki zindagi](#/c/css/link-states) |
| \`:local-link\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`::marker\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`:modal\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`:muted\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`:navigation-source\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`:not\` | [Ye nahi; inme se koi](#/c/css/not-is-where) |
| \`:not()\` | [Ye nahi; inme se koi](#/c/css/not-is-where) |
| \`:nth-child\` | [Har doosra, har teesra: nth-child](#/c/css/count-children) |
| \`:nth-child()\` | [Har doosra, har teesra: nth-child](#/c/css/count-children) |
| \`:nth-last-child\` | [Har doosra, har teesra: nth-child](#/c/css/count-children) |
| \`:nth-last-child()\` | [Har doosra, har teesra: nth-child](#/c/css/count-children) |
| \`:nth-last-of-type\` | [Sirf ek tarah ke gino: nth-of-type](#/c/css/count-types) |
| \`:nth-last-of-type()\` | [Sirf ek tarah ke gino: nth-of-type](#/c/css/count-types) |
| \`:nth-of-type\` | [Sirf ek tarah ke gino: nth-of-type](#/c/css/count-types) |
| \`:nth-of-type()\` | [Sirf ek tarah ke gino: nth-of-type](#/c/css/count-types) |
| \`:only-child\` | [Pehla, aakhri, akela](#/c/css/first-and-last) |
| \`:only-of-type\` | [Pehla, aakhri, akela](#/c/css/first-and-last) |
| \`:open\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`:optional\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:out-of-range\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`::overscroll-backdrop\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`::overscroll-closed\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`::overscroll-open\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`::part\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`::part()\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`:past\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`:paused\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`::picker\` | [Select jise sach mein style kar sako](#/c/css/styled-select) |
| \`::picker-icon\` | [Select jise sach mein style kar sako](#/c/css/styled-select) |
| \`::picker()\` | [Select jise sach mein style kar sako](#/c/css/styled-select) |
| \`:picture-in-picture\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`::placeholder\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`:placeholder-shown\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:playing\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`:popover-open\` | [Aana aur jaana: @starting-style](#/c/css/appear-disappear) |
| \`:read-only\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:read-write\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:required\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:right\` | [Kaagaz: @page](#/c/css/page-rule) |
| \`:root\` | [Design tokens: brand ki shabdavali](#/c/css/design-tokens) |
| \`:scope\` | [Page ke ek kone ke styles: @scope](#/c/css/scope-rule) |
| \`::scroll-button\` | [Bina JavaScript ka carousel](#/c/css/css-carousels) |
| \`::scroll-marker\` | [Bina JavaScript ka carousel](#/c/css/css-carousels) |
| \`::scroll-marker-group\` | [Bina JavaScript ka carousel](#/c/css/css-carousels) |
| \`::search-text\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`:seeking\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`::selection\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`::slotted\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`::slotted()\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`::spelling-error\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`:stalled\` | [Khula, sabse upar, chalta hua](#/c/css/open-and-playing) |
| \`:state\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`:state()\` | [Apne elements ke selectors](#/c/css/component-selectors) |
| \`:target\` | [Jump ke target, bhasha, disha](#/c/css/target-lang-dir) |
| \`:target-current\` | [Bina JavaScript ka carousel](#/c/css/css-carousels) |
| \`::target-text\` | [Pehla akshar, pehli line, select kiya text](#/c/css/text-part-selectors) |
| \`:target-within\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`:user-invalid\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:user-valid\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`:valid\` | [Field: sahi, galat, tick, band](#/c/css/form-state-selectors) |
| \`::view-transition\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-group\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-group-children\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`::view-transition-group()\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-image-pair\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-image-pair()\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-new\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-new()\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-old\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`::view-transition-old()\` | [Page se page: view transitions](#/c/css/page-transitions) |
| \`:visited\` | [Link ki zindagi](#/c/css/link-states) |
| \`:volume-locked\` | [Khaas palon ke selector](#/c/css/rare-selectors) |
| \`:where\` | [Ye nahi; inme se koi](#/c/css/not-is-where) |
| \`:where()\` | [Ye nahi; inme se koi](#/c/css/not-is-where) |
| \`:xr-overlay\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |` },
  ],
};
