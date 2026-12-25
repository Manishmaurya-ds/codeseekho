export default {
  id: 'styled-select',
  title: { en: 'A select that you may really style', hi: 'Select jise sach mein style kar sako' },
  blocks: [
    { en: 'For thirty years the list of a `<select>` belonged to the computer. Now `appearance: base-select` gives it to you: button, arrow, list and tick can all be styled. Browsers that do not know it show the old list, nothing breaks.', hi: 'Tees saal tak `<select>` ki list computer ki thi. Ab `appearance: base-select` tumhe deta hai: button, arrow, list, tick sab. Jo browser nahi jaante wo purani list dikhate hain, kuch nahi toot-ta.' },
    { exercise: { task: { en: 'Switch it on for the select and its list, then: list with `border: 0`, corners `16px`, padding `8px`, shadow `0 12px 40px rgb(0 0 0 / 20%)`.', hi: 'Select aur list par chalu, phir: list `border: 0`, kone `16px`, padding `8px`, shadow `0 12px 40px rgb(0 0 0 / 20%)`.' }, html: '<select class="room"><button><selectedcontent></selectedcontent></button><option>Lotus, with sea</option><option>Rose, with garden</option><option>Jasmine, very small</option></select>', starter: '', test: 'return sheet(".room, .room::picker(select) {\\n  appearance: base-select;\\n}\\n.room::picker(select) {\\n  border: 0;\\n  border-radius: 16px;\\n  padding: 8px;\\n  box-shadow: 0 12px 40px rgb(0 0 0 / 20%);\\n}");', solution: `.room, .room::picker(select) {
  appearance: base-select;
}
.room::picker(select) {
  border: 0;
  border-radius: 16px;
  padding: 8px;
  box-shadow: 0 12px 40px rgb(0 0 0 / 20%);
}` } },
    { exercise: { task: { en: 'Every entry has `12px 16px` padding and `10px` corners; under the mouse `lavender`; the chosen one (`option:checked`) is bold (700); no tick (`option::checkmark` with `display: none`).', hi: 'Har entry `12px 16px` padding, `10px` kone; mouse par `lavender`; chuni hui (`option:checked`) bold (700); tick nahi (`option::checkmark` par `display: none`).' }, html: '<select class="room"><button><selectedcontent></selectedcontent></button><option>Lotus, with sea</option><option>Rose, with garden</option><option>Jasmine, very small</option></select>', starter: '', test: 'return sheet(".room option {\\n  padding: 12px 16px;\\n  border-radius: 10px;\\n}\\n.room option:hover {\\n  background: lavender;\\n}\\n.room option:checked {\\n  font-weight: 700;\\n}\\n.room option::checkmark {\\n  display: none;\\n}");', solution: `.room option {
  padding: 12px 16px;
  border-radius: 10px;
}
.room option:hover {
  background: lavender;
}
.room option:checked {
  font-weight: 700;
}
.room option::checkmark {
  display: none;
}` } },
    { exercise: { task: { en: 'The arrow turns while the list is open: `.room::picker-icon` changes `rotate` in `0.3s`, `.room:open::picker-icon` has `rotate: 180deg`.', hi: 'List khuli ho to arrow ghoome: `.room::picker-icon` `rotate` `0.3s` mein, `.room:open::picker-icon` par `rotate: 180deg`.' }, html: '<select class="room"><button><selectedcontent></selectedcontent></button><option>Lotus, with sea</option><option>Rose, with garden</option><option>Jasmine, very small</option></select>', starter: '', test: 'return sheet(".room::picker-icon {\\n  transition: rotate 0.3s;\\n}\\n.room:open::picker-icon {\\n  rotate: 180deg;\\n}");', solution: `.room::picker-icon {
  transition: rotate 0.3s;
}
.room:open::picker-icon {
  rotate: 180deg;
}` } },
  ],
};
