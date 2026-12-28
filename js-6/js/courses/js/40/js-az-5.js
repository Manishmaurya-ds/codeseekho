export default {
  id: 'js-az-5',
  title: { en: 'A to Z: Words, signs, the page, forms', hi: 'A se Z: Words, signs, page, forms' },
  blocks: [
    { h: { en: 'Words of the language', hi: 'Language ke words' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`const\` \`let\` \`var\` | make a name | [Variables: a name for a value](#/c/js/js-variables-let), [Scope: where a name is known](#/c/js/js-scope) |
| \`if\` \`else\` \`switch\` \`case\` \`default\` | decide | [if, else if, else](#/c/js/js-if), [switch: one value, many cases](#/c/js/js-switch) |
| \`for\` \`while\` \`do\` \`break\` \`continue\` | repeat | [for: a counted loop](#/c/js/js-for), [while and do while: repeat until …](#/c/js/js-while) |
| \`of\` \`in\` | values of a list / keys, "is it in there?" | [for … of and for … in](#/c/js/js-for-of) |
| \`function\` \`return\` \`yield\` \`await\` \`async\` | functions | [return: one value, several values, nothing](#/c/js/js-fn-return), [async and await: read it like normal code](#/c/js/js-async-await) |
| \`class\` \`extends\` \`super\` \`static\` \`constructor\` \`get\` \`set\` \`new\` | classes | [Inheritance: extends and super](#/c/js/js-class-extends), [A class is a building plan](#/c/js/js-class-first) |
| \`import\` \`export\` \`from\` \`as\` | modules | [Modules: a program in several files](#/c/js/js-modules-first) |
| \`try\` \`catch\` \`finally\` \`throw\` | errors | [try, catch, finally and throw](#/c/js/js-try-catch), [Practice: robust code](#/c/js/js-errors-practice) |
| \`typeof\` \`instanceof\` \`delete\` \`void\` \`this\` | ask, delete, "who am I?" | [All types, and typeof](#/c/js/js-typeof), [this: who is speaking?](#/c/js/js-this) |
| \`null\` \`undefined\` \`true\` \`false\` | fixed values | [null, undefined, ?? and ?.](#/c/js/js-null-undefined), [And, or, not: && // !](#/c/js/js-logic) |
| \`using\` \`with\` \`debugger\` | tidy up, old, stop here | [using: tidy up by itself](#/c/js/js-using), [The museum: every old command, and what stands in its place](#/c/js/js-rare-old2) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`const\` \`let\` \`var\` | naam banao | [Variables: value ka naam](#/c/js/js-variables-let), [Scope: naam kahan tak pata hai](#/c/js/js-scope) |
| \`if\` \`else\` \`switch\` \`case\` \`default\` | faisla | [if, else if, else](#/c/js/js-if), [switch: ek value, kai cases](#/c/js/js-switch) |
| \`for\` \`while\` \`do\` \`break\` \`continue\` | dohraao | [for: ginti wala loop](#/c/js/js-for), [while aur do while: jab tak … dohrao](#/c/js/js-while) |
| \`of\` \`in\` | list ki values / keys, "andar hai?" | [for … of aur for … in](#/c/js/js-for-of) |
| \`function\` \`return\` \`yield\` \`await\` \`async\` | functions | [return: ek value, kai values, kuch nahi](#/c/js/js-fn-return), [async aur await: normal code ki tarah padho](#/c/js/js-async-await) |
| \`class\` \`extends\` \`super\` \`static\` \`constructor\` \`get\` \`set\` \`new\` | classes | [Inheritance: extends aur super](#/c/js/js-class-extends), [Class ek naksha hai](#/c/js/js-class-first) |
| \`import\` \`export\` \`from\` \`as\` | modules | [Modules: kai files ka program](#/c/js/js-modules-first) |
| \`try\` \`catch\` \`finally\` \`throw\` | errors | [try, catch, finally aur throw](#/c/js/js-try-catch), [Practice: mazboot code](#/c/js/js-errors-practice) |
| \`typeof\` \`instanceof\` \`delete\` \`void\` \`this\` | poochho, delete, "main kaun?" | [Saare types, aur typeof](#/c/js/js-typeof), [this: kaun bol raha hai?](#/c/js/js-this) |
| \`null\` \`undefined\` \`true\` \`false\` | fixed values | [null, undefined, ?? aur ?.](#/c/js/js-null-undefined), [Aur, ya, nahi: && // !](#/c/js/js-logic) |
| \`using\` \`with\` \`debugger\` | saaf, purana, yahan ruko | [using: khud saaf ho jaana](#/c/js/js-using), [Museum: har purana command, aur uski jagah kya](#/c/js/js-rare-old2) |` },
    { h: { en: 'Signs of the language', hi: 'Language ke signs' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`+\` \`-\` \`*\` \`/\` \`%\` \`**\` | calculate | [Calculating: + - × / %](#/c/js/js-numbers-calc) |
| \`++\` \`--\` | one more, one less | [Shorter: += -= ×= ++ --](#/c/js/js-short-assign) |
| \`=\` \`+=\` \`-=\` \`*=\` \`/=\` \`%=\` \`**=\` | write into a name | [Shorter: += -= ×= ++ --](#/c/js/js-short-assign) |
| \`===\` \`!==\` \`==\` \`!=\` | equal, not equal | [Comparing: === !== < > <= >=](#/c/js/js-compare) |
| \`<\` \`>\` \`<=\` \`>=\` | compare | [Comparing: === !== < > <= >=](#/c/js/js-compare) |
| \`&&\` \`??\` \`!\` | and, substitute, not | [And, or, not: && // !](#/c/js/js-logic), [null, undefined, ?? and ?.](#/c/js/js-null-undefined) |
| \`&&=\` \`??=\` | write only if … | [null, undefined, ?? and ?.](#/c/js/js-null-undefined), [Syntax almost nobody has seen](#/c/js/js-rare-syntax) |
| \`&\` \`^\` \`~\` \`<<\` \`>>\` \`>>>\` | work with bits | [Bits: & ^ ~ << >> >>> and the vertical bar](#/c/js/js-bitwise), [Math for bits and exact sums](#/c/js/js-rare-math) |
| \`?\` \`:\` | short decision | [One question, two values: ? :](#/c/js/js-ternary) |
| \`?.\` | read, if it exists | [null, undefined, ?? and ?.](#/c/js/js-null-undefined) |
| \`...\` | spread, or collect the rest | [Copy, merge, compare](#/c/js/js-obj-copy), [Parameters: defaults, too many, too few](#/c/js/js-fn-parameters) |
| \`=>\` | short function | [Arrow functions: =>](#/c/js/js-arrow) |
| \`\` \` \`\` \`\${\` \`}\` | text with values inside | [Text with gaps: \${ }](#/c/js/js-template) |
| \`/\` | begin and end of a pattern | [A pattern instead of a fixed word](#/c/js/js-re-first) |
| \`//\` \`/*\` \`*/\` | notes for people | [Statements, semicolons, spaces and comments](#/c/js/js-statements) |
| \`#\` | private field of a class | [Fields, private parts and getters](#/c/js/js-class-private) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`+\` \`-\` \`*\` \`/\` \`%\` \`**\` | hisaab | [Hisaab: + - × / %](#/c/js/js-numbers-calc) |
| \`++\` \`--\` | ek zyada, ek kam | [Chhota: += -= ×= ++ --](#/c/js/js-short-assign) |
| \`=\` \`+=\` \`-=\` \`*=\` \`/=\` \`%=\` \`**=\` | naam mein likho | [Chhota: += -= ×= ++ --](#/c/js/js-short-assign) |
| \`===\` \`!==\` \`==\` \`!=\` | barabar, nahi barabar | [Compare: === !== < > <= >=](#/c/js/js-compare) |
| \`<\` \`>\` \`<=\` \`>=\` | tulna | [Compare: === !== < > <= >=](#/c/js/js-compare) |
| \`&&\` \`??\` \`!\` | aur, substitute, nahi | [Aur, ya, nahi: && // !](#/c/js/js-logic), [null, undefined, ?? aur ?.](#/c/js/js-null-undefined) |
| \`&&=\` \`??=\` | sirf tab likho jab … | [null, undefined, ?? aur ?.](#/c/js/js-null-undefined), [Syntax jo shayad hi kisi ne dekha ho](#/c/js/js-rare-syntax) |
| \`&\` \`^\` \`~\` \`<<\` \`>>\` \`>>>\` | bits ke saath kaam | [Bits: & ^ ~ << >> >>> aur khadi line](#/c/js/js-bitwise), [Bits aur exact jod wala Math](#/c/js/js-rare-math) |
| \`?\` \`:\` | chhota faisla | [Ek sawaal, do values: ? :](#/c/js/js-ternary) |
| \`?.\` | padho, agar hai | [null, undefined, ?? aur ?.](#/c/js/js-null-undefined) |
| \`...\` | phailao, ya baaki jama karo | [Copy, merge, compare](#/c/js/js-obj-copy), [Parameters: default, zyada, kam](#/c/js/js-fn-parameters) |
| \`=>\` | chhota function | [Arrow functions: =>](#/c/js/js-arrow) |
| \`\` \` \`\` \`\${\` \`}\` | values wala text | [Khaali jagah wala text: \${ }](#/c/js/js-template) |
| \`/\` | pattern | [Fixed word ki jagah pattern](#/c/js/js-re-first) |
| \`//\` \`/*\` \`*/\` | logon ke liye notes | [Statements, semicolon, space aur comments](#/c/js/js-statements) |
| \`#\` | class ka private field | [Fields, private hisse aur getters](#/c/js/js-class-private) |` },
    { h: { en: 'The page: find and move', hi: 'Page: dhoondho aur hilao' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`getElementById\` \`querySelector\` \`querySelectorAll\` \`getElementsByClassName\` \`getElementsByTagName\` | find elements | [The page: commands hardly anybody uses](#/c/js/js-rare-dom), [What the DOM is, and how to find elements](#/c/js/js-dom-tree) |
| \`closest\` \`matches\` \`contains\` | upwards, does it fit, is it inside? | [Walk through the tree](#/c/js/js-dom-walk), [Classes and styles](#/c/js/js-dom-classes) |
| \`children\` \`childNodes\` \`firstElementChild\` \`lastElementChild\` \`nextElementSibling\` \`previousElementSibling\` \`parentElement\` | the relatives | [Walk through the tree](#/c/js/js-dom-walk), [Make, insert, remove elements](#/c/js/js-dom-create) |
| \`createElement\` \`createTextNode\` \`createDocumentFragment\` \`cloneNode\` \`importNode\` | make new nodes | [Make, insert, remove elements](#/c/js/js-dom-create), [A small React: virtual DOM](#/c/js/js-ms-vdom) |
| \`append\` \`prepend\` \`before\` \`after\` \`replaceWith\` \`replaceChildren\` \`remove\` \`insertAdjacentElement\` \`insertAdjacentHTML\` \`insertAdjacentText\` \`moveBefore\` | put in, take out | [Make, insert, remove elements](#/c/js/js-dom-create), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |
| \`textContent\` \`innerText\` \`innerHTML\` \`outerHTML\` \`setHTML\` | text and HTML | [Change text and HTML](#/c/js/js-dom-text), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |
| \`getAttribute\` \`setAttribute\` \`hasAttribute\` \`removeAttribute\` \`toggleAttribute\` \`dataset\` | attributes | [Attributes, properties and data-×](#/c/js/js-dom-attributes), [Speed drills: the page](#/c/js/js-dr-dom) |
| \`classList\` \`className\` \`style\` | the look | [Classes and styles](#/c/js/js-dom-classes), [Make, insert, remove elements](#/c/js/js-dom-create) |
| \`getBoundingClientRect\` \`offsetWidth\` \`clientWidth\` \`scrollWidth\` \`scrollTop\` \`scrollIntoView\` \`scrollTo\` | size and place | [Sizes and positions](#/c/js/js-dom-measure), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |
| \`attachShadow\` \`shadowRoot\` | a closed area of its own | [Speed drills: the page](#/c/js/js-dr-dom), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`getElementById\` \`querySelector\` \`querySelectorAll\` \`getElementsByClassName\` \`getElementsByTagName\` | elements dhoondho | [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom), [DOM kya hai, aur elements kaise dhoondhein](#/c/js/js-dom-tree) |
| \`closest\` \`matches\` \`contains\` | upar ki taraf, fit hai, andar hai? | [Tree mein ghoomna](#/c/js/js-dom-walk), [Classes aur styles](#/c/js/js-dom-classes) |
| \`children\` \`childNodes\` \`firstElementChild\` \`lastElementChild\` \`nextElementSibling\` \`previousElementSibling\` \`parentElement\` | rishtedaar | [Tree mein ghoomna](#/c/js/js-dom-walk), [Elements banao, daalo, hatao](#/c/js/js-dom-create) |
| \`createElement\` \`createTextNode\` \`createDocumentFragment\` \`cloneNode\` \`importNode\` | naye nodes | [Elements banao, daalo, hatao](#/c/js/js-dom-create), [Chhota React: virtual DOM](#/c/js/js-ms-vdom) |
| \`append\` \`prepend\` \`before\` \`after\` \`replaceWith\` \`replaceChildren\` \`remove\` \`insertAdjacentElement\` \`insertAdjacentHTML\` \`insertAdjacentText\` \`moveBefore\` | daalo, nikaalo | [Elements banao, daalo, hatao](#/c/js/js-dom-create), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |
| \`textContent\` \`innerText\` \`innerHTML\` \`outerHTML\` \`setHTML\` | text aur HTML | [Text aur HTML badlo](#/c/js/js-dom-text), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |
| \`getAttribute\` \`setAttribute\` \`hasAttribute\` \`removeAttribute\` \`toggleAttribute\` \`dataset\` | attributes | [Attributes, properties aur data-×](#/c/js/js-dom-attributes), [Speed drills: page](#/c/js/js-dr-dom) |
| \`classList\` \`className\` \`style\` | dikhna | [Classes aur styles](#/c/js/js-dom-classes), [Elements banao, daalo, hatao](#/c/js/js-dom-create) |
| \`getBoundingClientRect\` \`offsetWidth\` \`clientWidth\` \`scrollWidth\` \`scrollTop\` \`scrollIntoView\` \`scrollTo\` | size aur jagah | [Size aur position](#/c/js/js-dom-measure), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |
| \`attachShadow\` \`shadowRoot\` | apna band area | [Speed drills: page](#/c/js/js-dr-dom), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |` },
    { h: { en: 'The page: events', hi: 'Page: events' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`addEventListener\` \`removeEventListener\` \`dispatchEvent\` | listen, stop, send | [Listen: addEventListener](#/c/js/js-ev-first), [Events of the page: loaded, scrolled, resized, left](#/c/js/js-ev-page) |
| \`preventDefault\` \`stopPropagation\` \`stopImmediatePropagation\` | hold back the browser / the way up | [Prevent what the browser does by itself](#/c/js/js-ev-default), [Bubbling and delegation: one listener for a thousand](#/c/js/js-ev-bubble) |
| \`target\` \`currentTarget\` \`type\` \`key\` \`code\` \`clientX\` \`clientY\` \`detail\` | what an event tells | [Practice 2: events from real apps](#/c/js/js-ev-more), [Mouse, finger, pen: pointer events](#/c/js/js-ev-pointer) |
| \`click\` \`dblclick\` \`contextmenu\` \`input\` \`change\` \`submit\` \`reset\` \`invalid\` \`focus\` \`blur\` \`focusin\` \`focusout\` | clicks and forms | [Listen: addEventListener](#/c/js/js-ev-first), [Mouse, finger, pen: pointer events](#/c/js/js-ev-pointer) |
| \`keydown\` \`keyup\` \`beforeinput\` \`paste\` \`copy\` \`cut\` \`compositionstart\` | keyboard and text | [Keyboard](#/c/js/js-ev-keyboard), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |
| \`pointerdown\` \`pointermove\` \`pointerup\` \`pointercancel\` \`pointerenter\` \`pointerleave\` \`wheel\` | finger, mouse, pen | [Mouse, finger, pen: pointer events](#/c/js/js-ev-pointer) |
| \`dragstart\` \`dragover\` \`drop\` \`dragend\` | drag and drop | [A board with cards (like Trello, Jira)](#/c/js/js-big-kanban), [Files: read, make, download, drop](#/c/js/js-br-files) |
| \`scroll\` \`scrollend\` \`resize\` \`load\` \`DOMContentLoaded\` \`beforeunload\` \`pagehide\` \`visibilitychange\` \`online\` \`offline\` \`storage\` \`hashchange\` \`popstate\` \`message\` | window and page | [Events of the page: loaded, scrolled, resized, left](#/c/js/js-ev-page), [Prevent what the browser does by itself](#/c/js/js-ev-default) |
| \`CustomEvent\` \`AbortController\` \`signal\` \`once\` \`passive\` \`capture\` | own events, options | [Listen: addEventListener](#/c/js/js-ev-first), [Events of the page: loaded, scrolled, resized, left](#/c/js/js-ev-page) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`addEventListener\` \`removeEventListener\` \`dispatchEvent\` | suno, band karo, bhejo | [Suno: addEventListener](#/c/js/js-ev-first), [Page ke events: load, scroll, resize, chhodna](#/c/js/js-ev-page) |
| \`preventDefault\` \`stopPropagation\` \`stopImmediatePropagation\` | browser ko roko / upar jaana roko | [Browser jo khud karta hai use roko](#/c/js/js-ev-default), [Bubbling aur delegation: hazaar ke liye ek listener](#/c/js/js-ev-bubble) |
| \`target\` \`currentTarget\` \`type\` \`key\` \`code\` \`clientX\` \`clientY\` \`detail\` | event kya batata hai | [Practice 2: asli apps ke events](#/c/js/js-ev-more), [Mouse, ungli, pen: pointer events](#/c/js/js-ev-pointer) |
| \`click\` \`dblclick\` \`contextmenu\` \`input\` \`change\` \`submit\` \`reset\` \`invalid\` \`focus\` \`blur\` \`focusin\` \`focusout\` | clicks aur forms | [Suno: addEventListener](#/c/js/js-ev-first), [Mouse, ungli, pen: pointer events](#/c/js/js-ev-pointer) |
| \`keydown\` \`keyup\` \`beforeinput\` \`paste\` \`copy\` \`cut\` \`compositionstart\` | keyboard aur text | [Keyboard](#/c/js/js-ev-keyboard), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |
| \`pointerdown\` \`pointermove\` \`pointerup\` \`pointercancel\` \`pointerenter\` \`pointerleave\` \`wheel\` | finger, mouse, pen | [Mouse, ungli, pen: pointer events](#/c/js/js-ev-pointer) |
| \`dragstart\` \`dragover\` \`drop\` \`dragend\` | drag and drop | [Cards wala board (Trello, Jira jaisa)](#/c/js/js-big-kanban), [Files: padhna, banana, download, drop](#/c/js/js-br-files) |
| \`scroll\` \`scrollend\` \`resize\` \`load\` \`DOMContentLoaded\` \`beforeunload\` \`pagehide\` \`visibilitychange\` \`online\` \`offline\` \`storage\` \`hashchange\` \`popstate\` \`message\` | window aur page | [Page ke events: load, scroll, resize, chhodna](#/c/js/js-ev-page), [Browser jo khud karta hai use roko](#/c/js/js-ev-default) |
| \`CustomEvent\` \`AbortController\` \`signal\` \`once\` \`passive\` \`capture\` | apne events, options | [Suno: addEventListener](#/c/js/js-ev-first), [Page ke events: load, scroll, resize, chhodna](#/c/js/js-ev-page) |` },
    { h: { en: 'Forms', hi: 'Forms' } },
    { en: `| Name | What it does | Lesson |
|---|---|---|
| \`FormData\` \`elements\` \`value\` \`checked\` \`files\` \`selectedOptions\` | read a form | [Read forms: value, checked, FormData](#/c/js/js-form-read), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |
| \`checkValidity\` \`reportValidity\` \`setCustomValidity\` \`validity\` \`validationMessage\` | check it | [Check forms: help instead of scolding](#/c/js/js-form-validate), [The page: commands hardly anybody uses](#/c/js/js-rare-dom) |
| \`requestSubmit\` \`showPicker\` \`select\` \`setSelectionRange\` | send, open, mark | [The page: commands hardly anybody uses](#/c/js/js-rare-dom), [Read forms: value, checked, FormData](#/c/js/js-form-read) |`, hi: `| Naam | Kya karta hai | Lesson |
|---|---|---|
| \`FormData\` \`elements\` \`value\` \`checked\` \`files\` \`selectedOptions\` | form padho | [Forms padhna: value, checked, FormData](#/c/js/js-form-read), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |
| \`checkValidity\` \`reportValidity\` \`setCustomValidity\` \`validity\` \`validationMessage\` | check karo | [Forms jaanchna: daantne ki jagah madad](#/c/js/js-form-validate), [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom) |
| \`requestSubmit\` \`showPicker\` \`select\` \`setSelectionRange\` | bhejo, kholo, mark karo | [Page: commands jo shayad hi koi use kare](#/c/js/js-rare-dom), [Forms padhna: value, checked, FormData](#/c/js/js-form-read) |` },
  ],
};
