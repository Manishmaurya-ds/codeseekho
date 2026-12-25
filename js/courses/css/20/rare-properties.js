export default {
  id: 'rare-properties',
  title: { en: 'The last drawer: rare properties', hi: 'Aakhri daraaz: rare properties' },
  blocks: [
    { en: 'For completeness: words that you need once in five years. Some work only in one browser yet; the others skip them.', hi: 'Poora karne ke liye: shabd jo paanch saal mein ek baar chahiye. Kuch abhi sirf ek browser mein; baaki chhod dete hain.' },
    { exercise: { task: { en: 'The text keeps `18px` distance from the round moon: `.moon` floats left, `shape-outside: circle()`, `shape-margin: 18px`.', hi: 'Text gol chaand se `18px` door: `.moon` left float, `shape-outside: circle()`, `shape-margin: 18px`.' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".moon {\\n  float: left;\\n  shape-outside: circle();\\n  shape-margin: 18px;\\n}");', solution: `.moon {
  float: left;
  shape-outside: circle();
  shape-margin: 18px;
}` } },
    { exercise: { task: { en: 'The underline of `u` begins `4px` later and ends earlier: `text-decoration-inset: 4px`.', hi: '`u` ki underline `4px` baad shuru aur pehle khatam: `text-decoration-inset: 4px`.' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".u u {\\n  text-decoration-inset: 4px;\\n}");', solution: `.u u {
  text-decoration-inset: 4px;
}` } },
    { exercise: { task: { en: 'The letters of `.fit` grow until the line is full: `text-fit: grow` (planned).', hi: '`.fit` ke akshar tab tak badhen jab tak line bhare: `text-fit: grow` (plan mein).' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".fit {\\n  text-fit: grow;\\n}");', solution: `.fit {
  text-fit: grow;
}` } },
    { exercise: { task: { en: 'Corners with one word for each corner of the reading direction: `.gal` with `border-radius: 30px`, `corner-start-end-shape: scoop`, `corner-end-start-shape: scoop`.', hi: 'Padhne ki disha ke har kone ka shabd: `.gal` par `border-radius: 30px`, `corner-start-end-shape: scoop`, `corner-end-start-shape: scoop`.' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".gal {\\n  border-radius: 30px;\\n  corner-start-end-shape: scoop;\\n  corner-end-start-shape: scoop;\\n}");', solution: `.gal {
  border-radius: 30px;
  corner-start-end-shape: scoop;
  corner-end-start-shape: scoop;
}` } },
    { exercise: { task: { en: 'Two corners at once: `border-radius: 30px`, at the end of the block (below) `corner-block-end-shape: bevel`, at the start of the line `corner-inline-start-shape: notch` (the later one wins).', hi: 'Do kone ek saath: `border-radius: 30px`, block ke ant (neeche) `corner-block-end-shape: bevel`, line ke shuru mein `corner-inline-start-shape: notch` (baad wala jeet-ta hai).' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".gal {\\n  border-radius: 30px;\\n  corner-block-end-shape: bevel;\\n  corner-inline-start-shape: notch;\\n}");', solution: `.gal {
  border-radius: 30px;
  corner-block-end-shape: bevel;
  corner-inline-start-shape: notch;
}` } },
    { exercise: { task: { en: 'The last corner: `corner-end-end-shape: squircle` with `border-radius: 40px`.', hi: 'Aakhri kona: `corner-end-end-shape: squircle`, `border-radius: 40px`.' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".gal {\\n  border-radius: 40px;\\n  corner-end-end-shape: squircle;\\n}");', solution: `.gal {
  border-radius: 40px;
  corner-end-end-shape: squircle;
}` } },
    { exercise: { task: { en: 'A sharp picture on a sharp screen: `.shot` with `image-resolution: from-image` (planned).', hi: 'Tez screen par tez picture: `.shot` par `image-resolution: from-image` (plan mein).' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".shot {\\n  image-resolution: from-image;\\n}");', solution: `.shot {
  image-resolution: from-image;
}` } },
    { exercise: { task: { en: 'The text clips after three lines, the official way of the future: `.float` with `max-lines: 3` and `continue: discard`.', hi: 'Teen lines ke baad text kate, kal ka official tareeka: `.float` par `max-lines: 3`, `continue: discard`.' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".float {\\n  max-lines: 3;\\n  continue: discard;\\n}");', solution: `.float {
  max-lines: 3;
  continue: discard;
}` } },
    { exercise: { task: { en: `Skip lines at certain places: \`text-decoration-skip: objects\`, and today's word \`text-decoration-skip-ink: none\` for \`.u u\`.`, hi: 'Kuch jagah underline chhodo: `.u u` par `text-decoration-skip: objects`, aaj ka shabd `text-decoration-skip-ink: none`.' }, html: `<style data-cs>
@layer base {
  .float { max-width: 320px; } .gal { width: 160px; padding: 20px; background: gold; }
}
</style>
<p class="u">Read <u>this title</u> now</p><div class="float"><img src="photos/moon.jpg" alt="Moon" width="110" class="moon">Text that flows around the moon, softly and in a circle, because somebody asked it to, line by line by line.</div><div class="line"></div><p class="jp">日本語とEnglish</p><h2 class="fit">Fill the line</h2><div class="gal">One</div><img src="photos/city.jpg" alt="City" width="150" class="shot">`, starter: '', test: 'return sheet(".u u {\\n  text-decoration-skip: objects;\\n  text-decoration-skip-ink: none;\\n}");', solution: `.u u {
  text-decoration-skip: objects;
  text-decoration-skip-ink: none;
}` } },
  ],
};
