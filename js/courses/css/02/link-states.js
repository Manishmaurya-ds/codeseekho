export default {
  id: 'link-states',
  title: { en: 'The life of a link', hi: 'Link ki zindagi' },
  blocks: [
    { en: 'A link has several states: not visited, visited, mouse over it, pressed. If you style more than one, keep this order, otherwise a later rule covers an earlier one: **L**ink, **V**isited, **H**over, **A**ctive. Remember "**L**o**V**e, **HA**te".', hi: 'Link ki kai haalatein: nahi dekha, dekha hua, mouse upar, dabaya hua. Ek se zyada style karo to ye order rakho, warna baad wala rule pehle ko dhak deta hai: **L**ink, **V**isited, **H**over, **A**ctive. Yaad: "**L**o**V**e, **HA**te".' },
    { title: { en: 'All four states in the right order', hi: 'Chaaron haalatein sahi order mein' }, code: `a:link { color: royalblue; }
a:visited { color: purple; }
a:hover { color: crimson; }
a:active { color: orange; }`, html: '<p><a class="go" href="#a">Rooms</a> <a class="go" href="#b">Food</a> <a>Not a link yet</a></p>' },
    { how: { en: 'For privacy, `:visited` may change only colours: otherwise a page could find out where you have been.', hi: 'Privacy ke liye `:visited` sirf rang badal sakta hai: warna page jaan leta ki tum kahan-kahan gaye.' } },
    { exercise: { task: { en: 'Links that are not visited (`:link`) are `teal`, visited ones `gray`.', hi: 'Na dekhe links (`:link`) `teal`, dekhe hue `gray`.' }, html: '<p><a class="go" href="#a">Rooms</a> <a class="go" href="#b">Food</a> <a>Not a link yet</a></p>', starter: '', test: 'return sheet("a:link {\\n  color: teal;\\n}\\na:visited {\\n  color: gray;\\n}");', solution: `a:link {
  color: teal;
}
a:visited {
  color: gray;
}` } },
    { exercise: { task: { en: '`a:any-link` means every real link, visited or not. Give it `font-weight: bold`. The `<a>` without `href` stays thin.', hi: '`a:any-link` yaani har asli link, dekha ya nahi. Use `font-weight: bold` do. Bina `href` ka `<a>` patla rahe.' }, html: '<p><a class="go" href="#a">Rooms</a> <a class="go" href="#b">Food</a> <a>Not a link yet</a></p>', starter: '', test: 'return sheet("a:any-link {\\n  font-weight: bold;\\n}") && ck(["loose",["src:/:any-link/","This time use :any-link","Is baar :any-link use karo"]]);', solution: `a:any-link {
  font-weight: bold;
}` } },
    { exercise: { task: { en: 'While the mouse is pressed on a link (`:active`), its background is `gold`.', hi: 'Jab link dabaya hua ho (`:active`), background `gold`.' }, html: '<p><a class="go" href="#a">Rooms</a> <a class="go" href="#b">Food</a> <a>Not a link yet</a></p>', starter: '', test: 'return sheet("a:active {\\n  background: gold;\\n}");', solution: `a:active {
  background: gold;
}` } },
    { exercise: { task: { en: 'Repair the order: the hover colour should be visible also on visited links.', hi: 'Order theek karo: hover ka rang dekhe hue links par bhi dikhe.' }, html: '<p><a class="go" href="#a">Rooms</a> <a class="go" href="#b">Food</a> <a>Not a link yet</a></p>', starter: `a:hover {
  color: crimson;
}
a:visited {
  color: purple;
}`, test: 'return sheet("a:visited {\\n  color: purple;\\n}\\na:hover {\\n  color: crimson;\\n}") && ck(["loose",["src:/:visited[\\\\s\\\\S]*:hover/","Write :visited first, :hover after it","Pehle :visited likho, uske baad :hover"]]);', solution: `a:visited {
  color: purple;
}
a:hover {
  color: crimson;
}` } },
    { quiz: [{ q: { en: 'In which order do you write the four states?', hi: 'Chaaron haalatein kis order mein?' }, options: ['hover, active, link, visited', 'link, visited, hover, active', 'active, hover, visited, link'], answer: 1, why: { en: 'LoVe, HAte. Later rules win, so the strongest wish comes last.', hi: 'LoVe, HAte. Baad ka rule jeet-ta hai, isliye sabse zaroori aakhir mein.' } }] },
  ],
};
