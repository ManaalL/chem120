/* Chapter 5.2 (Mon Nov 16): Hybrid orbitals and their energies. Course notes Module 5, p. 5 (section 5.3).
   Energy diagrams for sp, sp2 and sp3 hybridization of a second-period atom, % s character, which p orbitals stay unhybridized and what they do. */
(function(){
const M=C120;
function mcA(right,wrongs,keep){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x&&!seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } const all=[right,...w]; return {type:"mc",options:all.map(x=>x[0]),correct:0,why:all.map(x=>x[1]),keep:!!keep}; }
const H=[{k:"sp",t:"sp",n:2,s:"50%",p:"50%",left:2},{k:"sp2",t:"sp^2",n:3,s:"33%",p:"67%",left:1},{k:"sp3",t:"sp^3",n:4,s:"25%",p:"75%",left:0}];
/* atoms in molecules for the energy diagram: hybrid set, electrons in each hybrid, electrons in each leftover p, what they do */
const ATOMS=[
  {lab:"C in $\\ce{CH4}$", h:2, hyb:[1,1,1,1], p:[], sig:4, lp:0, pi:0},
  {lab:"N in $\\ce{NH3}$", h:2, hyb:[2,1,1,1], p:[], sig:3, lp:1, pi:0},
  {lab:"O in $\\ce{H2O}$", h:2, hyb:[2,2,1,1], p:[], sig:2, lp:2, pi:0},
  {lab:"C in $\\ce{H2C=CH2}$", h:1, hyb:[1,1,1], p:[1], sig:3, lp:0, pi:1},
  {lab:"B in $\\ce{BF3}$", h:1, hyb:[1,1,1], p:[0], sig:3, lp:0, pi:0},
  {lab:"O in $\\ce{H2C=O}$", h:1, hyb:[2,2,1], p:[1], sig:1, lp:2, pi:1},
  {lab:"C in $\\ce{HC#CH}$", h:0, hyb:[1,1], p:[1,1], sig:2, lp:0, pi:2},
  {lab:"N in $\\ce{HC#N}$", h:0, hyb:[2,1], p:[1,1], sig:1, lp:1, pi:2},
  {lab:"Be in $\\ce{BeCl2}$", h:0, hyb:[1,1], p:[0,0], sig:2, lp:0, pi:0}];

/* ---- VB engine (shared with 5.3 and the drills) ---- */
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

M.chapter({
  id:"M5C2", module:"m5", n:2, num:"5.2", date:"2026-11-16", added:"2026-12-08", quiz:"PC7",
  title:"Hybrid orbitals and their energies", pages:"5", sections:["5.3"],
  summary:"A second-period atom mixes its 2s with one, two or three 2p orbitals. The hybrids sit between 2s and 2p in energy: more s character means lower energy. Hybrids make σ bonds and hold lone pairs; the p orbitals left out of the mix make π bonds.",
  flags:[],
  formulas:[
    {id:"M5C2.f.s-char", name:"s character of each hybrid", tex:"sp:\\ 50\\%\\,s\\qquad sp^2:\\ 33\\%\\,s\\qquad sp^3:\\ 25\\%\\,s", kind:"rule", ref:"p. 5",
      note:"The rest is p: 50%, 67% and 75%. One s orbital is shared among all the hybrids, so the more hybrids, the less s each one gets.",
      blank:{tex:"sp^2:\\ \\boxed{\\,?\\,}\\%\\ s", accept:["33","33.3","1/3","33.33"]}},
    {id:"M5C2.f.energy", name:"Energy of hybrids", tex:"E_{2s} < E_{sp} < E_{sp^2} < E_{sp^3} < E_{2p}", kind:"rule", ref:"p. 5",
      note:"Higher s character means lower energy (handwritten on p. 5). The order of the three hybrids follows from that rule and the p. 5 diagrams.",
      blank:{tex:"\\text{higher } s \\text{ character} \\Rightarrow \\boxed{\\,?\\,}\\text{ energy}", accept:["lower","low"]}},
    {id:"M5C2.f.leftover", name:"Unhybridized p orbitals", tex:"sp:\\ 2\\qquad sp^2:\\ 1\\qquad sp^3:\\ 0", kind:"rule", ref:"p. 5",
      note:"Each leftover p can make one π bond. So an sp atom can make up to two π bonds, an sp² atom one, an sp³ atom none.",
      blank:{tex:"sp:\\ \\boxed{\\,?\\,}\\ \\text{unhybridized } p", accept:["2","two"]}},
    {id:"M5C2.f.jobs", name:"Who does what", tex:"\\text{hybrids} \\to \\sigma \\text{ bonds and lone pairs};\\quad \\text{unhybridized } p \\to \\pi \\text{ bonds}", kind:"rule", ref:"p. 5",
      blank:{tex:"\\text{unhybridized } p \\to \\boxed{\\,?\\,}", accept:["π bonds","pi bonds","π","pi","π bond","pi bond"]}}
  ],
  glossary:[
    {id:"M5C2.t.s-character", term:"s character", def:"The fraction of a hybrid orbital that comes from the s orbital: 50% for sp, 33% for sp², 25% for sp³.", ref:"p. 5"},
    {id:"M5C2.t.unhybridized", term:"Unhybridized p orbital", def:"A p orbital that was not mixed into the hybrids. It keeps the 2p energy, sits at 90° to the hybrids, and can form a π bond.", ref:"p. 5"},
    {id:"M5C2.t.sp", term:"sp hybridization", def:"2s mixed with one 2p: two hybrids at 180° and two p orbitals left over.", ref:"p. 5"},
    {id:"M5C2.t.sp2", term:"sp² hybridization", def:"2s mixed with two 2p: three hybrids at 120° in a plane and one p orbital left over, perpendicular to that plane.", ref:"p. 5"},
    {id:"M5C2.t.sp3", term:"sp³ hybridization", def:"2s mixed with all three 2p: four hybrids pointing to the corners of a tetrahedron, no p orbitals left over.", ref:"p. 5"}
  ],
  figures:{
    ladder:{title:"Hybrid energy ladder", cap:"Left: the unhybridized 2s and 2p levels. Right: the levels after hybridization, filled for one atom in a real molecule. Spacing is a sketch: only the order comes from the notes.", ref:"p. 5",
      build(host,{PLOT,M}){
        let ai=0; const ctl=PLOT.controls(host);
        const sel=document.createElement("select"); sel.setAttribute("aria-label","Atom"); ATOMS.forEach((a,i)=>{ const o=document.createElement("option"); o.value=i; o.textContent=a.lab.replace(/\$\\ce\{([^}]*)\}\$/,"$1").replace("#","≡"); sel.append(o); }); ctl.append(sel);
        sel.onchange=()=>{ ai=+sel.value; draw(); };
        const svgHost=document.createElement("div"); host.append(svgHost); const out=PLOT.readout(host);
        const Y2s=230, Y2p=70; const yH=h=>Y2s+(Y2p-Y2s)*[0.5,2/3,3/4][h];
        const arrows=(x,y,n)=>n===0?"":n===1?`<text x="${x}" y="${y-5}" text-anchor="middle" style="font-size:18px;fill:var(--accent)">↑</text>`:`<text x="${x}" y="${y-5}" text-anchor="middle" style="font-size:18px;fill:var(--accent)">↑↓</text>`;
        const lev=(x,y,w=40)=>`<line x1="${x-w/2}" y1="${y}" x2="${x+w/2}" y2="${y}" style="stroke:var(--ink);stroke-width:2.5"/>`;
        const txt=(x,y,s,a="middle")=>`<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:13px;fill:var(--ink)">${s}</text>`;
        function draw(){
          const A=ATOMS[ai], h=H[A.h];
          let g=`<svg viewBox="0 0 560 270" class="fig" role="img" aria-label="energy levels for ${h.k} hybridization">`;
          g+=`<line x1="18" y1="250" x2="18" y2="30" style="stroke:var(--ink2);stroke-width:1.2"/><text x="24" y="34" style="font-size:12px;fill:var(--ink2)">energy</text>`;
          [70,120,170].forEach(x=>g+=lev(x,Y2p)); g+=lev(120,Y2s); g+=txt(120,Y2p+18,"2p")+txt(120,Y2s+18,"2s");
          g+=`<text x="245" y="150" text-anchor="middle" style="font-size:13px;fill:var(--ink2)">mix 2s + ${h.n-1} × 2p →</text>`;
          const xs0=380-(h.n-1)*30; A.hyb.forEach((e,i)=>{ const x=xs0+i*60, y=yH(A.h); g+=lev(x,y)+arrows(x,y,e); });
          g+=txt(380,yH(A.h)+18,`${h.n} × ${h.k.replace("2","²").replace("3","³")} (${h.s} s)`);
          A.p.forEach((e,i)=>{ const x=470+i*55, y=Y2p; g+=lev(x,y)+arrows(x,y,e); });
          if(A.p.length) g+=txt(470+(A.p.length-1)*27,Y2p+18,`${A.p.length} × 2p left`);
          g+=`</svg>`; svgHost.innerHTML=g;
          out.innerHTML=M.rich(`${A.lab}: $${h.t}$, ${h.n} hybrids (${h.s} s, ${h.p} p each), ${h.left} unhybridized p. Hybrids hold ${A.sig} bonding electron${A.sig===1?"":"s"} (${A.sig} σ bond${A.sig===1?"":"s"}) and ${A.lp} lone pair${A.lp===1?"":"s"}. The p orbitals make ${A.pi} π bond${A.pi===1?"":"s"}.${A.p.some(x=>x===0)?" The empty p orbital makes no bond.":""}`);
        }
        draw();
      }},
    shapes:{title:"Hybrid directions match VSEPR shapes", cap:"Each bond to a central atom uses one hybrid, so the bond angles are the angles between hybrids. Tap two bonds to measure the angle.", ref:"pp. 4-5",
      model:{type:"molecule", params:{molecule:"BF3", choices:["CH4","NH3","H2O","BF3","H2CO","CO2","HCN"], polarity:false, fcToggle:false, geoToggle:false}},
      predict:{q:"B in $\\ce{BF3}$ is $sp^2$. What angle separates its three hybrid orbitals?", opts:[["90°",false,"That is the angle between unmixed p orbitals."],["109.5°",false,"That is for four $sp^3$ hybrids."],["120°",true,"Three $sp^2$ hybrids spread out in a plane."],["180°",false,"That is two $sp$ hybrids."]], check:"Pick BF3 and tap two B–F bonds to measure the angle. Then try CH4 and CO2."}}
  },
  gens:[
    {id:"M5C2.g.s-char", title:"s character and energy of a hybrid", skill:"Read the p. 5 diagrams", ref:"p. 5",
      gen(R,d){
        const h=R.pick(H); const mode=d===1?0:R.int(0,2);
        const PCT=["25%","33%","50%","67%","75%"];
        if(mode===0||mode===1){ const want=mode===0?"s":"p"; const val=mode===0?h.s:h.p;
          return {prompt:`What percent ${want} character does each $${h.t}$ hybrid orbital have?`, answer:{type:"mc",options:PCT,correct:PCT.indexOf(val),keep:true},
            hint:`$${h.t}$ mixes one s with ${h.n-1} p orbital${h.n>2?"s":""}: ${h.n} orbitals in all, shared out over ${h.n} hybrids.`,
            steps:[`One s and ${h.n-1} p: ${h.n} orbitals mix into ${h.n} hybrids.`,`Each hybrid gets $\\tfrac{1}{${h.n}}$ of the s: ${h.s} s.`,`The rest is p: ${h.p}.`],
            answerTeX:val}; }
        const pair=R.shuffle(H).slice(0,2); const lo=pair[0].n<pair[1].n?pair[0]:pair[1];
        return {prompt:`Which is lower in energy for a second-period atom: an $${pair[0].t}$ hybrid or an $${pair[1].t}$ hybrid?`,
          answer:{type:"mc",options:[`$${pair[0].t}$`,`$${pair[1].t}$`,"They have the same energy"],correct:pair[0]===lo?0:1,keep:true},
          hint:"s orbitals are lower in energy than p. Which hybrid has more s in it?",
          steps:[`$${pair[0].t}$: ${pair[0].s} s. $${pair[1].t}$: ${pair[1].s} s.`,`Higher s character means lower energy (p. 5), so $${lo.t}$ is lower.`],
          answerTeX:`$${lo.t}$`};
      }},
    {id:"M5C2.g.count", title:"Hybrids and leftover p orbitals", skill:"Count orbitals before and after mixing", ref:"p. 5",
      gen(R,d){
        const h=R.pick(H);
        return {prompt:`A second-period atom is $${h.t}$ hybridized. How many hybrid orbitals does it have, how many 2p orbitals are left unhybridized, and how many π bonds can it make at most?`,
          parts:[{label:"Hybrid orbitals",answer:{type:"int",value:h.n}},{label:"Unhybridized 2p",answer:{type:"int",value:h.left}},{label:"Most π bonds",answer:{type:"int",value:h.left}}],
          hint:"It starts with one 2s and three 2p. The name tells you how many p went into the mix (no superscript means 1).",
          steps:[`$${h.t}$ = one s + ${h.n-1} p, so ${h.n} hybrids.`,`$3 - ${h.n-1} = ${h.left}$ p orbital${h.left===1?"":"s"} left out.`,`Each leftover p can make one π bond, so at most ${h.left}.`],
          answerTeX:`${h.n} hybrids, ${h.left} p left, up to ${h.left} π`};
      }},
    {id:"M5C2.g.jobs", title:"What each orbital on an atom does", skill:"Split an atom's orbitals into σ, lone pair and π", ref:"p. 5",
      gen(R,d){
        const pool=VBM.filter(v=>v.A.length>=2);
        let v,a; for(let t=0;t<50;t++){ v=R.pick(pool); a=R.pick(v.A); if(d===1? a.groups===4 : d===2? a.groups===3 : true) break; }
        const nsig=a.links, nlp=a.lp, npi=a.nb.reduce((s,[,o])=>s+o-1,0);
        const lab=a.lab;
        return {prompt:`In ${v.m.name}, $${v.m.sk}$ (lone pairs not shown), look at atom $\\mathrm{${lab}}$. How many of its hybrid orbitals make σ bonds, how many hold lone pairs, and how many of its unhybridized p orbitals make π bonds?`,
          parts:[{label:"Hybrids used for σ bonds",answer:{type:"int",value:nsig}},{label:"Hybrids holding lone pairs",answer:{type:"int",value:nlp}},{label:"p orbitals making π bonds",answer:{type:"int",value:npi}}],
          hint:"Complete the octets first. Every atom bonded to it uses one hybrid (σ), every lone pair fills one hybrid, and each extra bond in a double or triple bond uses a leftover p.",
          steps:[`$\\mathrm{${lab}}$ is bonded to ${nsig} atom${nsig===1?"":"s"} and has ${nlp} lone pair${nlp===1?"":"s"}: ${a.groups} groups, so $${a.hyb}$.`,`σ bonds: one hybrid per bonded atom = ${nsig}.`,`Lone pairs: ${nlp} hybrid${nlp===1?"":"s"}.`,`π bonds: ${npi} (one per extra line in its double or triple bonds), each from an unhybridized p.`],
          answerTeX:`${nsig} σ, ${nlp} lone pair${nlp===1?"":"s"}, ${npi} π`};
      }}
  ],
  exam:[
    {id:"M5C2.q1", ref:"p. 5", q:"What is the s character of each $sp^2$ hybrid orbital?", opts:[["33%",true,"One s shared by three hybrids (p. 5)."],["25%",false,"That is $sp^3$."],["50%",false,"That is $sp$."],["67%",false,"That is the p character of $sp^2$."],["100%",false,"Only an s orbital is 100% s."]]},
    {id:"M5C2.q2", ref:"p. 5", q:"For a second-period atom, which list goes from lowest to highest energy?", opts:[["2s, sp, sp², sp³, 2p",true,"Higher s character, lower energy. All hybrids lie between 2s and 2p."],["2s, sp³, sp², sp, 2p",false,"Reversed: sp³ has the least s character, so it is the highest hybrid."],["sp, sp², sp³, 2s, 2p",false,"Every hybrid contains p, so each is above 2s."],["2s, 2p, sp, sp², sp³",false,"Hybrids are mixtures of 2s and 2p, so they lie between them."],["All hybrids have the same energy as 2p",false,"Only the unhybridized p orbitals stay at the 2p energy."]]},
    {id:"M5C2.q3", ref:"p. 5", q:"A carbon atom is $sp$ hybridized. Which statement is correct?", opts:[["It has two unhybridized 2p orbitals that can form two π bonds.",true,"2s + one 2p gives two sp; the other two 2p are left (p. 5)."],["It has one unhybridized 2p orbital.",false,"That is $sp^2$."],["It has no unhybridized p orbitals.",false,"That is $sp^3$."],["Its two hybrids are 25% s.",false,"sp hybrids are 50% s."],["Its hybrids point 120° apart.",false,"Two sp hybrids are 180° apart."]]},
    {id:"M5C2.q4", ref:"p. 5", q:"In a molecule, an $sp^3$ hybridized atom", opts:[["can form σ bonds and hold lone pairs, but cannot form π bonds",true,"No p orbitals are left over (p. 5)."],["forms one π bond with its leftover p orbital",false,"That is $sp^2$."],["uses its hybrid orbitals to form π bonds",false,"Hybrids make σ bonds; π needs unhybridized p."],["has three hybrid orbitals",false,"$sp^3$ means four hybrids."],["has hybrids that are 75% s",false,"They are 25% s and 75% p."]]},
    {id:"M5C2.q5", ref:"p. 5", q:"For the O atom in formaldehyde, $\\ce{H2C=O}$, which description fits valence bond theory as the notes apply it?", opts:[["$sp^2$: one hybrid makes the σ bond to C, two hold lone pairs, and the leftover p makes the π bond",true,"3 groups (C + two lone pairs). The notes treat O as hybridized (Example 5-1)."],["$sp^3$: four hybrids, one makes the σ bond and three hold lone pairs",false,"O has two lone pairs, not three, and an $sp^3$ atom has no p left for the π bond."],["$sp$: two hybrids and two p orbitals for two π bonds",false,"C=O has only one π bond, and O has 3 groups."],["$sp^2$: two hybrids make σ bonds to C",false,"Only one σ bond can join two atoms."],["O uses its 2s for the σ bond and a 2p for the π bond",false,"In the notes' VB picture the σ bond uses an $sp^2$ hybrid."]]},
    {id:"M5C2.q6", ref:"p. 5", q:"How many orbitals in total does an $sp^2$ hybridized carbon have in its valence shell?", opts:[["4: three $sp^2$ hybrids and one 2p",true,"Mixing keeps the count: 4 in, 4 out (3 hybrids + 1 p)."],["3: three $sp^2$ hybrids",false,"The fourth valence orbital, a 2p, is still there unmixed."],["5: three $sp^2$, one 2s and one 2p",false,"The 2s was used up in the mixing."],["6: three $sp^2$ and three 2p",false,"Two of the 2p went into the hybrids."],["2: one 2s and one 2p",false,"Hybrids replace the orbitals that were mixed."]]}
  ],
  steps:[
    {type:"read", title:"Mixing on an energy diagram", ref:"p. 5", body:"<p>Page 5 draws hybridization as an energy diagram for a second-period atom. On the left are the valence orbitals: 2s lower, three 2p higher. On the right, the orbitals that were mixed are replaced by the same number of hybrid orbitals.</p><ul><li>The hybrids sit <b>between</b> 2s and 2p in energy: part s, part p.</li><li>Any p orbital not in the mix stays where it was, at the 2p energy.</li></ul><p>Think of mixing paint: one cup of light blue (2s) stirred with dark blue (2p). The more light blue in the share each cup gets, the lighter the colour, here the lower the energy.</p>"},
    {type:"read", title:"Three ways to mix", ref:"p. 5", body:"<table class=\"tbl\"><tr><th>Mix</th><th>Hybrids</th><th>s character</th><th>p left over</th></tr><tr><td>2s + one 2p</td><td>two $sp$</td><td>50%</td><td>2</td></tr><tr><td>2s + two 2p</td><td>three $sp^2$</td><td>33%</td><td>1</td></tr><tr><td>2s + three 2p</td><td>four $sp^3$</td><td>25%</td><td>0</td></tr></table><p>The single s orbital is shared out over all the hybrids, so the more hybrids there are, the less s each one gets. The handwritten rule on p. 5: <b>higher s character means lower energy</b>. So $sp$ hybrids are the lowest of the three and $sp^3$ the highest, all between 2s and 2p.</p>"},
    {type:"explore", title:"Fill the levels for real atoms", fig:"ladder", ref:"p. 5", body:"<p>Pick an atom. Each bonded atom uses one hybrid with one electron (a σ bond). A lone pair fills a hybrid with two. A leftover p with one electron makes a π bond.</p><ul><li>Compare C in methane with N in ammonia: same $sp^3$, but one hybrid of N holds a lone pair.</li><li>B in $\\ce{BF3}$: the leftover p is empty, so no π bond.</li><li>C in ethyne: two leftover p orbitals, two π bonds.</li></ul>"},
    {type:"mcq", title:"How many p are left?", q:"An $sp^2$ hybridized atom has how many unhybridized 2p orbitals?", opts:[["0",false,"That is $sp^3$."],["1",true,"2s + two 2p were mixed; one 2p is left (p. 5)."],["2",false,"That is $sp$."],["3",false,"Then no hybrids would have formed."]], keep:true},
    {type:"try", title:"s character and energy", gen:"M5C2.g.s-char"},
    {type:"read", title:"Hybrids make σ bonds; leftover p orbitals make π bonds", ref:"p. 5", body:"<p>The note under the $sp^2$ diagram says it directly: the three hybrids form three σ bonds and the unhybridized 2p forms one π bond. In general:</p><div class=\"box def\"><b class=\"t\">Jobs (p. 5)</b>Hybrid orbitals: σ bonds and lone pairs.<br>Unhybridized p orbitals: π bonds.</div><p>So the hybridization caps the number of π bonds: $sp^3$ none, $sp^2$ one, $sp$ two. A leftover p sits at 90° to the hybrids, which is the right direction to overlap side by side with a p on the next atom.</p>"},
    {type:"example", title:"Orbitals on N in hydrogen cyanide", ref:"p. 5", ex:{q:"In $\\ce{H-C#N}$, N has one lone pair. Describe N's hybridization and what each of its valence orbitals does.", steps:[
      {t:"N is bonded to 1 atom (C) and has 1 lone pair: 2 groups.",why:"The triple bond counts as one group."},
      {t:"2 groups: $sp$. N mixes its 2s with one 2p into two $sp$ hybrids, each 50% s.",why:"Two orbitals in, two out (p. 4)."},
      {t:"One $sp$ hybrid points at C and makes the σ bond. The other $sp$ hybrid, pointing away from C, holds the lone pair.",why:"Hybrids make σ bonds and hold lone pairs."},
      {t:"The two leftover 2p orbitals each hold one electron and overlap side by side with C's two leftover p orbitals: two π bonds.",why:"Triple bond = 1 σ + 2 π."}],
      ans:"N is $sp$: one $sp$ for the σ bond to C, one $sp$ for the lone pair, two unhybridized 2p for the two π bonds."}},
    {type:"try", title:"Count hybrids and leftover p", gen:"M5C2.g.count"},
    {type:"explore", title:"Hybrid angles in 3D", fig:"shapes", ref:"pp. 4-5", body:"<p>Measure angles in $\\ce{CH4}$ (four $sp^3$), $\\ce{BF3}$ (three $sp^2$) and $\\ce{CO2}$ (two $sp$ on C). In $\\ce{NH3}$ and $\\ce{H2O}$ some hybrids hold lone pairs, which you see as missing bonds.</p>"},
    {type:"firstline", title:"Find the first mistake", q:"A student describes carbon in ethene, $\\ce{H2C=CH2}$:", lines:["Each C is bonded to 3 atoms with no lone pairs: 3 groups.","So each C is $sp^2$: three hybrids, each 33% s.","Each C has two unhybridized 2p orbitals left over.","The C=C π bond uses one of these p orbitals on each C."], wrong:2, why:"$sp^2$ uses two of the three 2p orbitals, so only one 2p is left on each C. That one p makes the π bond."},
    {type:"try", title:"Jobs of an atom's orbitals", gen:"M5C2.g.jobs"},
    {type:"formulas", title:"Rules to know"}
  ]
});
})();
