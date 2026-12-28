export default {
  id: 'js-hc-wizard',
  title: { en: 'A form in steps', hi: 'Steps wala form' },
  blocks: [
    { en: `Long forms scare people. In steps (1 of 3 …) far more finish them. Rules:

- Show the progress. "Back" never loses anything.
- Check one step before going on, and show the error at the field.
- Store the draft (\`localStorage\`).
- At the end a summary with "Change" links.

As data: \`step\`, \`answers\`. \`render()\` shows only the current step.`, hi: `Lambe form logon ko daraate hain. Steps mein (1 of 3 …) kahin zyada log poora karte hain. Rules:

- Progress dikhao. "Back" se kabhi kuch na khoye.
- Aage jaane se pehle step jaancho, error field par.
- Draft store karo (\`localStorage\`).
- Ant mein summary "Change" links ke saath.

Data mein: \`step\`, \`answers\`. \`render()\` sirf current step dikhata hai.` },
    { exercise: { task: { en: 'Make the form work: `#next` (submit) only goes on if the inputs of the current step are valid, otherwise `#err` says `Please check this step`. `#back` goes back and is disabled in step 1. `#bar` shows the step (1 to 3). In step 3 `#sum` shows `Asha, a@b.in`, and `#next` is called `Send`.', hi: 'Form chalao: `#next` (submit) tabhi aage jab current step ke inputs valid, warna `#err` `Please check this step`. `#back` peeche, step 1 mein disabled. `#bar` step (1 se 3). Step 3 mein `#sum` `Asha, a@b.in`, aur `#next` ka naam `Send`.' }, html: `<style data-cs>
@layer base {
  form { max-width: 320px; padding: 20px; border-radius: 18px; background: #f0fdf4; } fieldset { border: 0; padding: 14px 0; } progress { width: 100%; accent-color: #15803d; } input { padding: 9px; border: 1px solid #86b397; border-radius: 9px; font: inherit; } #err { min-height: 20px; margin: 0 0 8px; color: #b91c1c; } button { padding: 9px 18px; border: 0; border-radius: 10px; background: #15803d; color: white; font: inherit; } button:disabled { opacity: .4; }
}
</style>
<form id="w" novalidate><progress id="bar" max="3" value="1"></progress>
<fieldset><label>Name <input id="name" required></label></fieldset>
<fieldset hidden><label>E-mail <input id="mail" type="email" required></label></fieldset>
<fieldset hidden><p id="sum"></p></fieldset>
<p id="err"></p><button type="button" id="back">Back</button> <button id="next">Next</button></form>`, starter: '', solution: `const steps = [...document.querySelectorAll('fieldset')];
const [back, next, err] = ['#back', '#next', '#err'].map((s) =>
  document.querySelector(s),
);
let step = 0;
function render() {
  steps.forEach((s, i) => {
    s.hidden = i !== step;
  });
  back.disabled = step === 0;
  next.textContent = step === 2 ? 'Send' : 'Next';
  document.querySelector('#bar').value = step + 1;
  err.textContent = '';
  document.querySelector('#sum').textContent =
    \`\${document.querySelector('#name').value}, \${document.querySelector('#mail').value}\`;
}
back.addEventListener('click', () => {
  step--;
  render();
});
document.querySelector('#w').addEventListener('submit', (e) => {
  e.preventDefault();
  const valid = [...steps[step].querySelectorAll('input')].every((i) =>
    i.checkValidity(),
  );
  if (!valid) {
    err.textContent = 'Please check this step';
    return;
  }
  if (step < 2) {
    step++;
    render();
  }
});
render();`, test: `return jsx({"do":[["click","#next"],["x","[see('#err'), document.querySelector('#bar').value, document.querySelector('#back').disabled]"],["type","#name","Asha"],["click","#next"],["x","[see('#err'), document.querySelector('#bar').value, document.querySelector('#mail').checkVisibility()]"],["type","#mail","a@b.in"],["click","#next"],["x","[see('#sum'), see('#next'), document.querySelector('#bar').value]"],["click","#back"],["x","[document.querySelector('#bar').value, see('#next'), document.querySelector('#mail').value]"]]},["[\\"Please check this step\\", 1, true]","[\\"\\", 2, true]","[\\"Asha, a@b.in\\", \\"Send\\", 3]","[2, \\"Next\\", \\"a@b.in\\"]"]);` } },
  ],
};
