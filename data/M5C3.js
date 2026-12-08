/* Chapter 5.3 (Wed Nov 18): Sigma and pi bonds in polyatomic molecules. Course notes Module 5, pp. 6-8 (sections 5.4 and 5.5).
   Ethene and ethyne, the four-step VB method, Example 5-1 (acetic acid) and Example 5-2 (allene), counting σ and π bonds. */
(function(){
const M=C120;
function mcA(right,wrongs,keep){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x&&!seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } const all=[right,...w]; return {type:"mc",options:all.map(x=>x[0]),correct:0,why:all.map(x=>x[1]),keep:!!keep}; }
/* ring molecules for counting: [name, how it is drawn, formula, rings, π bonds]. σ = atoms − 1 + rings. */
const RINGS=[["benzene","a six-membered carbon ring drawn with three alternating C=C bonds, one H on each C","C6H6",1,3],
  ["toluene","a benzene ring (three C=C) with one H replaced by a $\\ce{-CH3}$ group","C7H8",1,3],
  ["benzaldehyde","a benzene ring (three C=C) with one H replaced by a $\\ce{-CHO}$ group (C=O)","C7H6O",1,4],
  ["phenol","a benzene ring (three C=C) with one H replaced by an $\\ce{-OH}$ group","C6H6O",1,3],
  ["styrene","a benzene ring (three C=C) with one H replaced by a $\\ce{-CH=CH2}$ group","C8H8",1,4],
  ["cyclohexane","a six-membered ring of $\\ce{CH2}$ groups, all single bonds","C6H12",1,0],
  ["cyclohexene","a six-membered carbon ring with one C=C; the two C of the double bond carry one H each, the other four C carry two","C6H10",1,1],
  ["benzoic acid","a benzene ring (three C=C) with one H replaced by a $\\ce{-COOH}$ group (C=O and C–O–H)","C7H6O2",1,4],
  ["pyridine","a six-membered ring of five CH groups and one N, drawn with three alternating double bonds","C5H5N",1,3],
  ["phenylacetylene","a benzene ring (three C=C) with one H replaced by a $\\ce{-C#CH}$ group","C8H6",1,5]];
const atomsIn=f=>(f.match(/[A-Z][a-z]?\d*/g)||[]).reduce((s,t)=>s+(+(t.match(/\d+/)||[1])[0]),0);

/* ---- VB engine (shared with 5.2 and the drills) ---- */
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

/* all VB facts about a molecule, as true sentences and matching false ones (for statement questions) */
function facts(v,R){
  const T=[], F=[];
  const nbr=v.m.bonds;
  T.push([`There are ${v.sigma} σ bonds in the molecule.`,`Every bond line is one σ bond: ${v.sigma}.`]);
  F.push([`There are ${v.sigma+v.pi} σ bonds in the molecule.`,`That counts every line of a multiple bond as σ. Only one of them is σ: ${v.sigma} σ and ${v.pi} π.`]);
  F.push([`There are ${v.sigma-v.nH} σ bonds in the molecule.`,`That leaves out the ${v.nH} bonds to H. Total σ = ${v.sigma}.`]);
  T.push([`There ${v.pi===1?"is":"are"} ${v.pi} π bond${v.pi===1?"":"s"} in the molecule.`,`One π per double bond, two per triple bond: ${v.pi}.`]);
  F.push([`There ${v.pi+1===1?"is":"are"} ${v.pi+1} π bond${v.pi+1===1?"":"s"} in the molecule.`,`The molecule has ${v.pi} π bond${v.pi===1?"":"s"}.`]);
  v.A.filter(a=>a.links>1).forEach(a=>{
    T.push([`$\\mathrm{${a.lab}}$ is $${a.hyb}$ hybridized.`,`${a.groups} groups on $\\mathrm{${a.lab}}$.`]);
    const wr=["sp","sp^2","sp^3"].filter(h=>h!==a.hyb); const h2=R.pick(wr);
    F.push([`$\\mathrm{${a.lab}}$ is $${h2}$ hybridized.`,`$\\mathrm{${a.lab}}$ has ${a.groups} groups (${a.links} atoms, ${a.lp} lone pair${a.lp===1?"":"s"}), so it is $${a.hyb}$.`]);
    const n1=a.nb.length?v.A[a.nb[0][0]].lab:"H"; const n2=a.nb.length>1?v.A[a.nb[1][0]].lab:"H";
    const AN=["180°","120°","109.5°"]; const wa=R.pick(AN.filter(x=>x!==a.angle));
    T.push([`The ideal $\\mathrm{${n1}{-}${a.lab}{-}${n2}}$ angle is ${a.angle}.`,`$\\mathrm{${a.lab}}$ has ${a.groups} groups: ${a.geo}, ${a.angle}.`]);
    F.push([`The ideal $\\mathrm{${n1}{-}${a.lab}{-}${n2}}$ angle is ${wa}.`,`$\\mathrm{${a.lab}}$ has ${a.groups} groups (${a.geo}), so the ideal angle is ${a.angle}.`]);
  });
  nbr.forEach(([i,j,o])=>{ const a=v.A[i], b=v.A[j]; const right=bondTeX(v,i,j);
    T.push([`The $\\mathrm{${a.lab}{-}${b.lab}}$ bond is $${right}$.`,`$\\mathrm{${a.lab}}$ is $${a.hyb}$ and $\\mathrm{${b.lab}}$ is $${b.hyb}$${o>1?"; the extra bond"+(o>2?"s are":" is")+" π from unhybridized p":""}.`]);
    const h2=R.pick(["sp","sp^2","sp^3"].filter(h=>h!==b.hyb));
    let wrong=`\\sigma(${a.hyb}\\text{-}${h2})`; if(o===2) wrong+=`+\\pi(2p\\text{-}2p)`; if(o===3) wrong+=`+2\\,\\pi(2p\\text{-}2p)`;
    F.push([`The $\\mathrm{${a.lab}{-}${b.lab}}$ bond is $${wrong}$.`,`$\\mathrm{${b.lab}}$ is $${b.hyb}$, not $${h2}$. The bond is $${right}$.`]);
    if(o>1) F.push([`The $\\mathrm{${a.lab}{-}${b.lab}}$ π bond comes from the overlap of two hybrid orbitals.`,"π bonds come from unhybridized p orbitals overlapping side by side; hybrids make σ bonds."]);
  });
  const tset=new Set(T.map(x=>x[0]));
  return {T,F:F.filter(x=>!tset.has(x[0]))};
}

M.chapter({
  id:"M5C3", module:"m5", n:3, num:"5.3", date:"2026-11-18", added:"2026-12-08", quiz:"PC7",
  title:"Sigma and pi bonds in polyatomic molecules", pages:"6-8", sections:["5.4","5.5"],
  summary:"In a polyatomic molecule each interior atom is hybridized to match its number of groups. Hybrids overlap to make σ bonds; unhybridized p orbitals overlap side by side to make π bonds. Every bond line holds one σ bond; a double bond adds one π and a triple bond adds two.",
  flags:[
    {ref:"p. 7", text:"A handwritten worked example at the bottom of the page (ethyl acetate) gives the C=O bond as $\\sigma(sp^2{-}sp^3)+\\pi(2p{-}2p)$. The carbonyl O has 3 groups (one atom and two lone pairs), so with the notes' own rule (\"assume O is hybridized\", Example 5-1) it is $sp^2$, and an $sp^3$ atom would have no p orbital left for the π bond. It should be $\\sigma(sp^2{-}sp^2)+\\pi(2p{-}2p)$, the same as $\\mathrm{C_b{-}O_x}$ in Example 5-1."}
  ],
  formulas:[
    {id:"M5C3.f.bonds", name:"σ and π in multiple bonds", tex:"\\text{single}=\\sigma\\qquad\\text{double}=\\sigma+\\pi\\qquad\\text{triple}=\\sigma+2\\pi", kind:"rule", ref:"p. 7",
      blank:{tex:"\\text{triple}=\\sigma+\\boxed{\\,?\\,}", accept:["2π","2 π","2pi","2 pi","two π","two pi"]}},
    {id:"M5C3.f.sigma-hybrid", name:"Which orbitals make which bond", tex:"\\sigma:\\ \\text{hybrid (or H 1s)}\\qquad \\pi:\\ \\text{unhybridized }p + p", kind:"rule", ref:"p. 6",
      note:"Hydrogen is never hybridized: it always uses 1s."},
    {id:"M5C3.f.steps", name:"VB description in four steps", tex:"\\text{Lewis} \\to \\text{groups and hybridization} \\to \\text{orbitals} \\to \\sigma \\text{ or } \\pi", kind:"rule", ref:"p. 7",
      note:"Do step 2 for each interior atom (bonded to more than one atom). The notes also treat terminal O as hybridized (Example 5-1)."},
    {id:"M5C3.f.count", name:"Counting σ bonds", tex:"\\#\\,\\sigma = \\#\\,\\text{bond lines} = (\\#\\,\\text{atoms}) - 1 + (\\#\\,\\text{rings})", kind:"rule", ref:"p. 6",
      note:"The first equality is the rule on p. 7. The atom count shortcut is not from the notes; it holds because every atom except the first is joined by a new line, plus one extra line to close each ring. Check: cinnamaldehyde $\\ce{C9H8O}$, 18 atoms, 1 ring: 18 σ (p. 6, handwritten).",
      blank:{tex:"\\#\\,\\sigma\\ (\\text{no rings}) = (\\#\\,\\text{atoms}) - \\boxed{\\,?\\,}", accept:["1","one"]}}
  ],
  glossary:[
    {id:"M5C3.t.interior", term:"Interior atom", def:"An atom bonded to more than one other atom. Its hybridization sets the geometry around it.", ref:"p. 7"},
    {id:"M5C3.t.ethene", term:"Ethene bonding", def:"Each C is $sp^2$. C=C is $\\sigma(sp^2{-}sp^2)+\\pi(2p{-}2p)$; each C–H is $\\sigma(sp^2{-}1s)$. The π bond stops rotation about the C=C.", ref:"p. 6"},
    {id:"M5C3.t.ethyne", term:"Ethyne bonding", def:"Each C is $sp$. C≡C is $\\sigma(sp{-}sp)$ plus two π bonds, $p_x{-}p_x$ and $p_y{-}p_y$, at right angles; each C–H is $\\sigma(sp{-}1s)$.", ref:"p. 6"},
    {id:"M5C3.t.perp", term:"Perpendicular π bonds", def:"When an $sp$ atom makes two π bonds, it uses its two leftover p orbitals, which are at 90° to each other. In allene this twists the two $\\ce{CH2}$ ends 90° apart.", ref:"p. 8"}
  ],
  figures:{
    multi:{title:"σ and π bonds in 3D", cap:"Every line between two atoms is one σ bond; the second and third lines are π bonds. Rotate to see that atoms joined to an $sp$ carbon lie on a straight line.", ref:"pp. 6-8",
      model:{type:"molecule", params:{molecule:"vinylacetylene", choices:["C2H2","HCN","CO2","H2CO","CH3CN","vinylacetylene"], polarity:false, fcToggle:false, geoToggle:false}},
      predict:{q:"Vinylacetylene is $\\ce{H2C=CH-C#CH}$. How many σ and π bonds does it have?", opts:[["7 σ and 3 π",true,"8 atoms in a chain: 7 lines, so 7 σ. The double bond adds 1 π and the triple bond adds 2."],["4 σ and 3 π",false,"The four C–H bonds are σ bonds too."],["10 σ and 0 π",false,"Only one line of each multiple bond is σ."],["7 σ and 2 π",false,"A triple bond has two π bonds, plus one more from C=C."]], check:"Count the bond lines in the model: each pair of joined atoms gets one σ."}},
    ladder:{title:"Bond counter", cap:"Pick a molecule. The table lists each interior atom with its groups and hybridization, then each bond with its VB description. Lone pairs are not drawn in the formula.", ref:"pp. 6-7",
      build(host,{PLOT,M}){
        let k=0; const ctl=PLOT.controls(host);
        const sel=document.createElement("select"); sel.setAttribute("aria-label","Molecule"); VBM.forEach((v,i)=>{ const o=document.createElement("option"); o.value=i; o.textContent=v.m.name; sel.append(o); }); ctl.append(sel);
        sel.onchange=()=>{ k=+sel.value; draw(); };
        const out=document.createElement("div"); host.append(out);
        function draw(){
          const v=VBM[k]; let h=`<p>$${v.m.sk}$: <b>${v.sigma} σ</b> and <b>${v.pi} π</b> bonds.</p><table class="tbl"><tr><th>Atom</th><th>Groups</th><th>Hybrid</th><th>Ideal angle</th></tr>`;
          v.A.forEach(a=>{ h+=`<tr><td>$\\mathrm{${a.lab}}$</td><td>${a.links} atom${a.links===1?"":"s"} + ${a.lp} lone pair${a.lp===1?"":"s"} = ${a.groups}</td><td>$${a.hyb}$</td><td>${a.links>1?a.angle:"(terminal)"}</td></tr>`; });
          h+=`</table><table class="tbl"><tr><th>Bond</th><th>VB description</th></tr>`;
          v.m.bonds.forEach(([i,j])=>{ h+=`<tr><td>$\\mathrm{${v.A[i].lab}{-}${v.A[j].lab}}$</td><td>$${bondTeX(v,i,j)}$</td></tr>`; });
          v.A.filter(a=>a.h).forEach(a=>{ h+=`<tr><td>$\\mathrm{${a.lab}{-}H}$ (×${a.h})</td><td>$${bondTeXH(v,a.i)}$</td></tr>`; });
          out.innerHTML=M.rich(h+"</table>");
        }
        draw();
      }}
  },
  gens:[
    {id:"M5C3.g.count", title:"Count σ and π bonds", skill:"One σ per bond line", ref:"pp. 6-7",
      gen(R,d){
        if(d<3||R.int(0,1)===0){ const pool=d===1?VBM.filter(v=>v.A.length<=3):VBM; const v=R.pick(pool);
          return {prompt:`How many σ bonds and how many π bonds are in ${v.m.name}, $${v.m.sk}$? (Lone pairs are not shown.)`,
            parts:[{label:"σ bonds",answer:{type:"int",value:v.sigma}},{label:"π bonds",answer:{type:"int",value:v.pi}}],
            hint:"Every line between two atoms (including bonds to H) holds exactly one σ bond. Add 1 π for each double bond and 2 π for each triple bond.",
            steps:[`Bonds to H: ${v.nH}. Bonds between other atoms: ${v.m.bonds.length}.`,`σ bonds $= ${v.nH} + ${v.m.bonds.length} = ${v.sigma}$.`,`π bonds: ${v.m.bonds.filter(b=>b[2]>1).map(b=>b[2]===2?"1 (double)":"2 (triple)").join(" + ")||"none"} $= ${v.pi}$.`],
            answerTeX:`${v.sigma} σ, ${v.pi} π`}; }
        const [n,desc,f,r,p]=R.pick(RINGS); const at=atomsIn(f); const s=at-1+r;
        return {prompt:`${n[0].toUpperCase()+n.slice(1)} ($\\ce{${f}}$) is ${desc}. How many σ bonds and how many π bonds does it have?`,
          parts:[{label:"σ bonds",answer:{type:"int",value:s}},{label:"π bonds",answer:{type:"int",value:p}}],
          hint:"Count the bond lines, or use the shortcut: σ = atoms − 1 + rings (not from the notes, but it gives the same count). π: one per double bond, two per triple bond.",
          steps:[`$\\ce{${f}}$ has ${at} atoms and ${r} ring.`,`σ $= ${at} - 1 + ${r} = ${s}$.`,`π: ${p} (one per double bond, two per triple bond).`],
          answerTeX:`${s} σ, ${p} π`};
      }},
    {id:"M5C3.g.atom", title:"Hybridization and angle at a labelled atom", skill:"Groups → hybrid → angle", ref:"p. 7",
      gen(R,d){
        let v,a; for(let t=0;t<60;t++){ v=R.pick(VBM); const ins=v.A.filter(x=>x.links>1); if(!ins.length) continue; a=R.pick(ins); if(d===1? v.A.length<=3 : d===2? true : v.A.length>=4) break; }
        const n1=a.nb.length?v.A[a.nb[0][0]].lab:"H", n2=a.nb.length>1?v.A[a.nb[1][0]].lab:"H";
        const HY=["sp","sp^2","sp^3"], AN=["180°","120°","109.5°"];
        return {prompt:`In ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), what is the hybridization of $\\mathrm{${a.lab}}$ and the ideal $\\mathrm{${n1}{-}${a.lab}{-}${n2}}$ angle?`,
          parts:[{label:`Hybridization of $\\mathrm{${a.lab}}$`,answer:{type:"mc",options:HY.map(h=>`$${h}$`),correct:HY.indexOf(a.hyb),keep:true}},
                 {label:"Ideal angle",answer:{type:"mc",options:AN,correct:AN.indexOf(a.angle),keep:true}}],
          hint:"Fill the octets to find any lone pairs on that atom. Groups = atoms bonded + lone pairs. 2 = sp (180°), 3 = sp² (120°), 4 = sp³ (109.5°).",
          steps:[`$\\mathrm{${a.lab}}$ is bonded to ${a.links} atom${a.links===1?"":"s"} and has ${a.lp} lone pair${a.lp===1?"":"s"}: ${a.groups} groups.`,`${a.groups} groups: ${a.geo}, $${a.hyb}$, ${a.angle}.`],
          answerTeX:`$${a.hyb}$, ${a.angle}`};
      }},
    {id:"M5C3.g.bond", title:"Which orbitals overlap in a bond", skill:"Write σ(hybrid–hybrid) + π(2p–2p)", ref:"pp. 6-7",
      gen(R,d){
        let v,bd; for(let t=0;t<60;t++){ v=R.pick(VBM); bd=R.pick(v.m.bonds); if(d===1? bd[2]===1 : d===3? bd[2]>1 : true) break; }
        const useH=d===1&&R.int(0,2)===0&&v.A.some(a=>a.h);
        let q,right,wr=[];
        if(useH){ const a=R.pick(v.A.filter(x=>x.h)); q=`$\\mathrm{${a.lab}{-}H}$`; right=bondTeXH(v,a.i);
          ["sp","sp^2","sp^3"].filter(h=>h!==a.hyb).forEach(h=>wr.push([`$\\sigma(${h}\\text{-}1s)$`,`$\\mathrm{${a.lab}}$ is $${a.hyb}$ (${a.groups} groups).`]));
          wr.push([`$\\sigma(${a.hyb}\\text{-}${a.hyb})$`,"H is never hybridized: it uses its 1s orbital."]); wr.push([`$\\pi(2p\\text{-}1s)$`,"A single bond is σ, and an s orbital cannot make a π bond."]);
          const ans=mcA([`$${right}$`,`$\\mathrm{${a.lab}}$ has ${a.groups} groups, so $${a.hyb}$; H uses 1s.`],R.shuffle(wr));
          return {prompt:`In ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), which orbitals overlap to form the ${q} bond?`, answer:ans,
            hint:"Find the hybridization of the non-H atom from its groups. H always uses 1s.", steps:[`$\\mathrm{${a.lab}}$: ${a.groups} groups, $${a.hyb}$.`,`The bond is $${right}$.`], answerTeX:`$${right}$`}; }
        const [i,j,o]=bd; const a=v.A[i], b=v.A[j]; right=bondTeX(v,i,j);
        const pis=o===2?`+\\pi(2p\\text{-}2p)`:o===3?`+2\\,\\pi(2p\\text{-}2p)`:"";
        ["sp","sp^2","sp^3"].filter(h=>h!==b.hyb).forEach(h=>wr.push([`$\\sigma(${a.hyb}\\text{-}${h})${pis}$`,`$\\mathrm{${b.lab}}$ has ${b.groups} groups, so it is $${b.hyb}$.`]));
        ["sp","sp^2","sp^3"].filter(h=>h!==a.hyb).forEach(h=>wr.push([`$\\sigma(${h}\\text{-}${b.hyb})${pis}$`,`$\\mathrm{${a.lab}}$ has ${a.groups} groups, so it is $${a.hyb}$.`]));
        if(o===1) wr.push([`$\\sigma(${a.hyb}\\text{-}${b.hyb})+\\pi(2p\\text{-}2p)$`,"A single bond has no π part."]);
        if(o===2){ wr.push([`$\\sigma(${a.hyb}\\text{-}${b.hyb})$`,"That is only the σ part of the double bond."]); wr.push([`$\\sigma(2p\\text{-}2p)+\\pi(${a.hyb}\\text{-}${b.hyb})$`,"Reversed: hybrids make the σ bond, leftover p orbitals make the π bond."]); }
        if(o===3){ wr.push([`$\\sigma(${a.hyb}\\text{-}${b.hyb})+\\pi(2p\\text{-}2p)$`,"A triple bond has two π bonds."]); wr.push([`$3\\,\\sigma(${a.hyb}\\text{-}${b.hyb})$`,"Only one σ bond fits between two atoms."]); }
        const ans=mcA([`$${right}$`,`$\\mathrm{${a.lab}}$: ${a.groups} groups ($${a.hyb}$). $\\mathrm{${b.lab}}$: ${b.groups} groups ($${b.hyb}$).${o>1?" Extra bonds are π from unhybridized 2p.":""}`],R.shuffle(wr));
        return {prompt:`In ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), which description fits the $\\mathrm{${a.lab}{-}${b.lab}}$ bond?`, answer:ans,
          hint:"Find the hybridization of both atoms from their groups. The σ bond uses one hybrid from each; each extra bond is a π from two 2p orbitals.",
          steps:[`$\\mathrm{${a.lab}}$: ${a.links} atoms + ${a.lp} lone pair${a.lp===1?"":"s"} = ${a.groups} groups, $${a.hyb}$.`,`$\\mathrm{${b.lab}}$: ${b.links} atom${b.links===1?"":"s"} + ${b.lp} lone pair${b.lp===1?"":"s"} = ${b.groups} groups, $${b.hyb}$.`,`${o===1?"Single":o===2?"Double":"Triple"} bond: $${right}$.`],
          answerTeX:`$${right}$`};
      }},
    {id:"M5C3.g.statement", title:"Which statement is true (or false)?", skill:"Check hybridization, angles, overlaps and counts together", ref:"pp. 6-8",
      gen(R,d){
        const v=R.pick(d===1?VBM.filter(x=>x.A.length<=3):VBM.filter(x=>x.A.length>=3)); const {T,F}=facts(v,R);
        const askFalse=d===3||(d===2&&R.int(0,1)===1);
        const one=askFalse?R.pick(F):R.pick(T); const rest=[]; const seen=new Set([one[0]]);
        for(const x of R.shuffle(askFalse?T:F)){ if(!seen.has(x[0])){ seen.add(x[0]); rest.push(x); } if(rest.length>=4) break; }
        return {prompt:`For ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), which statement is <b>${askFalse?"false":"true"}</b>?`,
          answer:{type:"mc",options:[one[0],...rest.map(x=>x[0])],correct:0,why:[one[1],...rest.map(x=>x[1])]},
          hint:"Complete the Lewis structure, then find each interior atom's groups and hybridization. Count σ (one per line) and π (extra lines).",
          steps:[`Lone pairs: ${v.A.filter(a=>a.lp).map(a=>`$\\mathrm{${a.lab}}$ has ${a.lp}`).join(", ")||"none"}.`,`Hybridization: ${v.A.map(a=>`$\\mathrm{${a.lab}}$ $${a.hyb}$`).join(", ")}.`,`${v.sigma} σ and ${v.pi} π bonds.`,`The ${askFalse?"false":"true"} statement: ${one[0]}`],
          answerTeX:one[0]};
      }}
  ],
  exam:[
    {id:"M5C3.q1", ref:"p. 6", q:"A triple bond between two atoms consists of", opts:[["one σ bond and two π bonds",true,"Triple bond = 1 σ + 2 π (p. 6)."],["three σ bonds",false,"Two atoms have one axis between them, so only one σ bond."],["two σ bonds and one π bond",false,"Only one σ bond fits between two atoms."],["three π bonds",false,"A π bond needs a σ bond to be there first."],["one σ bond and one π bond",false,"That is a double bond."]]},
    {id:"M5C3.q2", ref:"pp. 6-7", q:"Acrylic acid is $\\ce{H2C=CH-COOH}$ (the COOH group is C(=O)–O–H). How many σ bonds does it have?", opts:[["8",true,"$\\ce{C3H4O2}$: 9 atoms, no ring, so 8 bond lines and 8 σ."],["6",false,"That leaves out some bonds to H."],["9",false,"That is the number of atoms. There is one fewer bond line than atoms in a molecule without rings."],["10",false,"That counts the π bonds as σ bonds."],["11",false,"Too many: there are only 8 lines."]]},
    {id:"M5C3.q3", ref:"p. 7", q:"Propynal is $\\mathrm{H{-}C_a{\\equiv}C_b{-}C_cH{=}O}$. Which statement is true?", opts:[["$\\mathrm{C_b}$ is $sp$ hybridized and the $\\mathrm{C_a{-}C_b{-}C_c}$ angle is 180°.",true,"$\\mathrm{C_b}$ has 2 groups ($\\mathrm{C_a}$ and $\\mathrm{C_c}$)."],["$\\mathrm{C_c}$ is $sp$ hybridized.",false,"$\\mathrm{C_c}$ has 3 groups (C, H, O): $sp^2$."],["There are 3 σ bonds in the molecule.",false,"5 bond lines: 5 σ."],["There are 2 π bonds in the molecule.",false,"Two in C≡C plus one in C=O: 3 π."],["The $\\mathrm{C_b{-}C_c}$ bond is $\\sigma(sp^2{-}sp^2)$.",false,"$\\mathrm{C_b}$ is $sp$: $\\sigma(sp{-}sp^2)$."]]},
    {id:"M5C3.q4", ref:"p. 7", q:"Propanal is $\\mathrm{H_3C_a{-}C_bH_2{-}C_cH{=}O}$. Which statement is <b>false</b>?", opts:[["The $\\mathrm{C_b{-}C_c{-}O}$ angle is 109.5°.",true,"False: $\\mathrm{C_c}$ has 3 groups, so the angle is 120°."],["$\\mathrm{C_a}$ is $sp^3$ hybridized.",false,"True: 4 groups."],["The molecule has 9 σ bonds and 1 π bond.",false,"True: $\\ce{C3H6O}$ has 10 atoms, so 9 lines; C=O gives 1 π."],["The C=O π bond comes from two unhybridized 2p orbitals.",false,"True: π bonds always do (p. 6)."],["The $\\mathrm{C_a{-}C_b}$ bond is $\\sigma(sp^3{-}sp^3)$.",false,"True: both have 4 groups."]]},
    {id:"M5C3.q5", ref:"p. 6", q:"In acrylonitrile, $\\mathrm{H_2C_a{=}C_bH{-}C_c{\\equiv}N}$, which orbitals form the bonds between $\\mathrm{C_c}$ and N?", opts:[["$\\sigma(sp{-}sp)$ plus two $\\pi(2p{-}2p)$",true,"$\\mathrm{C_c}$: 2 groups ($sp$). N: one atom + one lone pair ($sp$). Two leftover p on each make two π."],["$\\sigma(sp^2{-}sp)$ plus two $\\pi(2p{-}2p)$",false,"$\\mathrm{C_c}$ has only 2 groups ($\\mathrm{C_b}$ and N): $sp$."],["$\\sigma(sp{-}sp)$ plus one $\\pi(2p{-}2p)$",false,"C≡N is a triple bond: two π."],["three $\\sigma(sp{-}sp)$ bonds",false,"Only one σ per pair of atoms."],["$\\sigma(2p{-}2p)$ plus two $\\pi(sp{-}sp)$",false,"Reversed: hybrids make σ, unhybridized p make π."]]},
    {id:"M5C3.q6", ref:"p. 8", q:"In ketene, $\\ce{H2C=C=O}$, the central C makes two π bonds. Which statement explains the geometry?", opts:[["The central C is $sp$; its two π bonds use two different p orbitals at 90°, so the $\\ce{CH2}$ plane is perpendicular to the C=O π bond.",true,"Same idea as allene in Example 5-2 (p. 8)."],["The central C is $sp^2$, so the molecule is bent at that C.",false,"It has 2 groups: $sp$ and linear (180°)."],["Both π bonds use the same p orbital on the central C.",false,"One p orbital can make only one π bond."],["The two π bonds are parallel, so all atoms lie in one plane with both π bonds above and below it.",false,"The two leftover p on an $sp$ atom are perpendicular."],["The central C uses hybrid orbitals for its π bonds.",false,"π bonds use unhybridized p orbitals."]]},
    {id:"M5C3.q7", ref:"p. 7", multi:true, q:"Acrolein is $\\mathrm{H_2C_a{=}C_bH{-}C_cH{=}O}$. Which atoms are $sp^2$ hybridized? Select all that apply. (Treat O as hybridized, as the notes do.)", opts:[["$\\mathrm{C_a}$",true,"3 groups (2 H, $\\mathrm{C_b}$)."],["$\\mathrm{C_b}$",true,"3 groups."],["$\\mathrm{C_c}$",true,"3 groups (H, $\\mathrm{C_b}$, O)."],["O",true,"1 atom + 2 lone pairs = 3 groups."],["none of them",false,"All four have 3 groups."]]},
    {id:"M5C3.q8", ref:"p. 7", q:"Methyl formate is $\\mathrm{H{-}C_a({=}O_x){-}O_y{-}C_bH_3}$. What is the ideal $\\mathrm{C_a{-}O_y{-}C_b}$ angle?", opts:[["109.5°",true,"$\\mathrm{O_y}$ has 2 atoms and 2 lone pairs: 4 groups, $sp^3$. Like $\\mathrm{C_b{-}O_y{-}H}$ in Example 5-1."],["120°",false,"That would need 3 groups. Count both lone pairs on $\\mathrm{O_y}$."],["180°",false,"That would need 2 groups."],["90°",false,"Not one of the angles for 2, 3 or 4 groups."],["104.5°",false,"The question asks for the ideal angle from the groups (notes, p. 7)."]]}
  ],
  steps:[
    {type:"read", title:"Hybrids for σ, leftover p for π", ref:"p. 6", body:"<p>The same two bond types from chapter 5.1, now in bigger molecules:</p><ul><li><b>σ bonds</b> lie on the axis. In polyatomic molecules they usually come from hybrid orbitals (or the 1s of H).</li><li><b>π bonds</b> lie off the axis. They come from two unhybridized p orbitals side by side.</li></ul><p>So hybridization does double duty: it points the σ bonds in the right directions, and it decides how many p orbitals are free for π bonds.</p>"},
    {type:"read", title:"Ethene and ethyne", ref:"p. 6", body:"<p><b>Ethene, $\\ce{H2C=CH2}$.</b> Each C has 3 groups: $sp^2$, trigonal planar, 120°. Each C–H is $\\sigma(sp^2{-}1s)$. The C=C is $\\sigma(sp^2{-}sp^2)$ plus $\\pi(2p{-}2p)$ from the one leftover p on each C. Twisting one end would pull the two p orbitals apart and break the π bond, so the π bond keeps the molecule flat.</p><p><b>Ethyne, $\\ce{HC#CH}$.</b> Each C has 2 groups: $sp$, linear, 180°. Each C–H is $\\sigma(sp{-}1s)$. The C≡C is $\\sigma(sp{-}sp)$ plus two π bonds, $p_x{-}p_x$ and $p_y{-}p_y$, at right angles to each other.</p><div class=\"box def\"><b class=\"t\">Rules (p. 6)</b>double bond = 1 σ + 1 π<br>triple bond = 1 σ + 2 π</div>"},
    {type:"explore", title:"Count bonds in 3D", fig:"multi", ref:"pp. 6-8", body:"<p>Compare ethyne, HCN and $\\ce{CO2}$: in each the $sp$ carbon sits on a straight line. In $\\ce{H2CO}$ the $sp^2$ carbon is flat with 120° angles.</p>"},
    {type:"read", title:"The four-step method", ref:"p. 7", body:"<ol><li>Draw a good Lewis structure (with VSEPR in mind).</li><li>For each <b>interior</b> atom (bonded to more than one atom): count groups, give the geometry and the hybridization.</li><li>Name the orbitals that overlap in each bond.</li><li>Label each bond σ or π.</li></ol><p>Two habits from Example 5-1: hydrogen always uses 1s, and the notes treat a terminal O as hybridized too (a C=O oxygen has 3 groups, so $sp^2$). The table on p. 7 says to memorize 2 groups = linear = $sp$, 3 = trigonal planar = $sp^2$, 4 = tetrahedral = $sp^3$; the 5- and 6-group rows are crossed out.</p>"},
    {type:"example", title:"VB description of methyl formate", ref:"p. 7 (like Example 5-1)", ex:{q:"Methyl formate is $\\mathrm{H{-}C_a({=}O_x){-}O_y{-}C_bH_3}$. Describe each bond with VB theory and give the ideal angles at $\\mathrm{C_a}$, $\\mathrm{O_y}$ and $\\mathrm{C_b}$.", steps:[
      {t:"Lone pairs: $\\mathrm{O_x}$ has 2 and $\\mathrm{O_y}$ has 2; the carbons have none.",why:"Each O completes its octet: C=O oxygen 2 bonds + 2 pairs; ester O 2 bonds + 2 pairs."},
      {t:"Groups: $\\mathrm{C_a}$ 3 ($sp^2$, 120°), $\\mathrm{O_x}$ 3 ($sp^2$), $\\mathrm{O_y}$ 4 ($sp^3$, 109.5°), $\\mathrm{C_b}$ 4 ($sp^3$, 109.5°).",why:"Groups = atoms bonded + lone pairs."},
      {t:"$\\mathrm{H{-}C_a}$: $\\sigma(1s{-}sp^2)$. $\\mathrm{C_a{=}O_x}$: $\\sigma(sp^2{-}sp^2)+\\pi(2p{-}2p)$.",why:"The π uses the one leftover p on $\\mathrm{C_a}$ and on $\\mathrm{O_x}$."},
      {t:"$\\mathrm{C_a{-}O_y}$: $\\sigma(sp^2{-}sp^3)$. $\\mathrm{O_y{-}C_b}$: $\\sigma(sp^3{-}sp^3)$. Each $\\mathrm{C_b{-}H}$: $\\sigma(sp^3{-}1s)$.",why:"Single bonds are σ only."},
      {t:"Angles: $\\mathrm{O_x{-}C_a{-}O_y}$ 120°, $\\mathrm{C_a{-}O_y{-}C_b}$ 109.5°, $\\mathrm{H{-}C_b{-}O_y}$ 109.5°.",why:"Ideal angles come from the groups."}],
      ans:"7 σ and 1 π. $\\mathrm{C_a}$ and $\\mathrm{O_x}$ are $sp^2$; $\\mathrm{O_y}$ and $\\mathrm{C_b}$ are $sp^3$."}},
    {type:"explore", title:"Bond counter", fig:"ladder", ref:"pp. 6-7", body:"<p>Pick molecules and check your own answers against the table. Try acetonitrile ($sp^3$ next to $sp$), ketene (an $sp$ carbon with two π bonds) and formic acid (one O is $sp^2$, the other $sp^3$).</p>"},
    {type:"try", title:"Hybridization and angle", gen:"M5C3.g.atom"},
    {type:"try", title:"Which orbitals overlap?", gen:"M5C3.g.bond"},
    {type:"read", title:"Counting σ and π bonds", ref:"pp. 6-7", body:"<p>Each bond line holds exactly one σ bond, including every bond to H. The second line of a double bond and the second and third lines of a triple bond are π.</p><p>A quick check (not from the notes): in a molecule with no rings, σ bonds = atoms − 1, because each new atom is attached by one new line. Each ring adds one more line. The handwritten examples agree: vinyl chloride $\\ce{H2C=CHCl}$ has 6 atoms, so 5 σ (not 4) and 1 π (p. 1); cinnamaldehyde $\\ce{C9H8O}$ has 18 atoms and 1 ring, so 18 σ and 5 π (p. 6).</p>"},
    {type:"example", title:"Count the bonds in benzonitrile", ref:"p. 6", ex:{q:"Benzonitrile, $\\ce{C7H5N}$, is a benzene ring (drawn with three C=C) with one H replaced by $\\ce{-C#N}$. How many σ and π bonds?", steps:[
      {t:"Atoms: 7 + 5 + 1 = 13. Rings: 1.",why:"Count every atom, H included."},
      {t:"σ $= 13 - 1 + 1 = 13$.",why:"Or count lines: 6 ring C–C, 5 C–H, 1 ring C to CN carbon, 1 C–N σ: 13."},
      {t:"π: 3 from the ring C=C, 2 from C≡N: 5.",why:"Each double bond adds 1 π, each triple bond 2."}],
      ans:"13 σ and 5 π."}},
    {type:"try", title:"Count σ and π", gen:"M5C3.g.count"},
    {type:"read", title:"Two π bonds on one atom point different ways", ref:"p. 8", body:"<p>Example 5-2 is allene, $\\ce{H2C=C=CH2}$. The middle carbon has 2 groups, so it is $sp$ and the C–C–C angle is 180°. The end carbons are $sp^2$ (H–C–C 120°).</p><p>The middle C makes two π bonds, one to each end, using its two leftover p orbitals. Those are at 90° to each other. Each end carbon's p must line up with the one it bonds to, so the two ends are turned 90° apart: the two H on one end lie in a plane perpendicular to the two H on the other end. The four H cannot be in one plane.</p><p>The same holds for any $sp$ atom with two double bonds, like the C in $\\ce{CO2}$ (handwritten on p. 8: $\\pi(p_y{-}p_y)$ on one side, $\\pi(p_x{-}p_x)$ on the other).</p>"},
    {type:"firstline", title:"Find the first mistake", q:"A student describes the C=O bond in acetone, $\\ce{(CH3)2C=O}$:", lines:["The central C is bonded to 3 atoms with no lone pairs: $sp^2$.","O is bonded to 1 atom and has 2 lone pairs: 3 groups, $sp^2$.","The σ bond is $\\sigma(sp^2{-}sp^2)$.","The π bond is $\\pi(sp^2{-}sp^2)$, from the two other hybrids."], wrong:3, why:"π bonds come from unhybridized p orbitals overlapping side by side: $\\pi(2p{-}2p)$. Hybrids make σ bonds and hold lone pairs."},
    {type:"try", title:"Spot the true or false statement", gen:"M5C3.g.statement", diff:2},
    {type:"formulas", title:"Rules to know"}
  ]
});
})();
