export default {
  id: 'project-forms',
  title: { en: 'Projects: sign-up, survey and calculator', hi: 'Projects: sign-up, survey aur calculator' },
  blocks: [
    { en: 'Three forms that you meet everywhere. The first one goes step by step.', hi: 'Teen forms jo har jagah milte hain. Pehla step by step.' },
    { h: { en: 'Project 1: admission form', hi: 'Project 1: admission form' } },
    { result: 7 },
    { exercise: { task: { en: '**Step 1.** A label `Full name ` around the text field `name`, which is needed.', hi: '**Step 1.** Zaroori text field `name` ke bahar label `Full name `.' }, starter: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <!-- Step 1: write here -->
  </fieldset>
  <fieldset>
    <legend>School</legend>
  </fieldset>
</form>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Admission 2027\\u003c/h1>\\n\\u003cform action=\\"/apply\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003cfieldset>\\n    \\u003clegend>Student\\u003c/legend>\\n    \\u003clabel>Full name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003cfieldset>\\n    \\u003clegend>School\\u003c/legend>\\n  \\u003c/fieldset>\\n\\u003c/form>");', solution: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
  </fieldset>
</form>` } },
    { exercise: { task: { en: '**Step 2.** A label `Born on ` around the date field `born`, needed, from 2009-01-01 to 2022-12-31.', hi: '**Step 2.** Date field `born` ke bahar label `Born on `, zaroori, 2009-01-01 se 2022-12-31.' }, starter: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <!-- Step 2: write here -->
  </fieldset>
  <fieldset>
    <legend>School</legend>
  </fieldset>
</form>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Admission 2027\\u003c/h1>\\n\\u003cform action=\\"/apply\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003cfieldset>\\n    \\u003clegend>Student\\u003c/legend>\\n    \\u003clabel>Full name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Born on \\u003cinput type=\\"date\\" name=\\"born\\" min=\\"2009-01-01\\" max=\\"2022-12-31\\" required>\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003cfieldset>\\n    \\u003clegend>School\\u003c/legend>\\n  \\u003c/fieldset>\\n\\u003c/form>");', solution: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
  </fieldset>
</form>` } },
    { exercise: { task: { en: '**Step 3.** A label `Mobile of a parent ` around the field `mobile`: type `tel`, pattern for ten digits starting with 6 to 9, needed.', hi: '**Step 3.** Field `mobile` ke bahar label `Mobile of a parent `: type `tel`, 6 se 9 se shuru das digit ka pattern, zaroori.' }, starter: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <!-- Step 3: write here -->
  </fieldset>
  <fieldset>
    <legend>School</legend>
  </fieldset>
</form>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Admission 2027\\u003c/h1>\\n\\u003cform action=\\"/apply\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003cfieldset>\\n    \\u003clegend>Student\\u003c/legend>\\n    \\u003clabel>Full name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Born on \\u003cinput type=\\"date\\" name=\\"born\\" min=\\"2009-01-01\\" max=\\"2022-12-31\\" required>\\u003c/label>\\n    \\u003clabel>Mobile of a parent \\u003cinput type=\\"tel\\" name=\\"mobile\\" pattern=\\"[6-9][0-9]{9}\\" required>\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003cfieldset>\\n    \\u003clegend>School\\u003c/legend>\\n  \\u003c/fieldset>\\n\\u003c/form>");', solution: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
  </fieldset>
</form>` } },
    { exercise: { task: { en: '**Step 4.** A label `Class ` around a `select` called `class` with the options `Class 6`, `Class 7`, `Class 8` (values 6, 7, 8).', hi: '**Step 4.** `select` (`class`) ke bahar label `Class `, options `Class 6`, `Class 7`, `Class 8` (values 6, 7, 8).' }, starter: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <!-- Step 4: write here -->
  </fieldset>
</form>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Admission 2027\\u003c/h1>\\n\\u003cform action=\\"/apply\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003cfieldset>\\n    \\u003clegend>Student\\u003c/legend>\\n    \\u003clabel>Full name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Born on \\u003cinput type=\\"date\\" name=\\"born\\" min=\\"2009-01-01\\" max=\\"2022-12-31\\" required>\\u003c/label>\\n    \\u003clabel>Mobile of a parent \\u003cinput type=\\"tel\\" name=\\"mobile\\" pattern=\\"[6-9][0-9]{9}\\" required>\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003cfieldset>\\n    \\u003clegend>School\\u003c/legend>\\n    \\u003clabel>Class\\n      \\u003cselect name=\\"class\\">\\n        \\u003coption value=\\"6\\">Class 6\\u003c/option>\\n        \\u003coption value=\\"7\\">Class 7\\u003c/option>\\n        \\u003coption value=\\"8\\">Class 8\\u003c/option>\\n      \\u003c/select>\\n    \\u003c/label>\\n  \\u003c/fieldset>\\n\\u003c/form>");', solution: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
  </fieldset>
</form>` } },
    { exercise: { task: { en: '**Step 5.** The bus: two radio buttons `bus` in labels, ` With bus` (`yes`) and ` Without bus` (`no`, chosen at the start).', hi: '**Step 5.** Bus: labels mein do radio `bus`, ` With bus` (`yes`) aur ` Without bus` (`no`, shuru mein chuna).' }, starter: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
    <!-- Step 5: write here -->
  </fieldset>
</form>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Admission 2027\\u003c/h1>\\n\\u003cform action=\\"/apply\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003cfieldset>\\n    \\u003clegend>Student\\u003c/legend>\\n    \\u003clabel>Full name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Born on \\u003cinput type=\\"date\\" name=\\"born\\" min=\\"2009-01-01\\" max=\\"2022-12-31\\" required>\\u003c/label>\\n    \\u003clabel>Mobile of a parent \\u003cinput type=\\"tel\\" name=\\"mobile\\" pattern=\\"[6-9][0-9]{9}\\" required>\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003cfieldset>\\n    \\u003clegend>School\\u003c/legend>\\n    \\u003clabel>Class\\n      \\u003cselect name=\\"class\\">\\n        \\u003coption value=\\"6\\">Class 6\\u003c/option>\\n        \\u003coption value=\\"7\\">Class 7\\u003c/option>\\n        \\u003coption value=\\"8\\">Class 8\\u003c/option>\\n      \\u003c/select>\\n    \\u003c/label>\\n    \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"bus\\" value=\\"yes\\"> With bus\\u003c/label>\\n    \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"bus\\" value=\\"no\\" checked> Without bus\\u003c/label>\\n  \\u003c/fieldset>\\n\\u003c/form>");', solution: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
    <label><input type="radio" name="bus" value="yes"> With bus</label>
    <label><input type="radio" name="bus" value="no" checked> Without bus</label>
  </fieldset>
</form>` } },
    { exercise: { task: { en: '**Step 6.** A label `Photo ` around a file field `photo` that accepts pictures (`image/*`).', hi: '**Step 6.** File field `photo` ke bahar label `Photo `, sirf pictures (`image/*`).' }, starter: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
    <label><input type="radio" name="bus" value="yes"> With bus</label>
    <label><input type="radio" name="bus" value="no" checked> Without bus</label>
  </fieldset>
  <!-- Step 6: write here -->
</form>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Admission 2027\\u003c/h1>\\n\\u003cform action=\\"/apply\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003cfieldset>\\n    \\u003clegend>Student\\u003c/legend>\\n    \\u003clabel>Full name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Born on \\u003cinput type=\\"date\\" name=\\"born\\" min=\\"2009-01-01\\" max=\\"2022-12-31\\" required>\\u003c/label>\\n    \\u003clabel>Mobile of a parent \\u003cinput type=\\"tel\\" name=\\"mobile\\" pattern=\\"[6-9][0-9]{9}\\" required>\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003cfieldset>\\n    \\u003clegend>School\\u003c/legend>\\n    \\u003clabel>Class\\n      \\u003cselect name=\\"class\\">\\n        \\u003coption value=\\"6\\">Class 6\\u003c/option>\\n        \\u003coption value=\\"7\\">Class 7\\u003c/option>\\n        \\u003coption value=\\"8\\">Class 8\\u003c/option>\\n      \\u003c/select>\\n    \\u003c/label>\\n    \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"bus\\" value=\\"yes\\"> With bus\\u003c/label>\\n    \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"bus\\" value=\\"no\\" checked> Without bus\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003clabel>Photo \\u003cinput type=\\"file\\" name=\\"photo\\" accept=\\"image/*\\">\\u003c/label>\\n\\u003c/form>");', solution: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
    <label><input type="radio" name="bus" value="yes"> With bus</label>
    <label><input type="radio" name="bus" value="no" checked> Without bus</label>
  </fieldset>
  <label>Photo <input type="file" name="photo" accept="image/*"></label>
</form>` } },
    { exercise: { task: { en: '**Step 7.** A needed checkbox in a label ` All details are true`, name `ok`, value `yes`, and the submit button `Apply`.', hi: '**Step 7.** Label ` All details are true` mein zaroori checkbox, name `ok`, value `yes`, aur submit button `Apply`.' }, starter: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
    <label><input type="radio" name="bus" value="yes"> With bus</label>
    <label><input type="radio" name="bus" value="no" checked> Without bus</label>
  </fieldset>
  <label>Photo <input type="file" name="photo" accept="image/*"></label>
  <!-- Step 7: write here -->
</form>`, test: 'return same("\\u003cstyle>\\n\\u003c/style>\\n\\u003ch1>Admission 2027\\u003c/h1>\\n\\u003cform action=\\"/apply\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003cfieldset>\\n    \\u003clegend>Student\\u003c/legend>\\n    \\u003clabel>Full name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Born on \\u003cinput type=\\"date\\" name=\\"born\\" min=\\"2009-01-01\\" max=\\"2022-12-31\\" required>\\u003c/label>\\n    \\u003clabel>Mobile of a parent \\u003cinput type=\\"tel\\" name=\\"mobile\\" pattern=\\"[6-9][0-9]{9}\\" required>\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003cfieldset>\\n    \\u003clegend>School\\u003c/legend>\\n    \\u003clabel>Class\\n      \\u003cselect name=\\"class\\">\\n        \\u003coption value=\\"6\\">Class 6\\u003c/option>\\n        \\u003coption value=\\"7\\">Class 7\\u003c/option>\\n        \\u003coption value=\\"8\\">Class 8\\u003c/option>\\n      \\u003c/select>\\n    \\u003c/label>\\n    \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"bus\\" value=\\"yes\\"> With bus\\u003c/label>\\n    \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"bus\\" value=\\"no\\" checked> Without bus\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003clabel>Photo \\u003cinput type=\\"file\\" name=\\"photo\\" accept=\\"image/*\\">\\u003c/label>\\n  \\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"ok\\" value=\\"yes\\" required> All details are true\\u003c/label>\\n  \\u003cbutton type=\\"submit\\">Apply\\u003c/button>\\n\\u003c/form>");', solution: `<style>
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
    <label><input type="radio" name="bus" value="yes"> With bus</label>
    <label><input type="radio" name="bus" value="no" checked> Without bus</label>
  </fieldset>
  <label>Photo <input type="file" name="photo" accept="image/*"></label>
  <label><input type="checkbox" name="ok" value="yes" required> All details are true</label>
  <button type="submit">Apply</button>
</form>` } },
    { exercise: { task: { en: '**Step 8.** Style it: `label` is a block with 14 pixels of margin above and below and none at the sides. `fieldset` has a border `1px solid #d8d0c4`, corners 14 pixels and 18 pixels of padding. `button` has the background `#143d33`, text `white`, no border, padding 14 and 30 pixels, corners 10 pixels.', hi: '**Step 8.** Style do: `label` block, margin upar-neeche 14 pixel, side 0. `fieldset` border `1px solid #d8d0c4`, kone 14 pixel, padding 18 pixel. `button` background `#143d33`, text `white`, border `0`, padding 14 aur 30 pixel, kone 10 pixel.' }, starter: `<style>
  /* Step 8: write here */
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
    <label><input type="radio" name="bus" value="yes"> With bus</label>
    <label><input type="radio" name="bus" value="no" checked> Without bus</label>
  </fieldset>
  <label>Photo <input type="file" name="photo" accept="image/*"></label>
  <label><input type="checkbox" name="ok" value="yes" required> All details are true</label>
  <button type="submit">Apply</button>
</form>`, test: 'return same("\\u003cstyle>\\n  label { display: block; margin: 14px 0; }\\n  fieldset { border: 1px solid #d8d0c4; border-radius: 14px; padding: 18px; }\\n  button { background: #143d33; color: white; border: 0; padding: 14px 30px; border-radius: 10px; }\\n\\u003c/style>\\n\\u003ch1>Admission 2027\\u003c/h1>\\n\\u003cform action=\\"/apply\\" method=\\"post\\" enctype=\\"multipart/form-data\\">\\n  \\u003cfieldset>\\n    \\u003clegend>Student\\u003c/legend>\\n    \\u003clabel>Full name \\u003cinput type=\\"text\\" name=\\"name\\" required>\\u003c/label>\\n    \\u003clabel>Born on \\u003cinput type=\\"date\\" name=\\"born\\" min=\\"2009-01-01\\" max=\\"2022-12-31\\" required>\\u003c/label>\\n    \\u003clabel>Mobile of a parent \\u003cinput type=\\"tel\\" name=\\"mobile\\" pattern=\\"[6-9][0-9]{9}\\" required>\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003cfieldset>\\n    \\u003clegend>School\\u003c/legend>\\n    \\u003clabel>Class\\n      \\u003cselect name=\\"class\\">\\n        \\u003coption value=\\"6\\">Class 6\\u003c/option>\\n        \\u003coption value=\\"7\\">Class 7\\u003c/option>\\n        \\u003coption value=\\"8\\">Class 8\\u003c/option>\\n      \\u003c/select>\\n    \\u003c/label>\\n    \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"bus\\" value=\\"yes\\"> With bus\\u003c/label>\\n    \\u003clabel>\\u003cinput type=\\"radio\\" name=\\"bus\\" value=\\"no\\" checked> Without bus\\u003c/label>\\n  \\u003c/fieldset>\\n  \\u003clabel>Photo \\u003cinput type=\\"file\\" name=\\"photo\\" accept=\\"image/*\\">\\u003c/label>\\n  \\u003clabel>\\u003cinput type=\\"checkbox\\" name=\\"ok\\" value=\\"yes\\" required> All details are true\\u003c/label>\\n  \\u003cbutton type=\\"submit\\">Apply\\u003c/button>\\n\\u003c/form>");', solution: `<style>
  label { display: block; margin: 14px 0; }
  fieldset { border: 1px solid #d8d0c4; border-radius: 14px; padding: 18px; }
  button { background: #143d33; color: white; border: 0; padding: 14px 30px; border-radius: 10px; }
</style>
<h1>Admission 2027</h1>
<form action="/apply" method="post" enctype="multipart/form-data">
  <fieldset>
    <legend>Student</legend>
    <label>Full name <input type="text" name="name" required></label>
    <label>Born on <input type="date" name="born" min="2009-01-01" max="2022-12-31" required></label>
    <label>Mobile of a parent <input type="tel" name="mobile" pattern="[6-9][0-9]{9}" required></label>
  </fieldset>
  <fieldset>
    <legend>School</legend>
    <label>Class
      <select name="class">
        <option value="6">Class 6</option>
        <option value="7">Class 7</option>
        <option value="8">Class 8</option>
      </select>
    </label>
    <label><input type="radio" name="bus" value="yes"> With bus</label>
    <label><input type="radio" name="bus" value="no" checked> Without bus</label>
  </fieldset>
  <label>Photo <input type="file" name="photo" accept="image/*"></label>
  <label><input type="checkbox" name="ok" value="yes" required> All details are true</label>
  <button type="submit">Apply</button>
</form>` } },
    { h: { en: 'Project 2 and 3: on your own', hi: 'Project 2 aur 3: khud se' } },
    { exercise: { task: { en: 'A survey about food: a form with a `fieldset` and `legend`, a radio group with at least three choices, at least three checkboxes, a `select`, a `range`, a `textarea` and a submit button. Every field needs a label and a `name`.', hi: 'Khaane par survey: form jisme `fieldset` aur `legend`, kam se kam teen choices ka radio group, kam se kam teen checkbox, `select`, `range`, `textarea` aur submit button. Har field ko label aur `name` chahiye.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["form fieldset legend","input[type=\\"radio\\"]*3+","input[type=\\"checkbox\\"]*3+","select option*2+","input[type=\\"range\\"]","textarea",["js:[...doc.querySelectorAll('input, select, textarea')].filter((e) => !/^(submit|hidden|button|reset)$/.test(e.type)).every((e) => e.name && (e.closest('label') || (e.id && doc.querySelector('label[for=\\"' + e.id + '\\"]'))))","Every field needs a name and a label.","Har field ko name aur label chahiye."],["js:new Set([...doc.querySelectorAll('input[type=\\"radio\\"]')].map((e) => e.name)).size \\u003c doc.querySelectorAll('input[type=\\"radio\\"]').length - 1","The radio buttons of one question share the same name.","Ek sawaal ke radio buttons ka name same hota hai."],"form button, form input[type=\\"submit\\"]"]);`, solution: `<form>
  <fieldset>
    <legend>Your taste</legend>
    <label><input type="radio" name="like" value="sweet"> Sweet</label>
    <label><input type="radio" name="like" value="salty"> Salty</label>
    <label><input type="radio" name="like" value="spicy"> Spicy</label>
  </fieldset>
  <label><input type="checkbox" name="eat" value="rice"> Rice</label>
  <label><input type="checkbox" name="eat" value="roti"> Roti</label>
  <label><input type="checkbox" name="eat" value="fruit"> Fruit</label>
  <label>Meals a day <select name="meals"><option>2</option><option>3</option><option>4</option></select></label>
  <label>How hungry are you? <input type="range" name="hungry"></label>
  <label>Your idea <textarea name="idea"></textarea></label>
  <button>Send</button>
</form>` } },
    { exercise: { task: { en: 'A tip calculator without a script file: a form with the number fields `bill` and `tip` (in percent) and an `output` called `total`. With `oninput` on the form the total becomes bill + bill × tip ÷ 100. Start with 500, 10 and 550.', hi: 'Tip calculator: number fields `bill` aur `tip` (percent) aur `output` `total` wala form. Form ke `oninput` se total = bill + bill × tip ÷ 100. Shuru 500, 10 aur 550.' }, starter: `<!-- Write your HTML here -->
`, test: `return ck(["form[oninput] input[name=\\"bill\\"][type=\\"number\\"]","form input[name=\\"tip\\"][type=\\"number\\"]","form output[name=\\"total\\"]=550",["js:($('[name=bill]').value = '800', $('[name=tip]').value = '5', $('form').dispatchEvent(new Event('input', { bubbles: true })), Number($('output').value) === 840)","For 800 and 5% the total should be 840.","800 aur 5% ke liye total 840 hona chahiye."]]);`, solution: `<form oninput="total.value = bill.valueAsNumber + bill.value * tip.value / 100">
  <label>Bill <input type="number" name="bill" value="500"></label>
  <label>Tip in % <input type="number" name="tip" value="10"></label>
  <p>Total: ₹<output name="total">550</output></p>
</form>` } },
  ],
};
