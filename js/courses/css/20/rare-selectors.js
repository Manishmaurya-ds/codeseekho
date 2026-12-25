export default {
  id: 'rare-selectors',
  title: { en: 'Selectors for special moments', hi: 'Khaas palon ke selector' },
  blocks: [
    { en: `| Selector | It chooses |
|---|---|
| \`.film::cue(b)\` | bold words in the subtitles |
| \`.film::cue(.shout)\` | words with the class shout in the subtitles |
| \`progress::-webkit-progress-value\` | the filled part of the progress bar (Chrome, Safari) |
| \`progress::-moz-progress-bar\` | the filled part of the progress bar in Firefox |
| \`.find::-webkit-search-cancel-button\` | the little cross in the search field |
| \`.text::-webkit-resizer\` | the corner for pulling the text box |
| \`.list::-webkit-scrollbar-corner\` | the corner between two scrollbars |
| \`.nav a:local-link\` | links that lead to this very page (planned) |
| \`.nav:target-within\` | the menu in which the target of the address stands (planned) |
| \`.text:blank\` | fields that contain only spaces or nothing (planned) |
| \`.player:volume-locked\` | a player whose volume the page cannot change |
| \`.film::cue(:past)\` | subtitles that have already been said |
| \`.film::cue(:future)\` | subtitles that come later |
| \`.list li:current\` | the thing that is just being read out (planned) |`, hi: `| Selector | Kise chunta hai |
|---|---|
| \`.film::cue(b)\` | subtitle ke bold shabd |
| \`.film::cue(.shout)\` | subtitle mein class shout wale shabd |
| \`progress::-webkit-progress-value\` | progress bar ka bhara hissa (Chrome, Safari) |
| \`progress::-moz-progress-bar\` | Firefox mein progress bar ka bhara hissa |
| \`.find::-webkit-search-cancel-button\` | search field ka chhota cross |
| \`.text::-webkit-resizer\` | text box kheenchne wala kona |
| \`.list::-webkit-scrollbar-corner\` | do scrollbar ke beech ka kona |
| \`.nav a:local-link\` | isi page par jaane wale links (plan mein) |
| \`.nav:target-within\` | jis menu mein address ka target ho (plan mein) |
| \`.text:blank\` | sirf space ya khaali fields (plan mein) |
| \`.player:volume-locked\` | player jiski awaaz page nahi badal sakta |
| \`.film::cue(:past)\` | bole ja chuke subtitle |
| \`.film::cue(:future)\` | aage aane wale subtitle |
| \`.list li:current\` | jo abhi padha ja raha hai (plan mein) |` },
    { exercise: { task: { en: 'Give `background: lavender` to **bold words in the subtitles**. All others stay as they are.', hi: '**Subtitle ke bold shabd**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".film::cue(b) {\\n  background: lavender;\\n}") && ck(["loose",["src:/::cue/","This time use ::cue","Is baar ::cue use karo"]]);', solution: `.film::cue(b) {
  background: lavender;
}` } },
    { exercise: { task: { en: 'Give `color: crimson` to **words with the class shout in the subtitles**. All others stay as they are.', hi: '**Subtitle mein class shout wale shabd**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".film::cue(.shout) {\\n  color: crimson;\\n}") && ck(["loose",["src:/::cue/","This time use ::cue","Is baar ::cue use karo"]]);', solution: `.film::cue(.shout) {
  color: crimson;
}` } },
    { exercise: { task: { en: 'Give `background: gold` to **the filled part of the progress bar (Chrome, Safari)**. All others stay as they are.', hi: '**Progress bar ka bhara hissa (Chrome, Safari)**: sirf inhe `background: gold` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet("progress::-webkit-progress-value {\\n  background: gold;\\n}") && ck(["loose",["src:/::-webkit-progress-value/","This time use ::-webkit-progress-value","Is baar ::-webkit-progress-value use karo"]]);', solution: `progress::-webkit-progress-value {
  background: gold;
}` } },
    { exercise: { task: { en: 'Give `outline: 3px solid teal` to **the filled part of the progress bar in Firefox**. All others stay as they are.', hi: '**Firefox mein progress bar ka bhara hissa**: sirf inhe `outline: 3px solid teal` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet("progress::-moz-progress-bar {\\n  outline: 3px solid teal;\\n}") && ck(["loose",["src:/::-moz-progress-bar/","This time use ::-moz-progress-bar","Is baar ::-moz-progress-bar use karo"]]);', solution: `progress::-moz-progress-bar {
  outline: 3px solid teal;
}` } },
    { exercise: { task: { en: 'Give `background: lightblue` to **the little cross in the search field**. All others stay as they are.', hi: '**Search field ka chhota cross**: sirf inhe `background: lightblue` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".find::-webkit-search-cancel-button {\\n  background: lightblue;\\n}") && ck(["loose",["src:/::-webkit-search-cancel-button/","This time use ::-webkit-search-cancel-button","Is baar ::-webkit-search-cancel-button use karo"]]);', solution: `.find::-webkit-search-cancel-button {
  background: lightblue;
}` } },
    { exercise: { task: { en: 'Give `color: royalblue` to **the corner for pulling the text box**. All others stay as they are.', hi: '**Text box kheenchne wala kona**: sirf inhe `color: royalblue` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".text::-webkit-resizer {\\n  color: royalblue;\\n}") && ck(["loose",["src:/::-webkit-resizer/","This time use ::-webkit-resizer","Is baar ::-webkit-resizer use karo"]]);', solution: `.text::-webkit-resizer {
  color: royalblue;
}` } },
    { exercise: { task: { en: 'Give `text-decoration: underline` to **the corner between two scrollbars**. All others stay as they are.', hi: '**Do scrollbar ke beech ka kona**: sirf inhe `text-decoration: underline` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".list::-webkit-scrollbar-corner {\\n  text-decoration: underline;\\n}") && ck(["loose",["src:/::-webkit-scrollbar-corner/","This time use ::-webkit-scrollbar-corner","Is baar ::-webkit-scrollbar-corner use karo"]]);', solution: `.list::-webkit-scrollbar-corner {
  text-decoration: underline;
}` } },
    { exercise: { task: { en: 'Give `background: palegreen` to **links that lead to this very page (planned)**. All others stay as they are.', hi: '**Isi page par jaane wale links (plan mein)**: sirf inhe `background: palegreen` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".nav a:local-link {\\n  background: palegreen;\\n}") && ck(["loose",["src:/:local-link/","This time use :local-link","Is baar :local-link use karo"]]);', solution: `.nav a:local-link {
  background: palegreen;
}`, hint: { en: 'The pattern is `.nav a:local-…`', hi: 'Pattern: `.nav a:local-…`' } } },
    { exercise: { task: { en: 'Give `outline: 2px dashed crimson` to **the menu in which the target of the address stands (planned)**. All others stay as they are.', hi: '**Jis menu mein address ka target ho (plan mein)**: sirf inhe `outline: 2px dashed crimson` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".nav:target-within {\\n  outline: 2px dashed crimson;\\n}") && ck(["loose",["src:/:target-within/","This time use :target-within","Is baar :target-within use karo"]]);', solution: `.nav:target-within {
  outline: 2px dashed crimson;
}`, hint: { en: 'The pattern is `.nav:target-…`', hi: 'Pattern: `.nav:target-…`' } } },
    { exercise: { task: { en: 'Give `color: seagreen` to **fields that contain only spaces or nothing (planned)**. All others stay as they are.', hi: '**Sirf space ya khaali fields (plan mein)**: sirf inhe `color: seagreen` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".text:blank {\\n  color: seagreen;\\n}") && ck(["loose",["src:/:blank/","This time use :blank","Is baar :blank use karo"]]);', solution: `.text:blank {
  color: seagreen;
}`, hint: { en: 'The pattern is `.text:…`', hi: 'Pattern: `.text:…`' } } },
    { exercise: { task: { en: 'Give `background: pink` to **a player whose volume the page cannot change**. All others stay as they are.', hi: '**Player jiski awaaz page nahi badal sakta**: sirf inhe `background: pink` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".player:volume-locked {\\n  background: pink;\\n}") && ck(["loose",["src:/:volume-locked/","This time use :volume-locked","Is baar :volume-locked use karo"]]);', solution: `.player:volume-locked {
  background: pink;
}`, hint: { en: 'The pattern is `.player:volume-…`', hi: 'Pattern: `.player:volume-…`' } } },
    { exercise: { task: { en: 'Give `letter-spacing: 3px` to **subtitles that have already been said**. All others stay as they are.', hi: '**Bole ja chuke subtitle**: sirf inhe `letter-spacing: 3px` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".film::cue(:past) {\\n  letter-spacing: 3px;\\n}") && ck(["loose",["src:/::cue/","This time use ::cue","Is baar ::cue use karo"],["src:/:past/","This time use :past","Is baar :past use karo"]]);', solution: `.film::cue(:past) {
  letter-spacing: 3px;
}`, hint: { en: 'The pattern is `.film::cue(:…)`', hi: 'Pattern: `.film::cue(:…)`' } } },
    { exercise: { task: { en: 'Give `background: lavender` to **subtitles that come later**. All others stay as they are.', hi: '**Aage aane wale subtitle**: sirf inhe `background: lavender` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".film::cue(:future) {\\n  background: lavender;\\n}") && ck(["loose",["src:/::cue/","This time use ::cue","Is baar ::cue use karo"],["src:/:future/","This time use :future","Is baar :future use karo"]]);', solution: `.film::cue(:future) {
  background: lavender;
}`, hint: { en: 'The pattern is `.film::cue(:…)`', hi: 'Pattern: `.film::cue(:…)`' } } },
    { exercise: { task: { en: 'Give `color: crimson` to **the thing that is just being read out (planned)**. All others stay as they are.', hi: '**Jo abhi padha ja raha hai (plan mein)**: sirf inhe `color: crimson` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: '', test: 'return sheet(".list li:current {\\n  color: crimson;\\n}") && ck(["loose",["src:/:current/","This time use :current","Is baar :current use karo"]]);', solution: `.list li:current {
  color: crimson;
}`, hint: { en: 'The pattern is `.list li:…`', hi: 'Pattern: `.list li:…`' } } },
    { exercise: { task: { en: '**Fill the gap.** Give `background: gold` to **the little cross in the search field**. All others stay as they are.', hi: '**Khaali jagah bharo.** **Search field ka chhota cross**: sirf inhe `background: gold` do. Baaki jaise hain waise rahen.' }, html: '<audio class="player" controls></audio><video class="film" controls></video><ol class="list"><li id="a">One</li><li>Two</li></ol><nav class="nav"><a href="#a">One</a><a href="https://example.org/">Out</a></nav><progress value="30" max="100"></progress><input type="search" class="find" value="Tea"><textarea class="text"></textarea>', starter: `.find::___ {
  background: gold;
}`, test: 'return sheet(".find::-webkit-search-cancel-button {\\n  background: gold;\\n}") && ck(["loose",["src:/::-webkit-search-cancel-button/","This time use ::-webkit-search-cancel-button","Is baar ::-webkit-search-cancel-button use karo"]]);', solution: `.find::-webkit-search-cancel-button {
  background: gold;
}` } },
  ],
};
