const assert=require('assert');const C=require('../core.js');
assert.strictEqual(C.phrasesFor('Hausa')[0][0],'Sannu');assert.strictEqual(C.stars(7),3);assert.ok(C.safetyChecklist().length>=4);
console.log('ALL TESTS PASS');
