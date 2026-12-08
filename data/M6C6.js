/* Chapter 6.6 (Fri Dec 4): Intermolecular forces and physical properties. Course notes Module 6, pp. 20-25 (section 6.3).
   Examples 6-12 to 6-16: comparing boiling points and vapour pressures by asking which forces act and how strong they are,
   isomers (cis and trans), trends down a group (H2O, H2S, H2Se, H2Te and the hydrogen halides). Digging Deeper pp. 24-25 is not tested on the final.
   Boiling points not printed in the notes are standard values, labelled that way. Every question that ranks substances only uses
   comparisons where the course's reasoning and the measured boiling points agree. */
(function(){
const M=C120;
/*@@DB*//* species data: key:[mhchem formula, name, electrons, IMF class (0 LDF only, 1 polar no H bonding, 2 hydrogen bonding), normal boiling point in °C (null = sublimes; standard values, or the notes where marked), source, reason] */
const DB={
He:["He","helium",2,0,-269,"std","a single atom: no dipole"],
Ne:["Ne","neon",10,0,-246,"std","a single atom: no dipole"],
Ar:["Ar","argon",18,0,-186,"std","a single atom: no dipole"],
Kr:["Kr","krypton",36,0,-153,"std","a single atom: no dipole"],
Xe:["Xe","xenon",54,0,-108,"std","a single atom: no dipole"],
H2:["H2","hydrogen",2,0,-253,"std","two identical atoms: no bond dipole"],
N2:["N2","nitrogen",14,0,-196,"std","two identical atoms: no bond dipole"],
O2:["O2","oxygen",16,0,-183,"std","two identical atoms: no bond dipole"],
F2:["F2","fluorine",18,0,-188,"std","two identical atoms: no bond dipole"],
Cl2:["Cl2","chlorine",34,0,-34,"std","two identical atoms: no bond dipole"],
Br2:["Br2","bromine",70,0,59,"notes","two identical atoms: no bond dipole"],
I2:["I2","iodine",106,0,184,"std","two identical atoms: no bond dipole"],
CH4:["CH4","methane",10,0,-162,"notes","tetrahedral, and the C–H dipoles cancel"],
C2H6:["C2H6","ethane",18,0,-89,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C3H8:["C3H8","propane",26,0,-42,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C4H10:["CH3CH2CH2CH3","butane",34,0,-1,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C5H12:["CH3(CH2)3CH3","pentane",42,0,36,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C6H14:["CH3(CH2)4CH3","hexane",50,0,69,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C8H18:["CH3(CH2)6CH3","octane",66,0,126,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
CCl4:["CCl4","carbon tetrachloride",74,0,77,"notes","tetrahedral with four identical C–Cl dipoles that cancel"],
CO2:["CO2","carbon dioxide",22,0,null,"std","linear, so the two C=O dipoles cancel"],
BF3:["BF3","boron trifluoride",32,0,-100,"std","trigonal planar, so the three B–F dipoles cancel"],
SO3:["SO3","sulfur trioxide",40,0,45,"std","trigonal planar, so the three S–O dipoles cancel"],
CS2:["CS2","carbon disulfide",38,0,46,"std","linear, so the two C=S dipoles cancel"],
SF6:["SF6","sulfur hexafluoride",70,0,null,"std","octahedral, so the six S–F dipoles cancel"],
SiH4:["SiH4","silane",18,0,-112,"std","tetrahedral, and the Si–H dipoles cancel"],
GeH4:["GeH4","germane",36,0,-88,"std","tetrahedral, and the Ge–H dipoles cancel"],
SnH4:["SnH4","stannane",54,0,-52,"std","tetrahedral, and the Sn–H dipoles cancel"],
SiCl4:["SiCl4","silicon tetrachloride",82,0,58,"std","tetrahedral with four identical Si–Cl dipoles that cancel"],
C6H6:["C6H6","benzene",42,0,80,"std","a flat, symmetric hydrocarbon ring: nonpolar"],
PCl5:["PCl5","phosphorus pentachloride",100,0,null,"std","trigonal bipyramidal, so the P–Cl dipoles cancel"],
XeF4:["XeF4","xenon tetrafluoride",90,0,null,"std","square planar, so opposite Xe–F dipoles cancel"],
HCl:["HCl","hydrogen chloride",18,1,-85,"notes","one polar H–Cl bond; H is on Cl, not on N, O or F"],
HBr:["HBr","hydrogen bromide",36,1,-66,"notes","one polar H–Br bond; H is on Br, not on N, O or F"],
HI:["HI","hydrogen iodide",54,1,-35,"notes","one polar H–I bond; H is on I, not on N, O or F"],
H2S:["H2S","hydrogen sulfide",18,1,-60,"notes","bent and polar; H is on S, not on N, O or F"],
H2Se:["H2Se","hydrogen selenide",36,1,-41,"notes","bent and polar; H is on Se, not on N, O or F"],
H2Te:["H2Te","hydrogen telluride",54,1,-2,"notes","bent and polar; H is on Te, not on N, O or F"],
PH3:["PH3","phosphine",18,1,-88,"std","trigonal pyramidal and polar; H is on P, not on N, O or F"],
SO2:["SO2","sulfur dioxide",32,1,-10,"std","bent, so the S–O dipoles do not cancel; no H at all"],
CH3Cl:["CH3Cl","chloromethane",26,1,-24,"std","the C–Cl dipole is not cancelled; its H atoms are on C"],
CH2Cl2:["CH2Cl2","dichloromethane",42,1,40,"std","tetrahedral but the C–Cl and C–H dipoles do not cancel; H is on C"],
CHCl3:["CHCl3","chloroform",58,1,61,"std","tetrahedral but the dipoles do not cancel; its H is on C"],
acetone:["CH3COCH3","acetone",32,1,56,"notes","the C=O bond makes it polar, but every H is on C, so there is no O–H"],
ICl:["ICl","iodine monochloride",70,1,97,"notes","two different halogens: a polar bond; no H"],
OCS:["OCS","carbonyl sulfide",30,1,-50,"std","linear but the C=O and C=S dipoles differ, so it is polar; no H"],
H2CO:["H2CO","formaldehyde",16,1,-19,"std","the C=O bond makes it polar; both H atoms are on C"],
CH3CHO:["CH3CHO","acetaldehyde",24,1,20,"std","the C=O bond makes it polar; every H is on C"],
CH3OCH3:["CH3OCH3","dimethyl ether",26,1,-24,"std","bent at O, so polar; but both CH3 groups put every H on C, so there is no O–H"],
CH3CN:["CH3CN","acetonitrile",22,1,82,"std","the C≡N bond makes it polar; every H is on C"],
NMe3:["N(CH3)3","trimethylamine",34,1,3,"std","pyramidal at N, so polar; but every H is on C, so there is no N–H"],
PCl3:["PCl3","phosphorus trichloride",66,1,76,"std","trigonal pyramidal, so the P–Cl dipoles do not cancel; no H"],
NF3:["NF3","nitrogen trifluoride",34,1,-129,"std","trigonal pyramidal, so polar; no H"],
SCl2:["SCl2","sulfur dichloride",50,1,59,"std","bent, so polar; no H"],
CH3F:["CH3F","fluoromethane",18,1,-78,"std","the C–F dipole is not cancelled; its H atoms are on C, not on F"],
H2O:["H2O","water",10,2,100,"notes","bent and polar, with H on O and lone pairs on O"],
NH3:["NH3","ammonia",10,2,-33,"std","pyramidal and polar, with H on N and a lone pair on N"],
HF:["HF","hydrogen fluoride",10,2,19.5,"notes","polar, with H on F and lone pairs on F"],
CH3OH:["CH3OH","methanol",18,2,65,"std","has an O–H group"],
C2H5OH:["CH3CH2OH","ethanol",26,2,78,"std","has an O–H group"],
C3H7OH:["CH3CH2CH2OH","1-propanol",34,2,97,"notes","has an O–H group"],
CH3NH2:["CH3NH2","methylamine",18,2,-6,"std","has N–H bonds and a lone pair on N"],
Me2NH:["(CH3)2NH","dimethylamine",26,2,7,"std","has an N–H bond and a lone pair on N"],
CH3COOH:["CH3COOH","acetic acid",32,2,118,"std","has an O–H group"],
HCOOH:["HCOOH","formic acid",24,2,101,"std","has an O–H group"],
H2O2:["H2O2","hydrogen peroxide",18,2,150,"std","has two O–H groups"],
N2H4:["N2H4","hydrazine",18,2,114,"std","has four N–H bonds and lone pairs on N"],
glycol:["HOCH2CH2OH","ethylene glycol",34,2,197,"std","has two O–H groups"]};/*DB@@*/
const ce=f=>`$\\ce{${f}}$`;
const F=k=>ce(DB[k][0]), NAME=k=>DB[k][1], E=k=>DB[k][2], CAT=k=>DB[k][3], BP=k=>DB[k][4], WHYP=k=>DB[k][6];
const KEYS=Object.keys(DB);
const CATS=["LDF only","LDF + dipole-dipole","LDF + dipole-dipole + H bonding"];
const bpTxt=k=>`${String(BP(k)).replace("-","−")} °C${DB[k][5]==="notes"?"":"*"}`;
/* x clearly has stronger attractions than y: at least the same class of force, more electrons (25% more if the same class),
   and the measured boiling points agree by at least 30 °C */
const dom=(x,y)=>BP(x)!=null&&BP(y)!=null&&CAT(x)>=CAT(y)&&(CAT(x)>CAT(y)?E(x)>=E(y):E(x)>=1.25*E(y))&&BP(x)-BP(y)>=30;
const reason=(x,y)=>CAT(x)>CAT(y)?`${F(x)} has ${CAT(x)===2?"hydrogen bonding":"dipole-dipole forces"} that ${F(y)} lacks, and at least as many electrons (${E(x)} vs ${E(y)})`:`same kinds of force, but ${F(x)} has many more electrons (${E(x)} vs ${E(y)}), so a larger, more polarizable cloud and stronger LDFs`;
/* series in order of increasing boiling point */
const SER=[
  {keys:["H2S","H2Se","H2Te","H2O"],why:"$\\ce{H2O}$ hydrogen bonds; the other three are ranked by size (p. 23)."},
  {keys:["HCl","HBr","HI","HF"],why:"HF hydrogen bonds; the other three are ranked by size (p. 23)."},
  {keys:["CH4","SiH4","GeH4","SnH4"],why:"All nonpolar, none hydrogen bond: larger molecule, stronger LDF."},
  {keys:["He","Ne","Ar","Kr","Xe"],why:"Single atoms with LDF only: larger atom, stronger LDF."},
  {keys:["F2","Cl2","Br2","I2"],why:"Nonpolar diatomics: larger molecule, stronger LDF."},
  {keys:["CH4","C2H6","C3H8","C4H10","C5H12","C6H14"],why:"Nonpolar hydrocarbons: longer chain, more electrons, stronger LDF."},
  {keys:["CH3OH","C2H5OH","C3H7OH"],why:"All hydrogen bond through one O–H; the longer chain adds LDF."},
  {keys:["C3H8","CH3CHO","C2H5OH"],why:"Similar sizes (24 to 26 electrons): LDF only < plus dipole-dipole < plus hydrogen bonding."},
  {keys:["C3H8","CH3OCH3","C2H5OH"],why:"Similar sizes (26 electrons): nonpolar < polar < hydrogen bonding."}
];
const ord=keys=>keys.map(F).join(" < ");
/* pairs for "which force explains the difference": [stronger, weaker, force] */
const PAIRS=[];
(function(){ const skip=["He","Ne","Ar","Kr","Xe","NF3","OCS","PH3"]; const ok=k=>!skip.includes(k)&&BP(k)!=null;
  for(const x of KEYS) for(const y of KEYS){ if(!ok(x)||!ok(y)||BP(x)-BP(y)<20) continue; if(x==="acetone"&&y==="C4H10") continue;
    const near=E(x)<=E(y)+2&&E(x)>=E(y)-6;
    if(CAT(x)===1&&CAT(y)===0&&near) PAIRS.push([x,y,0]);
    else if(CAT(x)===2&&CAT(y)===1&&near) PAIRS.push([x,y,2]);
    else if(CAT(x)===CAT(y)&&x!=="glycol"&&E(x)>=2*E(y)&&BP(x)-BP(y)>=40) PAIRS.push([x,y,1]); } })();  /* glycol left out of the LDF pairs: Example 6-14 credits its two O–H groups (more H bonding), so LDF alone would be arguable */
const FORCE=["dipole-dipole forces","London dispersion forces","hydrogen bonding"];

M.chapter({
  id:"M6C6", module:"m6", n:6, num:"6.6", date:"2026-12-04", added:"2026-12-08", quiz:"PC8",
  title:"Intermolecular forces and physical properties", pages:"20-25", sections:["6.3"],
  summary:"To compare boiling points or vapour pressures, list the forces each substance has. When the molecules are about the same size, the one with the extra kind of force (dipole-dipole, then hydrogen bonding) wins. When they have the same kinds of force, the larger, more polarizable molecule wins.",
  flags:[
    {ref:"p. 24", text:"The Digging Deeper box says the dichloroethene question is \"in the example on page 26\". There is no page 26: it is Example 6-15 on p. 22."},
    {ref:"p. 25", text:"The heading writes but-2-enedioic acid as HOOCH=CHCOOH. The structure drawn beside it is HOOC–CH=CH–COOH (HOOCCH=CHCOOH); the H after the first COO is a typo. This box is not tested on the final."}
  ],
  formulas:[
    {id:"M6C6.f.method", name:"How to compare two substances", tex:"\\text{1. list LDF / dipole-dipole / H bonding}\\quad \\text{2. similar size: extra force wins}\\quad \\text{3. same forces: larger, more polarizable wins}", kind:"rule", ref:"pp. 20-23",
      note:"This is the checklist used in Examples 6-11 to 6-16. Reason with the electron cloud (size, polarizability, dipole, H on N, O or F), not with the molar mass."},
    {id:"M6C6.f.group", name:"Down a group", tex:"\\ce{H2S} < \\ce{H2Se} < \\ce{H2Te} < \\ce{H2O}\\qquad \\ce{HCl} < \\ce{HBr} < \\ce{HI} < \\ce{HF}", kind:"rule", note:"Increasing boiling point. In a group the polarities are similar but the sizes differ a lot, so size (LDF) sets the order; the first member jumps to the top because it hydrogen bonds. Boiling points: −60, −41, −2, 100 °C (printed on p. 23).", ref:"p. 23",
      blank:{tex:"\\ce{H2S} < \\ce{H2Se} < \\ce{H2Te} < \\boxed{\\,?\\,}", accept:["H2O","water"]}},
    {id:"M6C6.f.isomer", name:"Isomers of the same size", tex:"\\text{same formula, same LDF: the polar isomer has the higher } T_\\text{b}", kind:"rule", note:"cis-1,2-dichloroethene is polar (60 °C); trans is nonpolar (48 °C). Example 6-15.", ref:"p. 22"},
    {id:"M6C6.f.summary", name:"Stronger attractions mean", tex:"\\uparrow T_\\text{b},\\ \\uparrow \\eta,\\ \\uparrow \\gamma,\\ \\uparrow \\Delta H_\\text{vap},\\ \\downarrow \\text{vapour pressure}", kind:"rule", note:"Boiling point, viscosity, surface tension and enthalpy of vaporization go up; vapour pressure goes down. The list sits inside the p. 25 Digging Deeper box, but the same rule is on p. 15, which is tested.", ref:"p. 25",
      blank:{tex:"\\text{stronger attractions} \\Rightarrow \\boxed{\\,?\\,}\\ \\Delta H_\\text{vap}", accept:["higher","greater","larger","↑","increased"]}},
    {id:"M6C6.f.dentate", name:"Bidentate vs monodentate H bonds (Digging Deeper)", tex:"\\text{fumaric acid (trans): bidentate} > \\text{maleic acid (cis): monodentate + intramolecular}", kind:"rule", note:"So fumaric acid has the higher melting point: the cis isomer does not always win. Not tested on the final.", ref:"p. 25", notOn:["FX"]}
  ],
  glossary:[
    {id:"M6C6.t.isomer", term:"Isomers", def:"Compounds with the same molecular formula but different structures, such as cis- and trans-1,2-dichloroethene.", ref:"p. 22"},
    {id:"M6C6.t.cis", term:"cis (Z) and trans (E)", def:"In a C=C compound, cis puts the two matching groups on the same side of the double bond; trans puts them on opposite sides. cis-1,2-dichloroethene is polar; trans is nonpolar.", ref:"p. 22"},
    {id:"M6C6.t.bident", term:"Bidentate and monodentate H bonds", def:"Bidentate: two H bonds between the same pair of molecules (two binding sites). Monodentate: one. From the p. 25 Digging Deeper (not tested).", ref:"p. 25"},
    {id:"M6C6.t.dhvap", term:"Enthalpy of vaporization", def:"The energy needed to turn a liquid into a gas. It is larger when the intermolecular attractions are stronger.", ref:"p. 25"}
  ],
  figures:{
    hydrides:{title:"Boiling points down a group", cap:"Boiling points of the hydrides of groups 14, 16 and 17. Groups 16 and 17 use the values printed or written on p. 23; group 14 uses standard values (not from the notes). Without hydrogen bonding the curve rises steadily with size (group 14). $\\ce{H2O}$ and HF break the pattern because they hydrogen bond.", ref:"p. 23",
      build(host,{PLOT,M}){
        const G=PLOT.graph(host,{x:[1.6,5.4],y:[-180,150],ylabel:"boiling point (°C)",xstep:1,ystep:50});
        const sets=[[["CH4","SiH4","GeH4","SnH4"],"group 14"],[["H2O","H2S","H2Se","H2Te"],"group 16"],[["HF","HCl","HBr","HI"],"group 17"]];
        const out=PLOT.readout(host); const lines=[];
        sets.forEach(([ks,lab],j)=>{ const pts=ks.map((k,i)=>[i+2,BP(k)]); const fn=x=>{ const i=Math.min(2,Math.max(0,Math.floor(x-2))); const t=x-2-i; return pts[i][1]+(pts[i+1][1]-pts[i][1])*t; };
          const p=G.fn(fn,{from:2,to:5,dash:j===0?"6 4":null}); lines.push(p);
          const off=[{dx:6,dy:16},{dx:6,dy:-8},{dx:-8,dy:-6,anchor:"end"}][j];
          pts.forEach(([x,y],i)=>{ G.dot(x,y,{filled:true}); G.label(x,y,ks[i].replace(/(\d)/g,m=>"₀₁₂₃₄₅₆₇₈₉"[m]),off); }); });
        out.innerHTML=M.rich("Across: period 2 to 5. Dashed line: group 14. Solid lines: group 16 (labels above) and group 17 (labels to the left). Within each group the boiling point rises with size from period 3 to period 5. Only the period 2 members of groups 16 and 17 are out of line: $\\ce{H2O}$ (100 °C) and HF (19.5 °C) hydrogen bond. $\\ce{CH4}$ cannot, so group 14 has no jump.");
      }},
    compare:{title:"Compare two substances", cap:"Pick two substances. The table lists the forces each one has and its electron count; the verdict follows the course checklist. Boiling points marked * are standard values (not from the notes).", ref:"pp. 20-23",
      build(host,{PLOT,M}){
        const ctl=PLOT.controls(host); const mk=(v)=>{ const s=document.createElement("select"); s.setAttribute("aria-label","Substance"); KEYS.filter(k=>BP(k)!=null).forEach(k=>{ const o=document.createElement("option"); o.value=k; o.textContent=NAME(k); s.append(o); }); s.value=v; ctl.append(s); return s; };
        const a=mk("acetone"), b=mk("C3H7OH"); const out=document.createElement("div"); host.append(out);
        function draw(){ const x=a.value,y=b.value; const tick=c=>c?"✓":"✗";
          let verdict;
          if(x===y) verdict="Pick two different substances.";
          else if(dom(x,y)||dom(y,x)){ const [s,w]=dom(x,y)?[x,y]:[y,x]; verdict=`Prediction: ${F(s)} has the higher boiling point (${reason(s,w)}). Measured: ${bpTxt(s)} vs ${bpTxt(w)}.`; }
          else verdict=`These two pull in different directions (one has the stronger kind of force, the other the larger electron cloud), so the checklist alone does not settle it. Measured: ${F(x)} ${bpTxt(x)}, ${F(y)} ${bpTxt(y)}. Exam questions avoid pairs like this.`;
          out.innerHTML=M.rich(`<table style="border-collapse:collapse;margin-top:8px"><tr><th></th><th style="padding:4px 10px">${F(x)}</th><th style="padding:4px 10px">${F(y)}</th></tr><tr><td>LDF</td><td style="text-align:center">✓</td><td style="text-align:center">✓</td></tr><tr><td>dipole-dipole</td><td style="text-align:center">${tick(CAT(x)>=1)}</td><td style="text-align:center">${tick(CAT(y)>=1)}</td></tr><tr><td>H bonding</td><td style="text-align:center">${tick(CAT(x)===2)}</td><td style="text-align:center">${tick(CAT(y)===2)}</td></tr><tr><td>electrons</td><td style="text-align:center">${E(x)}</td><td style="text-align:center">${E(y)}</td></tr></table><p>${verdict}</p>`); }
        a.onchange=draw; b.onchange=draw; draw();
      }}
  },
  gens:[
    {id:"M6C6.g.cause", title:"Which force explains the difference?", skill:"Find the force one substance has and the other lacks", ref:"pp. 19-21",
      gen(R,d){
        let p=R.pick(PAIRS); if(d===1) p=R.pick(PAIRS.filter(q=>q[2]!==1)); const [s,w,f]=p; const [hi,lo]=R()<0.5?[s,w]:[w,s];
        const distract=R.shuffle(["covalent bonding inside the molecules","ionic bonding","the difference in molar mass"]).slice(0,2);
        const opts=[...FORCE,...distract];
        const whyF=[CAT(s)===1&&CAT(w)===0?"Right: only one of the two is polar.":"Both or neither are polar here, so this does not explain the gap.", f===1?"Right: same kinds of force, but very different sizes.":"The two have about the same number of electrons, so their LDFs are similar.", f===2?"Right: only one has H on N, O or F.":"Neither or both hydrogen bond, so this does not explain the gap."];
        const whyD={"covalent bonding inside the molecules":"Boiling does not break covalent bonds; the molecules stay whole.","ionic bonding":"Both are molecular substances with no ions.","the difference in molar mass":"Mass is not a force. Reason with the electron cloud (p. 16 Learning Tip)."};
        return {prompt:`${NAME(hi)[0].toUpperCase()+NAME(hi).slice(1)} (${F(hi)}) boils at ${bpTxt(hi)} and ${NAME(lo)} (${F(lo)}) at ${bpTxt(lo)}. What is mainly responsible for the difference? (* standard value, not from the notes)`,
          answer:{type:"mc",options:opts,correct:f,why:[...whyF,...distract.map(x=>whyD[x])]},
          hint:"List LDF, dipole-dipole and H bonding for each. Look for the force one has and the other lacks. If both have the same forces, compare their sizes.",
          steps:[`${F(s)}: ${CATS[CAT(s)]}, ${E(s)} electrons. ${WHYP(s)[0].toUpperCase()+WHYP(s).slice(1)}.`,`${F(w)}: ${CATS[CAT(w)]}, ${E(w)} electrons. ${WHYP(w)[0].toUpperCase()+WHYP(w).slice(1)}.`,f===1?`Same kinds of force, but ${F(s)} has far more electrons: a larger, more polarizable cloud, so stronger LDF.`:`Similar numbers of electrons, so similar LDFs. ${F(s)} has ${f===0?"dipole-dipole forces":"hydrogen bonding"} and ${F(w)} does not.`,`So ${FORCE[f]} explain the higher boiling point of ${F(s)}.`],
          answerTeX:FORCE[f]};
      }},
    {id:"M6C6.g.order", title:"Put boiling points in order", skill:"Rank a series by forces, then by size", ref:"p. 23",
      gen(R,d){
        const S=R.pick(d===1?SER.filter(s=>s.keys.length<=5&&!["H2O","HF"].includes(s.keys[s.keys.length-1])):SER);
        let keys=S.keys.slice(); if(keys.length>4){ const pick=R.shuffle(keys).slice(0,4); keys=keys.filter(k=>pick.includes(k)); }
        const right=ord(keys);
        const perms=[]; const permute=(a,l=[])=>{ if(!a.length){ perms.push(l); return; } a.forEach((x,i)=>permute(a.filter((_,j)=>j!==i),[...l,x])); }; permute(keys);
        const byE=keys.slice().sort((x,y)=>E(x)-E(y)); const rev=keys.slice().reverse();
        const cand=[byE,rev,...R.shuffle(perms)].map(ord).filter((t,i,a)=>t!==right&&a.indexOf(t)===i);
        const opts=R.shuffle([right,...cand.slice(0,4)]);
        return {prompt:`Which list puts these in order of <b>increasing</b> boiling point: ${R.shuffle(keys).map(F).join(", ")}?`,
          answer:{type:"mc",options:opts,correct:opts.indexOf(right),why:opts.map(o=>o===right?S.why:o===ord(byE)?"Ordered by electron count only: it ignores which kinds of force each one has.":o===ord(rev)?"This is decreasing boiling point.":"Not the right order.")},
          hint:"First look for hydrogen bonding or a polar molecule. Then, among molecules with the same forces, the larger one boils higher.",
          steps:[`Forces: ${keys.map(k=>`${F(k)} ${CATS[CAT(k)]}`).join("; ")}.`,S.why,`Increasing boiling point: ${right}.`,`Boiling points: ${keys.map(k=>`${F(k)} ${bpTxt(k)}`).join(", ")} (* standard value, not from the notes).`],
          answerTeX:right};
      }},
    {id:"M6C6.g.extreme", title:"Highest or lowest boiling point", skill:"Pick the extreme from a mixed set", ref:"pp. 20-23",
      gen(R,d){
        const low=R()<0.5; let a=null, others=[];
        for(let t=0;t<300;t++){ const k=R.pick(KEYS); if(BP(k)==null) continue; const o=KEYS.filter(y=>y!==k&&(low?dom(y,k):dom(k,y))); if(o.length>=4){ a=k; others=o; break; } }
        if(!a){ a=low?"N2":"H2O"; others=low?["HCl","CH3OH","Cl2","SO2"]:["CH4","HCl","H2S","N2"]; }
        const dis=R.shuffle(others).slice(0,d===1?3:4); const opts=R.shuffle([a,...dis]);
        return {prompt:`Compare the attractions in each of these. Which one should boil at the ${low?"<b>lowest</b>":"<b>highest</b>"} temperature?`,
          answer:{type:"mc",options:opts.map(F),correct:opts.indexOf(a),why:opts.map(k=>k===a?`${CATS[CAT(k)]}, ${E(k)} electrons: ${low?"the weakest":"the strongest"} attractions in the set. Boiling point ${bpTxt(k)}.`:`${low?reason(k,a):reason(a,k)}. Boiling point ${bpTxt(k)}.`)},
          hint:"Sort by the kind of force first (H bonding > dipole-dipole > LDF only), then by size (more electrons, more polarizable).",
          steps:[...opts.map(k=>`${F(k)}: ${CATS[CAT(k)]}, ${E(k)} electrons.`),low?`${F(a)} has the weakest set of attractions: every other choice has a stronger kind of force or a much bigger electron cloud.`:`${F(a)} has the strongest set of attractions: it beats every other choice on the kind of force or on size.`,`Boiling points: ${opts.map(k=>`${F(k)} ${bpTxt(k)}`).join(", ")} (* standard values, not from the notes).`],
          answerTeX:F(a)};
      }},
    {id:"M6C6.g.vp", title:"Highest or lowest vapour pressure", skill:"Weaker attractions, higher vapour pressure", ref:"p. 21",
      gen(R,d){
        const hiVP=R()<0.5; let a=null, others=[];
        /* liquids at 25 °C only (boiling point above 25 °C), so "vapour pressure at 25 °C" makes sense */
        const L=KEYS.filter(k=>BP(k)!=null&&BP(k)>25&&!["I2","ICl","SO3"].includes(k));  /* I2 and ICl are solids at 25 °C */
        for(let t=0;t<300;t++){ const k=R.pick(L); const o=L.filter(y=>y!==k&&(hiVP?dom(y,k):dom(k,y))); if(o.length>=(d===1?3:4)){ a=k; others=o; break; } }
        if(!a){ a=hiVP?"C5H12":"glycol"; others=hiVP?["C2H5OH","H2O","CH3COOH","glycol"]:["C2H5OH","H2O","acetone","C5H12"]; }
        const dis=R.shuffle(others).slice(0,d===1?3:4); const opts=R.shuffle([a,...dis]);
        return {prompt:`All of these are liquids at 25 °C. Which one has the ${hiVP?"<b>highest</b>":"<b>lowest</b>"} vapour pressure at 25 °C?`,
          answer:{type:"mc",options:opts.map(k=>`${F(k)} (${NAME(k)})`),correct:opts.indexOf(a),why:opts.map(k=>k===a?`${hiVP?"Weakest":"Strongest"} attractions in the set (${CATS[CAT(k)]}, ${E(k)} electrons), so ${hiVP?"the most":"the fewest"} molecules escape into the vapour.`:`${hiVP?reason(k,a):reason(a,k)}.`)},
          hint:"Vapour pressure goes the opposite way to boiling point: the weaker the attractions, the more easily molecules escape, and the higher the vapour pressure.",
          steps:["Stronger attractions mean a lower vapour pressure (p. 15, Example 6-14).",...opts.map(k=>`${F(k)}: ${CATS[CAT(k)]}, ${E(k)} electrons.`),`${F(a)} has the ${hiVP?"weakest":"strongest"} attractions, so the ${hiVP?"highest":"lowest"} vapour pressure. (Boiling points: ${opts.map(k=>`${F(k)} ${bpTxt(k)}`).join(", ")}; * standard values.)`],
          answerTeX:F(a)};
      }}
  ],
  exam:[
    {id:"M6C6.q1", ref:"pp. 20-23", q:"Rank these by the strength of their intermolecular attractions. Which one boils at the lowest temperature?", opts:[["Ne",true,"A small atom with 10 electrons and only weak LDFs (−246 °C, standard value)."],["$\\ce{CH3OH}$",false,"Hydrogen bonds (65 °C)."],["$\\ce{HBr}$",false,"Polar, with 36 electrons (−66 °C)."],["$\\ce{SO2}$",false,"Polar, with 32 electrons (−10 °C)."],["$\\ce{Cl2}$",false,"Nonpolar, but with 34 electrons its LDFs are much stronger than neon's (−34 °C)."]]},
    {id:"M6C6.q2", ref:"p. 21", q:"Four of these compounds boil below 25 °C. Which one has the highest boiling point?", opts:[["$\\ce{CH3CH2OH}$",true,"Hydrogen bonds through its O–H, on top of dipole-dipole and LDF (78 °C)."],["$\\ce{CH3OCH3}$",false,"Same formula as ethanol and polar, but no O–H, so no hydrogen bonding (−24 °C)."],["$\\ce{C3H8}$",false,"Nonpolar, LDF only (−42 °C)."],["$\\ce{CH3Cl}$",false,"Polar but cannot hydrogen bond (−24 °C)."],["$\\ce{CH3CHO}$",false,"Polar, no O–H (20 °C)."]]},
    {id:"M6C6.q3", ref:"p. 21", q:"Which liquid has the highest vapour pressure at 25 °C?", opts:[["$\\ce{CH3COCH3}$ (acetone)",true,"Polar but no hydrogen bonding: the weakest attractions in this set, so the most molecules escape."],["$\\ce{H2O}$",false,"Strong hydrogen bonding: low vapour pressure."],["$\\ce{CH3CH2OH}$",false,"Hydrogen bonds, so its vapour pressure is lower than acetone's."],["$\\ce{CH3COOH}$",false,"Hydrogen bonds and is larger than ethanol."],["$\\ce{HOCH2CH2OH}$",false,"Two O–H groups: the strongest attractions here and the lowest vapour pressure."]]},
    {id:"M6C6.q4", ref:"p. 23", q:"Which list gives the halogens in order of <b>increasing</b> boiling point?", opts:[["$\\ce{F2} < \\ce{Cl2} < \\ce{Br2} < \\ce{I2}$",true,"All nonpolar: LDF grows with the size and polarizability of the molecule."],["$\\ce{I2} < \\ce{Br2} < \\ce{Cl2} < \\ce{F2}$",false,"That is decreasing boiling point."],["$\\ce{Cl2} < \\ce{F2} < \\ce{Br2} < \\ce{I2}$",false,"$\\ce{F2}$ is the smallest and least polarizable, so it boils lowest."],["$\\ce{F2} < \\ce{Br2} < \\ce{Cl2} < \\ce{I2}$",false,"$\\ce{Br2}$ is larger than $\\ce{Cl2}$."],["They all boil at about the same temperature because none is polar.",false,"Nonpolar molecules still differ in LDF strength: $\\ce{Br2}$ is a liquid and $\\ce{I2}$ a solid at room temperature."]]},
    {id:"M6C6.q5", ref:"p. 22", q:"1,2-Difluoroethene, $\\ce{FCH=CHF}$, has a cis and a trans isomer. Which statement is correct?", opts:[["The cis isomer is polar, so it should have the higher boiling point.",true,"Both have the same atoms, so similar LDFs. In cis the two C–F dipoles point to the same side and do not cancel. The same reasoning as Example 6-15."],["The trans isomer is polar, so it should have the higher boiling point.",false,"In trans the two C–F dipoles point opposite ways and cancel."],["Both isomers hydrogen bond because they contain F.",false,"Their H atoms are on C, not on F."],["The trans isomer has stronger LDFs because it is heavier.",false,"Isomers have the same mass and almost the same size."],["The isomers must have identical boiling points because they have the same formula.",false,"Different shapes give different dipoles, so different attractions."]]},
    {id:"M6C6.q6", ref:"p. 23", q:"HF is the smallest of the hydrogen halides, yet it has the highest boiling point (HF 19.5 °C, HCl −85 °C, p. 23). Why?", opts:[["HF molecules hydrogen bond to each other; HCl, HBr and HI do not.",true,"H on F with lone pairs on F: hydrogen bonds, which are much stronger than the extra LDF of the bigger molecules."],["HF has the largest polarizability of the four.",false,"It has the smallest (3.9 on p. 16, against 13 for HCl)."],["HF is nonpolar.",false,"HF has the largest dipole moment in the p. 16 table."],["HF has the most electrons.",false,"It has the fewest (10)."],["The H–F covalent bond must break when HF boils.",false,"Boiling separates molecules; the covalent bonds stay intact."]]},
    {id:"M6C6.q7", ref:"p. 23", q:"$\\ce{H2S}$ boils at −60 °C and $\\ce{H2Te}$ at −2 °C (p. 23). What mainly accounts for the higher boiling point of $\\ce{H2Te}$?", opts:[["$\\ce{H2Te}$ is larger and more polarizable, so its London dispersion forces are stronger.",true,"Within a group the polarities are similar, but the sizes differ a lot (p. 23)."],["$\\ce{H2Te}$ forms hydrogen bonds.",false,"Te is not N, O or F."],["$\\ce{H2Te}$ is much more polar than $\\ce{H2S}$.",false,"Down a group the electronegativity changes little; size is what changes."],["$\\ce{H2S}$ is nonpolar.",false,"Both are bent and polar."],["$\\ce{H2Te}$ is heavier, and mass itself holds molecules together.",false,"Mass is not a force. The larger electron cloud is what matters."]]},
    {id:"M6C6.q8", ref:"pp. 20-21", q:"Diethyl ether, $\\ce{CH3CH2OCH2CH3}$, is a liquid at room temperature. Which attractions act between its molecules?", opts:[["London dispersion and dipole-dipole forces",true,"Bent at O, so polar. Every H is on C, so no hydrogen bonding."],["London dispersion forces only",false,"The C–O–C part is bent, so the molecule has a net dipole."],["Hydrogen bonding and London dispersion forces",false,"There is no O–H, so the pure liquid cannot hydrogen bond."],["Dipole-dipole forces only",false,"LDFs act in every substance."],["Hydrogen bonding only",false,"No O–H, and LDFs are always present."]]},
    {id:"M6C6.q9", ref:"p. 21", q:"Acetonitrile, $\\ce{CH3CN}$ (22 electrons), boils at 82 °C; propane, $\\ce{C3H8}$ (26 electrons), boils at −42 °C (standard values). What mainly accounts for this difference?", opts:[["Dipole-dipole forces",true,"Acetonitrile is polar (C≡N); propane is not. Neither hydrogen bonds, and propane even has slightly more electrons."],["London dispersion forces",false,"Propane has more electrons, so LDF would favour propane, not acetonitrile."],["Hydrogen bonding",false,"Every H in acetonitrile is on C."],["Covalent bonding",false,"Covalent bonds are not broken when a liquid boils."],["Ionic bonding",false,"Neither substance contains ions."]]}
  ],
  steps:[
    {type:"read", title:"A checklist for comparing two substances", ref:"pp. 19-23", body:"<p>Every comparison in Examples 6-11 to 6-16 uses the same table. For each substance, tick:</p><ul><li><b>LDF</b>: always ✓. How strong depends on size (polarizability).</li><li><b>Dipole-dipole</b>: ✓ only if the molecule has a net dipole.</li><li><b>H bonding</b>: ✓ only if H is bonded to N, O or F.</li></ul><p>Then decide:</p><ol><li>If the molecules are about the same size, the one with the <b>extra kind of force</b> has the stronger attractions.</li><li>If they have the <b>same kinds of force</b>, the larger, more polarizable one wins.</li></ol><p>Stronger attractions: higher boiling point, lower vapour pressure. Think of it as a tug of war: first count the teams on each side, then compare how big the players are.</p>"},
    {type:"example", title:"Two nonpolar molecules of very different size", ref:"p. 20 (like Example 6-12)", ex:{q:"Silane, $\\ce{SiH4}$, boils at −112 °C and silicon tetrachloride, $\\ce{SiCl4}$, at 58 °C (standard values, not from the notes). Both are tetrahedral. Explain the difference.", steps:[{t:"Both are tetrahedral with four identical bonds, so the bond dipoles cancel: both are nonpolar.",why:"No net dipole means no dipole-dipole forces."},{t:"Neither has H on N, O or F: no hydrogen bonding.",why:"$\\ce{SiH4}$ has H on Si; $\\ce{SiCl4}$ has no H."},{t:"Both have LDF only.",why:"Same kind of force, so compare size."},{t:"Cl is much larger than H, so $\\ce{SiCl4}$ (82 electrons) has a far bigger, more polarizable cloud than $\\ce{SiH4}$ (18 electrons).",why:"Larger cloud, stronger LDF (p. 16)."},{t:"$\\ce{SiCl4}$ has much stronger LDFs, so the higher boiling point.",why:"The same reasoning as $\\ce{CCl4}$ (77 °C) against $\\ce{CH4}$ (−162 °C) on p. 20."}], ans:"Stronger London dispersion forces in the larger, more polarizable $\\ce{SiCl4}$."}},
    {type:"try", title:"Which force explains it?", gen:"M6C6.g.cause"},
    {type:"read", title:"Same size, extra force: hydrogen bonding wins", ref:"p. 21", body:"<p>Example 6-13 compares acetone, $\\ce{CH3COCH3}$, with 1-propanol, $\\ce{CH3CH2CH2OH}$. They are about the same size, so their LDFs are about the same. Both are polar. Only propanol has an O–H group, so only propanol hydrogen bonds. Propanol boils at 97 °C, acetone at 56 °C.</p><p>Watch for the trap: acetone contains O, but every H is on C.</p>"},
    {type:"explore", title:"Compare any two substances", fig:"compare", ref:"pp. 20-23", body:"<p>Start with acetone and 1-propanol. Then try:</p><ul><li>dimethyl ether vs ethanol (same formula, $\\ce{C2H6O}$)</li><li>methane vs carbon tetrachloride (Example 6-12)</li><li>iodine monochloride vs bromine (Example 6-11)</li><li>water vs hexane: the checklist cannot decide this one on its own, and the tool says so.</li></ul>"},
    {type:"read", title:"Vapour pressure runs the other way", ref:"p. 21", body:"<p>Example 6-14 asks which of $\\ce{HOCH2CH2OH}$ (ethylene glycol) and $\\ce{CH3CH2OH}$ (ethanol) has the higher vapour pressure. Both hydrogen bond, but ethylene glycol has <b>two</b> O–H groups and slightly more electrons, so its attractions are stronger. Fewer of its molecules escape, so its vapour pressure is lower.</p><p>Ethanol, with the weaker attractions, has the higher vapour pressure.</p><div class=\"box def\"><b class=\"t\">Remember</b>Highest vapour pressure = weakest attractions = lowest boiling point.</div>"},
    {type:"try", title:"Highest or lowest vapour pressure", gen:"M6C6.g.vp"},
    {type:"read", title:"Isomers: same size, different polarity", ref:"p. 22", body:"<p>Example 6-15 compares the two isomers of 1,2-dichloroethene, $\\ce{ClCH=CHCl}$. Same atoms, so the LDFs are about equal, and neither can hydrogen bond.</p><ul><li><b>cis (Z)</b>: both Cl atoms on the same side. The C–Cl dipoles add: polar. LDF + dipole-dipole. Boils at 60 °C.</li><li><b>trans (E)</b>: Cl atoms on opposite sides. The dipoles cancel: nonpolar. LDF only. Boils at 48 °C.</li></ul><p>The polar isomer boils higher.</p>"},
    {type:"mcq", title:"Which isomer boils higher?", q:"1,2-Dibromoethene, $\\ce{BrCH=CHBr}$, has cis and trans isomers. Which one would you predict to have the higher boiling point, and why?", opts:[["cis: its C–Br dipoles do not cancel, so it has dipole-dipole forces as well as LDF",true,"Same reasoning as Example 6-15."],["trans: it is more symmetric, so its LDFs are stronger",false,"Both isomers have the same atoms and similar LDFs; symmetry makes trans nonpolar."],["cis: it can hydrogen bond",false,"Its H atoms are on C."],["Neither: isomers always have the same boiling point",false,"Shape changes polarity, and polarity changes the attractions."]]},
    {type:"read", title:"Down a group: size beats polarity", ref:"p. 23", fig:"hydrides", body:"<p>Example 6-16 ranks $\\ce{H2O}$, $\\ce{H2S}$, $\\ce{H2Se}$ and $\\ce{H2Te}$. All are bent and polar.</p><ul><li>Only $\\ce{H2O}$ hydrogen bonds, so it boils highest (100 °C).</li><li>For the other three, the polarities are similar (electronegativity changes little down a group) but the sizes differ a lot. Larger means more polarizable, so stronger LDF.</li></ul><p>Increasing boiling point: $\\ce{H2S} < \\ce{H2Se} < \\ce{H2Te} < \\ce{H2O}$ (−60, −41, −2 and 100 °C).</p><p>Group 17 follows the same pattern: HCl < HBr < HI < HF.</p>"},
    {type:"try", title:"Put them in order", gen:"M6C6.g.order"},
    {type:"try", title:"Highest or lowest boiling point", gen:"M6C6.g.extreme"},
    {type:"read", title:"Digging Deeper: the cis isomer does not always win", ref:"pp. 24-25", body:"<p>Not tested on the final. Maleic acid (cis) and fumaric acid (trans) are isomers of $\\ce{HOOC-CH=CH-COOH}$. Fumaric acid molecules link to each other with pairs of H bonds (bidentate). Each maleic acid molecule uses one of its O–H groups on an H bond <i>inside</i> itself (intramolecular), leaving only single H bonds (monodentate) to its neighbours. So fumaric acid, the trans isomer, has the stronger attractions and the higher melting point.</p><p>The lesson: always look at how the molecules actually interact, not at a cis or trans label.</p>"},
    {type:"firstline", title:"Find the first mistake", q:"A student predicts whether $\\ce{CH3CH2CH2OH}$ or $\\ce{CH3OCH2CH3}$ (same formula, $\\ce{C3H8O}$) has the higher vapour pressure:", lines:["Both have 34 electrons and similar sizes, so their LDFs are about the same.","Both are polar, so both have dipole-dipole forces.","Both contain O, so both form hydrogen bonds.","So their vapour pressures should be about the same."], wrong:2, why:"Only 1-propanol has an O–H. In $\\ce{CH3OCH2CH3}$ every H is on C, so it cannot hydrogen bond. Propanol has the stronger attractions, so the <b>ether</b> has the higher vapour pressure."},
    {type:"formulas", title:"Rules to know"}
  ]
});
})();
