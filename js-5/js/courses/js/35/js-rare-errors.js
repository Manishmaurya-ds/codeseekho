export default {
  id: 'js-rare-errors',
  title: { en: 'Errors and JSON to the last detail', hi: 'Errors aur JSON aakhri detail tak' },
  blocks: [
    { exercise: { task: { en: `Write the function \`chainOfCauses\`. An error can carry its reason: \`new Error('…', { cause })\`. Give all messages from outside to inside.

- \`chainOfCauses(new Error('page', { cause: new Error('network', { cause: new Error('cable') }) }))\` → \`["page", "network", "cable"]\`
- \`chainOfCauses(new Error('one'))\` → \`["one"]\``, hi: `Function \`chainOfCauses\` likho. Error apni wajah saath rakh sakta hai: \`new Error('…', { cause })\`. Bahar se andar saare messages do.

- \`chainOfCauses(new Error('page', { cause: new Error('network', { cause: new Error('cable') }) }))\` → \`["page", "network", "cable"]\`
- \`chainOfCauses(new Error('one'))\` → \`["one"]\`` }, starter: `function chainOfCauses(error) {
  
}`, solution: `function chainOfCauses(error) {
  const out = [];
  for (let e = error; e instanceof Error; e = e.cause) out.push(e.message);
  return out;
}`, test: `return jsx({"f":"chainOfCauses","args":["new Error('page', { cause: new Error('network', { cause: new Error('cable') }) })","new Error('one')"]},["[\\"page\\", \\"network\\", \\"cable\\"]","[\\"one\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`allMessages\`. An \`AggregateError\` holds a list \`errors\`, possibly again with such errors inside. All messages of the innermost errors, flat.

- \`allMessages(new AggregateError([new Error('a'), new AggregateError([new Error('b'), new Error('c')])]))\` → \`["a", "b", "c"]\`
- \`allMessages(new Error('x'))\` → \`["x"]\``, hi: `Function \`allMessages\` likho. \`AggregateError\` mein \`errors\` list, andar phir aise errors bhi. Sabse andar wale errors ke messages, flat.

- \`allMessages(new AggregateError([new Error('a'), new AggregateError([new Error('b'), new Error('c')])]))\` → \`["a", "b", "c"]\`
- \`allMessages(new Error('x'))\` → \`["x"]\`` }, starter: `function allMessages(e) {
  
}`, solution: `function allMessages(e) {
  return e instanceof AggregateError
    ? e.errors.flatMap(allMessages)
    : [e.message];
}`, test: `return jsx({"f":"allMessages","args":["new AggregateError([new Error('a'), new AggregateError([new Error('b'), new Error('c')])])","new Error('x')"]},["[\\"a\\", \\"b\\", \\"c\\"]","[\\"x\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`reallyError\`. \`Error.isError(x)\` also recognises errors of other windows and is not deceived by copies. Test a list.

- \`reallyError([new Error('a'), new TypeError('b'), { name: 'Error', message: 'fake' }, 'Error'])\` → \`[true, true, false, false]\`
- \`reallyError([])\` → \`[]\``, hi: `Function \`reallyError\` likho. \`Error.isError(x)\` doosri windows ke errors bhi pehchaane, naqal se dhokha nahi khaata. List test karo.

- \`reallyError([new Error('a'), new TypeError('b'), { name: 'Error', message: 'fake' }, 'Error'])\` → \`[true, true, false, false]\`
- \`reallyError([])\` → \`[]\`` }, starter: `function reallyError(list) {
  
}`, solution: `function reallyError(list) {
  return list.map((x) => Error.isError(x));
}`, test: `return jsx({"f":"reallyError","args":["[new Error('a'), new TypeError('b'), { name: 'Error', message: 'fake' }, 'Error']","[]"]},["[true, true, false, false]","[]"]);` } },
    { exercise: { task: { en: `Write the function \`bigNumberJson\`. JSON knows no BigInt. \`JSON.rawJSON(text)\` writes a number exactly as it is. Write \`{ id, name }\` with the exact long \`id\`.

- \`bigNumberJson(12345678901234567890n, 'Mia')\` → \`"{\\"id\\":12345678901234567890,\\"name\\":\\"Mia\\"}"\`
- \`bigNumberJson(5n, 'x')\` → \`"{\\"id\\":5,\\"name\\":\\"x\\"}"\``, hi: `Function \`bigNumberJson\` likho. JSON BigInt nahi jaanta. \`JSON.rawJSON(text)\` number ko theek waisa hi likhta hai. \`{ id, name }\` exact lambe \`id\` ke saath.

- \`bigNumberJson(12345678901234567890n, 'Mia')\` → \`"{\\"id\\":12345678901234567890,\\"name\\":\\"Mia\\"}"\`
- \`bigNumberJson(5n, 'x')\` → \`"{\\"id\\":5,\\"name\\":\\"x\\"}"\`` }, starter: `function bigNumberJson(id, name) {
  
}`, solution: `function bigNumberJson(id, name) {
  return JSON.stringify({ id: JSON.rawJSON(String(id)), name });
}`, test: `return jsx({"f":"bigNumberJson","args":["12345678901234567890n, 'Mia'","5n, 'x'"]},["\\"{\\\\\\"id\\\\\\":12345678901234567890,\\\\\\"name\\\\\\":\\\\\\"Mia\\\\\\"}\\"","\\"{\\\\\\"id\\\\\\":5,\\\\\\"name\\\\\\":\\\\\\"x\\\\\\"}\\""]);` } },
    { exercise: { task: { en: `Write the function \`exactRead\`. The other way round: the third argument of the reviver contains \`source\`, the original text. Read \`id\` as a text without loss.

- \`exactRead('{"id":12345678901234567890,"n":2}')\` → \`{ id: "12345678901234567890", n: 2 }\`
- \`exactRead('{"id":7}')\` → \`{ id: "7" }\``, hi: `Function \`exactRead\` likho. Ulta: reviver ka teesra argument \`source\`, original text rakhta hai. \`id\` ko bina nuksaan text mein padho.

- \`exactRead('{"id":12345678901234567890,"n":2}')\` → \`{ id: "12345678901234567890", n: 2 }\`
- \`exactRead('{"id":7}')\` → \`{ id: "7" }\`` }, starter: `function exactRead(json) {
  
}`, solution: `function exactRead(json) {
  return JSON.parse(json, (key, value, { source }) =>
    key === 'id' ? source : value,
  );
}`, test: `return jsx({"f":"exactRead","args":["'{\\"id\\":12345678901234567890,\\"n\\":2}'","'{\\"id\\":7}'"]},["{ id: \\"12345678901234567890\\", n: 2 }","{ id: \\"7\\" }"]);` } },
    { exercise: { task: { en: `Write the function \`onlyThese\`. The second argument of \`JSON.stringify\` can be a list: only these keys are written.

- \`onlyThese({ name: 'Mia', password: 'x', age: 3 }, ['name', 'age'])\` → \`"{\\"name\\":\\"Mia\\",\\"age\\":3}"\`
- \`onlyThese({ a: { b: 1, c: 2 } }, ['a', 'c'])\` → \`"{\\"a\\":{\\"c\\":2}}"\``, hi: `Function \`onlyThese\` likho. \`JSON.stringify\` ka doosra argument list ho sakta hai: sirf ye keys likhi jaati hain.

- \`onlyThese({ name: 'Mia', password: 'x', age: 3 }, ['name', 'age'])\` → \`"{\\"name\\":\\"Mia\\",\\"age\\":3}"\`
- \`onlyThese({ a: { b: 1, c: 2 } }, ['a', 'c'])\` → \`"{\\"a\\":{\\"c\\":2}}"\`` }, starter: `function onlyThese(object, keys) {
  
}`, solution: `function onlyThese(object, keys) {
  return JSON.stringify(object, keys);
}`, test: `return jsx({"f":"onlyThese","args":["{ name: 'Mia', password: 'x', age: 3 }, ['name', 'age']","{ a: { b: 1, c: 2 } }, ['a', 'c']"]},["\\"{\\\\\\"name\\\\\\":\\\\\\"Mia\\\\\\",\\\\\\"age\\\\\\":3}\\"","\\"{\\\\\\"a\\\\\\":{\\\\\\"c\\\\\\":2}}\\""]);` } },
    { exercise: { task: { en: `Write the function \`brokenHalf\`. Half of an emoji is a broken text. \`isWellFormed()\`, and \`toWellFormed()\` repairs it. Give \`[ok, repaired]\`.

- \`brokenHalf('ab\\ud83d')\` → \`[false, "ab�"]\`
- \`brokenHalf('ok 😀')\` → \`[true, "ok 😀"]\``, hi: `Function \`brokenHalf\` likho. Emoji ka aadha tukda toota text hai. \`isWellFormed()\`, aur \`toWellFormed()\` theek karta hai. \`[ok, repaired]\` do.

- \`brokenHalf('ab\\ud83d')\` → \`[false, "ab�"]\`
- \`brokenHalf('ok 😀')\` → \`[true, "ok 😀"]\`` }, starter: `function brokenHalf(text) {
  
}`, solution: `function brokenHalf(text) {
  return [text.isWellFormed(), text.toWellFormed()];
}`, test: `return jsx({"f":"brokenHalf","args":["'ab\\\\ud83d'","'ok 😀'"]},["[false, \\"ab�\\"]","[true, \\"ok 😀\\"]"]);` } },
    { exercise: { task: { en: `Write the function \`urlOnlySpaces\`. \`encodeURI\` keeps \`/ ? & =\`, \`encodeURIComponent\` does not. Give both for a text.

- \`urlOnlySpaces('a b/c?d=1&e=ü')\` → \`["a%20b/c?d=1&e=%C3%BC", "a%20b%2Fc%3Fd%3D1%26e%3D%C3%BC"]\`
- \`urlOnlySpaces('tea')\` → \`["tea", "tea"]\``, hi: `Function \`urlOnlySpaces\` likho. \`encodeURI\` \`/ ? & =\` rakhta hai, \`encodeURIComponent\` nahi. Dono do.

- \`urlOnlySpaces('a b/c?d=1&e=ü')\` → \`["a%20b/c?d=1&e=%C3%BC", "a%20b%2Fc%3Fd%3D1%26e%3D%C3%BC"]\`
- \`urlOnlySpaces('tea')\` → \`["tea", "tea"]\`` }, starter: `function urlOnlySpaces(text) {
  
}`, solution: `function urlOnlySpaces(text) {
  return [encodeURI(text), encodeURIComponent(text)];
}`, test: `return jsx({"f":"urlOnlySpaces","args":["'a b/c?d=1&e=ü'","'tea'"]},["[\\"a%20b/c?d=1&e=%C3%BC\\", \\"a%20b%2Fc%3Fd%3D1%26e%3D%C3%BC\\"]","[\\"tea\\", \\"tea\\"]"]);` } },
  ],
};
