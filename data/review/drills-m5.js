/* Module 5 drills for the final: one drill per type of Module 5 question on the sample final (hybridization, angles, σ/π counts,
   which orbitals overlap, true/false statements about a molecule, MO bond order and ranking, magnetism, MO configurations, MO shapes and nodes).
   All questions are written for this site (new molecules and wording). Same format as drills-t2.js.
   VB rules: Module 5, pp. 4-8 (terminal O treated as hybridized, as in Example 5-1). MO orders: Module 5, p. 14. */
(function(){
function mc(q,right,wrongs,extra={}){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x && !seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } return {q,opts:[[right[0],true,right[1]],...w.map(x=>[x[0],false,x[1]])],...extra}; }

/*VB-BEGIN*/
/* ---- VB engine (Module 5, pp. 4-7): neutral molecules of H, C, N, O with no formal charges.
   atoms: heavy atoms [element, number of H on it, label]; bonds: [i, j, order] between heavy atoms.
   Lone pairs = (valence electrons - bonds made)/2. Groups = atoms bonded + lone pairs (p. 4).
   Every non-H atom is treated as hybridized, as the notes do in Example 5-1 ("assume O is hybridized"). H uses 1s. */
const VB_VAL={C:4,N:5,O:6};
const HYB={2:"sp",3:"sp^2",4:"sp^3"}, HYBT={2:"sp",3:"sp<sup>2</sup>",4:"sp<sup>3</sup>"}, ANG={2:"180°",3:"120°",4:"109.5°"}, GEO={2:"linear",3:"trigonal planar",4:"tetrahedral"};
function vb(m){
  const A=m.atoms.map(([el,h,lab],i)=>({i,el,h,lab:lab||el,nb:[],bo:h}));
  m.bonds.forEach(([i,j,o])=>{ A[i].nb.push([j,o]); A[j].nb.push([i,o]); A[i].bo+=o; A[j].bo+=o; });
  A.forEach(a=>{ a.lp=(VB_VAL[a.el]-a.bo)/2; a.groups=a.nb.length+a.h+a.lp; a.hyb=HYB[a.groups]; a.angle=ANG[a.groups]; a.geo=GEO[a.groups]; a.links=a.nb.length+a.h; });
  const nH=A.reduce((s,a)=>s+a.h,0);
  const sigma=m.bonds.length+nH, pi=m.bonds.reduce((s,b)=>s+b[2]-1,0);
  const hasCH=A.some(a=>a.h>0);
  return {A,sigma,pi,nH,m};
}
/* TeX for the VB description of a bond between heavy atoms i and j */
function bondTeX(v,i,j){ const a=v.A[i], b=v.A[j], o=(v.m.bonds.find(x=>(x[0]===i&&x[1]===j)||(x[0]===j&&x[1]===i))||[])[2];
  let s=`\\sigma(${a.hyb}\\text{-}${b.hyb})`; if(o===2) s+=`+\\pi(2p\\text{-}2p)`; if(o===3) s+=`+2\\,\\pi(2p\\text{-}2p)`; return s; }
function bondTeXH(v,i){ return `\\sigma(${v.A[i].hyb}\\text{-}1s)`; }
/* the molecules: new species (not the notes' examples, not assignment or sample-test molecules).
   sk = skeleton in TeX with atom labels (lone pairs not shown), cond = condensed formula for mhchem */
const MOLS=[
  {key:"ethane", name:"ethane", cond:"CH3CH3", sk:"\\mathrm{H_3C_a{-}C_bH_3}", atoms:[["C",3,"C_a"],["C",3,"C_b"]], bonds:[[0,1,1]]},
  {key:"propene", name:"propene", cond:"CH2=CHCH3", sk:"\\mathrm{H_2C_a{=}C_bH{-}C_cH_3}", atoms:[["C",2,"C_a"],["C",1,"C_b"],["C",3,"C_c"]], bonds:[[0,1,2],[1,2,1]]},
  {key:"acetaldehyde", name:"acetaldehyde", cond:"CH3CHO", sk:"\\mathrm{H_3C_a{-}C_bH{=}O}", atoms:[["C",3,"C_a"],["C",1,"C_b"],["O",0,"O"]], bonds:[[0,1,1],[1,2,2]]},
  {key:"acetone", name:"acetone", cond:"CH3COCH3", sk:"\\mathrm{H_3C_a{-}C_b({=}O){-}C_cH_3}", atoms:[["C",3,"C_a"],["C",0,"C_b"],["O",0,"O"],["C",3,"C_c"]], bonds:[[0,1,1],[1,2,2],[1,3,1]]},
  {key:"acetonitrile", name:"acetonitrile", cond:"CH3CN", sk:"\\mathrm{H_3C_a{-}C_b{\\equiv}N}", atoms:[["C",3,"C_a"],["C",0,"C_b"],["N",0,"N"]], bonds:[[0,1,1],[1,2,3]]},
  {key:"acrylonitrile", name:"acrylonitrile", cond:"CH2=CHCN", sk:"\\mathrm{H_2C_a{=}C_bH{-}C_c{\\equiv}N}", atoms:[["C",2,"C_a"],["C",1,"C_b"],["C",0,"C_c"],["N",0,"N"]], bonds:[[0,1,2],[1,2,1],[2,3,3]]},
  {key:"acrolein", name:"acrolein", cond:"CH2=CHCHO", sk:"\\mathrm{H_2C_a{=}C_bH{-}C_cH{=}O}", atoms:[["C",2,"C_a"],["C",1,"C_b"],["C",1,"C_c"],["O",0,"O"]], bonds:[[0,1,2],[1,2,1],[2,3,2]]},
  {key:"formic", name:"formic acid", cond:"HCOOH", sk:"\\mathrm{H{-}C({=}O_x){-}O_y{-}H}", atoms:[["C",1,"C"],["O",0,"O_x"],["O",1,"O_y"]], bonds:[[0,1,2],[0,2,1]]},
  {key:"methanol", name:"methanol", cond:"CH3OH", sk:"\\mathrm{H_3C{-}O{-}H}", atoms:[["C",3,"C"],["O",1,"O"]], bonds:[[0,1,1]]},
  {key:"methylamine", name:"methylamine", cond:"CH3NH2", sk:"\\mathrm{H_3C{-}NH_2}", atoms:[["C",3,"C"],["N",2,"N"]], bonds:[[0,1,1]]},
  {key:"ethanol", name:"ethanol", cond:"CH3CH2OH", sk:"\\mathrm{H_3C_a{-}C_bH_2{-}O{-}H}", atoms:[["C",3,"C_a"],["C",2,"C_b"],["O",1,"O"]], bonds:[[0,1,1],[1,2,1]]},
  {key:"HCN", name:"hydrogen cyanide", cond:"HCN", sk:"\\mathrm{H{-}C{\\equiv}N}", atoms:[["C",1,"C"],["N",0,"N"]], bonds:[[0,1,3]]},
  {key:"H2CO", name:"formaldehyde", cond:"H2CO", sk:"\\mathrm{H_2C{=}O}", atoms:[["C",2,"C"],["O",0,"O"]], bonds:[[0,1,2]]},
  {key:"CO2", name:"carbon dioxide", cond:"CO2", sk:"\\mathrm{O{=}C{=}O}", atoms:[["O",0,"O"],["C",0,"C"],["O",0,"O"]], bonds:[[0,1,2],[1,2,2]]},
  {key:"ketene", name:"ketene", cond:"H2CCO", sk:"\\mathrm{H_2C_a{=}C_b{=}O}", atoms:[["C",2,"C_a"],["C",0,"C_b"],["O",0,"O"]], bonds:[[0,1,2],[1,2,2]]},
  {key:"methanimine", name:"methanimine", cond:"H2CNH", sk:"\\mathrm{H_2C{=}N{-}H}", atoms:[["C",2,"C"],["N",1,"N"]], bonds:[[0,1,2]]},
  {key:"diazene", name:"diazene", cond:"HNNH", sk:"\\mathrm{H{-}N_a{=}N_b{-}H}", atoms:[["N",1,"N_a"],["N",1,"N_b"]], bonds:[[0,1,2]]},
  {key:"hydroxylamine", name:"hydroxylamine", cond:"NH2OH", sk:"\\mathrm{H_2N{-}O{-}H}", atoms:[["N",2,"N"],["O",1,"O"]], bonds:[[0,1,1]]},
  {key:"butadiene", name:"1,3-butadiene", cond:"CH2=CHCH=CH2", sk:"\\mathrm{H_2C_a{=}C_bH{-}C_cH{=}C_dH_2}", atoms:[["C",2,"C_a"],["C",1,"C_b"],["C",1,"C_c"],["C",2,"C_d"]], bonds:[[0,1,2],[1,2,1],[2,3,2]]},
  {key:"butyne", name:"2-butyne", cond:"CH3CCCH3", sk:"\\mathrm{H_3C_a{-}C_b{\\equiv}C_c{-}C_dH_3}", atoms:[["C",3,"C_a"],["C",0,"C_b"],["C",0,"C_c"],["C",3,"C_d"]], bonds:[[0,1,1],[1,2,3],[2,3,1]]},
  {key:"propanal", name:"propanal", cond:"CH3CH2CHO", sk:"\\mathrm{H_3C_a{-}C_bH_2{-}C_cH{=}O}", atoms:[["C",3,"C_a"],["C",2,"C_b"],["C",1,"C_c"],["O",0,"O"]], bonds:[[0,1,1],[1,2,1],[2,3,2]]},
  {key:"cyanogen", name:"cyanogen", cond:"NCCN", sk:"\\mathrm{N{\\equiv}C_a{-}C_b{\\equiv}N}", atoms:[["N",0,"N"],["C",0,"C_a"],["C",0,"C_b"],["N",0,"N"]], bonds:[[0,1,3],[1,2,1],[2,3,3]]},
  {key:"mformate", name:"methyl formate", cond:"HCOOCH3", sk:"\\mathrm{H{-}C_a({=}O_x){-}O_y{-}C_bH_3}", atoms:[["C",1,"C_a"],["O",0,"O_x"],["O",0,"O_y"],["C",3,"C_b"]], bonds:[[0,1,2],[0,2,1],[2,3,1]]},
  {key:"propynal", name:"propynal", cond:"HCCCHO", sk:"\\mathrm{H{-}C_a{\\equiv}C_b{-}C_cH{=}O}", atoms:[["C",1,"C_a"],["C",0,"C_b"],["C",1,"C_c"],["O",0,"O"]], bonds:[[0,1,3],[1,2,1],[2,3,2]]},
  {key:"propargyl", name:"propargyl alcohol", cond:"HCCCH2OH", sk:"\\mathrm{H{-}C_a{\\equiv}C_b{-}C_cH_2{-}O{-}H}", atoms:[["C",1,"C_a"],["C",0,"C_b"],["C",2,"C_c"],["O",1,"O"]], bonds:[[0,1,3],[1,2,1],[2,3,1]]},
  {key:"mvk", name:"methyl vinyl ketone", cond:"CH2=CHCOCH3", sk:"\\mathrm{H_2C_a{=}C_bH{-}C_c({=}O){-}C_dH_3}", atoms:[["C",2,"C_a"],["C",1,"C_b"],["C",0,"C_c"],["O",0,"O"],["C",3,"C_d"]], bonds:[[0,1,2],[1,2,1],[2,3,2],[2,4,1]]},
  {key:"aminoacetonitrile", name:"aminoacetonitrile", cond:"H2NCH2CN", sk:"\\mathrm{H_2N{-}C_aH_2{-}C_b{\\equiv}N'}", atoms:[["N",2,"N"],["C",2,"C_a"],["C",0,"C_b"],["N",0,"N'"]], bonds:[[0,1,1],[1,2,1],[2,3,3]]}
];
const VBM=MOLS.map(vb);
/* interior atoms (bonded to more than one atom) that have a label worth asking about */
const interior=v=>v.A.filter(a=>a.links>1);
const sk=v=>`$${v.m.sk}$`;
const nm=v=>`${v.m.name} (${sk(v)})`;
/*VB-END*/

/*MO-BEGIN*/
/* ---- MO engine (Module 5, pp. 13-16). Homonuclear diatomics and their ions, H2 to Ne2.
   Li2, Be2, B2, C2, N2 use the first diagram on p. 14 (π2p below σ2p); O2, F2 (and Ne2) use the second (σ2p below π2p).
   Ions use the diagram of their element (as the sample final does for C2+ and C2-). Period-1 species use σ1s and σ*1s only. */
const MO_VE={H:1,He:2,Li:1,Be:2,B:3,C:4,N:5,O:6,F:7,Ne:8};
const MO_MIX=new Set(["Li","Be","B","C","N"]);
const LV={ s1:{tex:"\\sigma_{1s}",cap:2,deg:1,b:1}, s1x:{tex:"\\sigma^*_{1s}",cap:2,deg:1,b:-1},
  s2:{tex:"\\sigma_{2s}",cap:2,deg:1,b:1}, s2x:{tex:"\\sigma^*_{2s}",cap:2,deg:1,b:-1},
  p:{tex:"\\pi_{2p}",cap:4,deg:2,b:1}, sp:{tex:"\\sigma_{2p}",cap:2,deg:1,b:1},
  px:{tex:"\\pi^*_{2p}",cap:4,deg:2,b:-1}, spx:{tex:"\\sigma^*_{2p}",cap:2,deg:1,b:-1} };
const moOrder=el=>(el==="H"||el==="He")?["s1","s1x"]:MO_MIX.has(el)?["s2","s2x","p","sp","px","spx"]:["s2","s2x","sp","p","px","spx"];
const period1=el=>el==="H"||el==="He";
function chargeTeX(q){ return q===0?"":Math.abs(q)===1?(q>0?"+":"-"):`${Math.abs(q)}${q>0?"+":"-"}`; }
function spTeX(el,q){ return `\\mathrm{${el}_2}${q?`^{${chargeTeX(q)}}`:""}`; }
function spCe(el,q){ return `\\ce{${el}2${q?"^{"+chargeTeX(q)+"}":""}}`; }
/* fill the valence MOs. Returns {el,q,ne,occ:[[key,n]], nb, na, bo, unp, mixed} (valence counts only; 1s core cancels) */
function mo(el,q){
  const ne=2*MO_VE[el]-q; const order=moOrder(el); let left=ne; const occ=[]; let nb=0,na=0,unp=0;
  for(const k of order){ const L=LV[k]; const n=Math.max(0,Math.min(L.cap,left)); left-=n; occ.push([k,n]); if(L.b>0) nb+=n; else na+=n; unp+= L.deg===1? n%2 : (n<=2?n:4-n); }
  return {el,q,ne,occ,nb,na,bo:(nb-na)/2,unp,mixed:MO_MIX.has(el),p1:period1(el),over:left>0};
}
/* configuration in the notes' style: KK then each MO, π pairs written separately: (π2p)^2(π2p)^1. axis:"z" writes π2px, π2py, σ2pz */
function moConfig(r,{core=true,axis=false,full=false}={}){
  const parts=[]; if(!r.p1){ if(full) parts.push("(\\sigma_{1s})^2","(\\sigma^*_{1s})^2"); else if(core) parts.push("\\mathrm{KK}"); }
  for(const [k,n] of r.occ){ if(!n) continue; const L=LV[k];
    if(L.deg===2){ const a=n<=2?Math.min(1,n):2, b=n<=2?n-a:n-2; const nm=s=>axis?L.tex.replace("2p}",`2p_${s}}`):L.tex; parts.push(`(${nm("x")})^{${a}}`); if(b>0) parts.push(`(${nm("y")})^{${b}}`); }
    else { const t=axis&&(k==="sp"||k==="spx")?L.tex.replace("2p}","2p_z}"):L.tex; parts.push(`(${t})^{${n}}`); } }
  return parts.join("\\allowbreak ");
}
const boStr=b=>Number.isInteger(b)?String(b):b.toFixed(1);
/* highest occupied MO */
function homo(r){ let h=null; for(const [k,n] of r.occ) if(n>0) h=k; return h; }
/* species pool: neutral X2 and ions ±1, ±2 with at least 1 electron in a valence MO, period 2 (plus H2, He2 for easy level) */
const MO_EL2=["Li","Be","B","C","N","O","F","Ne"];
/*MO-END*/

const RINGS=[["benzene","a six-carbon ring drawn with three alternating C=C, one H on each C","C6H6",1,3],["toluene","a benzene ring with one H replaced by $\\ce{-CH3}$","C7H8",1,3],["benzaldehyde","a benzene ring with one H replaced by $\\ce{-CHO}$","C7H6O",1,4],["phenol","a benzene ring with one H replaced by $\\ce{-OH}$","C6H6O",1,3],["styrene","a benzene ring with one H replaced by $\\ce{-CH=CH2}$","C8H8",1,4],["cyclohexene","a six-carbon ring with one C=C (two CH and four $\\ce{CH2}$)","C6H10",1,1],["pyridine","a ring of five CH and one N with three alternating double bonds","C5H5N",1,3],["phenylacetylene","a benzene ring with one H replaced by $\\ce{-C#CH}$","C8H6",1,5]];
const atomsIn=f=>(f.match(/[A-Z][a-z]?\d*/g)||[]).reduce((s,t)=>s+(+(t.match(/\d+/)||[1])[0]),0);
const CEN=[["CH4","C",4,0],["NH3","N",3,1],["H2O","O",2,2],["NH4+","N",4,0],["H3O+","O",3,1],["BF3","B",3,0],["BeCl2","Be",2,0],["CO2","C",2,0],["H2CO","C",3,0],["HCN","C",2,0],["CH3+","C",3,0],["CH3-","C",3,1],["NO2+","N",2,0],["NO2-","N",2,1],["CO3^2-","C",3,0],["N3-","N (central)",2,0],["CCl4","C",4,0],["NF3","N",3,1],["OF2","O",2,2],["BH4-","B",4,0]];
const HY3=["sp","sp^2","sp^3"], GROUPS={sp:2,"sp^2":3,"sp^3":4};
const ANGS=["60°","90°","109.5°","120°","180°"];
const lab=s=>`$\\mathrm{${s}}$`;

/* VB true/false facts about a molecule */
function facts(v,R){
  const T=[], F=[];
  T.push([`It has ${v.sigma} σ bonds.`,`One σ per bond line: ${v.sigma}.`]);
  F.push([`It has ${v.sigma+v.pi} σ bonds.`,`That counts every line of the multiple bonds as σ. It has ${v.sigma} σ and ${v.pi} π.`]);
  F.push([`It has ${v.sigma-v.nH} σ bonds.`,`That leaves out the ${v.nH} bonds to H: ${v.sigma} σ in all.`]);
  T.push([`It has ${v.pi} π bond${v.pi===1?"":"s"}.`,`One π per double bond, two per triple bond: ${v.pi}.`]);
  F.push([`It has ${v.pi+1} π bond${v.pi+1===1?"":"s"}.`,`It has ${v.pi} π bond${v.pi===1?"":"s"}.`]);
  v.A.filter(a=>a.links>1).forEach(a=>{
    T.push([`${lab(a.lab)} is $${a.hyb}$ hybridized.`,`${a.groups} groups.`]);
    const h2=R.pick(HY3.filter(h=>h!==a.hyb)); F.push([`${lab(a.lab)} is $${h2}$ hybridized.`,`${lab(a.lab)} has ${a.links} atoms + ${a.lp} lone pair${a.lp===1?"":"s"} = ${a.groups} groups: $${a.hyb}$.`]);
    const n1=a.nb.length?v.A[a.nb[0][0]].lab:"H", n2=a.nb.length>1?v.A[a.nb[1][0]].lab:"H";
    const wa=R.pick(["109.5°","120°","180°"].filter(x=>x!==a.angle));
    T.push([`The ideal $\\mathrm{${n1}{-}${a.lab}{-}${n2}}$ angle is ${a.angle}.`,`${a.groups} groups on ${lab(a.lab)}: ${a.angle}.`]);
    F.push([`The ideal $\\mathrm{${n1}{-}${a.lab}{-}${n2}}$ angle is ${wa}.`,`${lab(a.lab)} has ${a.groups} groups, so ${a.angle}.`]); });
  v.m.bonds.forEach(([i,j,o])=>{ const a=v.A[i], b=v.A[j]; const right=bondTeX(v,i,j);
    T.push([`The $\\mathrm{${a.lab}{-}${b.lab}}$ bond is $${right}$.`,`${lab(a.lab)} $${a.hyb}$, ${lab(b.lab)} $${b.hyb}$.`]);
    const h2=R.pick(HY3.filter(h=>h!==b.hyb)); let w=`\\sigma(${a.hyb}\\text{-}${h2})`; if(o===2) w+=`+\\pi(2p\\text{-}2p)`; if(o===3) w+=`+2\\,\\pi(2p\\text{-}2p)`;
    F.push([`The $\\mathrm{${a.lab}{-}${b.lab}}$ bond is $${w}$.`,`${lab(b.lab)} is $${b.hyb}$: the bond is $${right}$.`]);
    if(o>1) F.push([`The π part of the $\\mathrm{${a.lab}{-}${b.lab}}$ bond comes from two hybrid orbitals.`,"π bonds come from unhybridized p orbitals side by side."]); });
  const ts=new Set(T.map(x=>x[0])); return {T,F:F.filter(x=>!ts.has(x[0]))};
}

/* MO helpers */
const NM={s1:"\\sigma_{1s}",s1x:"\\sigma^*_{1s}",s2:"\\sigma_{2s}",s2x:"\\sigma^*_{2s}",p:"\\pi_{2p}",sp:"\\sigma_{2p}",px:"\\pi^*_{2p}",spx:"\\sigma^*_{2p}"};
const SP=[["H",0],["He",0],["Li",0],["Be",0],["B",0],["C",0],["N",0],["O",0],["F",0],["Ne",0],["H",1],["He",1],["H",-1],["Li",1],["Be",1],["B",1],["B",-1],["C",1],["C",-1],["C",2],["C",-2],["N",1],["N",-1],["N",2],["O",1],["O",-1],["O",-2],["O",2],["F",1],["F",-1],["B",2],["B",-2]];
const ce=(el,q)=>`$${spCe(el,q)}$`;
const fill=(el,q,order)=>{ const r=mo(el,q); const o2={...r,occ:[]}; let left=r.ne; order.forEach(k=>{ const n=Math.max(0,Math.min(LV[k].cap,left)); left-=n; o2.occ.push([k,n]); }); return o2; };
const MOS=[
  {k:"s1x",d:"made from two 1s orbitals out of phase: a + region on one nucleus, a − region on the other, nothing at the midpoint",perp:1,ax:0},
  {k:"s2",d:"made from two 2s orbitals in phase: one region around both nuclei with extra density between them",perp:0,ax:0},
  {k:"sp",d:"made from two 2p orbitals pointing along the axis, in phase: a big lobe between the nuclei and a small opposite-sign lobe beyond each nucleus",perp:0,ax:0},
  {k:"spx",d:"made from two 2p orbitals pointing along the axis, out of phase: two opposite halves, each with a big outer and a small inner lobe, cut by a plane at the midpoint",perp:1,ax:0},
  {k:"p",d:"made from two parallel 2p orbitals side by side, in phase: one long lobe above the axis and one below, each over both nuclei",perp:0,ax:1},
  {k:"px",d:"made from two parallel 2p orbitals side by side, out of phase: four lobes, the sign flipping across the axis and across the midpoint",perp:1,ax:1},
  {k:"s2x",d:"made from two 2s orbitals out of phase: two separate regions of opposite sign, nothing at the midpoint",perp:1,ax:0}];
const MO_T=["Adding two AOs in phase and subtracting them (out of phase) gives one bonding MO and one antibonding MO.","Every antibonding MO has a nodal plane perpendicular to the bond axis, between the nuclei.","The $\\sigma_{2s}$ MO lies below the 2s atomic orbitals it is built from.","2p orbitals that meet end to end give σ-type MOs; 2p orbitals that meet side by side give π-type MOs.","$\\ce{He2}$ and $\\ce{Be2}$ have as many antibonding as bonding electrons, so they are not expected to exist.","The $\\pi_{2p}$ bonding MO has a nodal plane that contains the internuclear axis.","$n$ atomic orbitals combine to give $n$ molecular orbitals.","Electrons fill MOs following the Pauli principle and Hund's rule.","In $\\ce{O2}$ and $\\ce{F2}$, $\\sigma_{2p}$ is lower in energy than $\\pi_{2p}$.","The $\\sigma_{1s}$ and $\\sigma^*_{1s}$ electrons do not change the bond order of a second-row diatomic."];
const MO_F=[["Two 2s orbitals combine to give two bonding MOs.","One combination is bonding ($\\sigma_{2s}$), the other antibonding ($\\sigma^*_{2s}$) (p. 10)."],["The $\\sigma^*_{1s}$ MO lies below the 1s atomic orbitals.","Antibonding MOs are higher in energy than their AOs (p. 10)."],["Two s orbitals can combine to form a π MO.","π MOs come only from p orbitals side by side (p. 13)."],["A diatomic with more antibonding than bonding electrons is stable.","Its bond order would be below zero: not stable (p. 13)."],["Because $\\pi_{2p}$ is a bonding MO, it has no nodal plane.","It has no plane between the nuclei, but the plane that contains the axis is a nodal plane (p. 11)."],["In $\\ce{N2}$, $\\sigma_{2p}$ is lower in energy than $\\pi_{2p}$.","For $\\ce{Li2}$ to $\\ce{N2}$, $\\pi_{2p}$ is lower (p. 14)."],["Each MO can hold up to four electrons.","Like any orbital, an MO holds at most 2 (Pauli)."],["Core $\\sigma_{1s}$ electrons add 1 to the bond order.","$\\sigma_{1s}$ and $\\sigma^*_{1s}$ are both full and cancel (p. 14)."],["Two 1s orbitals combine to give three MOs.","Two AOs give two MOs (p. 9)."],["The $\\sigma^*_{2p}$ MO comes from 2p orbitals overlapping side by side.","Side-by-side overlap gives π-type MOs; $\\sigma^*_{2p}$ is from end-on 2p."]];

C120.addDrills([
{id:"D.m5.hybrid", lec:"M5C3", title:"Hybridization and ideal angle at an atom", ref:"Module 5, pp. 4-7",
 how:`<p>Draw the Lewis structure (add the lone pairs that the question leaves out). For the atom asked about, count <b>groups</b> = atoms bonded to it + its lone pairs. A double or triple bond is still one group.</p><ul><li>2 groups: $sp$, linear, 180°</li><li>3 groups: $sp^2$, trigonal planar, 120°</li><li>4 groups: $sp^3$, tetrahedral, 109.5°</li></ul><p>The notes treat a terminal O as hybridized too (C=O oxygen: 3 groups, $sp^2$). Hydrogen is never hybridized.</p>`,
 gen(R){
  if(R()<0.3){ const [sp,c,nb,lp]=R.pick(CEN); const g=nb+lp, h=HY3[g-2];
    return mc(`What is the hybridization of the ${c} atom in $\\ce{${sp}}$?`,[`$${h}$`,`${nb} atom${nb>1?"s":""} + ${lp} lone pair${lp===1?"":"s"} = ${g} groups.`],
      HY3.filter(x=>x!==h).map(x=>[`$${x}$`,`$${x}$ needs ${GROUPS[x]} groups; ${c} has ${g}.`]).concat([["$sp^3d$","Five groups; not possible here."],["not hybridized: it uses pure 2p orbitals","The central atom is hybridized to match its groups (p. 4)."]])); }
  let v,a; for(let t=0;t<50;t++){ v=R.pick(VBM); const ins=v.A.filter(x=>x.links>1); if(ins.length){ a=R.pick(ins); break; } }
  if(R()<0.5) return mc(`In ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), what is the hybridization of ${lab(a.lab)}?`,[`$${a.hyb}$`,`${a.links} atoms + ${a.lp} lone pair${a.lp===1?"":"s"} = ${a.groups} groups.`],
    HY3.filter(x=>x!==a.hyb).map(x=>[`$${x}$`,`$${x}$ needs ${GROUPS[x]} groups; ${lab(a.lab)} has ${a.groups}${a.lp?" (count its lone pair"+(a.lp>1?"s":"")+")":""}.`]).concat([["$sp^3d$","Five groups; the notes cross this out for Module 5."],["not hybridized","Interior atoms are hybridized in VB theory (p. 7)."]]));
  const n1=a.nb.length?v.A[a.nb[0][0]].lab:"H", n2=a.nb.length>1?v.A[a.nb[1][0]].lab:"H";
  return mc(`In ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), what is the ideal $\\mathrm{${n1}{-}${a.lab}{-}${n2}}$ angle?`,[a.angle,`${lab(a.lab)} has ${a.groups} groups: ${a.geo}.`],
    ANGS.filter(x=>x!==a.angle).map(x=>[x,x==="60°"||x==="90°"?"Not an ideal angle for 2, 3 or 4 groups.":`That angle goes with ${x==="180°"?2:x==="120°"?3:4} groups; ${lab(a.lab)} has ${a.groups}.`])); }},

{id:"D.m5.sigmapi", lec:"M5C3", title:"Count σ and π bonds", ref:"Module 5, pp. 6-7",
 how:`<p>Every line between two atoms, including each bond to H, holds exactly <b>one σ bond</b>. A double bond adds 1 π, a triple bond adds 2 π.</p><p>Quick check (not from the notes, but always true): with no rings, σ = atoms − 1. Each ring adds one more σ. So $\\ce{C9H8O}$ with one ring has 18 − 1 + 1 = 18 σ.</p>`,
 gen(R){
  let name,desc,s,p,nH,f;
  if(R()<0.35){ const r=R.pick(RINGS); name=r[0]; desc=`${r[0]}, $\\ce{${r[2]}}$, ${r[1]}`; s=atomsIn(r[2])-1+r[3]; p=r[4]; nH=+(r[2].match(/H(\d+)/)||[0,1])[1]; }
  else { const v=R.pick(VBM); desc=`${v.m.name}, $${v.m.sk}$`; s=v.sigma; p=v.pi; nH=v.nH; }
  const t=(a,b)=>`${a} σ and ${b} π`;
  return mc(`How many σ and π bonds are in ${desc}?`,[t(s,p),`One σ per line: ${s}. π: ${p}.`],
    [[t(s+p,p),"That counts the π bonds as σ too. Only one line of a multiple bond is σ."],[t(s-nH,p),`That leaves out the ${nH} bonds to H.`],[t(s,p+1),`There ${p===1?"is":"are"} ${p} π.`],p>0?[t(s,p-1),"Count 1 π for each double bond and 2 π for each triple bond."]:null,[t(s+1,p),"One σ per bond line; count the lines again."],[t(s-1,p),"Every bond line, including bonds to H, has a σ bond."]].filter(Boolean)); }},

{id:"D.m5.overlap", lec:"M5C3", title:"Which orbitals overlap to make a bond", ref:"Module 5, pp. 1-7",
 how:`<p>σ bonds use orbitals pointing at each other along the axis: a hybrid from each interior atom, the 1s of H, or for a diatomic the plain atomic orbitals ($\\sigma(1s_{\\mathrm H}{-}3p_{\\mathrm{Cl}})$). π bonds use two unhybridized p orbitals side by side. Write a bond as $\\sigma(\\text{orbital}{-}\\text{orbital})$ plus one $\\pi(2p{-}2p)$ per extra line.</p>`,
 gen(R){
  if(R()<0.25){ const mode=R.int(0,1);
    if(mode===0) return mc("In VB theory, which overlap makes the π part of a C=C double bond?",["two unhybridized 2p orbitals, side by side","π bonds use the p orbitals left out of the $sp^2$ hybrids (p. 6)."],[["two $sp^2$ hybrids pointing at each other","That is the σ part."],["the 2s orbitals of the two carbons","2s went into the hybrids."],["an $sp^2$ hybrid on one C and a 2p on the other","A hybrid points along the axis; π needs two parallel p orbitals."],["two $sp^3$ hybrids","$sp^3$ carbons have no p left and make no π bonds."]]);
    return mc("Which overlap can <b>not</b> make a σ bond?",["two parallel 2p orbitals, both perpendicular to the internuclear axis","Side by side is a π overlap."],[["a 1s orbital with a 1s orbital","σ, as in $\\ce{H2}$."],["an $sp^3$ hybrid with a 1s orbital of H","σ, as in $\\ce{CH4}$."],["two 2p orbitals pointing at each other along the axis","σ, as in $\\ce{F2}$."],["an $sp$ hybrid with an $sp^2$ hybrid","σ: hybrids point along the axis."]]); }
  let v,bd; for(let t=0;t<40;t++){ v=R.pick(VBM); bd=R.pick(v.m.bonds); if(R()<0.6?bd[2]>1:true) break; }
  const [i,j,o]=bd, a=v.A[i], b=v.A[j]; const right=bondTeX(v,i,j); const pis=o===2?`+\\pi(2p\\text{-}2p)`:o===3?`+2\\,\\pi(2p\\text{-}2p)`:"";
  const W=[]; HY3.filter(h=>h!==b.hyb).forEach(h=>W.push([`$\\sigma(${a.hyb}\\text{-}${h})${pis}$`,`${lab(b.lab)} has ${b.groups} groups: $${b.hyb}$.`])); HY3.filter(h=>h!==a.hyb).forEach(h=>W.push([`$\\sigma(${h}\\text{-}${b.hyb})${pis}$`,`${lab(a.lab)} has ${a.groups} groups: $${a.hyb}$.`]));
  if(o===1) W.push([`$\\sigma(${a.hyb}\\text{-}${b.hyb})+\\pi(2p\\text{-}2p)$`,"A single bond has no π."]);
  if(o>1) W.push([`$\\sigma(2p\\text{-}2p)+${o===3?"2\\,":""}\\pi(${a.hyb}\\text{-}${b.hyb})$`,"Reversed: hybrids make σ, p orbitals make π."]);
  if(o===2) W.push([`$\\sigma(${a.hyb}\\text{-}${b.hyb})$`,"That is only the σ part of the double bond."]);
  if(o===3) W.push([`$\\sigma(${a.hyb}\\text{-}${b.hyb})+\\pi(2p\\text{-}2p)$`,"A triple bond has two π."]);
  return mc(`In ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), which description fits the $\\mathrm{${a.lab}{-}${b.lab}}$ bond?`,[`$${right}$`,`${lab(a.lab)} $${a.hyb}$, ${lab(b.lab)} $${b.hyb}$${o>1?"; extra bonds are π from 2p":""}.`],R.shuffle(W)); }},

{id:"D.m5.vbtrue", lec:"M5C3", title:"True or false: hybridization, angles, overlaps and counts in one molecule", ref:"Module 5, pp. 6-8",
 how:`<p>Do the whole molecule once, then check each statement against it:</p><ol><li>Add lone pairs to complete octets.</li><li>Groups and hybridization of every interior atom (and terminal O).</li><li>Ideal angles from the groups.</li><li>σ bonds = bond lines; π = extra lines.</li><li>Each bond: σ(hybrid–hybrid or hybrid–1s) + π(2p–2p).</li></ol><p>Watch the word <b>false</b> in the question.</p>`,
 gen(R){ const v=R.pick(VBM.filter(x=>x.A.length>=3)); const {T,F}=facts(v,R); const askF=R()<0.5;
  const one=askF?R.pick(F):R.pick(T); const rest=R.shuffle(askF?T:F);
  return mc(`For ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), which statement is <b>${askF?"false":"true"}</b>?`,[one[0],(askF?"False. ":"True. ")+one[1]],rest.map(x=>[x[0],(askF?"True. ":"False. ")+x[1]])); }},

{id:"D.m5.bo", lec:"M5C5", title:"MO bond order, and ranking species by bond order, length or strength", ref:"Module 5, pp. 13-16",
 how:`<p>Valence electrons ($2\\times$ the atom's, minus the charge), fill the right diagram, then bond order $= \\tfrac12(n_b - n_a)$.</p><ul><li>Li to N: $\\sigma_{2s},\\ \\sigma^*_{2s},\\ \\pi_{2p},\\ \\sigma_{2p},\\ \\pi^*_{2p},\\ \\sigma^*_{2p}$</li><li>O, F: $\\sigma_{2s},\\ \\sigma^*_{2s},\\ \\sigma_{2p},\\ \\pi_{2p},\\ \\pi^*_{2p},\\ \\sigma^*_{2p}$</li></ul><p>Higher bond order: shorter, stronger bond. Bond order 0: not stable. Shortcut: an electron added to or removed from a bonding MO changes the bond order by ±½; from an antibonding MO, the other way.</p>`,
 gen(R){
  if(R()<0.35){ const [el,q]=R.pick(SP); const r=mo(el,q); const B=[0,0.5,1,1.5,2,2.5,3];
    return mc(`What is the bond order of ${ce(el,q)} according to MO theory?`,[boStr(r.bo),`${r.ne} ${r.p1?"":"valence "}electron${r.ne===1?"":"s"}: $${moConfig(r)}$; $\\tfrac12(${r.nb}-${r.na})$.`],R.shuffle(B.filter(x=>x!==r.bo)).map(x=>[boStr(x),`Count again: bonding ${r.nb}, antibonding ${r.na}.`])); }
  const what=R.pick(["bo","len","str"]);
  let S; for(let t=0;t<200;t++){ if(what==="bo") S=R.shuffle(SP).slice(0,3).map(([e,q])=>[e,q,mo(e,q)]); else { const el=R.pick(["B","C","N","O","F"]); S=R.shuffle([-2,-1,0,1,2]).slice(0,3).map(q=>[el,q,mo(el,q)]); } if(new Set(S.map(x=>x[2].bo)).size===3&&S.every(x=>x[2].bo>0&&!x[2].over)) break; } const sorted=S.slice().sort((a,b)=>what==="len"?b[2].bo-a[2].bo:a[2].bo-b[2].bo);
  const L=x=>ce(x[0],x[1]); const seq=a=>a.map(L).join(" < ");
  const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].map(p=>p.map(i=>sorted[i]));
  const head={bo:"lowest to highest bond order",len:"shortest to longest bond",str:"weakest to strongest bond"}[what];
  const bos=S.map(x=>`${L(x)} ${boStr(x[2].bo)}`).join(", ");
  return mc(`Rank from ${head}: ${S.map(L).join(", ")}.`,[seq(sorted),`Bond orders: ${bos}.${what==="len"?" Higher bond order, shorter.":what==="str"?" Higher bond order, stronger.":""}`],R.shuffle(perms.slice(1)).map(p=>[seq(p),`Bond orders: ${bos}.`])); }},

{id:"D.m5.magnet", lec:"M5C5", title:"Paramagnetic or diamagnetic from MO filling", ref:"Module 5, pp. 15-16",
 how:`<p>Fill the MO diagram for the element (the order matters: $\\ce{B2}$ and $\\ce{C2}$ come out wrong with the $\\ce{O2}$ order). In each $\\pi$ pair, put one electron in each orbital before pairing (Hund). Any unpaired electron: <b>paramagnetic</b>. All paired: <b>diamagnetic</b>. Any species with an odd number of electrons is paramagnetic.</p><p>Know these: $\\ce{B2}$ para, $\\ce{C2}$ dia, $\\ce{N2}$ dia, $\\ce{O2}$ para, $\\ce{F2}$ dia.</p>`,
 gen(R){ const want=R()<0.5?"para":"dia"; const ok=([e,q])=>mo(e,q).unp>0===(want==="para");
  const SPB=SP.filter(([e,q])=>mo(e,q).bo>0); const yes=SPB.filter(ok), no=SPB.filter(x=>!ok(x)); const one=R.pick(yes); const rest=R.shuffle(no).slice(0,4);
  const why=([e,q])=>{ const r=mo(e,q); return `$${moConfig(r)}$: ${r.unp} unpaired.`; };
  return mc(`According to MO theory, which species is <b>${want==="para"?"paramagnetic":"diamagnetic"}</b>?`,[ce(...one),why(one)],rest.map(x=>[ce(...x),why(x)])); }},

{id:"D.m5.config", lec:"M5C5", title:"Ground-state MO configuration of a diatomic", ref:"Module 5, pp. 14-16",
 how:`<p>Count all the electrons (or valence electrons above KK), choose the order for the element, and fill from the bottom. With $z$ as the internuclear axis, the σ from 2p is $\\sigma_{2p_z}$ and the two π MOs are $\\pi_{2p_x}$ and $\\pi_{2p_y}$. Two electrons in a π pair go one in each: $(\\pi_{2p_x})^1(\\pi_{2p_y})^1$. Don't skip the antibonding $\\sigma^*_{1s}$ and $\\sigma^*_{2s}$: they fill before any 2p MO.</p>`,
 gen(R){ const P=[["Li",0],["Be",0],["B",0],["C",0],["N",0],["O",0],["F",0],["B",1],["B",-1],["C",1],["C",-1],["N",1],["N",-1],["O",1],["O",-1],["F",1],["B",0],["C",0]];
  const [el,q]=R.pick(P); const r=mo(el,q); const O=x=>`$${moConfig(x,{axis:true,full:true})}$`;
  const swap=fill(el,q,r.mixed?["s2","s2x","sp","p","px","spx"]:["s2","s2x","p","sp","px","spx"]);
  const noAnti=O(r).replace("(\\sigma^*_{1s})^2","").replace("(\\sigma^*_{2s})^{2}","");
  const W=[[O(swap),r.mixed?`That is the $\\ce{O2}$/$\\ce{F2}$ order; ${el} fills $\\pi_{2p}$ before $\\sigma_{2p}$.`:`That is the $\\ce{Li2}$ to $\\ce{N2}$ order; for ${el}, $\\sigma_{2p}$ is below $\\pi_{2p}$.`],
    [noAnti,"It leaves out the antibonding $\\sigma^*_{1s}$ and $\\sigma^*_{2s}$, which fill before the 2p MOs."]];
  const pk=r.occ.find(x=>x[0]==="p"); if(pk&&pk[1]===2){ const t=O(r).replace("(\\pi_{2p_x})^{1}\\allowbreak (\\pi_{2p_y})^{1}","(\\pi_{2p_x})^{2}"); W.push([t,"Hund's rule: the two π electrons go into separate π orbitals with parallel spins."]); }
  for(const dn of [1,-1]){ const rr=mo(el,q-dn); if(!rr.over&&rr.ne>0) W.push([O(rr),`That has ${rr.ne+4} electrons; ${ce(el,q)} has ${r.ne+4}.`]); }
  return mc(`Fill the MO diagram for ${ce(el,q)} in its ground state, with the bond along $z$. Which configuration do you get?`,[O(r),`${r.ne+4} electrons, order for ${r.mixed?"Li₂ to N₂":"O₂ and F₂"} (p. 14).`],R.shuffle(W)); }},

{id:"D.m5.mo", lec:"M5C4", title:"MO shapes, nodal planes and true/false MO statements", ref:"Module 5, pp. 9-14",
 how:`<p>Name an MO from two questions: which AOs (s or p end to end gives σ; p side by side gives π), and in or out of phase (out of phase gives *, with a nodal plane between the nuclei). π and π* also have a nodal plane containing the axis. Bonding MOs are lower than their AOs; antibonding MOs are higher. $n$ AOs give $n$ MOs.</p>`,
 gen(R){ const mode=R.int(0,2);
  if(mode===0){ const m=R.pick(MOS); const others=Object.keys(NM).filter(k=>k!==m.k);
    return mc(`Which MO is this? It is ${m.d}.`,[`$${NM[m.k]}$`,m.perp?"Out of phase: antibonding (*).":"In phase: bonding."],R.shuffle(others).map(k=>[`$${NM[k]}$`,`Check the AOs (s or p, end on or side by side) and the phase.`])); }
  if(mode===1){ const ask=R.pick([["a nodal plane containing the axis and a nodal plane perpendicular to it between the nuclei","px"],["a nodal plane containing the axis but none between the nuclei","p"],["a nodal plane between the nuclei, made from 2p orbitals pointing along the axis","spx"],["no nodal plane at all, made from 2s orbitals","s2"]]);
    return mc(`Which MO has ${ask[0]}?`,[`$${NM[ask[1]]}$`,"Apply the p. 13 rules: antibonding has a plane between the nuclei; π-type has a plane containing the axis."],R.shuffle(["s1x","s2x","sp","spx","p","px","s2"].filter(k=>k!==ask[1])).map(k=>[`$${NM[k]}$`,"Check: antibonding MOs have a plane between the nuclei; only π-type MOs have a plane containing the axis."])); }
  const askF=R()<0.6;
  if(askF){ const f=R.pick(MO_F); return mc("Which statement about MO theory is <b>false</b>?",[f[0],f[1]],R.shuffle(MO_T).map(t=>[t,"True (Module 5, pp. 9-14)."])); }
  const t=R.pick(MO_T); return mc("Which statement about MO theory is <b>true</b>?",[t,"True (Module 5, pp. 9-14)."],R.shuffle(MO_F).map(f=>[f[0],"False. "+f[1]])); }}
]);
})();
