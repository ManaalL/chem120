/* Final exam drills for Module 6, pp. 11-25: real gases and intermolecular forces.
   One drill per kind of question the sample final asks on these pages: least-ideal conditions or gases (and what a and b mean),
   which forces act in a substance, hydrogen bonding, polarizability and the size-not-mass rule, ranking boiling points or vapour pressures,
   and which force explains a difference in boiling point. All questions are written for this site.
   Boiling points are standard values unless the notes print them. Ranking questions only use comparisons where the course's reasoning
   and the measured boiling points agree (same rule as data/M6C6.js). No van der Waals or virial calculations (not tested). */
(function(){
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
const bpTxt=k=>`${String(BP(k)).replace("-","−")} °C`;
const dom=(x,y)=>BP(x)!=null&&BP(y)!=null&&CAT(x)>=CAT(y)&&(CAT(x)>CAT(y)?E(x)>=E(y):E(x)>=1.25*E(y))&&BP(x)-BP(y)>=30;
const reason=(x,y)=>CAT(x)>CAT(y)?`${F(x)} has ${CAT(x)===2?"hydrogen bonding":"dipole-dipole forces"} that ${F(y)} lacks, and at least as many electrons (${E(x)} vs ${E(y)})`:`same kinds of force, but ${F(x)} has many more electrons (${E(x)} vs ${E(y)}), so stronger LDF`;
function mc(q,right,wrongs,extra={}){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x && !seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } return {q,opts:[[right[0],true,right[1]],...w.map(x=>[x[0],false,x[1]])],...extra}; }
/* p. 11 table tiers (see data/M6C4.js) */
const TIER={H2:0,He:0,N2:1,CO:1,O2:1,CH4:2,NF3:2,CO2:2,N2O:2,C2H6:2,NH3:3,SF6:3};
const TWHY={H2:"tiny, almost no attraction",He:"tiny atom, almost no attraction",N2:"small, nonpolar",CO:"small, barely polar",O2:"small, nonpolar",CH4:"larger nonpolar molecule",NF3:"larger molecule, more electrons",CO2:"larger, more polarizable",N2O:"larger, more polarizable",C2H6:"larger molecule, 18 electrons",NH3:"polar and hydrogen bonded",SF6:"very large, 70 electrons"};
const COMBO=["London dispersion forces only","London dispersion and dipole-dipole forces","London dispersion, dipole-dipole and hydrogen bonding forces","Dipole-dipole forces only","Hydrogen bonding and London dispersion forces only"];
const SERIES=[["He","Ne","Ar","Kr","Xe"],["F2","Cl2","Br2","I2"],["CH4","SiH4","GeH4","SnH4"],["HF","HCl","HBr","HI"],["H2O","H2S","H2Se","H2Te"],["CH4","C2H6","C3H8","C4H10","C5H12"]];

C120.addDrills([
{id:"D.m6.ideal", lec:"M6C4", title:"Real gases: conditions, which gas, a and b", ref:"Module 6, pp. 11-12",
 how:`<ul><li>A gas is <b>most ideal at high temperature and low pressure</b>; least ideal at low $T$ and high $P$.</li><li>Stronger attractions (bigger, more polarizable or polar molecules) mean a bigger deviation, with $Z = PV/(nRT)$ below 1. $\\ce{H2}$ and He sit just above 1 because their size matters more than their tiny attractions.</li><li>Van der Waals: $a$ = strength of the attractions, $b$ = size of the molecules. Both grow with molecular size. No calculations on the final.</li></ul>`,
 gen(R){ const mode=R.int(0,2);
  if(mode===0){ const most=R()<0.5; const rows=[["hot, at low pressure","Fast molecules far apart: size and attractions barely matter."],["cold, at high pressure","Slow, crowded molecules: both corrections are largest."],["hot, at high pressure","Crowding still makes the molecules' size and attractions matter."],["cold, at low pressure","Slow molecules let attractions act, even when they are far apart."]];
    const ans=most?0:1; const extra=[["temperature and pressure do not affect how ideal a gas is","They do: deviations grow at high $P$ and low $T$ (p. 11)."],["only the temperature matters, not the pressure","Pressure matters too: the deviations grow as $P$ rises."]];
    return mc(`For a sample of ${ce(R.pick(["CH4","N2","O2","Ar"]))}, in which state does it follow $PV = nRT$ ${most?"<b>most</b>":"<b>least</b>"} closely?`,[rows[ans][0],rows[ans][1]],R.shuffle([...rows.filter((_,i)=>i!==ans),R.pick(extra)]).map(r=>[r[0],r[1]])); }
  if(mode===1){ const most=R()<0.5; const g=Object.keys(TIER);
    let ans, pool; for(let t=0;t<100;t++){ ans=R.pick(g); pool=most?g.filter(x=>TIER[x]<TIER[ans]):g.filter(x=>TIER[x]>TIER[ans]&&TIER[x]>=2); if((most?TIER[ans]>=2:TIER[ans]<=1)&&pool.length>=3) break; }
    if(!(most?TIER[ans]>=2:TIER[ans]<=1)||pool.length<3){ ans=most?"SF6":"He"; pool=most?["H2","N2","O2","He"]:["NH3","SF6","CO2","C2H6"]; }
    return mc(`At 300 K and 10 bar, which gas would you expect to have a compressibility factor <b>${most?"furthest from":"closest to"}</b> 1?`,[ce(ans),`${TWHY[ans]}.`],R.shuffle(pool).map(x=>[ce(x),`${TWHY[x]}: ${most?"weaker":"stronger"} attractions.`])); }
  const T=[["$a$ measures the strength of the attractions between the molecules.",true],["$b$ measures the size of the molecules.",true],["$a$ and $b$ both tend to increase with the size of the molecule.",true],["For an ideal gas, $Z = 1$ at every temperature and pressure.",true],["Attractions between molecules make the pressure of a real gas lower than the ideal value.",true]];
  const Fs=[["$b$ measures the strength of the attractions between the molecules.","$b$ is about size; $a$ is about attractions."],["$a$ measures the size of the molecules.","$a$ is about attractions; $b$ is about size."],["A gas behaves most ideally at low temperature.","Low temperature lets attractions act: less ideal."],["Attractions between molecules make $Z$ greater than 1.","Attractions make $Z$ less than 1."],["$a$ and $b$ are the same for every gas.","They are molecule-dependent constants (p. 12)."],["The ideal gas model includes the volume of the molecules.","It ignores it (p. 11)."]];
  const t=R.pick(T); return mc("Which statement about real gases is correct?",[t[0],"True (pp. 11-12)."],R.shuffle(Fs).map(f=>[f[0],"False. "+f[1]])); }},

{id:"D.m6.imf", lec:"M6C5", title:"Which intermolecular forces act?", ref:"Module 6, pp. 16-18",
 how:`<p>Ask three questions, in order:</p><ol><li><b>LDF</b>: always yes.</li><li><b>Dipole-dipole</b>: only if the molecule has a net dipole. Use the VSEPR shape: symmetric shapes with identical bonds ($\\ce{CO2}$, $\\ce{CCl4}$, $\\ce{BF3}$, $\\ce{SO3}$) are nonpolar.</li><li><b>Hydrogen bonding</b>: only if H is covalently bonded to N, O or F. O or N elsewhere in the molecule does not count.</li></ol><p>A hydrogen-bonding molecule is also polar, so the full answer is all three.</p>`,
 gen(R){ const TRAP=["CCl4","CO2","BF3","SO3","CS2","SF6","SiCl4","XeF4","acetone","CH3OCH3","NMe3","H2CO","CH3CHO","CH3CN","CH3F","HCl","H2S","PH3","CHCl3","SO2","CH3NH2","Me2NH","H2O2","N2H4","HCOOH","C2H5OH","CH3COOH","C4H10","C6H6"];
  const k=R()<0.7?R.pick(TRAP):R.pick(KEYS); const c=CAT(k);
  const wr=COMBO.map((t,i)=>[t,i===3||i===4?(i===3?"LDF acts in every substance.":"A molecule that hydrogen bonds is also polar, so it has dipole-dipole forces too."):i<c?`It has more than this: ${WHYP(k)}.`:`Too many: ${WHYP(k)}.`]);
  const right=[COMBO[c], c===0?`Nonpolar: ${WHYP(k)}.`:c===1?`Polar (${WHYP(k)}), but no H on N, O or F.`:`${WHYP(k)}: hydrogen bonds, and is polar.`];
  return mc(`Which forces act between molecules of ${NAME(k)}, ${F(k)}?`,right,R.shuffle(wr.filter((_,i)=>i!==c))); }},

{id:"D.m6.hbond", lec:"M6C5", title:"Hydrogen bonding: donors and acceptors", ref:"Module 6, p. 18",
 how:`<p>A hydrogen bond is $\\mathrm{X{-}H}\\cdots{:}\\mathrm{Y}$ with X and Y = N, O or F.</p><ul><li><b>Donor</b>: an H covalently bonded to N, O or F.</li><li><b>Acceptor</b>: a lone pair on N, O or F.</li><li>A pure substance hydrogen bonds with itself only if it has both. Acetone, ethers, aldehydes and $\\ce{N(CH3)3}$ have acceptors but no donor: every H is on C.</li><li>H on C, S, P or Cl is never a donor.</li></ul>`,
 gen(R){ const don=KEYS.filter(k=>CAT(k)===2); const accOnly=["acetone","H2CO","CH3CHO","CH3OCH3","CH3CN","NMe3","CH3F"]; const noNOF=["CH4","C2H6","HCl","HBr","H2S","PH3","CH3Cl","CHCl3","SiH4","C3H8","Cl2","CCl4"];
  if(R()<0.5){ const n=R.int(1,3); const items=[...R.shuffle(don).slice(0,n).map(k=>[F(k),true,`${WHYP(k)}: H on N, O or F.`]),...R.shuffle([...accOnly,...noNOF]).slice(0,5-n).map(k=>[F(k),false,accOnly.includes(k)?`${WHYP(k)}.`:"No H is bonded to N, O or F."])];
    return {q:"Which of these substances form hydrogen bonds between their own molecules? Select all that apply.",opts:R.shuffle(items),multi:true}; }
  const a=R.pick(accOnly);
  return mc("Which molecule can <b>accept</b> a hydrogen bond from water but cannot hydrogen bond with another molecule of its own kind?",[F(a),`Lone pair on N, O or F, but ${WHYP(a)}.`],[...R.shuffle(don).slice(0,2).map(k=>[F(k),"It has H on N, O or F, so it hydrogen bonds with itself."]),...R.shuffle(noNOF).slice(0,2).map(k=>[F(k),"No N, O or F at all, so no lone pair on N, O or F to accept an H bond."])]); }},

{id:"D.m6.polz", lec:"M6C5", title:"Polarizability, size and mass", ref:"Module 6, pp. 16-17",
 how:`<ul><li>Polarizability is how easily the electron cloud is distorted. Larger, more diffuse clouds are more polarizable: down a group, or more atoms in the molecule.</li><li>Stronger polarizability means stronger London dispersion forces.</li><li><b>Size, not mass</b>: heavier molecules are usually more polarizable only because they have more electrons in a bigger cloud. Mass itself is not a force.</li><li>He is the least polarizable of all. Polarizability has nothing to do with the dipole moment (HF: large dipole, small polarizability).</li></ul>`,
 gen(R){ if(R()<0.6){ const ser=R.pick(SERIES); const pick=R.shuffle(ser).slice(0,4); const s=ser.filter(k=>pick.includes(k)); const most=R()<0.6; const ans=most?s[s.length-1]:s[0];
    return mc(`Which has the ${most?"<b>largest</b>":"<b>smallest</b>"} polarizability, and so the ${most?"strongest":"weakest"} London dispersion forces?`,[F(ans),`${most?"Largest":"Smallest"} electron cloud (${E(ans)} electrons).`],s.filter(k=>k!==ans).map(k=>[F(k),`${E(k)} electrons: ${most?"a smaller":"a larger"} cloud.`])); }
  const T=["Larger molecules usually have larger, more polarizable electron clouds.","London dispersion forces get stronger as polarizability increases.","Every molecule is polarizable to some extent, so every substance has London dispersion forces.","Helium has the smallest polarizability of all atoms and molecules."];
  const Fs=[["Heavier molecules have stronger LDF because mass itself attracts neighbouring molecules.","Mass is not the cause; the larger electron cloud is."],["Polar molecules are always more polarizable than nonpolar ones.","$\\ce{CCl4}$ (nonpolar) is far more polarizable than HF (polar)."],["Only nonpolar molecules have London dispersion forces.","LDFs act in every substance."],["A molecule with a large dipole moment must have a large polarizability.","HF has the largest dipole in the p. 16 table and a small polarizability."],["Small, compact electron clouds are the easiest to distort.","Large, diffuse clouds are."]];
  return mc("Which statement is correct?",[R.pick(T),"True (pp. 16-17)."],R.shuffle(Fs).map(f=>[f[0],"False. "+f[1]])); }},

{id:"D.m6.rank", lec:"M6C6", title:"Highest or lowest boiling point or vapour pressure", ref:"Module 6, pp. 15, 20-23",
 how:`<ol><li>For each substance, decide its forces: LDF only, + dipole-dipole, + hydrogen bonding.</li><li>A substance with a stronger <b>kind</b> of force and at least as big an electron cloud has the stronger attractions.</li><li>Same kinds of force: the larger, more polarizable molecule wins.</li></ol><p>Stronger attractions: higher boiling point, <b>lower</b> vapour pressure. Down a group (p. 23): $\\ce{H2S} < \\ce{H2Se} < \\ce{H2Te} < \\ce{H2O}$ and HCl < HBr < HI < HF.</p>`,
 gen(R){ const vp=R()<0.35; const low=R()<0.5; let a=null, others=[];
  const pool=vp?KEYS.filter(k=>BP(k)!=null&&BP(k)>25&&!["I2","ICl","SO3"].includes(k)):KEYS;
  for(let t=0;t<300;t++){ const k=R.pick(pool); if(BP(k)==null) continue; const o=pool.filter(y=>y!==k&&(low?dom(y,k):dom(k,y))); if(o.length>=4){ a=k; others=o; break; } }
  if(!a) return null;
  const dis=R.shuffle(others).slice(0,4);
  /* for vapour pressure: highest VP = lowest boiling point */
  const ask=vp?(low?"<b>highest</b> vapour pressure at 25 °C":"<b>lowest</b> vapour pressure at 25 °C"):(low?"<b>lowest</b> boiling point":"<b>highest</b> boiling point");
  return mc(`${vp?"All of these are liquids at 25 °C. ":""}Compare their intermolecular attractions. Which one should have the ${ask}?`,[F(a),`${CATS[CAT(a)]}, ${E(a)} electrons: the ${low?"weakest":"strongest"} attractions here (bp ${bpTxt(a)}).`],dis.map(k=>[F(k),`${low?reason(k,a):reason(a,k)} (bp ${bpTxt(k)}).`])); }},

{id:"D.m6.cause", lec:"M6C6", title:"Which force explains a boiling-point difference?", ref:"Module 6, pp. 19-23",
 how:`<p>Fill in the LDF / dipole-dipole / H bonding table for both substances.</p><ul><li>About the same number of electrons, and one has an <b>extra</b> force: that force explains the difference (ICl vs $\\ce{Br2}$: dipole-dipole; propanol vs acetone: hydrogen bonding).</li><li>Same forces, very different sizes: <b>London dispersion</b> (CCl₄ vs CH₄).</li><li>Covalent and ionic bonds are never the answer for molecular liquids: boiling leaves the molecules whole. Mass is not a force.</li></ul>`,
 gen(R){ const skip=["He","Ne","Ar","Kr","Xe","NF3","OCS","PH3"]; const ok=k=>!skip.includes(k)&&BP(k)!=null;
  let pair=null; for(let t=0;t<400&&!pair;t++){ const x=R.pick(KEYS), y=R.pick(KEYS); if(x===y||!ok(x)||!ok(y)||BP(x)-BP(y)<20||(x==="acetone"&&y==="C4H10")) continue; const near=E(x)<=E(y)+2&&E(x)>=E(y)-6;
    if(CAT(x)===1&&CAT(y)===0&&near) pair=[x,y,0]; else if(CAT(x)===2&&CAT(y)===1&&near) pair=[x,y,2]; else if(CAT(x)===CAT(y)&&x!=="glycol"&&E(x)>=2*E(y)&&BP(x)-BP(y)>=40) pair=[x,y,1]; }
  if(!pair) return null; const [s,w,f]=pair; const FORCE=["dipole-dipole forces","London dispersion forces","hydrogen bonding"];
  const why=[f===0?"Right: only one of the two is polar.":"Both or neither are polar, so this does not explain the gap.",f===1?"Right: same kinds of force, very different sizes.":"Similar numbers of electrons, so similar LDFs.",f===2?"Right: only one has H on N, O or F.":"Neither or both hydrogen bond."];
  const [p,q]=R()<0.5?[s,w]:[w,s];
  return mc(`${F(p)} boils at ${bpTxt(p)} and ${F(q)} at ${bpTxt(q)}. Which interaction is mainly responsible for the difference?`,[FORCE[f],why[f]],[...[0,1,2].filter(i=>i!==f).map(i=>[FORCE[i],why[i]]),R.pick([["covalent bonds","Boiling does not break covalent bonds."],["ionic bonds","There are no ions in these molecular substances."],["the difference in molar mass","Mass is not a force; reason with the electron cloud."]])]); }}
]);
})();
