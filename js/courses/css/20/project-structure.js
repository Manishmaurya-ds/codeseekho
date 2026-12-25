export default {
  id: 'project-structure',
  title: { en: 'Files and layers of a large site', hi: 'Badi site ki files aur layers' },
  blocks: [
    { en: 'A plan that has proved itself, from general to special. One line at the very top says who is stronger, no matter in which order the files arrive.', hi: 'Aazmaya hua plan, aam se khaas tak. Sabse upar ki ek line batati hai kaun taakatwar, files kisi bhi order mein aayen.' },
    { title: { en: 'css/site.css', hi: 'css/site.css' }, code: `@layer reset, tokens, base, layout, components, utilities;

@import url("reset.css") layer(reset);
@import url("tokens.css") layer(tokens);
@import url("base.css") layer(base);
@import url("layout.css") layer(layout);
@import url("components/button.css") layer(components);
@import url("components/card.css") layer(components);
@import url("utilities.css") layer(utilities);`, run: false },
    { how: { en: 'Before the site goes online a **bundler** joins all of it into one file, so the slow `@import` disappears. A utility such as `.hidden` beats every component, without `!important`.', hi: 'Online hone se pehle **bundler** sab ek file mein jodta hai, slow `@import` gayab. `.hidden` jaisi utility har component ko harati hai, bina `!important`.' } },
    { exercise: { task: { en: 'Order `components, utilities`. In components: `.btn` `inline-block`, `navy`, `white`. In utilities: `.hidden` is not there. The utility wins although it stands first in the file.', hi: 'Order `components, utilities`. Components mein: `.btn` `inline-block`, `navy`, `white`. Utilities mein: `.hidden` gayab. Utility jeete, chahe file mein pehle ho.' }, html: '<button class="btn hidden">Old button</button><button class="btn">Buy</button>', starter: '', test: 'return sheet("@layer components, utilities;\\n@layer utilities {\\n  .hidden {\\n    display: none;\\n  }\\n}\\n@layer components {\\n  .btn {\\n    display: inline-block;\\n    background: navy;\\n    color: white;\\n  }\\n}");', solution: `@layer components, utilities;
@layer utilities {
  .hidden {
    display: none;
  }
}
@layer components {
  .btn {
    display: inline-block;
    background: navy;
    color: white;
  }
}` } },
    { exercise: { task: { en: 'CSS from a foreign library (a calendar, a map) goes into the weakest layer, so that yours always wins: `@import url("https://example.org/map.css") layer(vendor);` after the order `vendor, mine`.', hi: 'Bahar ki library (calendar, map) ki CSS sabse kamzor layer mein, taaki tumhari jeete: order `vendor, mine` ke baad `@import url("https://example.org/map.css") layer(vendor);`.' }, html: '<button class="btn hidden">Old button</button><button class="btn">Buy</button>', starter: '', test: 'return ck(["loose",["src:/@layer\\\\s+vendor\\\\s*,\\\\s*mine\\\\s*;/","First the order: @layer vendor, mine;","Pehle order: @layer vendor, mine;"],["src:/@import\\\\s+(url\\\\()?\\"https:\\\\/\\\\/example\\\\.org\\\\/map\\\\.css\\"\\\\)?\\\\s+layer\\\\(\\\\s*vendor\\\\s*\\\\)\\\\s*;/","Then the import with layer(vendor)","Phir layer(vendor) ke saath import"]]);', solution: `@layer vendor, mine;
@import url("https://example.org/map.css") layer(vendor);` } },
  ],
};
