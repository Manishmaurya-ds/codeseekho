export default {
  id: 'html-mails',
  title: { en: 'HTML emails', hi: 'HTML emails' },
  blocks: [
    { en: `Newsletters and order mails are HTML too. But mail programs are very old-fashioned: Outlook knows neither flexbox nor grid, and Gmail throws away many styles. So for mails, and only for mails:

1. Layout with **tables**, at most 600 pixels wide.
2. Styles **inline** on every element.
3. No JavaScript, no forms, no video.
4. Pictures with full \`https://\` addresses and \`alt\`: many people see mails without pictures.
5. \`role="presentation"\` on layout tables, so that screen readers don't read them as data.
6. Simple fonts: Arial, Georgia.
7. A line of preview text at the start, and a link to unsubscribe at the end.`, hi: `Newsletter aur order mail bhi HTML hain. Par mail programs bahut purane zamane ke hain: Outlook na flexbox jaanta hai na grid, Gmail kai styles phenk deta hai. Isliye mails ke liye, aur sirf mails ke liye:

1. **Tables** se layout, zyada se zyada 600 pixel.
2. Styles har element par **inline**.
3. JavaScript, form, video nahi.
4. Pictures poore \`https://\` address aur \`alt\` ke saath: bahut log bina picture mail dekhte hain.
5. Layout tables par \`role="presentation"\`, taaki screen reader data na samjhe.
6. Saade fonts: Arial, Georgia.
7. Shuru mein preview text ki line, ant mein unsubscribe link.` },
    { title: { en: 'An order mail', hi: 'Order mail' }, code: `<div style="display: none">Your lamp is on the way and arrives on Friday.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #f3efe8">
  <tr>
    <td align="center" style="padding: 24px 12px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background: #ffffff; border-radius: 12px; font-family: Georgia, serif; color: #2a2522">
        <tr><td style="background: #143d33; color: #ffffff; padding: 24px; font-size: 24px; text-align: center; border-radius: 12px 12px 0 0">Diya Studio</td></tr>
        <tr><td style="padding: 28px; font-size: 16px; line-height: 1.6">
          <p style="margin: 0 0 16px">Dear Meera,</p>
          <p style="margin: 0 0 24px">your brass lamp left our workshop today.</p>
          <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background: #b08d57; border-radius: 6px">
            <a href="https://example.com/track/118" style="display: inline-block; padding: 14px 28px; color: #ffffff; text-decoration: none">Follow the parcel</a>
          </td></tr></table>
        </td></tr>
        <tr><td style="padding: 18px; font-size: 12px; color: #857c72; text-align: center"><a href="https://example.com/stop" style="color: #857c72">Unsubscribe</a></td></tr>
      </table>
    </td>
  </tr>
</table>` },
    { how: { en: `1. The hidden line is what the mail list shows next to the subject.
2. The outer table is the coloured background, the inner one the white letter in the middle.
3. The button is a table cell with a colour and a link inside. That works even in Outlook.
4. \`cellpadding\`, \`cellspacing\` and \`align\` are old attributes. In mails they are still needed.`, hi: `1. Chhupi line woh hai jo mail list mein subject ke paas dikhti hai.
2. Bahar ki table rangeen background, andar wali beech ki safed chitthi.
3. Button rang wala table cell hai jisme link. Outlook mein bhi chalta hai.
4. \`cellpadding\`, \`cellspacing\` aur \`align\` purane attributes hain. Mails mein abhi bhi zaroori.` } },
    { quiz: [{ q: { en: '? How do you build the layout of a mail?', hi: 'Mail ka layout kaise banta hai?' }, options: [{ en: 'With grid', hi: 'Grid se' }, { en: 'With flexbox', hi: 'Flexbox se' }, { en: 'With tables', hi: 'Tables se' }, { en: 'With JavaScript', hi: 'JavaScript se' }], answer: 2, why: { en: 'The one place where layout tables are still right.', hi: 'Ek hi jagah jahan layout tables abhi bhi sahi hain.' } }, { q: { en: '? Where do the styles of a mail belong?', hi: 'Mail ke styles kahan?' }, options: [{ en: 'In an external file', hi: 'External file mein' }, { en: 'Inline, on every element', hi: 'Inline, har element par' }, { en: 'In the footer', hi: 'Footer mein' }, { en: 'Nowhere', hi: 'Kahin nahi' }], answer: 1, why: { en: 'External files are never loaded.', hi: 'External files kabhi load nahi hoti.' } }] },
    { exercise: { task: { en: 'Turn the rule into inline styles, because the mail program throws `<style>` away. The look stays the same.', hi: 'Rule ko inline styles banao, kyunki mail program `<style>` phenk deta hai. Dikhawat wahi rahe.' }, starter: `<style>
  p { color: #333333; font-size: 16px; }
</style>
<p>Your ticket is ready.</p>`, test: 'return same("\\u003cp style=\\"color: #333333; font-size: 16px\\">Your ticket is ready.\\u003c/p>");', solution: '<p style="color: #333333; font-size: 16px">Your ticket is ready.</p>' } },
    { exercise: { task: { en: 'Write a layout table for a mail: `role="presentation"`, `width="600"`, one row, one cell with `style="padding: 20px"` and the text `Hello`.', hi: 'Mail ki layout table: `role="presentation"`, `width="600"`, ek row, ek cell, `style="padding: 20px"`, text `Hello`.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable role=\\"presentation\\" width=\\"600\\">\\n  \\u003ctr>\\u003ctd style=\\"padding: 20px\\">Hello\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table role="presentation" width="600">
  <tr><td style="padding: 20px">Hello</td></tr>
</table>` } },
    { exercise: { task: { en: 'This picture does not work in a mail. Give it the full address `https://example.com/img/bag.jpg` and the text `Blue bag`.', hi: 'Ye picture mail mein nahi chalti. Poora address `https://example.com/img/bag.jpg` aur text `Blue bag` do.' }, starter: '<img src="img/bag.jpg" width="300">', test: 'return same("\\u003cimg src=\\"https://example.com/img/bag.jpg\\" alt=\\"Blue bag\\" width=\\"300\\">");', solution: '<img src="https://example.com/img/bag.jpg" alt="Blue bag" width="300">' } },
    { exercise: { task: { en: 'Build the button of a mail: a table (`role="presentation"`) with one cell in the background `#c2185b`, inside it the link `Buy now` to `https://example.com/buy` as `inline-block` with 12 and 24 pixels of padding, `#ffffff`, no underline.', hi: 'Mail ka button: table (`role="presentation"`) ka ek cell, background `#c2185b`, andar `https://example.com/buy` ka link `Buy now`, `inline-block`, padding 12 aur 24 pixel, `#ffffff`, underline nahi.' }, starter: `<!-- Write your HTML here -->
`, test: 'return same("\\u003ctable role=\\"presentation\\">\\n  \\u003ctr>\\u003ctd style=\\"background: #c2185b\\">\\u003ca href=\\"https://example.com/buy\\" style=\\"display: inline-block; padding: 12px 24px; color: #ffffff; text-decoration: none\\">Buy now\\u003c/a>\\u003c/td>\\u003c/tr>\\n\\u003c/table>");', solution: `<table role="presentation">
  <tr><td style="background: #c2185b"><a href="https://example.com/buy" style="display: inline-block; padding: 12px 24px; color: #ffffff; text-decoration: none">Buy now</a></td></tr>
</table>` } },
    { exercise: { task: { en: 'Add the hidden preview line at the very start: a `div` with `style="display: none"` and the text `Only today: free delivery`.', hi: 'Sabse shuru mein chhupi preview line jodo: `style="display: none"` wala `div`, text `Only today: free delivery`.' }, starter: '<table role="presentation"><tr><td>Dear customer</td></tr></table>', test: 'return same("\\u003cdiv style=\\"display: none\\">Only today: free delivery\\u003c/div>\\n\\u003ctable role=\\"presentation\\">\\u003ctr>\\u003ctd>Dear customer\\u003c/td>\\u003c/tr>\\u003c/table>");', solution: `<div style="display: none">Only today: free delivery</div>
<table role="presentation"><tr><td>Dear customer</td></tr></table>` } },
  ],
};
