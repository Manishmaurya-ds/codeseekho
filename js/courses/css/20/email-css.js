export default {
  id: 'email-css',
  title: { en: 'CSS for e-mails', hi: 'E-mail ki CSS' },
  blocks: [
    { en: `Mail programs are the oldest browsers of the world. Some throw away \`<style>\`, none knows grid. So a newsletter is built like in 2003:

- Layout with \`<table role="presentation">\`, at most 600 pixels wide.
- Styles directly at the element: \`style="…"\`.
- Colours as hex, sizes in \`px\`, fonts that everybody has.
- A button is a link with padding inside of a coloured cell.
- Every picture has \`alt\`, \`display: block\` and a width in the HTML.`, hi: `Mail program duniya ke sabse purane browser hain. Kuch \`<style>\` phenk dete hain, grid koi nahi jaanta. Isliye newsletter 2003 jaisa:

- Layout \`<table role="presentation">\` se, zyada se zyada 600 pixel.
- Styles seedhe element par: \`style="…"\`.
- Rang hex, size \`px\`, font jo sabke paas.
- Button yaani rangeen cell ke andar padding wala link.
- Har picture par \`alt\`, \`display: block\`, HTML mein width.` },
    { title: { en: 'A newsletter that arrives everywhere', hi: 'Newsletter jo har jagah pahunche' }, code: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #f3efe6;">
  <tr><td align="center" style="padding: 24px 12px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width: 100%; max-width: 600px; background: #ffffff;">
      <tr><td style="padding: 0;"><img src="photos/sea.jpg" alt="Calm sea in the morning" width="600" style="display: block; width: 100%; height: auto;"></td></tr>
      <tr><td style="padding: 28px; font: 16px/1.5 Arial, sans-serif; color: #23303f;">
        <h1 style="margin: 0 0 12px; font-size: 26px;">The sea is warm again</h1>
        <p style="margin: 0 0 20px;">Three mornings are still free.</p>
        <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background: #0a6b7d; border-radius: 8px;">
          <a href="https://example.org/book" style="display: inline-block; padding: 14px 26px; color: #ffffff; text-decoration: none; font: bold 16px Arial, sans-serif;">Choose a morning</a>
        </td></tr></table>
      </td></tr>
    </table>
  </td></tr>
</table>`, lang: 'html' },
    { how: { en: 'The outer table paints the ground, the inner one is the letter. Nothing here needs a `<style>`.', hi: 'Bahar ka table zameen rangta hai, andar wala chitthi. Yahan kahin `<style>` nahi chahiye.' } },
    { exercise: { task: { en: 'Build the button of a mail: a `<table role="presentation">`, in its cell `style="background: #b5542a;"`, in it a link to `https://example.org/tea` with `display: inline-block`, padding `14px 28px`, `#ffffff`, no underline; text `Order tea`.', hi: 'Mail ka button: `<table role="presentation">`, cell par `style="background: #b5542a;"`, andar `https://example.org/tea` ka link, `display: inline-block`, padding `14px 28px`, `#ffffff`, bina underline; text `Order tea`.' }, lang: 'html', starter: '', test: 'return ck(["table[role=\\"presentation\\"] td a[href=\\"https://example.org/tea\\"]=Order tea","td{background-color: #b5542a}","td a{display: inline-block}","td a{padding-left: 28px}","td a{padding-top: 14px}","td a{color: #ffffff}","td a{text-decoration-line: none}"]);', solution: `<table role="presentation">
  <tr>
    <td style="background: #b5542a;">
      <a href="https://example.org/tea" style="display: inline-block; padding: 14px 28px; color: #ffffff; text-decoration: none;">Order tea</a>
    </td>
  </tr>
</table>` } },
    { quiz: [{ q: { en: 'Why does a mail not use `display: grid`?', hi: 'Mail mein `display: grid` kyun nahi?' }, options: [{ en: 'It is forbidden by law', hi: 'Kanoon se mana' }, { en: 'Old mail programs do not know it, and the letter falls apart', hi: 'Purane mail program nahi jaante, chitthi bikhar jaati' }, { en: 'Grid is slower', hi: 'Grid slow hai' }], answer: 1, why: { en: 'Tables are understood by all of them.', hi: 'Table sab samajhte hain.' } }] },
  ],
};
