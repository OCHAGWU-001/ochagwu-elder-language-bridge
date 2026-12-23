const PHRASES={Hausa:[['Sannu','Hello'],['Na gode','Thank you'],['Ina kwana?','Good morning']],Yoruba:[['Bawo ni','Hello'],['E se','Thank you'],['Kaabo','Welcome']],Igbo:[['Ndewo','Hello'],['Daalu','Thank you'],['Nno','Welcome']],Pidgin:[['How far?','Hello'],['Thank you well-well','Thank you very much'],['You welcome','Welcome']]};
function phrasesFor(lang){return PHRASES[lang]||[];}
function stars(sessions){return Math.min(5,Math.floor(sessions/2));}
function safetyChecklist(){return['Parent/guardian present for every session','Family-known elder only','No private messaging with minors','Record only with elder consent'];}
if(typeof module!=='undefined')module.exports={PHRASES,phrasesFor,safetyChecklist,stars};
