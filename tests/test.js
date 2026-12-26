const assert=require('assert');const C=require('../core.js');
assert.strictEqual(C.phrasesFor('Hausa')[0][0],'Sannu');assert.strictEqual(C.stars(7),3);assert.ok(C.safetyChecklist().length>=4);
// Edge cases (24 Dec 2026): language lookup is forgiving; stars never leave 0..5.
assert.strictEqual(C.phrasesFor('hausa')[0][0],'Sannu');
assert.strictEqual(C.phrasesFor(' Yoruba ')[0][0],'Bawo ni');
assert.deepStrictEqual(C.phrasesFor('French'),[]);
assert.deepStrictEqual(C.phrasesFor(null),[]);
const copy=C.phrasesFor('Igbo');copy[0][0]='CHANGED';
assert.strictEqual(C.phrasesFor('Igbo')[0][0],'Ndewo'); // callers cannot corrupt the phrase book
for(const lang of Object.keys(C.PHRASES))for(const pair of C.phrasesFor(lang)){assert.strictEqual(pair.length,2);assert.ok(pair[0]&&pair[1]);}
assert.strictEqual(C.stars(0),0);assert.strictEqual(C.stars(-4),0);
assert.strictEqual(C.stars(100),5);assert.strictEqual(C.stars('many'),0);
assert.ok(C.safetyChecklist().some(x=>/Parent\/guardian present/.test(x)));
// Edge cases (25 Dec 2026): exported phrase book is immutable.
assert.ok(Object.isFrozen(C.PHRASES)&&Object.isFrozen(C.PHRASES.Hausa)&&Object.isFrozen(C.PHRASES.Hausa[0]));
try{C.PHRASES.Hausa[0][0]='CHANGED';}catch(e){}
assert.strictEqual(C.phrasesFor('Hausa')[0][0],'Sannu');
// Edge cases (26 Dec 2026): natural language names people actually type.
assert.strictEqual(C.phrasesFor('Nigerian Pidgin')[0][0],'How far?');
assert.strictEqual(C.phrasesFor('Hausa language')[0][0],'Sannu');
assert.strictEqual(C.phrasesFor('  yoruba   language ')[0][0],'Bawo ni');
assert.deepStrictEqual(C.phrasesFor('Pidgin language extra'),[]);
console.log('ALL TESTS PASS (3 + 20 edge assertions, incl. every phrase pair)');
