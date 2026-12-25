export default {
  id: 'challenge-short',
  title: { en: 'One line is enough', hi: 'Ek line kaafi hai' },
  blocks: [
    { en: 'Each task can be solved with **one** declaration. The check counts. Which one is it?', hi: 'Har kaam **ek** declaration se. Check ginta hai. Kaunsi hai?' },
    { exercise: { task: { en: 'The photo is squeezed. Make it natural without changing its size.', hi: 'Photo dabi hai. Size badle bina theek karo.' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".i {\\n  object-fit: cover;\\n}") && ck(["loose",["js:(SRC.match(/:(?!:)[^;{}]+;?/g) || []).length === 1","Only one declaration","Sirf ek declaration"]]);', solution: `.i {
  object-fit: cover;
}` } },
    { exercise: { task: { en: 'The text breaks into two lines of nearly equal length.', hi: 'Text lagbhag barabar lines mein toote.' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".t {\\n  text-wrap: balance;\\n}") && ck(["loose",["js:(SRC.match(/:(?!:)[^;{}]+;?/g) || []).length === 1","Only one declaration","Sirf ek declaration"]]);', solution: `.t {
  text-wrap: balance;
}` } },
    { exercise: { task: { en: 'The two points of the list turn `crimson`, the words stay.', hi: 'List ke do point `crimson`, shabd wahi.' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".l li::marker {\\n  color: crimson;\\n}");', solution: `.l li::marker {
  color: crimson;
}` } },
    { exercise: { task: { en: 'The text in two columns.', hi: 'Text do column mein.' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".t {\\n  columns: 2;\\n}") && ck(["loose",["js:(SRC.match(/:(?!:)[^;{}]+;?/g) || []).length === 1","Only one declaration","Sirf ek declaration"]]);', solution: `.t {
  columns: 2;
}` } },
    { exercise: { task: { en: 'The photo is black and white.', hi: 'Photo black and white.' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".i {\\n  filter: grayscale(1);\\n}");', solution: `.i {
  filter: grayscale(1);
}` } },
    { exercise: { task: { en: 'The text cannot be marked with the mouse.', hi: 'Text mouse se select na ho.' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".t {\\n  user-select: none;\\n}");', solution: `.t {
  user-select: none;
}` } },
    { exercise: { task: { en: 'Everything in `.stage` is one and a half times as large, and takes the room for it.', hi: '`.stage` ka sab dedh guna bada, aur utni jagah le.' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".stage {\\n  zoom: 1.5;\\n}");', solution: `.stage {
  zoom: 1.5;
}` } },
    { exercise: { task: { en: 'The long text stays in one line and is cut at the edge of `.t` … two of the three words are given. Which one is missing?', hi: 'Lamba text ek line mein, `.t` ke kinare par kata … teen mein se do shabd diye hain. Kaunsa baaki?' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: `.t {
  overflow: hidden;
  text-overflow: ellipsis;
}`, test: 'return sheet(".t {\\n  overflow: hidden;\\n  text-overflow: ellipsis;\\n  white-space: nowrap;\\n}");', solution: `.t {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}` } },
    { exercise: { task: { en: 'The photo stands on the right, and the text flows around it on its left. (It comes before the list.)', hi: 'Photo right mein, text left se bahe. (List se pehle hai.)' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".i {\\n  float: right;\\n}");', solution: `.i {
  float: right;
}` } },
    { exercise: { task: { en: 'The two lines of the list side by side.', hi: 'List ki do lines saath-saath.' }, html: `<style data-cs>
@layer base {
  .stage { width: 300px; } .i { width: 200px; height: 90px; }
}
</style>
<div class="stage"><p class="t">The boat leaves at six, and nobody is awake except the cat.</p><img class="i" src="photos/cat.jpg" alt="Cat"><ul class="l"><li>One</li><li>Two</li></ul></div>`, starter: '', test: 'return sheet(".l {\\n  display: flex;\\n}") && ck(["loose",["js:(SRC.match(/:(?!:)[^;{}]+;?/g) || []).length === 1","Only one declaration","Sirf ek declaration"]]);', solution: `.l {
  display: flex;
}` } },
  ],
};
