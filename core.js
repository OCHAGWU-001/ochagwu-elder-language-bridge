const PHRASES={Hausa:[['Sannu','Hello'],['Na gode','Thank you'],['Ina kwana?','Good morning']],Yoruba:[['Bawo ni','Hello'],['E se','Thank you'],['Kaabo','Welcome']],Igbo:[['Ndewo','Hello'],['Daalu','Thank you'],['Nno','Welcome']],Pidgin:[['How far?','Hello'],['Thank you well-well','Thank you very much'],['You welcome','Welcome']]};
for(const pairs of Object.values(PHRASES)){pairs.forEach(p=>Object.freeze(p));Object.freeze(pairs);}Object.freeze(PHRASES);
function phrasesFor(lang){const norm=String(lang||'').trim().toLowerCase().replace(/\s+/g,' ').replace(/ language$/,'');const wanted={'nigerian pidgin':'pidgin'}[norm]||norm;const key=Object.keys(PHRASES).find(k=>k.toLowerCase()===wanted);return key?PHRASES[key].map(p=>p.slice()):[];}
function stars(sessions){const n=Number(sessions);if(!Number.isFinite(n)||n<=0)return 0;return Math.min(5,Math.floor(n/2));}
function safetyChecklist(){return['Parent/guardian present for every session','Family-known elder only','No private messaging with minors','Record only with elder consent'];}
if(typeof module!=='undefined')module.exports={PHRASES,phrasesFor,safetyChecklist,stars};
