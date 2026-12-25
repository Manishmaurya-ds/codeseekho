export default {
  id: 'css-a-z-functions',
  title: { en: 'All functions, @-rules and units', hi: 'Saare functions, @-rules aur units' },
  blocks: [
    { h: { en: 'Functions', hi: 'Functions' } },
    { en: `| Function | Lesson |
|---|---|
| \`abs()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`acos()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`alpha()\` | [The newest words of CSS](#/c/css/newest-words) |
| \`anchor()\` | [A bubble at its button: anchor positioning](#/c/css/anchored-boxes) |
| \`anchor-size()\` | [A bubble at its button: anchor positioning](#/c/css/anchored-boxes) |
| \`asin()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`atan()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`atan2()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`attr()\` | [Things that are not in the HTML: before and after](#/c/css/before-and-after) |
| \`blur()\` | [Does the browser know it? @supports](#/c/css/supports-questions) |
| \`brightness()\` | [Photo filters](#/c/css/photo-filters) |
| \`calc()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`calc-size()\` | [As wide as the text: min-content, max-content, fit-content](#/c/css/content-sizes) |
| \`circle()\` | [Cut shapes with clip-path](#/c/css/cut-shapes) |
| \`clamp()\` | [The smaller one, the larger one, in between](#/c/css/min-max-clamp) |
| \`color()\` | [The modern way: oklch and lab](#/c/css/colour-oklch) |
| \`color-mix()\` | [Mix and change colours](#/c/css/mixing-colours) |
| \`conic-gradient()\` | [Gradients in circles](#/c/css/round-gradients) |
| \`contrast()\` | [Photo filters](#/c/css/photo-filters) |
| \`cos()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`counter()\` | [Counting with CSS](#/c/css/css-counters) |
| \`counters()\` | [Counting with CSS](#/c/css/css-counters) |
| \`cross-fade()\` | [Sharp pictures and mixed pictures](#/c/css/image-functions) |
| \`cubic-bezier()\` | [The rhythm of movement: easing](#/c/css/easing) |
| \`drop-shadow()\` | [Photo filters](#/c/css/photo-filters) |
| \`element()\` | [Sharp pictures and mixed pictures](#/c/css/image-functions) |
| \`ellipse()\` | [Cut shapes with clip-path](#/c/css/cut-shapes) |
| \`env()\` | [CSS outside of the browser](#/c/css/desktop-apps-css) |
| \`exp()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`fit-content()\` | [Columns in every form](#/c/css/grid-columns) |
| \`grayscale()\` | [Photo filters](#/c/css/photo-filters) |
| \`hsl()\` | [Think like a painter: hsl and hwb](#/c/css/colour-hsl) |
| \`hsla()\` | [Think like a painter: hsl and hwb](#/c/css/colour-hsl) |
| \`hue-rotate()\` | [Photo filters](#/c/css/photo-filters) |
| \`hwb()\` | [Think like a painter: hsl and hwb](#/c/css/colour-hsl) |
| \`hypot()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`image()\` | [The newest words of CSS](#/c/css/newest-words) |
| \`image-set()\` | [Sharp pictures and mixed pictures](#/c/css/image-functions) |
| \`inherit()\` | [Values from the HTML, the phone and a condition](#/c/css/attr-env-if) |
| \`inset()\` | [Cut shapes with clip-path](#/c/css/cut-shapes) |
| \`invert()\` | [Photo filters](#/c/css/photo-filters) |
| \`lab()\` | [The modern way: oklch and lab](#/c/css/colour-oklch) |
| \`layer()\` | [Files and layers of a large site](#/c/css/project-structure) |
| \`lch()\` | [The modern way: oklch and lab](#/c/css/colour-oklch) |
| \`leader()\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`light-dark()\` | [The whole kit in the dark](#/c/css/kit-dark) |
| \`linear()\` | [The rhythm of movement: easing](#/c/css/easing) |
| \`linear-gradient()\` | [Gradients along a line](#/c/css/linear-gradients) |
| \`log()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`matrix()\` | [The long form: transform](#/c/css/transform-functions) |
| \`matrix3d()\` | [The newest words of CSS](#/c/css/newest-words) |
| \`max()\` | [The smaller one, the larger one, in between](#/c/css/min-max-clamp) |
| \`min()\` | [The smaller one, the larger one, in between](#/c/css/min-max-clamp) |
| \`minmax()\` | [A story like in a printed magazine](#/c/css/site-magazine) |
| \`mod()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`oklab()\` | [The modern way: oklch and lab](#/c/css/colour-oklch) |
| \`oklch()\` | [The modern way: oklch and lab](#/c/css/colour-oklch) |
| \`opacity()\` | [Photo filters](#/c/css/photo-filters) |
| \`paint()\` | [Mark words, paint with a program](#/c/css/js-highlight-paint) |
| \`palette-mix()\` | [The newest words of CSS](#/c/css/newest-words) |
| \`param()\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`path()\` | [Along a path: offset-path](#/c/css/motion-paths) |
| \`perspective()\` | [Into the depth: 3D](#/c/css/into-depth) |
| \`polygon()\` | [Cut shapes with clip-path](#/c/css/cut-shapes) |
| \`pow()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`radial-gradient()\` | [Gradients in circles](#/c/css/round-gradients) |
| \`random()\` | [Values from the HTML, the phone and a condition](#/c/css/attr-env-if) |
| \`random-item()\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`ray()\` | [Along a path: offset-path](#/c/css/motion-paths) |
| \`rect()\` | [Cut shapes with clip-path](#/c/css/cut-shapes) |
| \`rem()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`repeating-conic-gradient()\` | [Patterns without a picture](#/c/css/patterns) |
| \`repeating-linear-gradient()\` | [A picture as the border](#/c/css/picture-borders) |
| \`repeating-radial-gradient()\` | [Patterns without a picture](#/c/css/patterns) |
| \`rgb()\` | [Red, green, blue as numbers](#/c/css/colour-rgb) |
| \`rgba()\` | [Red, green, blue as numbers](#/c/css/colour-rgb) |
| \`rotate()\` | [The long form: transform](#/c/css/transform-functions) |
| \`rotate3d()\` | [Into the depth: 3D](#/c/css/into-depth) |
| \`rotateX()\` | [A cube you can walk around](#/c/css/cube-3d) |
| \`rotateY()\` | [A cube you can walk around](#/c/css/cube-3d) |
| \`rotateZ()\` | [Into the depth: 3D](#/c/css/into-depth) |
| \`round()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`saturate()\` | [Photo filters](#/c/css/photo-filters) |
| \`scale()\` | [Python writes the variables](#/c/css/py-tokens) |
| \`scale3d()\` | [Into the depth: 3D](#/c/css/into-depth) |
| \`scaleX()\` | [The long form: transform](#/c/css/transform-functions) |
| \`scaleY()\` | [The long form: transform](#/c/css/transform-functions) |
| \`scaleZ()\` | [The newest words of CSS](#/c/css/newest-words) |
| \`scroll()\` | [Animations driven by scrolling](#/c/css/scroll-driven) |
| \`sepia()\` | [Photo filters](#/c/css/photo-filters) |
| \`sign()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`sin()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`skew()\` | [The long form: transform](#/c/css/transform-functions) |
| \`skewX()\` | [The long form: transform](#/c/css/transform-functions) |
| \`skewY()\` | [The long form: transform](#/c/css/transform-functions) |
| \`sqrt()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`steps()\` | [A film from one picture: steps](#/c/css/sprite-film) |
| \`symbols()\` | [Your own numbers: @counter-style](#/c/css/own-counter-style) |
| \`tan()\` | [Rounding, remainders, roots and waves](#/c/css/maths-functions) |
| \`target-counter()\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`target-counters()\` | [The newest words of CSS](#/c/css/newest-words) |
| \`target-text()\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`translate()\` | [The long form: transform](#/c/css/transform-functions) |
| \`translate3d()\` | [Into the depth: 3D](#/c/css/into-depth) |
| \`translateX()\` | [The long form: transform](#/c/css/transform-functions) |
| \`translateY()\` | [The long form: transform](#/c/css/transform-functions) |
| \`translateZ()\` | [A cube you can walk around](#/c/css/cube-3d) |
| \`var()\` | [Buttons that a team can live with](#/c/css/kit-buttons) |
| \`view()\` | [Animations driven by scrolling](#/c/css/scroll-driven) |
| \`xywh()\` | [Cut shapes with clip-path](#/c/css/cut-shapes) |`, hi: `| Function | Lesson |
|---|---|
| \`abs()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`acos()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`alpha()\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`anchor()\` | [Button ke paas bubble: anchor positioning](#/c/css/anchored-boxes) |
| \`anchor-size()\` | [Button ke paas bubble: anchor positioning](#/c/css/anchored-boxes) |
| \`asin()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`atan()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`atan2()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`attr()\` | [Jo HTML mein nahi: before aur after](#/c/css/before-and-after) |
| \`blur()\` | [Browser jaanta hai? @supports](#/c/css/supports-questions) |
| \`brightness()\` | [Photo filter](#/c/css/photo-filters) |
| \`calc()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`calc-size()\` | [Text jitna chauda: min-content, max-content, fit-content](#/c/css/content-sizes) |
| \`circle()\` | [clip-path se shape kaato](#/c/css/cut-shapes) |
| \`clamp()\` | [Chhota wala, bada wala, beech mein](#/c/css/min-max-clamp) |
| \`color()\` | [Naya tareeka: oklch aur lab](#/c/css/colour-oklch) |
| \`color-mix()\` | [Rang milao aur badlo](#/c/css/mixing-colours) |
| \`conic-gradient()\` | [Gole wale gradient](#/c/css/round-gradients) |
| \`contrast()\` | [Photo filter](#/c/css/photo-filters) |
| \`cos()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`counter()\` | [CSS se ginna](#/c/css/css-counters) |
| \`counters()\` | [CSS se ginna](#/c/css/css-counters) |
| \`cross-fade()\` | [Tez pictures aur mili pictures](#/c/css/image-functions) |
| \`cubic-bezier()\` | [Harkat ki taal: easing](#/c/css/easing) |
| \`drop-shadow()\` | [Photo filter](#/c/css/photo-filters) |
| \`element()\` | [Tez pictures aur mili pictures](#/c/css/image-functions) |
| \`ellipse()\` | [clip-path se shape kaato](#/c/css/cut-shapes) |
| \`env()\` | [Browser ke bahar CSS](#/c/css/desktop-apps-css) |
| \`exp()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`fit-content()\` | [Har tarah ke column](#/c/css/grid-columns) |
| \`grayscale()\` | [Photo filter](#/c/css/photo-filters) |
| \`hsl()\` | [Painter ki tarah socho: hsl aur hwb](#/c/css/colour-hsl) |
| \`hsla()\` | [Painter ki tarah socho: hsl aur hwb](#/c/css/colour-hsl) |
| \`hue-rotate()\` | [Photo filter](#/c/css/photo-filters) |
| \`hwb()\` | [Painter ki tarah socho: hsl aur hwb](#/c/css/colour-hsl) |
| \`hypot()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`image()\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`image-set()\` | [Tez pictures aur mili pictures](#/c/css/image-functions) |
| \`inherit()\` | [HTML, phone aur shart se value](#/c/css/attr-env-if) |
| \`inset()\` | [clip-path se shape kaato](#/c/css/cut-shapes) |
| \`invert()\` | [Photo filter](#/c/css/photo-filters) |
| \`lab()\` | [Naya tareeka: oklch aur lab](#/c/css/colour-oklch) |
| \`layer()\` | [Badi site ki files aur layers](#/c/css/project-structure) |
| \`lch()\` | [Naya tareeka: oklch aur lab](#/c/css/colour-oklch) |
| \`leader()\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`light-dark()\` | [Poora kit andhere mein](#/c/css/kit-dark) |
| \`linear()\` | [Harkat ki taal: easing](#/c/css/easing) |
| \`linear-gradient()\` | [Line ke saath gradient](#/c/css/linear-gradients) |
| \`log()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`matrix()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`matrix3d()\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`max()\` | [Chhota wala, bada wala, beech mein](#/c/css/min-max-clamp) |
| \`min()\` | [Chhota wala, bada wala, beech mein](#/c/css/min-max-clamp) |
| \`minmax()\` | [Chhapi magazine jaisi kahani](#/c/css/site-magazine) |
| \`mod()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`oklab()\` | [Naya tareeka: oklch aur lab](#/c/css/colour-oklch) |
| \`oklch()\` | [Naya tareeka: oklch aur lab](#/c/css/colour-oklch) |
| \`opacity()\` | [Photo filter](#/c/css/photo-filters) |
| \`paint()\` | [Shabd mark karo, program se rango](#/c/css/js-highlight-paint) |
| \`palette-mix()\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`param()\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`path()\` | [Raaste ke saath: offset-path](#/c/css/motion-paths) |
| \`perspective()\` | [Gehraai mein: 3D](#/c/css/into-depth) |
| \`polygon()\` | [clip-path se shape kaato](#/c/css/cut-shapes) |
| \`pow()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`radial-gradient()\` | [Gole wale gradient](#/c/css/round-gradients) |
| \`random()\` | [HTML, phone aur shart se value](#/c/css/attr-env-if) |
| \`random-item()\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`ray()\` | [Raaste ke saath: offset-path](#/c/css/motion-paths) |
| \`rect()\` | [clip-path se shape kaato](#/c/css/cut-shapes) |
| \`rem()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`repeating-conic-gradient()\` | [Bina picture ke pattern](#/c/css/patterns) |
| \`repeating-linear-gradient()\` | [Picture ka border](#/c/css/picture-borders) |
| \`repeating-radial-gradient()\` | [Bina picture ke pattern](#/c/css/patterns) |
| \`rgb()\` | [Red, green, blue number mein](#/c/css/colour-rgb) |
| \`rgba()\` | [Red, green, blue number mein](#/c/css/colour-rgb) |
| \`rotate()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`rotate3d()\` | [Gehraai mein: 3D](#/c/css/into-depth) |
| \`rotateX()\` | [Cube jiske charon taraf ghoom sako](#/c/css/cube-3d) |
| \`rotateY()\` | [Cube jiske charon taraf ghoom sako](#/c/css/cube-3d) |
| \`rotateZ()\` | [Gehraai mein: 3D](#/c/css/into-depth) |
| \`round()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`saturate()\` | [Photo filter](#/c/css/photo-filters) |
| \`scale()\` | [Python variables likhta hai](#/c/css/py-tokens) |
| \`scale3d()\` | [Gehraai mein: 3D](#/c/css/into-depth) |
| \`scaleX()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`scaleY()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`scaleZ()\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`scroll()\` | [Scroll se chalti animation](#/c/css/scroll-driven) |
| \`sepia()\` | [Photo filter](#/c/css/photo-filters) |
| \`sign()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`sin()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`skew()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`skewX()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`skewY()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`sqrt()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`steps()\` | [Ek picture se film: steps](#/c/css/sprite-film) |
| \`symbols()\` | [Apne number: @counter-style](#/c/css/own-counter-style) |
| \`tan()\` | [Round, bacha hua, root aur waves](#/c/css/maths-functions) |
| \`target-counter()\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`target-counters()\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`target-text()\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`translate()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`translate3d()\` | [Gehraai mein: 3D](#/c/css/into-depth) |
| \`translateX()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`translateY()\` | [Lamba roop: transform](#/c/css/transform-functions) |
| \`translateZ()\` | [Cube jiske charon taraf ghoom sako](#/c/css/cube-3d) |
| \`var()\` | [Button jinke saath team reh sake](#/c/css/kit-buttons) |
| \`view()\` | [Scroll se chalti animation](#/c/css/scroll-driven) |
| \`xywh()\` | [clip-path se shape kaato](#/c/css/cut-shapes) |` },
    { h: { en: '@-rules', hi: '@-rules' } },
    { en: `| Rule | Lesson |
|---|---|
| \`@apply\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`@charset\` | [Two old rules at the top of a file](#/c/css/namespaces-charset) |
| \`@container\` | [Ask the box, not the screen](#/c/css/container-questions) |
| \`@contents\` | [The newest words of CSS](#/c/css/newest-words) |
| \`@counter-style\` | [Your own numbers: @counter-style](#/c/css/own-counter-style) |
| \`@custom-media\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`@document\` | [Names from the museum, and from tomorrow](#/c/css/rare-names) |
| \`@font-face\` | [Bring your own font: @font-face](#/c/css/loading-fonts) |
| \`@font-feature-values\` | [Small capitals, old numbers, real fractions](#/c/css/font-variants) |
| \`@font-palette-values\` | [Switches inside of a font](#/c/css/font-secrets) |
| \`@function\` | [Your own CSS functions: @function](#/c/css/own-functions) |
| \`@import\` | [Files and layers of a large site](#/c/css/project-structure) |
| \`@keyframes\` | [Project: an opening that lives](#/c/css/project-animated-hero) |
| \`@layer\` | [Order without fighting: @layer](#/c/css/layers) |
| \`@media\` | [What can the device do?](#/c/css/device-abilities) |
| \`@mixin\` | [Sass: what it was good for, and what CSS can do itself now](#/c/css/sass-to-css) |
| \`@namespace\` | [Two old rules at the top of a file](#/c/css/namespaces-charset) |
| \`@page\` | [The sheet: @page](#/c/css/page-rule) |
| \`@position-try\` | [A bubble at its button: anchor positioning](#/c/css/anchored-boxes) |
| \`@private\` | [The newest words of CSS](#/c/css/newest-words) |
| \`@property\` | [Variables with a type: @property](#/c/css/registered-properties) |
| \`@scope\` | [Styles for one corner of the page: @scope](#/c/css/scope-rule) |
| \`@starting-style\` | [Come in and go out: @starting-style](#/c/css/appear-disappear) |
| \`@supports\` | [Does the browser know it? @supports](#/c/css/supports-questions) |
| \`@view-transition\` | [From page to page: view transitions](#/c/css/page-transitions) |`, hi: `| Rule | Lesson |
|---|---|
| \`@apply\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`@charset\` | [File ke upar ke do purane rules](#/c/css/namespaces-charset) |
| \`@container\` | [Screen se nahi, box se poochho](#/c/css/container-questions) |
| \`@contents\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`@counter-style\` | [Apne number: @counter-style](#/c/css/own-counter-style) |
| \`@custom-media\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`@document\` | [Museum ke naam, aur kal ke](#/c/css/rare-names) |
| \`@font-face\` | [Apna font lao: @font-face](#/c/css/loading-fonts) |
| \`@font-feature-values\` | [Chhote bade-akshar, purane number, asli bhinn](#/c/css/font-variants) |
| \`@font-palette-values\` | [Font ke andar ke switch](#/c/css/font-secrets) |
| \`@function\` | [Apne CSS functions: @function](#/c/css/own-functions) |
| \`@import\` | [Badi site ki files aur layers](#/c/css/project-structure) |
| \`@keyframes\` | [Project: zinda pehli screen](#/c/css/project-animated-hero) |
| \`@layer\` | [Bina ladai ke order: @layer](#/c/css/layers) |
| \`@media\` | [Device kya kar sakta hai?](#/c/css/device-abilities) |
| \`@mixin\` | [Sass: kis kaam ka tha, aur ab CSS khud kya karti hai](#/c/css/sass-to-css) |
| \`@namespace\` | [File ke upar ke do purane rules](#/c/css/namespaces-charset) |
| \`@page\` | [Kaagaz: @page](#/c/css/page-rule) |
| \`@position-try\` | [Button ke paas bubble: anchor positioning](#/c/css/anchored-boxes) |
| \`@private\` | [CSS ke sabse naye shabd](#/c/css/newest-words) |
| \`@property\` | [Type wale variables: @property](#/c/css/registered-properties) |
| \`@scope\` | [Page ke ek kone ke styles: @scope](#/c/css/scope-rule) |
| \`@starting-style\` | [Aana aur jaana: @starting-style](#/c/css/appear-disappear) |
| \`@supports\` | [Browser jaanta hai? @supports](#/c/css/supports-questions) |
| \`@view-transition\` | [Page se page: view transitions](#/c/css/page-transitions) |` },
    { h: { en: 'Units', hi: 'Units' } },
    { en: `| Unit | Lesson |
|---|---|
| \`cap\` | [Units that measure letters: ch, ex, cap, ic, lh](#/c/css/letter-units) |
| \`ch\` | [Units that measure letters: ch, ex, cap, ic, lh](#/c/css/letter-units) |
| \`cm\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`deg\` | [Gradients along a line](#/c/css/linear-gradients) |
| \`dpcm\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`dpi\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`dppx\` | [What can the device do?](#/c/css/device-abilities) |
| \`em\` | [Sizes that follow the letters: em and rem](#/c/css/em-and-rem) |
| \`ex\` | [Units that measure letters: ch, ex, cap, ic, lh](#/c/css/letter-units) |
| \`fr\` | [Columns in every form](#/c/css/grid-columns) |
| \`grad\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`Hz\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`ic\` | [Units that measure letters: ch, ex, cap, ic, lh](#/c/css/letter-units) |
| \`in\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`kHz\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`mm\` | [PDF project: an invoice](#/c/css/pdf-invoice-css) |
| \`ms\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`pc\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`pt\` | [PDF project: an invoice](#/c/css/pdf-invoice-css) |
| \`px\` | [Project: a price card like on real sites](#/c/css/project-price-card) |
| \`Q\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`rad\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`rem\` | [Sizes that follow the letters: em and rem](#/c/css/em-and-rem) |
| \`s\` | [How often, there and back, wait](#/c/css/animation-settings) |
| \`turn\` | [Centimetres, points, degrees, seconds](#/c/css/paper-units) |
| \`vh\` | [A watch brand, dark and quiet](#/c/css/site-watch) |
| \`vmax\` | [As big as the screen: vw, vh and their family](#/c/css/screen-units) |
| \`vmin\` | [As big as the screen: vw, vh and their family](#/c/css/screen-units) |
| \`vw\` | [A watch brand, dark and quiet](#/c/css/site-watch) |
| \`x\` | [Sharp pictures and mixed pictures](#/c/css/image-functions) |`, hi: `| Unit | Lesson |
|---|---|
| \`cap\` | [Akshar naapne wale unit: ch, ex, cap, ic, lh](#/c/css/letter-units) |
| \`ch\` | [Akshar naapne wale unit: ch, ex, cap, ic, lh](#/c/css/letter-units) |
| \`cm\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`deg\` | [Line ke saath gradient](#/c/css/linear-gradients) |
| \`dpcm\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`dpi\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`dppx\` | [Device kya kar sakta hai?](#/c/css/device-abilities) |
| \`em\` | [Aksharon ke saath chalne wale size: em aur rem](#/c/css/em-and-rem) |
| \`ex\` | [Akshar naapne wale unit: ch, ex, cap, ic, lh](#/c/css/letter-units) |
| \`fr\` | [Har tarah ke column](#/c/css/grid-columns) |
| \`grad\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`Hz\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`ic\` | [Akshar naapne wale unit: ch, ex, cap, ic, lh](#/c/css/letter-units) |
| \`in\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`kHz\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`mm\` | [PDF project: bill](#/c/css/pdf-invoice-css) |
| \`ms\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`pc\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`pt\` | [PDF project: bill](#/c/css/pdf-invoice-css) |
| \`px\` | [Project: asli site jaisa price card](#/c/css/project-price-card) |
| \`Q\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`rad\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`rem\` | [Aksharon ke saath chalne wale size: em aur rem](#/c/css/em-and-rem) |
| \`s\` | [Kitni baar, aana-jaana, rukna](#/c/css/animation-settings) |
| \`turn\` | [Centimetre, point, degree, second](#/c/css/paper-units) |
| \`vh\` | [Ghadi ka brand, gehra aur shaant](#/c/css/site-watch) |
| \`vmax\` | [Screen jitna: vw, vh aur unka parivaar](#/c/css/screen-units) |
| \`vmin\` | [Screen jitna: vw, vh aur unka parivaar](#/c/css/screen-units) |
| \`vw\` | [Ghadi ka brand, gehra aur shaant](#/c/css/site-watch) |
| \`x\` | [Tez pictures aur mili pictures](#/c/css/image-functions) |` },
  ],
};
