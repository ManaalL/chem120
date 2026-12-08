/* Final exam drills for Module 1: one drill per Module 1 question type on the official sample final
   (balancing, empirical formula from mass percent, limiting reagent and percent yield, mixture analysis,
   neutralization volumes, which combination gives a precipitate). Same format as drills-t2.js.
   Written for this site with new reactions and numbers; no official question is reproduced. Data-sheet molar masses.
   Solubility follows the seven guidelines on p. 7 of the Module 1 notes. */
(function(){
const CH=()=>C120.chem, mm=f=>C120.chem.mm(f), M=C120;
const ceD=f=>String(f).replace(/NaN/g,"Na{}N");
const ce=f=>`$\\ce{${ceD(f)}}$`;
const side=(sp,co)=>sp.map((s,i)=>(co[i]!==1?co[i]:"")+s).join(" + ");
const eqTeX=(L,R,co)=>`$\\ce{${ceD(side(L,co.slice(0,L.length)))} -> ${ceD(side(R,co.slice(L.length)))}}$`;
const sig=(v,sf=3)=>M.toSig(v,sf);
/* one right option + up to four wrong ones, dropping repeats */
function mc(q,right,wrongs,extra={}){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x && !seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } return {q,opts:[[right[0],true,right[1]],...w.map(x=>[x[0],false,x[1]])],...extra}; }
/* numeric options in increasing order, as on a printed exam */
function sorted(o){ const num=s=>parseFloat(String(s).replace(/[^0-9.\-]/g,"")); o.opts.sort((a,b)=>num(a[0])-num(b[0])); o.keep=true; return o; }
const okNum=v=>isFinite(v)&&v>0;

/* ---------- balancing ---------- */
const BAL=[
  [["Cu","HNO3"],["Cu(NO3)2","NO","H2O"],[3,8,3,2,4]],[["FeS2","O2"],["Fe2O3","SO2"],[4,11,2,8]],[["KMnO4","HCl"],["KCl","MnCl2","Cl2","H2O"],[2,16,2,2,5,8]],
  [["NH3","O2"],["NO","H2O"],[4,5,4,6]],[["Ca3(PO4)2","SiO2","C"],["CaSiO3","P4","CO"],[2,6,10,6,1,10]],[["Mg3N2","H2O"],["Mg(OH)2","NH3"],[1,6,3,2]],
  [["Na2O2","H2O"],["NaOH","O2"],[2,2,4,1]],[["SO2","Br2","H2O"],["HBr","H2SO4"],[1,1,2,2,1]],[["P4","HNO3","H2O"],["H3PO4","NO"],[3,20,8,12,20]],
  [["C6H14","O2"],["CO2","H2O"],[2,19,12,14]],[["Al","H2SO4"],["Al2(SO4)3","H2"],[2,3,1,3]],[["Zn","HNO3"],["Zn(NO3)2","NH4NO3","H2O"],[4,10,4,1,3]],
  [["KClO3","HCl"],["KCl","Cl2","H2O"],[1,6,1,3,3]],[["Fe","H2O"],["Fe3O4","H2"],[3,4,1,4]],[["NO2","H2O"],["HNO3","NO"],[3,1,2,1]],
  [["C4H10","O2"],["CO2","H2O"],[2,13,8,10]],[["Cu2S","O2"],["Cu2O","SO2"],[2,3,2,2]],[["PbS","O2"],["PbO","SO2"],[2,3,2,2]],[["C2H5OH","O2"],["CO2","H2O"],[1,3,2,3]]
];

/* ---------- empirical formulas: [name, C, H, N, O] (molecular formulas; standard compounds, not from the notes) ---------- */
const CMPD=[["caffeine",8,10,4,2],["nicotine",10,14,2,0],["aspirin",9,8,0,4],["vanillin",8,8,0,3],["acetaminophen",8,9,1,2],["benzoic acid",7,6,0,2],["adipic acid",6,10,0,4],
  ["naphthalene",10,8,0,0],["ethyl butanoate",6,12,0,2],["dopamine",8,11,1,2],["capsaicin",18,27,1,3],["citric acid",6,8,0,7],["serotonin",10,12,2,1],["ibuprofen",13,18,0,2],
  ["menthol",10,20,0,1],["lactic acid",3,6,0,3],["butyric acid",4,8,0,2],["pyrrole",4,5,1,0],["phenol",6,6,0,1],["toluene",7,8,0,0],["glycine",2,5,1,2],["histamine",5,9,3,0]];
const gcdAll=a=>a.filter(x=>x>0).reduce((g,x)=>M.gcd(g,x));
const fstr=([c,h,n,o])=>`C${c>1?c:""}H${h>1?h:""}${n?`N${n>1?n:""}`:""}${o?`O${o>1?o:""}`:""}`;

/* ---------- limiting reagent: [reactants, products, coefficients] ---------- */
const LIM=[[["N2","H2"],["NH3"],[1,3,2]],[["Fe","O2"],["Fe2O3"],[4,3,2]],[["Na","Cl2"],["NaCl"],[2,1,2]],[["CH4","O2"],["CO2","H2O"],[1,2,1,2]],[["C3H8","O2"],["CO2","H2O"],[1,5,3,4]],
  [["NH3","O2"],["NO","H2O"],[4,5,4,6]],[["Fe2O3","CO"],["Fe","CO2"],[1,3,2,3]],[["P4","Cl2"],["PCl3"],[1,6,4]],[["CS2","O2"],["CO2","SO2"],[1,3,1,2]],[["SiO2","C"],["SiC","CO"],[1,3,1,2]],
  [["Mg","O2"],["MgO"],[2,1,2]],[["Al","Cl2"],["AlCl3"],[2,3,2]],[["TiCl4","Mg"],["Ti","MgCl2"],[1,2,1,2]],[["C2H6","O2"],["CO2","H2O"],[2,7,4,6]],[["Li","N2"],["Li3N"],[6,1,2]],
  [["K","Br2"],["KBr"],[2,1,2]],[["Al","S"],["Al2S3"],[2,3,1]],[["CaO","C"],["CaC2","CO"],[1,3,1,1]],[["Zn","S"],["ZnS"],[1,1,1]],[["Cu","S"],["Cu2S"],[2,1,1]]];

/* ---------- mixtures: [salt, precipitate per formula unit] ---------- */
const MIX={Cl:{re:"AgNO3",p:"AgCl",ion:"Cl",s:[["NaCl",1],["LiCl",1],["NH4Cl",1],["KCl",1],["CaCl2",2],["BaCl2",2],["SrCl2",2],["ZnCl2",2],["AlCl3",3],["MgCl2",2]]},
  SO4:{re:"BaCl2",p:"BaSO4",ion:"SO4",s:[["Na2SO4",1],["K2SO4",1],["MgSO4",1],["(NH4)2SO4",1],["Li2SO4",1],["ZnSO4",1],["Al2(SO4)3",3]]}};
const MIX_USED=new Set(["KCl|MgCl2","MgCl2|KCl","Na2SO4|Al2(SO4)3","Al2(SO4)3|Na2SO4"]);

/* ---------- acids and bases: [formula, H+ or OH- per formula unit] ---------- */
const ACIDS=[["HCl",1],["HNO3",1],["HBr",1],["HClO4",1],["H2SO4",2]];
const BASES=[["NaOH",1],["KOH",1],["LiOH",1],["Ca(OH)2",2],["Ba(OH)2",2],["Sr(OH)2",2]];

/* ---------- solubility (p. 7): cation kinds g1, nh4, g2, Ag, Pb, tm, H ---------- */
const CAT={Na:["Na",1,"g1"],K:["K",1,"g1"],Li:["Li",1,"g1"],NH4:["NH4",1,"nh4"],H:["H",1,"H"],Ag:["Ag",1,"Ag"],Pb:["Pb",2,"Pb"],Ba:["Ba",2,"g2"],Ca:["Ca",2,"g2"],Sr:["Sr",2,"g2"],Mg:["Mg",2,"g2"],
  Cu:["Cu",2,"tm"],Fe2:["Fe",2,"tm"],Fe3:["Fe",3,"tm"],Zn:["Zn",2,"tm"],Ni:["Ni",2,"tm"],Al:["Al",3,"tm"]};
const AN={NO3:["NO3",1,1],Cl:["Cl",1,0],Br:["Br",1,0],I:["I",1,0],SO4:["SO4",2,1],CO3:["CO3",2,1],PO4:["PO4",3,1],S:["S",2,0],OH:["OH",1,1]};
function sol(c,a){ const k=CAT[c][2];
  if(k==="H") return a==="OH"?{s:"water",why:"$\\ce{H+}$ and $\\ce{OH-}$ make water (acid-base), not a solid"}:{s:"soluble",why:"that is just the acid"};
  if(k==="g1") return {s:"soluble",r:1}; if(k==="nh4") return {s:"soluble",r:2}; if(a==="NO3") return {s:"soluble",r:3};
  if(["Cl","Br","I"].includes(a)) return ["Ag","Pb"].includes(k)?{s:"insoluble",r:4}:{s:"soluble",r:4};
  if(a==="SO4") return (["Ca","Sr","Ba"].includes(c)||["Ag","Pb"].includes(k))?{s:"insoluble",r:5}:{s:"soluble",r:5};
  if(["CO3","PO4","S"].includes(a)) return {s:"insoluble",r:6};
  if(a==="OH") return k==="g2"?{s:"slightly",r:7}:{s:"insoluble",r:7}; }
function formula(c,a){ const [cs,qc]=CAT[c], [as,qa,poly]=AN[a]; if(c==="H"&&a==="OH") return "H2O"; const l=qc*qa/M.gcd(qc,qa); const nc=l/qc, na=l/qa;
  const part=(s,n,p)=>n===1?s:(p?`(${s})${n}`:`${s}${n}`); return part(cs,nc,cs==="NH4")+part(as,na,poly); }
/* solutions to mix: [cation key, anion key] (each is soluble by the guidelines; Ba(OH)2 is slightly soluble but sold as a solution) */
const REAG=[["Ag","NO3"],["Pb","NO3"],["Ba","NO3"],["Ba","Cl"],["Ca","Cl"],["Ca","NO3"],["Sr","NO3"],["Mg","Cl"],["Cu","SO4"],["Cu","NO3"],["Fe3","Cl"],["Fe2","NO3"],["Zn","NO3"],["Ni","Cl"],["Al","NO3"],
  ["Na","Cl"],["K","Br"],["K","I"],["Li","Cl"],["Na","SO4"],["K","SO4"],["Na","CO3"],["K","CO3"],["Na","PO4"],["Na","S"],["Na","OH"],["K","OH"],["NH4","Cl"],["K","NO3"],["Na","NO3"],["NH4","SO4"],
  ["H","Cl"],["H","NO3"],["H","SO4"],["H","Br"],["Ba","OH"]];
/* combinations left out: gases form (acid + carbonate or sulfide, ammonium + hydroxide), the compound isn't a simple salt, or real behaviour differs from the guidelines (group 2 sulfides) (not from the notes) */
const BADPAIR=new Set(["H:CO3","H:S","NH4:OH","Ag:OH","Fe3:CO3","Fe3:S","Al:CO3","Al:S","Ba:S","Ca:S","Sr:S","Mg:S"]);
function mixResult(x,y){ const p1=[x[0],y[1]], p2=[y[0],x[1]]; for(const [c,a] of [p1,p2]) if(BADPAIR.has(c+":"+a)) return null;
  if(x[0]===y[0]||x[1]===y[1]) return null; if(x[0]==="H"&&y[0]==="H") return null;
  const r1=sol(...p1), r2=sol(...p2); if(r1.s==="slightly"||r2.s==="slightly") return null;
  const solid=[[p1,r1],[p2,r2]].filter(([,r])=>r.s==="insoluble").map(([p,r])=>({f:formula(...p),r:r.r}));
  const note=[[p1,r1],[p2,r2]].map(([p,r])=>r.s==="insoluble"?`$\\ce{${ceD(formula(...p))}}$ is insoluble (rule ${r.r})`:r.s==="water"?r.why:p[0]==="H"?`$\\ce{${formula(...p)}}$ stays in solution`:`$\\ce{${ceD(formula(...p))}}$ is soluble (rule ${r.r})`);
  return {ppt:solid.length>0, solid, why:note.join("; ")+"."}; }
const rname=x=>`${ce(formula(x[0],x[1]))}(aq)`;

C120.addDrills([
{id:"D.m1.balance", lec:"M1C1", title:"Balance with the smallest whole numbers", ref:"Module 1, pp. 3-4",
 how:`<p>Change only coefficients, never subscripts.</p><ol><li>Start with an element that appears in only one reactant and one product.</li><li>Leave elements that appear alone ($\\ce{O2}$, $\\ce{H2}$, a metal) and water for last.</li><li>If you end with a fraction, multiply everything to clear it.</li><li>Check every element, then check that no common factor divides all the coefficients.</li></ol><p>When $\\ce{H2O}$ is a reactant and the products hold O in other forms, balance O with the water and then H.</p>`,
 gen(R){ const [L,Rr,co]=R.pick(BAL); const all=[...L,...Rr]; const k=R.int(0,all.length-1); const c=co[k]; const s=all[k];
  const blank=`$\\ce{${ceD(L.join(" + "))} -> ${ceD(Rr.join(" + "))}}$`;
  const others=[...new Set(co.filter((x,i)=>i!==k&&x!==c))];
  const w=[...others.map(x=>[String(x),`That is the coefficient of another species. Balanced: ${eqTeX(L,Rr,co)}.`]),[String(c+1),`Check the atoms: balanced is ${eqTeX(L,Rr,co)}.`],[String(2*c),"All coefficients would then share a factor of 2: use the smallest whole numbers."],[String(c>1?c-1:c+2),`Balanced: ${eqTeX(L,Rr,co)}.`],[String(c+3),`Balanced: ${eqTeX(L,Rr,co)}.`]];
  return sorted(mc(`When this equation is balanced with the smallest whole-number coefficients, what is the coefficient of ${ce(s)}? ${blank}`,[String(c),`Balanced: ${eqTeX(L,Rr,co)}. Every element matches and the coefficients share no common factor.`],R.shuffle(w))); }},

{id:"D.m1.empirical", lec:"M1C4", title:"Empirical formula from mass percent", ref:"Module 1, p. 17",
 how:`<ol><li>Assume a 100 g sample, so each percent becomes grams.</li><li>Divide each mass by the atomic mass to get moles.</li><li>Divide every mole number by the smallest one.</li><li>If a ratio ends in about .5, .33 or .25, multiply all of them by 2, 3 or 4 to get whole numbers.</li></ol><p>The empirical formula is the smallest whole-number ratio. The percentages themselves are never the subscripts.</p>`,
 gen(R){ const [name,c,h,n,o]=R.pick(CMPD); const g=gcdAll([c,h,n,o]); const e=[c,h,n,o].map(x=>x/g); const molf=fstr([c,h,n,o]); const Mm=mm(molf);
  const P=[["C",c],["H",h],["N",n],["O",o]].filter(x=>x[1]>0).map(([el,k])=>[el,100*k*CH().MASS[el]/Mm]); const shown=P.map(([el,p])=>`${p.toFixed(2)}% ${el}`).join(", ");
  const small=Math.min(...e.filter(x=>x>0)); const rounded=e.map(x=>x?Math.max(1,Math.round(x/small)):0);
  const right=fstr(e);
  const w=[];
  if(g>1) w.push([`$\\ce{${molf}}$`,`That is the molecular formula of ${name}. The empirical formula divides it by ${g}.`]);
  else w.push([`$\\ce{${fstr(e.map(x=>2*x))}}$`,"Every subscript shares a factor of 2: not the smallest ratio."]);
  if(fstr(rounded)!==right) w.push([`$\\ce{${fstr(rounded)}}$`,"The mole ratios were rounded too early. A ratio near .5, .33 or .25 must be multiplied up, not rounded."]);
  w.push([`$\\ce{${P.map(([el,p])=>`${el}${Math.round(p)}`).join("")}}$`,"The percentages were used as subscripts. Convert grams to moles first."]);
  w.push([`$\\ce{${fstr([e[1]>0?e[1]:1,e[0],e[2],e[3]])}}$`,"The C and H numbers are swapped."]);
  w.push([`$\\ce{${fstr([e[0],e[1]+1,e[2],e[3]])}}$`,"Check the H ratio: divide the moles of H by the smallest mole number."]);
  w.push([`$\\ce{${fstr([e[0],Math.max(1,e[1]-1),e[2],e[3]])}}$`,"Check the H ratio."]);
  return mc(`${name[0].toUpperCase()+name.slice(1)} has this mass composition: ${shown}. What is its empirical formula?`,[`$\\ce{${right}}$`,`Per 100 g: ${P.map(([el,p])=>`${el} ${(p/CH().MASS[el]).toFixed(3)} mol`).join(", ")}. Divide by the smallest${e.some(x=>x>0&&x%small!==0)?" and multiply up to clear the fractions":""}: ${e.filter(x=>x>0).join(" : ")} (C : H${n?" : N":""}${o?" : O":""}).`],w); }},

{id:"D.m1.limiting", lec:"M1C5", title:"Maximum mass of product, and percent yield", ref:"Module 1, pp. 18-22",
 how:`<ol><li>Turn each reactant mass into moles.</li><li>For each reactant, find the moles of product it could make: multiply by (product coefficient) ÷ (its own coefficient).</li><li>The smaller amount is the theoretical yield (that reactant is limiting). Convert it to grams.</li><li>Percent yield = actual ÷ theoretical × 100.</li></ol><p>Never pick the limiting reagent by comparing grams, or moles of reactant alone.</p>`,
 gen(R){ for(let t=0;t<40;t++){ const [L,Rr,co]=R.pick(LIM); const p=R.int(0,Rr.length-1); const P=Rr[p], cp=co[L.length+p]; const [A,B]=L;
   const mA=R.sig(2,60,3), mB=R.sig(2,60,3); const nA=mA/mm(A), nB=mB/mm(B); const yA=nA*cp/co[0], yB=nB*cp/co[1]; if(Math.abs(yA/yB-1)<0.15) continue;
   const lim=yA<yB?A:B, th=Math.min(yA,yB)*mm(P), ex=Math.max(yA,yB)*mm(P); if(th<0.5||th>500) continue;
   const g=v=>`${sig(v)} g`;
   if(R()<0.65){ const wrong=[[g(ex),`That uses ${ce(lim===A?B:A)}, the reactant in excess.`],[g(Math.min(nA,nB)*mm(P)),"That ignores the coefficients (or picks the reactant with fewer moles)."],[g(mA+mB),"The product can't weigh more than the reactants that actually react."],[g(th/2),"The mole ratio was applied the wrong way round."],[g(th*2),"The mole ratio was applied the wrong way round."]].filter(x=>okNum(parseFloat(x[0])));
     return sorted(mc(`What is the maximum mass of ${ce(P)} that can be made from ${sig(mA)} g of ${ce(A)} and ${sig(mB)} g of ${ce(B)}? ${eqTeX(L,Rr,co)} Choose the closest answer.`,[g(th),`From ${ce(A)}: ${(yA).toFixed(4)} mol ${ce(P)}; from ${ce(B)}: ${(yB).toFixed(4)} mol. ${ce(lim)} is limiting, so ${Math.min(yA,yB).toFixed(4)} mol × ${mm(P).toFixed(2)} g mol$^{-1}$ = ${sig(th)} g.`],wrong)); }
   const a=+(th*R.real(0.45,0.95,2)).toPrecision(3); const y=100*a/th; const pc=v=>`${sig(v)}%`;
   return sorted(mc(`${sig(mA)} g of ${ce(A)} reacts with ${sig(mB)} g of ${ce(B)}, and ${sig(a)} g of ${ce(P)} is collected. What is the percent yield? ${eqTeX(L,Rr,co)}`,[pc(y),`${ce(lim)} is limiting: theoretical yield ${sig(th,4)} g. ${sig(a)} ÷ ${sig(th,4)} × 100 = ${sig(y)}%.`],
     [[pc(100*a/ex),"That uses the excess reactant to find the theoretical yield."],[pc(100*a/(Math.min(nA,nB)*mm(P))),"The coefficients were left out of the theoretical yield."],[pc(100*a/(mA+mB)),"Divide by the theoretical yield of product, not the mass of reactants."],[pc(100-y),"That is the percent lost, not the percent yield."],[pc(100*a/th*0.5),"The mole ratio was applied the wrong way round."]].filter(x=>parseFloat(x[0])>0&&parseFloat(x[0])<100))); }
  return null; }},

{id:"D.m1.mixture", lec:"M1C6", title:"Mixture composition from a precipitate", ref:"Module 1, pp. 23-26",
 how:`<ol><li>Write the two simultaneous reactions. Watch how many precipitate units each salt gives (1 $\\ce{CaCl2}$ gives 2 AgCl).</li><li>Let $x$ = mass of one salt; the other is $m_{\\text{sample}} - x$.</li><li>Moles of precipitate = (from salt 1) + (from salt 2). Solve for $x$.</li><li>Percent = $x$ ÷ mass of the whole sample × 100.</li></ol><p>If one salt can't form the precipitate (a nitrate with $\\ce{AgNO3}$), all the precipitate comes from the other one.</p>`,
 gen(R){ for(let t=0;t<60;t++){ const fam=R.pick(["Cl","Cl","SO4"]); const F=MIX[fam]; const a=R.pick(F.s), b=R.pick(F.s); if(a===b||MIX_USED.has(a[0]+"|"+b[0])) continue;
   const [A,kA]=a, [B,kB]=b; const MA=mm(A), MB=mm(B), MP=mm(F.p); const pa=kA/MA, pb=kB/MB; if(Math.abs(pa-pb)/Math.max(pa,pb)<0.2) continue;
   const ms=R.sig(1.0,3.0,3), f=R.real(0.15,0.85,2); const mP=+sig((kA*f*ms/MA+kB*(1-f)*ms/MB)*MP); const n=mP/MP; const x=(n-kB*ms/MB)/(kA/MA-kB/MB); const c=100*x/ms; if(c<8||c>92) continue;
   const pc=v=>`${sig(v,3)}%`; const ion=mm(F.ion)*n/ms*100; const x1=(n-ms/MB)/(1/MA-1/MB);
   const w=[[pc(100-c),`That is the percentage of ${ce(B)}.`],[pc(ion),`That is the mass percent of ${fam==="Cl"?"chlorine":"sulfate"} in the sample.`],[pc(100*x1/ms),"That treats each salt as giving one unit of precipitate. Use the coefficients."],[pc(100*mP/ms),"That is the precipitate mass over the sample mass."],[pc(100*x/mP),"Divide by the mass of the sample, not of the precipitate."],[pc(100*n/kA*MA/ms),`That assumes all of the precipitate came from ${ce(A)}.`]].filter(o=>{ const v=parseFloat(o[0]); return v>0&&v<100&&Math.abs(v-c)>1; });
   if(new Set(w.map(o=>o[0]).filter(o=>o!==pc(c))).size<3) continue;
   return sorted(mc(`A ${sig(ms)} g sample of a mixture of ${ce(A)} and ${ce(B)} is dissolved and treated with excess ${ce(F.re)}(aq). ${sig(mP)} g of ${ce(F.p)} forms. What is the percentage by mass of ${ce(A)}? Choose the closest answer.`,
     [pc(c),`$${kA>1?kA:""}\\frac{x}{${MA.toFixed(2)}} + ${kB>1?kB:""}\\frac{${sig(ms)} - x}{${MB.toFixed(2)}} = \\frac{${sig(mP)}}{${MP.toFixed(2)}}$ gives $x = ${sig(x,4)}$ g, so ${sig(x,4)} ÷ ${sig(ms)} × 100 = ${pc(c)}.`],w)); }
  return null; }},

{id:"D.m1.neutralize", lec:"M1C4", title:"Volume needed to neutralize", ref:"Module 1, p. 16",
 how:`<ol><li>Write the balanced neutralization. Count the $\\ce{H+}$ the acid gives ($\\ce{H2SO4}$: 2) and the $\\ce{OH-}$ the base gives ($\\ce{Ca(OH)2}$: 2).</li><li>Moles of the known solution: $n = cV$ (V in L).</li><li>Use the mole ratio: moles of $\\ce{H+}$ = moles of $\\ce{OH-}$ at neutralization.</li><li>$V = n/c$ for the unknown solution.</li></ol>`,
 gen(R){ const [ac,h]=R.pick(ACIDS), [bs,oh]=R.pick(BASES); const toAcid=R()<0.5;
  const ck=R.sig(0.05,0.80,2), cu=R.sig(0.05,0.80,2), Vk=R.pick([10.0,15.0,20.0,25.0,30.0,40.0,50.0]);
  const known=toAcid?[bs,oh]:[ac,h], unk=toAcid?[ac,h]:[bs,oh]; const V=Vk*ck*known[1]/(cu*unk[1]); if(V<2||V>500) return null;
  const v=x=>`${sig(x)} mL`;
  return sorted(mc(`What volume of ${sig(cu,2)} mol L$^{-1}$ ${ce(unk[0])}(aq) is needed to neutralize ${Vk.toFixed(1)} mL of ${sig(ck,2)} mol L$^{-1}$ ${ce(known[0])}(aq)? Choose the closest answer.`,
    [v(V),`${ce(known[0])} gives ${known[1]} ${toAcid?"$\\ce{OH-}$":"$\\ce{H+}$"} and ${ce(unk[0])} gives ${unk[1]} ${toAcid?"$\\ce{H+}$":"$\\ce{OH-}$"} per formula unit. $n = ${Vk/1000}\\times${sig(ck,2)}\\times${known[1]} = ${(Vk*ck*known[1]/1000).toPrecision(3)}$ mol, so $V = ${(Vk*ck*known[1]/1000).toPrecision(3)}/(${sig(cu,2)}\\times${unk[1]})$ L = ${v(V)}.`],
    [[v(Vk*ck/cu),"That assumes a 1 : 1 ratio. Count the $\\ce{H+}$ and $\\ce{OH-}$ each one gives."],[v(Vk*ck*unk[1]/(cu*known[1])),"The mole ratio is upside down."],[v(Vk*cu/ck),"The concentrations are swapped."],[v(V*2),"Check the mole ratio: this is twice the right volume."],[v(V/2),"Check the mole ratio: this is half the right volume."],[v(Vk),"The volumes are only equal when the moles of $\\ce{H+}$ and $\\ce{OH-}$ per litre match."],[v(V/1000),"That is the right number in litres, written as mL."],[v(Vk*ck*known[1]/cu),`The ${unk[1]} per formula unit of ${ce(unk[0])} was left out.`],[v(Vk*ck/(cu*unk[1])),`The ${known[1]} per formula unit of ${ce(known[0])} was left out.`]].filter(x=>Math.abs(parseFloat(x[0])-V)/V>0.02))); }},

{id:"D.m1.precipitate", lec:"M1C2", title:"Which combination gives a precipitate?", ref:"Module 1, pp. 7-8",
 how:`<p>Swap partners: pair each cation with the other solution's anion. A precipitate forms if either new pair is insoluble. Go down the guidelines in order (p. 7):</p><ol><li>Group 1 salts: soluble.</li><li>Ammonium salts: soluble.</li><li>Nitrates: soluble.</li><li>Chlorides, bromides, iodides: soluble except with Ag, Pb, Hg.</li><li>Sulfates: soluble except with Ca, Sr, Ba, Ag, Hg, Pb.</li><li>Carbonates, phosphates, sulfides: insoluble except group 1 and ammonium.</li><li>Hydroxides: insoluble except group 1 (group 2 slightly soluble).</li></ol><p>An acid plus a hydroxide makes water and a salt: no precipitate unless that salt is insoluble.</p>`,
 gen(R){ const combos=[]; for(let t=0;t<400&&combos.length<60;t++){ const x=R.pick(REAG), y=R.pick(REAG); const r=mixResult(x,y); if(r) combos.push({x,y,r}); }
  const yes=combos.filter(c=>c.r.ppt), no=combos.filter(c=>!c.r.ppt); if(yes.length<3||no.length<4) return null;
  const lab=c=>`${rname(c.x)} and ${rname(c.y)}`; const uniq=arr=>{ const s=new Set(), out=[]; arr.forEach(c=>{ const k=lab(c); if(!s.has(k)){ s.add(k); out.push(c); } }); return out; };
  const Y=uniq(R.shuffle(yes)), N=uniq(R.shuffle(no)); if(Y.length<3||N.length<4) return null;
  if(R()<0.3){ const k=R.int(1,3); const set=R.shuffle([...Y.slice(0,k),...N.slice(0,5-k)]);
    return {q:"Which combinations of solutions produce a precipitate? Select all that apply.",opts:set.map(c=>[lab(c),c.r.ppt,c.r.why]),multi:true}; }
  if(R()<0.75){ const c=Y[0]; return mc("Which combination of solutions produces a precipitate?",[lab(c),c.r.why],N.slice(0,4).map(n=>[lab(n),n.r.why])); }
  const c=N[0]; return mc("Which combination of solutions does <b>not</b> produce a precipitate?",[lab(c),c.r.why],Y.slice(0,4).map(n=>[lab(n),n.r.why])); }}
]);
})();
