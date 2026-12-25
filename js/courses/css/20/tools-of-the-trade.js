export default {
  id: 'tools-of-the-trade',
  title: { en: 'Tools: formatter, linter, bundler', hi: 'Tools: formatter, linter, bundler' },
  blocks: [
    { en: `| Tool | Its job | Names |
|---|---|---|
| Formatter | spaces and lines always alike | Prettier |
| Linter | finds mistakes and house rules | Stylelint |
| PostCSS | small programs that change CSS | Autoprefixer, postcss-preset-env |
| Bundler, minifier | many files into one small one | Lightning CSS, Vite, esbuild |
| Utility framework | ready utilities, only those you use | Tailwind CSS |
| CSS Modules | gives classes unique names, so nothing collides | part of many bundlers |
| CSS-in-JS | styles beside the component in JavaScript | styled-components, vanilla-extract |

First learn CSS. Every tool in this table is easy then, and none of them helps without it.`, hi: `| Tool | Kaam | Naam |
|---|---|---|
| Formatter | space aur lines hamesha ek jaise | Prettier |
| Linter | galtiyan aur ghar ke niyam | Stylelint |
| PostCSS | chhote program jo CSS badalte hain | Autoprefixer, postcss-preset-env |
| Bundler, minifier | bahut files ek chhoti mein | Lightning CSS, Vite, esbuild |
| Utility framework | taiyaar utilities, sirf jo use ho | Tailwind CSS |
| CSS Modules | classes ko anokhe naam, takraav nahi | bahut bundler ka hissa |
| CSS-in-JS | JavaScript mein component ke paas styles | styled-components, vanilla-extract |

Pehle CSS seekho. Phir is table ka har tool aasaan, aur CSS ke bina koi kaam ka nahi.` },
    { exercise: { task: { en: 'The linter complains: *duplicate property*, *unknown unit*, *hex too long*. Repair all three.', hi: 'Linter shikayat karta hai: *duplicate property*, *unknown unit*, *hex too long*. Teeno theek karo.' }, html: '<div class="card">Card</div><a class="btn" href="#x">Go</a>', starter: `.card {
  color: navy;
  color: navy;
  padding: 20xp;
  background: #ffee0;
}`, test: 'return sheet(".card {\\n  color: navy;\\n  padding: 20px;\\n  background: #ffee00;\\n}") && ck(["loose",["!src:/color:[^;]*;\\\\s*color:/","One of the two color lines is too much","Do color lines mein se ek zyada"]]);', solution: `.card {
  color: navy;
  padding: 20px;
  background: #ffee00;
}` } },
    { exercise: { task: { en: 'The linter complains: *selector too heavy*, *!important*. Say the same with one class.', hi: 'Linter shikayat karta hai: *selector too heavy*, *!important*. Wahi ek class se bolo.' }, html: '<div class="card">Card</div><a class="btn" href="#x">Go</a>', starter: `html body a.btn.btn {
  color: crimson !important;
}`, test: 'return sheet(".btn {\\n  color: crimson;\\n}") && ck(["loose",["!src:/important|html|body/","One class is enough","Ek class kaafi hai"]]);', solution: `.btn {
  color: crimson;
}` } },
    { quiz: [{ q: { en: 'CSS Modules turn `.title` into `.Card_title__x7f3a`. Why?', hi: 'CSS Modules `.title` ko `.Card_title__x7f3a` banata hai. Kyun?' }, options: [{ en: 'To save space', hi: 'Jagah bachane' }, { en: 'So that two files may both use `.title` without disturbing each other', hi: 'Taaki do files `.title` use karein, bina takraye' }, { en: 'For the search engine', hi: 'Search engine ke liye' }], answer: 1, why: { en: 'Every component gets its own name.', hi: 'Har component ko apna naam.' } }] },
  ],
};
