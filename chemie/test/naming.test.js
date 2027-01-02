const C = require('../app/chem.js');
function mk(n, b, s){ const st={n,bonds:Array(Math.max(n-1,0)).fill(1),subs:Array.from({length:n},()=>[])};
 (b||[]).forEach(([i,o])=>st.bonds[i]=o); Object.entries(s||{}).forEach(([i,g])=>st.subs[i]=g); return st;}
const T=[
 [mk(1),'Methan'],[mk(2),'Ethan'],[mk(4),'Butan'],[mk(1,[], {0:['CH3']}),'Ethan'],
 [mk(3,[], {1:['CH3']}),'2-Methylpropan'],[mk(3,[], {1:['CH3','CH3']}),'2,2-Dimethylpropan'],
 [mk(4,[], {1:['C2H5']}),'3-Methylpentan'],[mk(4,[[0,2]]),'But-1-en'],[mk(4,[[1,2]]),'But-2-en'],
 [mk(4,[[2,2]]),'But-1-en'],[mk(4,[[0,2],[2,2]]),'Buta-1,3-dien'],[mk(4,[[0,2],[2,2]],{1:['CH3']}),'2-Methylbuta-1,3-dien'],
 [mk(2,[[0,2]]),'Ethen'],[mk(2,[[0,3]]),'Ethin'],[mk(5,[[0,2],[3,3]]),'Pent-1-en-4-in'],
 [mk(1,[], {0:['OH']}),'Methanol'],[mk(2,[], {0:['OH']}),'Ethanol'],[mk(3,[], {1:['OH']}),'Propan-2-ol'],
 [mk(4,[], {2:['OH']}),'Butan-2-ol'],[mk(2,[], {0:['OH'],1:['OH']}),'Ethan-1,2-diol'],[mk(3,[], {0:['OH'],1:['OH'],2:['OH']}),'Propan-1,2,3-triol'],
 [mk(1,[], {0:['O']}),'Methanal'],[mk(2,[], {1:['O']}),'Ethanal'],[mk(3,[], {1:['O']}),'Propan-2-on'],
 [mk(2,[], {1:['O','OH']}),'Ethansäure'],[mk(1,[], {0:['O','OH']}),'Methansäure'],
 [mk(3,[], {0:['O','OH'],1:['OH']}),'2-Hydroxypropansäure'],[mk(3,[], {0:['O','OH'],1:['O']}),'2-Oxopropansäure'],
 [mk(2,[], {0:['O','OH'],1:['NH2']}),'2-Aminoethansäure'],[mk(3,[], {0:['O','OH'],1:['NH2']}),'2-Aminopropansäure'],
 [mk(3,[], {0:['O','OH'],1:['NH2'],2:['CH3','CH3']}),'2-Amino-3-methylbutansäure'],
 [mk(2,[], {0:['O','OH'],1:['O','OH']}),'Ethandisäure'],[mk(4,[[1,2]], {0:['O','OH'],3:['O','OH']}),'But-2-endisäure'],
 [mk(2,[], {1:['O','OCH3']}),'Methylethanoat'],[mk(2,[], {1:['O','OC2H5']}),'Ethylethanoat'],
 [mk(1,[], {0:['OCH3']}),'Methoxymethan'],[mk(2,[], {0:['OC2H5']}),'Ethoxyethan'],
 [mk(1,[], {0:['NH2']}),'Methanamin'],[mk(2,[], {1:['O','NH2']}),'Ethanamid'],
 [mk(1,[], {0:['Cl','Cl','Cl']}),'Trichlormethan'],[mk(2,[], {0:['Cl']}),'Chlorethan'],[mk(2,[], {0:['Cl'],1:['Cl']}),'1,2-Dichlorethan'],
 [mk(2,[[0,2]], {0:['Cl']}),'Chlorethen'],[mk(4,[], {0:['Cl'],1:['C2H5']}),'1-Chlor-2-methylbutan'],
 [mk(6,[], {2:['C2H5'],4:['CH3']}),'4-Ethyl-2-methylhexan'],[mk(5,[], {2:['iPr']}),'3-Ethyl-2-methylpentan'],
 [mk(7,[], {3:['iPr']}),'4-Isopropylheptan'],[mk(4,[], {0:['OH'],1:['C2H5']}),'2-Ethylbutan-1-ol'],
 [mk(4,[[0,2]], {1:['C2H5']}),'2-Ethylbut-1-en'],[mk(4,[], {3:['O'],1:['OH'],2:['OH'],0:['OH']}),'2,3,4-Trihydroxybutanal'],
 [mk(6,[], {0:['O'],1:['OH'],2:['OH'],3:['OH'],4:['OH'],5:['OH']}),'2,3,4,5,6-Pentahydroxyhexanal'],
 [mk(6,[], {0:['OH'],1:['O'],2:['OH'],3:['OH'],4:['OH'],5:['OH']}),'1,3,4,5,6-Pentahydroxyhexan-2-on'],
 [mk(5,[], {0:['O','OH'],2:['O','OH'],4:['O','OH']}),'?'],
 [mk(5,[], {0:['O','OH'],2:['OH','CH3'],4:['O','OH']}),'?'],
 [mk(4,[], {0:['O','OH'],2:['O']}),'3-Oxobutansäure'],[mk(3,[], {0:['O','OH'],2:['O','NH2']}),'3-Amino-3-oxopropansäure'],
 [mk(18,[[8,2]], {17:['O','OH']}),'Octadec-9-ensäure'],[mk(4,[[0,2]],{2:['OH']}),'But-3-en-2-ol'],
 [mk(3,[], {1:['O','OCH3']}), '?'],[mk(3,[], {0:['NH2']}),'Propan-1-amin'],[mk(3,[], {1:['CH3'],0:['Cl']}),'1-Chlor-2-methylpropan'],
 [mk(3,[[0,3]],{2:['OH']}),'Prop-2-in-1-ol'],[mk(4,[],{0:['C2H5'],3:['CH3']}),'Hexan'],
 [mk(3,[],{1:['C3H7']}),'2-Methylpentan'],[mk(4,[],{1:['CH3','CH3']}),'2,2-Dimethylbutan'],
];
let bad=0;for(const [st,exp] of T){const r=C.nameMolecule(st);const ok=exp==='?'||r.name===exp; if(!ok)bad++;
console.log((ok?'ok ':'XX ')+r.name+(ok?'':'   expected '+exp)+' | '+r.formula+' '+r.mass+(r.old?' | alt '+r.old:'')+(r.esterAlt?' | '+r.esterAlt:''));}
console.log('bad',bad);
const X=[[mk(3,[], {0:['O','OCH3'],1:['Cl']}),'Methyl-2-chlorpropanoat'],[mk(4,[], {0:['Cl'],1:['C2H5']}),'3-(Chlormethyl)pentan'],
[mk(3,[], {0:['O','OH'],1:['C2H5'],2:['OH']}),'?'],[mk(5,[[1,2]], {2:['iPr']}),'?'],[mk(3,[],{1:['C2H5','C2H5']}),'3,3-Diethylpentan'],
[mk(4,[],{0:['O','OH'],1:['OH'],2:['iPr']}),'?'],[mk(5,[], {2:['C3H7']}),'4-Ethylheptan'],[mk(5,[[3,2]], {2:['C3H7']}),'?'],
[mk(4,[[0,2]],{0:['C2H5']}),'Hex-3-en'],[mk(3,[],{0:['O','OH'],2:['OCH3']}),'3-Methoxypropansäure']];
for(const [st,exp] of X){const r=C.nameMolecule(st);console.log((exp==='?'||r.name===exp?'ok ':'XX ')+r.name+' '+exp+(r.esterAlt?' | '+r.esterAlt:''));}
