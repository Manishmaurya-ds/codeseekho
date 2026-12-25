export default {
  id: 'mirror-and-reflect',
  title: { en: 'Reflections', hi: 'Parchhaiyan' },
  blocks: [
    { en: 'A soft mirror image below a picture is one line in Chrome and Safari: `-webkit-box-reflect: below 4px linear-gradient(transparent 60%, rgb(0 0 0 / 40%))`. It was never made a standard, so use it only as an extra.', hi: 'Picture ke neeche naram parchhai Chrome aur Safari mein ek line: `-webkit-box-reflect: below 4px linear-gradient(transparent 60%, rgb(0 0 0 / 40%))`. Standard kabhi nahi bana, isliye sirf extra ke liye.' },
    { exercise: { task: { en: '`.watch-photo` with exactly this reflection.', hi: '`.watch-photo` par bilkul yahi parchhai.' }, html: '<img class="watch-photo" src="photos/watch.jpg" alt="Watch" width="240">', starter: '', test: 'return sheet(".watch-photo {\\n  -webkit-box-reflect: below 4px linear-gradient(transparent 60%, rgb(0 0 0 / 40%));\\n}");', solution: `.watch-photo {
  -webkit-box-reflect: below 4px linear-gradient(transparent 60%, rgb(0 0 0 / 40%));
}` } },
    { exercise: { task: { en: 'A mirror image without any reflection property: turn it over with `scale: -1 1`.', hi: 'Bina reflection property ke aaina: `scale: -1 1` se palto.' }, html: '<img class="watch-photo" src="photos/watch.jpg" alt="Watch" width="240">', starter: '', test: 'return sheet(".watch-photo {\\n  scale: -1 1;\\n}");', solution: `.watch-photo {
  scale: -1 1;
}` } },
  ],
};
