/* Chapter 1.6 (Mon Sep 21): Consecutive and simultaneous reactions, mixtures. Course notes Module 1, pp. 23-26 (section 1.3).
   Consecutive reactions (add the steps, multiply so every intermediate cancels; Example 1-17, the lidocaine synthesis),
   simultaneous reactions (independent reactions at the same time; Example 1-18) and mixture analysis by precipitation
   (Examples 1-19 and 1-20). */
(function(){
const M=C120, CH=M.chem;
const ceD=f=>String(f).replace(/NaN/g,"Na{}N");
const mm=f=>CH.mm(f);
const q=(v,sf,u)=>M.qty(v,sf,u), t4=v=>M.numTeX(v,4);
const side=(sp,co)=>sp.map((s,i)=>(co[i]!==1?co[i]:"")+s).join(" + ");
const stepTeX=([L,R,co])=>`\\ce{${ceD(side(L,co.slice(0,L.length)))} -> ${ceD(side(R,co.slice(L.length)))}}`;

/* consecutive processes: steps [reactants, products, coefficients], the multipliers that make every intermediate cancel,
   the intermediates, and species consumed in one step and made again later (they cancel too, but are not intermediates).
   Real industrial routes (not from the notes); every step is balanced (checked by script). */
const CONSEC=[
  {name:"Ammonia to nitrogen dioxide", steps:[[["NH3","O2"],["NO","H2O"],[4,5,4,6]],[["NO","O2"],["NO2"],[2,1,2]]], mult:[1,2], inter:["NO"]},
  {name:"Sulfur to sulfur trioxide", steps:[[["S","O2"],["SO2"],[1,1,1]],[["SO2","O2"],["SO3"],[2,1,2]]], mult:[2,1], inter:["SO2"]},
  {name:"Sulfur to sulfuric acid", steps:[[["S","O2"],["SO2"],[1,1,1]],[["SO2","O2"],["SO3"],[2,1,2]],[["SO3","H2O"],["H2SO4"],[1,1,1]]], mult:[2,1,2], inter:["SO2","SO3"]},
  {name:"Iron from iron(III) oxide in a blast furnace", steps:[[["C","O2"],["CO"],[2,1,2]],[["Fe2O3","CO"],["Fe","CO2"],[1,3,2,3]]], mult:[3,2], inter:["CO"]},
  {name:"Slaked lime from limestone", steps:[[["CaCO3"],["CaO","CO2"],[1,1,1]],[["CaO","H2O"],["Ca(OH)2"],[1,1,1]]], mult:[1,1], inter:["CaO"]},
  {name:"Hydrogen from methane", steps:[[["CH4","H2O"],["CO","H2"],[1,1,1,3]],[["CO","H2O"],["CO2","H2"],[1,1,1,1]]], mult:[1,1], inter:["CO"]},
  {name:"Phosphoric acid from phosphorus", steps:[[["P4","O2"],["P4O10"],[1,5,1]],[["P4O10","H2O"],["H3PO4"],[1,6,4]]], mult:[1,1], inter:["P4O10"]},
  {name:"Titanium metal from titanium dioxide", steps:[[["TiO2","Cl2","C"],["TiCl4","CO"],[1,2,2,1,2]],[["TiCl4","Mg"],["Ti","MgCl2"],[1,2,1,2]]], mult:[1,1], inter:["TiCl4"]},
  {name:"Copper from copper(I) sulfide", steps:[[["Cu2S","O2"],["Cu2O","SO2"],[2,3,2,2]],[["Cu2O","Cu2S"],["Cu","SO2"],[2,1,6,1]]], mult:[1,1], inter:["Cu2O"]},
  {name:"Urea from ammonia", steps:[[["NH3","CO2"],["NH2COONH4"],[2,1,1]],[["NH2COONH4"],["CO(NH2)2","H2O"],[1,1,1]]], mult:[1,1], inter:["NH2COONH4"]},
  {name:"Ethanol from ethene with sulfuric acid", steps:[[["C2H4","H2SO4"],["C2H5OSO3H"],[1,1,1]],[["C2H5OSO3H","H2O"],["C2H5OH","H2SO4"],[1,1,1,1]]], mult:[1,1], inter:["C2H5OSO3H"], regen:["H2SO4"]},
  {name:"Sulfur trioxide with nitrogen dioxide", steps:[[["SO2","NO2"],["SO3","NO"],[1,1,1,1]],[["NO","O2"],["NO2"],[2,1,2]]], mult:[2,1], inter:["NO"], regen:["NO2"]}
];
/* add the steps times their multipliers; species on both sides cancel; divide by the common factor */
function combine(steps,mult){ const net={}, order=[];
  steps.forEach(([L,R,co],k)=>{ L.forEach((s,i)=>{ if(!(s in net)){ net[s]=0; order.push(s); } net[s]-=mult[k]*co[i]; }); R.forEach((s,i)=>{ if(!(s in net)){ net[s]=0; order.push(s); } net[s]+=mult[k]*co[L.length+i]; }); });
  const re=order.filter(s=>net[s]<0), pr=order.filter(s=>net[s]>0); const g=[...re,...pr].map(s=>Math.abs(net[s])).reduce((a,b)=>M.gcd(a,b));
  const cr=re.map(s=>-net[s]/g), cp=pr.map(s=>net[s]/g);
  return {re,pr,cr,cp,g,net,gone:order.filter(s=>net[s]===0), text:`${side(re,cr)} -> ${side(pr,cp)}`, tex:`\\ce{${ceD(side(re,cr))} -> ${ceD(side(pr,cp))}}`}; }
const stepsBlock=P=>P.steps.map((s,i)=>`Step ${i+1}: $$${stepTeX(s)}$$`).join("");
const multTeX=(st,k)=>`\\ce{${ceD(side(st[0],st[2].slice(0,st[0].length).map(c=>c*k)))} -> ${ceD(side(st[1],st[2].slice(st[0].length).map(c=>c*k)))}}`;

/* mixture analysis by precipitation: [salt, precipitate per formula unit, reaction] (balanced) */
const FAM={
  Cl:{reagent:"AgNO3", ppt:"AgCl", salts:[["NaCl",1,"NaCl + AgNO3 -> AgCl + NaNO3"],["KCl",1,"KCl + AgNO3 -> AgCl + KNO3"],["LiCl",1,"LiCl + AgNO3 -> AgCl + LiNO3"],["NH4Cl",1,"NH4Cl + AgNO3 -> AgCl + NH4NO3"],
    ["MgCl2",2,"MgCl2 + 2AgNO3 -> 2AgCl + Mg(NO3)2"],["CaCl2",2,"CaCl2 + 2AgNO3 -> 2AgCl + Ca(NO3)2"],["BaCl2",2,"BaCl2 + 2AgNO3 -> 2AgCl + Ba(NO3)2"],["SrCl2",2,"SrCl2 + 2AgNO3 -> 2AgCl + Sr(NO3)2"],["ZnCl2",2,"ZnCl2 + 2AgNO3 -> 2AgCl + Zn(NO3)2"],["AlCl3",3,"AlCl3 + 3AgNO3 -> 3AgCl + Al(NO3)3"]],
    inert:[["NaNO3","Na"],["KNO3","K"],["Ca(NO3)2","Ca"],["Mg(NO3)2","Mg"]]},
  Br:{reagent:"AgNO3", ppt:"AgBr", salts:[["NaBr",1,"NaBr + AgNO3 -> AgBr + NaNO3"],["KBr",1,"KBr + AgNO3 -> AgBr + KNO3"],["LiBr",1,"LiBr + AgNO3 -> AgBr + LiNO3"],["MgBr2",2,"MgBr2 + 2AgNO3 -> 2AgBr + Mg(NO3)2"],["CaBr2",2,"CaBr2 + 2AgNO3 -> 2AgBr + Ca(NO3)2"]],
    inert:[["NaNO3","Na"],["KNO3","K"]]},
  SO4:{reagent:"BaCl2", ppt:"BaSO4", salts:[["Na2SO4",1,"Na2SO4 + BaCl2 -> BaSO4 + 2NaCl"],["K2SO4",1,"K2SO4 + BaCl2 -> BaSO4 + 2KCl"],["MgSO4",1,"MgSO4 + BaCl2 -> BaSO4 + MgCl2"],["(NH4)2SO4",1,"(NH4)2SO4 + BaCl2 -> BaSO4 + 2NH4Cl"],
    ["Li2SO4",1,"Li2SO4 + BaCl2 -> BaSO4 + 2LiCl"],["ZnSO4",1,"ZnSO4 + BaCl2 -> BaSO4 + ZnCl2"],["Al2(SO4)3",3,"Al2(SO4)3 + 3BaCl2 -> 3BaSO4 + 2AlCl3"]],
    inert:[["NaCl","Na"],["KCl","K"],["MgCl2","Mg"],["KNO3","K"]]}
};
/* pairs used in the notes, the assignments or the sample final are left out */
const USED=new Set(["KCl|MgCl2","MgCl2|KCl","Na2SO4|Al2(SO4)3","Al2(SO4)3|Na2SO4"]);
/* the inert salt shares its cation with the reacting salt so the pairing looks natural */
const cationOf=f=>f.replace(/^\(NH4\)2/,"NH4").replace(/^(NH4|[A-Z][a-z]?).*/,"$1");
function pickPair(R,fam){ const F=FAM[fam]; for(;;){ const a=R.pick(F.salts), b=R.pick(F.salts); if(a===b||USED.has(a[0]+"|"+b[0])) continue;
  const pa=a[1]/mm(a[0]), pb=b[1]/mm(b[0]); if(Math.abs(pa-pb)/Math.max(pa,pb)<0.15) continue; return [a,b]; } }

/* metals with HCl(aq): [metal, mol H2 per mol metal, reaction] */
const MET={Mg:["Mg",1,"Mg + 2HCl -> MgCl2 + H2"],Al:["Al",1.5,"2Al + 6HCl -> 2AlCl3 + 3H2"],Zn:["Zn",1,"Zn + 2HCl -> ZnCl2 + H2"],Fe:["Fe",1,"Fe + 2HCl -> FeCl2 + H2"]};
const ALLOYS=[["Mg","Al"],["Zn","Al"],["Mg","Zn"],["Fe","Al"],["Mg","Fe"]];
const MH2=()=>mm("H2");
const ratioTeX=k=>k===1.5?"\\tfrac32":String(k);

M.chapter({
  id:"M1C6", module:"m1", n:6, num:"1.6", date:"2026-09-21", added:"2026-12-08", quiz:"PC2",
  title:"Consecutive and simultaneous reactions, mixtures", pages:"23-26", sections:["1.3"],
  summary:"Consecutive reactions happen one after another, so you can add them into one overall equation once every intermediate cancels. Simultaneous reactions are independent and run side by side; you never add them, but you can use them to find what a mixture is made of.",
  flags:[
    {ref:"p. 23", text:"In the lidocaine synthesis, step 2 and the overall equation write the third reactant as $\\ce{C4H22N}$. That formula does not balance step 2 (22 + 12 = 34 H on the left, 23 on the right). The reactant is diethylamine, $\\ce{C4H11N}$ (not from the notes). With $\\ce{C4H11N}$ in place of $\\ce{C4H22N}$, step 2 and the overall equation both balance."}
  ],
  formulas:[
    {id:"M1C6.f.consecutive", name:"Adding consecutive reactions", kind:"rule", ref:"p. 23", tex:"\\text{overall} = \\text{sum of the steps, each multiplied so every intermediate cancels}", note:"An intermediate is made in one step and used up in a later step. It never appears in the overall equation. Finish by using the smallest whole numbers.",
      blank:{tex:"\\text{An }\\boxed{\\,?\\,}\\text{ never appears in the overall equation}", accept:["intermediate","intermediates"]}},
    {id:"M1C6.f.simultaneous", name:"Simultaneous reactions", kind:"rule", ref:"pp. 23-24", tex:"\\text{independent reactions at the same time: never add them}", note:"Each component of a mixture reacts on its own. If they make the same product, the amount of that product is the sum from each reaction.",
      blank:{tex:"\\text{Simultaneous reactions are used to analyse }\\boxed{\\,?\\,}", accept:["mixtures","mixture","chemical mixtures","the composition of mixtures"]}},
    {id:"M1C6.f.total", name:"Total product from a two-part mixture", ref:"p. 25", tex:"n_{\\text{product}} = a\\,\\frac{x}{M_A} + b\\,\\frac{m_{\\text{sample}} - x}{M_B}", note:"$x$ = mass of A, so the mass of B is $m_{\\text{sample}} - x$. $a$ and $b$ are the moles of product per mole of A and of B, from each balanced equation. Solve for $x$.",
      blank:{tex:"n_{\\text{product}} = a\\,\\frac{x}{M_A} + b\\,\\frac{\\boxed{\\,?\\,}}{M_B}", accept:["m-x","msample-x","m - x","m_sample - x","(m-x)","mass-x"]}},
    {id:"M1C6.f.mass-percent", name:"Mass percent of a component", ref:"p. 25", tex:"\\%\\ \\text{A} = \\frac{m_A}{m_{\\text{sample}}}\\times100", note:"Divide by the mass of the whole sample, not by the mass of the precipitate.",
      blank:{tex:"\\%\\ \\text{A} = \\frac{m_A}{\\boxed{\\,?\\,}}\\times100", accept:["m_sample","msample","mass of sample","sample mass","m sample","mass of the sample"]}}
  ],
  glossary:[
    {id:"M1C6.t.consecutive", term:"Consecutive reactions", def:"Reactions that happen one after another, where a product of one step is a reactant in a later step.", ref:"p. 23"},
    {id:"M1C6.t.simultaneous", term:"Simultaneous reactions", def:"Independent reactions that happen at the same time, such as each part of a mixture reacting with the same reagent.", ref:"p. 23"},
    {id:"M1C6.t.intermediate", term:"Intermediate", def:"A species made in one step and used up in a later step. It cancels out and never appears in the overall equation.", ref:"p. 23"},
    {id:"M1C6.t.overall", term:"Overall reaction", def:"The single equation you get by adding the steps of a consecutive process after the intermediates cancel.", ref:"p. 23"},
    {id:"M1C6.t.quantitative", term:"Quantitative analysis of a mixture", def:"Finding how much of each component a mixture contains, here by measuring the mass of a product such as a precipitate or a gas.", ref:"p. 24"}
  ],
  figures:{
    adder:{title:"Add the steps and cancel the intermediate", cap:"Pick a two-step process and change the number in front of each step. The overall equation is the sum. It is only correct when the intermediate cancels completely. Real industrial routes, not from the notes.", ref:"p. 23",
      build(host,{PLOT,M}){
        const PR=[CONSEC[3],CONSEC[1],CONSEC[0],CONSEC[11]];
        let pi=0, mult=[1,1];
        const ctl=PLOT.controls(host);
        PLOT.seg(ctl,{label:"Process",items:PR.map((p,i)=>[i,p.name]),value:0,onchange:v=>{ pi=v; mult=PR[pi].steps.map(()=>1); draw(); }});
        const box=document.createElement("div"); box.style.cssText="display:grid;gap:8px;margin:10px 0"; host.append(box);
        const out=PLOT.readout(host);
        const btn=(t,f,label)=>{ const b=document.createElement("button"); b.type="button"; b.className="btn sm ghost"; b.textContent=t; b.setAttribute("aria-label",label); b.onclick=f; return b; };
        function draw(){ const P=PR[pi]; box.innerHTML="";
          P.steps.forEach((st,k)=>{ const row=document.createElement("div"); row.style.cssText="display:flex;flex-wrap:wrap;align-items:center;gap:6px";
            const lab=document.createElement("span"); lab.textContent=`Step ${k+1} ×`; row.append(lab);
            row.append(btn("−",()=>{ if(mult[k]>1){ mult[k]--; draw(); } },`smaller multiplier for step ${k+1}`));
            const c=document.createElement("b"); c.textContent=mult[k]; c.style.minWidth="1.4em"; c.style.textAlign="center"; row.append(c);
            row.append(btn("+",()=>{ if(mult[k]<6){ mult[k]++; draw(); } },`larger multiplier for step ${k+1}`));
            const eq=document.createElement("span"); eq.innerHTML=M.tex(multTeX(st,mult[k])); row.append(eq); box.append(row); });
          const S=combine(P.steps,mult); const left=P.inter.filter(s=>S.net[s]!==0);
          if(left.length){ const s=left[0]; out.innerHTML=M.rich(`Sum so far: $$${S.tex}$$<b>Not yet.</b> The intermediate $\\ce{${s}}$ is left over on the ${S.net[s]>0?"product":"reactant"} side. Change a multiplier until it is made and used in equal amounts.`); }
          else out.innerHTML=M.rich(`<b>Every intermediate cancels.</b> Overall: $${S.tex}$${S.g>1?` (all coefficients were divided by ${S.g} to get the smallest whole numbers)`:""}.${(P.regen||[]).length?` $\\ce{${P.regen[0]}}$ is used in one step and made again in the next, so it cancels too.`:""}`); }
        draw();
      }},
    mix:{title:"Reading a mixture's composition from the precipitate", cap:"Mass of precipitate from 1.000 g of a two-salt mixture treated with excess reagent. Pure A is at the right end, pure B at the left. Every composition in between gives a mass on the straight line, so one measured mass gives one composition. The vertical axis is zoomed in and does not start at zero. Data-sheet molar masses.", ref:"pp. 25-26",
      build(host,{PLOT,M}){
        const PAIRS=[["NaCl",1,"CaCl2",2,"AgCl"],["KBr",1,"MgBr2",2,"AgBr"],["K2SO4",1,"Al2(SO4)3",3,"BaSO4"],["NaCl",1,"KNO3",0,"AgCl"]];
        let pi=0, pc=40;
        const ctl=PLOT.controls(host);
        PLOT.seg(ctl,{label:"Mixture",items:PAIRS.map((p,i)=>[i,`${p[0]} + ${p[2]}`]),value:0,onchange:v=>{ pi=v; make(); }});
        PLOT.slider(ctl,{label:"Mass percent of the first salt (A)",min:0,max:100,step:1,value:pc,fmt:v=>`${v}%`,oninput:v=>{ pc=v; draw(); }});
        const gh=document.createElement("div"); host.append(gh); const out=PLOT.readout(host);
        let G, dot, hl, f;
        function make(){ gh.innerHTML=""; const [A,kA,B,kB,P]=PAIRS[pi]; const mA=CH.mm(A), mB=CH.mm(B), mP=CH.mm(P);
          f=x=>(kA*(x/100)/mA+kB*(1-x/100)/mB)*mP; const hi=Math.max(f(0),f(100)), lo=Math.min(f(0),f(100)); const y0=kB===0?0:Math.max(0,lo-(hi-lo)*0.6), y1=hi+(hi-y0)*0.12;
          G=PLOT.graph(gh,{x:[0,100],y:[y0,y1],w:560,h:300,xlabel:`% ${A} by mass`,ylabel:`g ${P}`,label:"Mass of precipitate against composition",xstep:10});
          G.fn(f,{cls:"cv c"}); hl=G.hline(f(pc)); dot=G.dot(pc,f(pc),{filled:true}); draw(); }
        function draw(){ const [A,kA,B,kB,P]=PAIRS[pi]; const y=f(pc); dot.set(pc,y); hl.set(0,y,100,y);
          out.innerHTML=M.rich(`1.000 g that is ${pc}% $\\ce{${A}}$ and ${100-pc}% $\\ce{${ceD(B)}}$ gives ${y.toFixed(3)} g $\\ce{${P}}$.${kB===0?` $\\ce{${B}}$ gives no precipitate, so the line runs from 0 g at pure $\\ce{${B}}$.`:` Pure $\\ce{${A}}$ gives ${f(100).toFixed(3)} g; pure $\\ce{${ceD(B)}}$ gives ${f(0).toFixed(3)} g.`} Read it backwards: a measured mass picks out one point on the line.`); }
        make();
      }}
  },
  gens:[
    {id:"M1C6.g.intermediate", title:"Intermediates and multipliers", skill:"Find what must cancel, and how", ref:"p. 23",
      gen(R,d){
        if(d===1){ const P=R.pick(CONSEC); const it=R.pick(P.inter); const all=[]; P.steps.forEach(([L,Rr])=>[...L,...Rr].forEach(s=>{ if(!all.includes(s)) all.push(s); }));
          const others=R.shuffle(all.filter(s=>!P.inter.includes(s)&&!(P.regen||[]).includes(s))).slice(0,4);
          const role=s=>{ const inL=P.steps.some(([L])=>L.includes(s)), inR=P.steps.some(([,Rr])=>Rr.includes(s)); return inL&&inR?"made and used":inL?"a starting material: it is used but never made":"a final product: it is made but never used up"; };
          const opts=R.shuffle([it,...others]);
          return {prompt:`${P.name} takes place in consecutive steps:${stepsBlock(P)}Which species is an intermediate?`,
            answer:{type:"mc",options:opts.map(s=>`$\\ce{${s}}$`),correct:opts.indexOf(it)},
            hint:"An intermediate is made in one step and used up in a later step.",
            steps:[`$\\ce{${it}}$ is made in step ${P.steps.findIndex(([,Rr])=>Rr.includes(it))+1} and used up in step ${P.steps.findIndex(([L],k)=>L.includes(it)&&k>P.steps.findIndex(([,Rr])=>Rr.includes(it)))+1}, so it is an intermediate.`,...others.map(s=>`$\\ce{${s}}$ is ${role(s)}.`)],
            answerTeX:`$\\ce{${it}}$`}; }
        if(d===2){ const pool=CONSEC.filter(P=>P.mult.some(x=>x>1)); const P=R.pick(pool); const ks=P.mult.map((x,k)=>k).filter(k=>P.mult[k]>1); const k=R.pick(ks);
          const fixed=P.mult.map((x,j)=>j===k?null:`step ${j+1} is ${x===1?"used as written":`multiplied by ${x}`}`).filter(Boolean);
          const S=combine(P.steps,P.mult);
          return {prompt:`${P.name} takes place in consecutive steps:${stepsBlock(P)}To add the steps into one overall equation, ${fixed.join(" and ")}. By what whole number must step ${k+1} be multiplied so that every intermediate cancels?`,
            answer:{type:"int",value:P.mult[k]},
            hint:"Count how many of each intermediate one step makes and how many the next step uses. They must match.",
            steps:[`Intermediate${P.inter.length>1?"s":""}: ${P.inter.map(s=>`$\\ce{${s}}$`).join(", ")}.`,`Step ${k+1} must be multiplied by ${P.mult[k]}: $$${multTeX(P.steps[k],P.mult[k])}$$`,`Then every intermediate is made and used in equal amounts. Overall: $$${S.tex}$$`],
            answerTeX:String(P.mult[k])}; }
        const P=R.pick(CONSEC.filter(P=>P.mult.some(x=>x>1)||P.steps.length>2||combine(P.steps,P.mult).g>1)); const S=combine(P.steps,P.mult);
        const sp=[...S.re.map((s,i)=>[s,S.cr[i]]),...S.pr.map((s,i)=>[s,S.cp[i]])]; const big=sp.filter(x=>x[1]>1); const [s,c]=R.pick(big.length?big:sp);
        return {prompt:`${P.name} takes place in consecutive steps:${stepsBlock(P)}Add the steps into one overall equation with the smallest whole-number coefficients. What is the coefficient of $\\ce{${s}}$ in it?`,
          answer:{type:"int",value:c},
          hint:"Multiply steps so every intermediate cancels, add, cross out anything on both sides, then divide by any common factor.",
          steps:[...P.steps.map((st,j)=>`Step ${j+1} × ${P.mult[j]}: $$${multTeX(st,P.mult[j])}$$`),`Cancel ${[...P.inter,...(P.regen||[])].map(x=>`$\\ce{${x}}$`).join(", ")}${S.gone.filter(x=>!P.inter.includes(x)&&!(P.regen||[]).includes(x)).length?` and anything else on both sides`:""}.${S.g>1?` Every coefficient divides by ${S.g}.`:""}`,`Overall: $$${S.tex}$$`,`Coefficient of $\\ce{${s}}$: ${c}.`],
          answerTeX:String(c)};
      }},
    {id:"M1C6.g.overall", title:"Write the overall equation", skill:"Multiply, add, cancel, simplify", ref:"p. 23",
      gen(R,d){
        const pool=d===1?CONSEC.filter(P=>P.mult.every(x=>x===1)&&combine(P.steps,P.mult).g===1):d===2?CONSEC.filter(P=>P.steps.length===2&&P.mult.some(x=>x>1)):CONSEC.filter(P=>P.steps.length>2||combine(P.steps,P.mult).g>1||P.regen||P.mult.every(x=>x>1));
        const P=R.pick(pool); const S=combine(P.steps,P.mult);
        return {prompt:`${P.name} takes place in consecutive steps:${stepsBlock(P)}Write the overall equation with the smallest whole-number coefficients. (Type the arrow as ->; states are optional.)`,
          answer:{type:"equation",answer:S.text},
          hint:"Find the intermediate. Multiply steps so it is made and used in equal amounts. Add, cancel species that appear on both sides, then check for a common factor.",
          steps:[`Intermediate${P.inter.length>1?"s":""}: ${P.inter.map(s=>`$\\ce{${s}}$`).join(", ")}${(P.regen||[]).length?`. $\\ce{${P.regen[0]}}$ is used and then made again, so it cancels as well`:""}.`,...P.steps.map((st,j)=>`Step ${j+1}${P.mult[j]>1?` × ${P.mult[j]}`:""}: $$${multTeX(st,P.mult[j])}$$`),`Add and cancel what appears on both sides${S.g>1?`, then divide every coefficient by ${S.g}`:""}.`,`Overall: $$${S.tex}$$`],
          answerTeX:`$$${S.tex}$$`};
      }},
    {id:"M1C6.g.mixture", title:"Composition of a mixture from a precipitate", skill:"Two simultaneous reactions, one measured product", ref:"pp. 25-26",
      gen(R,d){
        const fam=R.pick(["Cl","Cl","Br","SO4"]); const F=FAM[fam], P=F.ppt, MP=mm(P);
        const one=d===3&&R.int(0,1)===1;
        let A,B,kA,kB,eqA,eqB;
        if(one){ const inert=R.pick(F.inert); const cands=F.salts.filter(s=>cationOf(s[0])===inert[1]); const a=cands.length?R.pick(cands):R.pick(F.salts); [A,kA,eqA]=a; B=inert[0]; kB=0; }
        else { const [a,b]=pickPair(R,fam); [A,kA,eqA]=a; [B,kB,eqB]=b; }
        const MA=mm(A), MB=mm(B);
        let ms,pc,mP,n,x; for(;;){ ms=R.sig(1.00,3.50,3); pc=d===1?R.int(15,85):R.real(0.12,0.88,3)*100; const raw=(kA*pc/100*ms/MA+kB*(1-pc/100)*ms/MB)*MP; mP=+M.toSig(raw,3); n=mP/MP; x=(n-kB*ms/MB)/(kA/MA-kB/MB); if(x/ms>0.05&&x/ms<0.95) break; }
        const re=`$$\\ce{${ceD(eqA)}}$$${kB?`$$\\ce{${ceD(eqB)}}$$`:""}`;
        const target=d===3&&!one&&R.int(0,1)?"B":"A"; const T=target==="A"?A:B; const ans=target==="A"?100*x/ms:100*(ms-x)/ms;
        if(d===1){ const pA=Math.round(pc); const y=(kA*pA/100*ms/MA+kB*(1-pA/100)*ms/MB)*MP;
          return {prompt:`A ${M.toSig(ms,3)} g sample of a mixture that is ${pA}% $\\ce{${ceD(A)}}$ and ${100-pA}% $\\ce{${ceD(B)}}$ by mass is dissolved in water and treated with excess $\\ce{${F.reagent}}$(aq). What mass of $\\ce{${P}}$ precipitates?`,
            answer:{type:"num",value:y,unit:"g",sf:3},
            hint:"Find the grams of each salt, then the moles of precipitate each one gives. Add them.",
            steps:[`The two simultaneous reactions: $\\ce{${ceD(eqA)}}$ and $\\ce{${ceD(eqB)}}$`,`$m_{\\ce{${ceD(A)}}} = ${pA/100}\\times${M.toSig(ms,3)} = ${q(pA/100*ms,4,"g")}$; $m_{\\ce{${ceD(B)}}} = ${q((1-pA/100)*ms,4,"g")}$`,
              `$n_{\\ce{${P}}} = ${kA}\\times\\dfrac{${M.numTeX(pA/100*ms,4)}}{${M.num(MA,2)}} + ${kB}\\times\\dfrac{${M.numTeX((1-pA/100)*ms,4)}}{${M.num(MB,2)}} = ${q(y/MP,4,"mol")}$`,`$m = ${t4(y/MP)}\\times${M.num(MP,2)} = ${q(y,3,"g")}$`],
            answerTeX:`$${q(y,3,"g")}$`, verify:{value:ms*(kA*pA/100/MA+kB*(100-pA)/100/MB)*MP}}; }
        const steps=one?[`Only $\\ce{${ceD(A)}}$ gives a precipitate: $\\ce{${ceD(eqA)}}$. $\\ce{${ceD(B)}}$ stays dissolved (all its new ion pairings are soluble).`,`$n_{\\ce{${P}}} = \\dfrac{${M.toSig(mP,3)}}{${M.num(MP,2)}} = ${q(n,4,"mol")}$`,`$m_{\\ce{${ceD(A)}}} = ${t4(n)}\\times\\dfrac{1}{${kA}}\\times${M.num(MA,2)} = ${q(x,4,"g")}$`]
          :[`Two simultaneous reactions both make $\\ce{${P}}$: $\\ce{${ceD(eqA)}}$ and $\\ce{${ceD(eqB)}}$`,`Let $x$ = mass of $\\ce{${ceD(A)}}$; then mass of $\\ce{${ceD(B)}}$ $= ${M.toSig(ms,3)} - x$.`,`$n_{\\ce{${P}}} = \\dfrac{${M.toSig(mP,3)}}{${M.num(MP,2)}} = ${q(n,4,"mol")}$`,
            `Total product: $${kA===1?"":kA}\\dfrac{x}{${M.num(MA,2)}} + ${kB===1?"":kB}\\dfrac{${M.toSig(ms,3)} - x}{${M.num(MB,2)}} = ${t4(n)}$`,`Solve: $x = \\dfrac{${t4(n)} - ${M.numTeX(kB*ms/MB,4)}}{${M.numTeX(kA/MA,4)} - ${M.numTeX(kB/MB,4)}} = ${q(x,4,"g")}$`];
        if(target==="B") steps.push(`Mass of $\\ce{${ceD(B)}}$ $= ${M.toSig(ms,3)} - ${M.numTeX(x,4)} = ${q(ms-x,4,"g")}$`);
        steps.push(`$\\%\\ \\ce{${ceD(T)}} = \\dfrac{${M.numTeX(target==="A"?x:ms-x,4)}}{${M.toSig(ms,3)}}\\times100 = ${M.toSig(ans,3)}\\%$`);
        const vx=kB?ms-(n-kA*ms/MA)/(kB/MB-kA/MA):n/kA*MA;
        return {prompt:`A ${M.toSig(ms,3)} g sample of a mixture of $\\ce{${ceD(A)}}$ and $\\ce{${ceD(B)}}$ is dissolved in water and treated with excess $\\ce{${F.reagent}}$(aq). The dried $\\ce{${P}}$ precipitate has a mass of ${M.toSig(mP,3)} g. What is the percentage by mass of $\\ce{${ceD(T)}}$ in the mixture?`,
          answer:{type:"num",value:ans,unit:"%",sf:3},
          hint:one?"Does every salt in the mixture give a precipitate? Check which ions pair up into an insoluble solid.":"Let $x$ be the mass of one salt. Write the total moles of precipitate as the sum from the two reactions, and solve for $x$.",
          steps, answerTeX:`$${M.toSig(ans,3)}\\%$`, verify:{value:target==="A"?100*vx/ms:100*(ms-vx)/ms}};
      }},
    {id:"M1C6.g.alloy", title:"Composition of an alloy from the hydrogen it gives", skill:"Simultaneous reactions with a common gas product", ref:"p. 24",
      gen(R,d){
        const cu=d===3&&R.int(0,1)===1; let a,b; if(cu){ a=R.pick(["Mg","Al","Zn","Fe"]); b="Cu"; } else [a,b]=R.pick(ALLOYS);
        const [,ka,eqa]=MET[a]; const kb=cu?0:MET[b][1], eqb=cu?null:MET[b][2]; const Ma=mm(a), Mb=mm(b), MH=MH2();
        let ms,pc,mH,n,x; for(;;){ ms=R.sig(0.500,2.50,3); pc=d===1?R.int(10,90):R.real(0.12,0.88,3)*100; const raw=(ka*pc/100*ms/Ma+kb*(1-pc/100)*ms/Mb)*MH; mH=+M.toSig(raw,3); n=mH/MH; x=(n-kb*ms/Mb)/(ka/Ma-kb/Mb); if(x/ms>0.05&&x/ms<0.95) break; }
        const name={Mg:"magnesium",Al:"aluminum",Zn:"zinc",Fe:"iron",Cu:"copper"};
        if(d===1){ const p=Math.round(pc); const y=(ka*p/100*ms/Ma+kb*(1-p/100)*ms/Mb)*MH;
          return {prompt:`A ${M.toSig(ms,3)} g sample of an alloy that is ${p}% ${name[a]} and ${100-p}% ${name[b]} by mass reacts completely with excess HCl(aq). What mass of $\\ce{H2}$ is produced?`,
            answer:{type:"num",value:y,unit:"g",sf:3},
            hint:"Both metals react with the acid at the same time and both make hydrogen. Work out the hydrogen from each and add.",
            steps:[`$\\ce{${eqa}}$ and $\\ce{${eqb}}$`,`From ${a}: $\\dfrac{${M.numTeX(p/100*ms,4)}}{${M.num(Ma,2)}}\\times${ratioTeX(ka)} = ${q(ka*p/100*ms/Ma,4,"mol")}$ $\\ce{H2}$`,`From ${b}: $\\dfrac{${M.numTeX((1-p/100)*ms,4)}}{${M.num(Mb,2)}}\\times${ratioTeX(kb)} = ${q(kb*(1-p/100)*ms/Mb,4,"mol")}$ $\\ce{H2}$`,`$m_{\\ce{H2}} = ${t4(y/MH)}\\times${M.num(MH,3)} = ${q(y,3,"g")}$`],
            answerTeX:`$${q(y,3,"g")}$`, verify:{value:2*1.008*ms*(ka*p/100/Ma+kb*(100-p)/100/Mb)}}; }
        const ask=cu?R.pick([a,b]):(d===3?b:a); const ans=ask===a?100*x/ms:100*(ms-x)/ms;
        const steps=cu?[`Only ${name[a]} reacts: $\\ce{${eqa}}$. Copper does not react with HCl(aq) (given).`,`$n_{\\ce{H2}} = \\dfrac{${M.toSig(mH,3)}}{${M.num(MH,3)}} = ${q(n,4,"mol")}$`,`$m_{\\ce{${a}}} = ${t4(n)}\\times\\dfrac{1}{${ratioTeX(ka)}}\\times${M.num(Ma,2)} = ${q(x,4,"g")}$`]
          :[`Two simultaneous reactions both make $\\ce{H2}$: $\\ce{${eqa}}$ and $\\ce{${eqb}}$`,`Let $x$ = mass of ${a}; mass of ${b} $= ${M.toSig(ms,3)} - x$.`,`$n_{\\ce{H2}} = \\dfrac{${M.toSig(mH,3)}}{${M.num(MH,3)}} = ${q(n,4,"mol")}$`,`$${ratioTeX(ka)}\\,\\dfrac{x}{${M.num(Ma,2)}} + ${ratioTeX(kb)}\\,\\dfrac{${M.toSig(ms,3)} - x}{${M.num(Mb,2)}} = ${t4(n)}$`,`$x = ${q(x,4,"g")}$ of ${a}`];
        if(ask!==a) steps.push(`Mass of ${b} $= ${M.toSig(ms,3)} - ${M.numTeX(x,4)} = ${q(ms-x,4,"g")}$`);
        steps.push(`$\\%\\ \\ce{${ask}} = \\dfrac{${M.numTeX(ask===a?x:ms-x,4)}}{${M.toSig(ms,3)}}\\times100 = ${M.toSig(ans,3)}\\%$`);
        const vx=kb?ms-(n-ka*ms/Ma)/(kb/Mb-ka/Ma):n/ka*Ma;
        return {prompt:`A ${M.toSig(ms,3)} g sample of ${/^[aeiou]/.test(name[a])?"an":"a"} ${name[a]}-${name[b]} alloy is dissolved in excess HCl(aq)${cu?". Copper does not react with HCl(aq)":""}. ${M.toSig(mH,3)} g of $\\ce{H2}$ is collected. What is the percentage by mass of ${name[ask]} in the alloy?`,
          answer:{type:"num",value:ans,unit:"%",sf:3},
          hint:cu?"Only one metal makes hydrogen, so all of the $\\ce{H2}$ comes from it.":"Let $x$ = mass of one metal. The total moles of $\\ce{H2}$ is the sum from the two reactions. Watch the 3 : 2 ratio for aluminum.",
          steps, answerTeX:`$${M.toSig(ans,3)}\\%$`, verify:{value:ask===a?100*vx/ms:100*(ms-vx)/ms}};
      }}
  ],
  exam:[
    {id:"M1C6.q1", ref:"p. 23", q:"Which statement describes simultaneous reactions?", opts:[
      ["They are independent reactions that happen at the same time, as when each part of a mixture reacts with the same reagent.",true,"Definition on p. 23; they are used to analyse mixtures."],
      ["A product of one reaction is a reactant in the next.",false,"That describes consecutive reactions."],
      ["They must be added together to give one overall equation.",false,"Only consecutive reactions are added. Simultaneous reactions stay separate."],
      ["They always contain an intermediate.",false,"Intermediates belong to consecutive reactions."],
      ["They are steps that must be done one after the other in a set order.",false,"That is a consecutive process."]]},
    {id:"M1C6.q2", ref:"p. 23", q:"Sulfur trioxide is made in two consecutive steps: $\\ce{S + O2 -> SO2}$, then $\\ce{2SO2 + O2 -> 2SO3}$. What is the overall equation?", opts:[
      ["$\\ce{2S + 3O2 -> 2SO3}$",true,"Double step 1 so the 2 $\\ce{SO2}$ it makes are all used in step 2. Add and cancel $\\ce{SO2}$."],
      ["$\\ce{S + 2O2 + SO2 -> 2SO3}$",false,"The steps were added without doubling step 1, so the intermediate $\\ce{SO2}$ is left in the equation."],
      ["$\\ce{2S + 3O2 + 2SO2 -> 2SO2 + 2SO3}$",false,"$\\ce{SO2}$ is on both sides; cancel it."],
      ["$\\ce{S + O2 -> SO3}$",false,"Not balanced: 2 O atoms on the left, 3 on the right."],
      ["$\\ce{2S + 2O2 -> 2SO3}$",false,"Not balanced: 4 O atoms on the left, 6 on the right."]]},
    {id:"M1C6.q3", ref:"p. 23", q:"Which statement about an intermediate in a consecutive process is correct?", opts:[
      ["It is made in one step and used up in a later step, so it never appears in the overall equation.",true,"p. 23. You may have to multiply a step so that all of it is used."],
      ["It is the final product of the process.",false,"The final product is made and kept; an intermediate is used up."],
      ["It is a reactant that is never made in any step.",false,"That is a starting material."],
      ["It appears on the reactant side of the overall equation.",false,"An intermediate cancels out completely."],
      ["It only matters in simultaneous reactions.",false,"Intermediates belong to consecutive reactions."]]},
    {id:"M1C6.q4", ref:"p. 25", q:"A 1.75 g sample of a mixture of NaCl and $\\ce{CaCl2}$ is treated with excess $\\ce{AgNO3}$(aq), and 4.43 g of AgCl forms. What is the percentage by mass of NaCl in the mixture?", opts:[
      ["39.8%",true,"$\\frac{x}{58.44} + \\frac{2(1.75 - x)}{110.98} = \\frac{4.43}{143.35} = 0.03090$ mol. $x = 0.697$ g, and $0.697/1.75 = 39.8\\%$."],
      ["60.2%",false,"That is the percentage of $\\ce{CaCl2}$."],
      ["62.6%",false,"That is the mass percent of chlorine in the sample (1.096 g Cl), not of NaCl."],
      ["Over 100%, so the data must be wrong",false,"You get over 100% only if each $\\ce{CaCl2}$ is counted as giving one AgCl. It gives two."],
      ["It can't be found without the mass of $\\ce{AgNO3}$ added",false,"$\\ce{AgNO3}$ is in excess, so every chloride ion precipitates. Its amount doesn't matter."]]},
    {id:"M1C6.q5", ref:"p. 26", q:"A 2.10 g mixture of $\\ce{K2SO4}$ and $\\ce{MgSO4}$ is dissolved and treated with excess $\\ce{BaCl2}$(aq). The dried $\\ce{BaSO4}$ weighs 3.19 g. What is the percentage by mass of $\\ce{MgSO4}$?", opts:[
      ["30.0%",true,"Each salt gives 1 $\\ce{BaSO4}$. $\\frac{y}{120.38} + \\frac{2.10 - y}{174.27} = \\frac{3.19}{233.37}$ gives $y = 0.630$ g, 30.0%."],
      ["70.0%",false,"That is the percentage of $\\ce{K2SO4}$."],
      ["62.5%",false,"That is the mass percent of sulfate ion in the sample."],
      ["157%",false,"That counts 2 $\\ce{BaSO4}$ per $\\ce{K2SO4}$. One sulfate gives one $\\ce{BaSO4}$; a percentage over 100 should warn you."],
      ["It can't be found, because both salts make the same precipitate",false,"The two salts give different moles of $\\ce{BaSO4}$ per gram, so one total mass fixes the composition."]]},
    {id:"M1C6.q6", ref:"p. 24", q:"A 1.200 g zinc-aluminum alloy reacts completely with excess HCl(aq) and gives 0.0614 g of $\\ce{H2}$. What is the percentage by mass of aluminum? ($\\ce{Zn + 2HCl -> ZnCl2 + H2}$; $\\ce{2Al + 6HCl -> 2AlCl3 + 3H2}$)", opts:[
      ["25.0%",true,"$\\frac{1.5x}{26.98} + \\frac{1.200 - x}{65.38} = \\frac{0.0614}{2.016}$ gives $x = 0.300$ g Al."],
      ["75.0%",false,"That is the percentage of zinc."],
      ["46.3%",false,"That assumes 1 mol $\\ce{H2}$ per mol Al. The equation gives 3 $\\ce{H2}$ per 2 Al."],
      ["10.5%",false,"That assumes 3 mol $\\ce{H2}$ per mol Al. It is 3 per 2 Al."],
      ["88.0%",false,"That divides by the molar mass of H (1.008), not $\\ce{H2}$ (2.016)."]]},
    {id:"M1C6.q7", ref:"pp. 25-26", q:"A 2.00 g sample of NaCl mixed with $\\ce{Na{}NO3}$ is dissolved and treated with excess $\\ce{AgNO3}$(aq). 2.15 g of AgCl forms. What is the percentage by mass of NaCl?", opts:[
      ["43.8%",true,"Only NaCl gives a precipitate. $2.15/143.35 = 0.01500$ mol AgCl = mol NaCl; $0.01500\\times58.44 = 0.877$ g; 43.8%."],
      ["56.2%",false,"That is the percentage of $\\ce{Na{}NO3}$."],
      ["26.6%",false,"That is the mass percent of chlorine only."],
      ["108%",false,"That is the mass of AgCl divided by the sample mass."],
      ["It can't be found, because there are two unknown masses",false,"$\\ce{Na{}NO3}$ gives no precipitate, so all of the AgCl comes from NaCl: one unknown."]]},
    {id:"M1C6.q8", ref:"pp. 23-25", multi:true, q:"Which statements are true? Select all that apply.", opts:[
      ["Consecutive reactions can be added to give an overall reaction.",true,"p. 23, after multiplying so the intermediates cancel."],
      ["In a mixture analysis, the reagent that makes the precipitate is added in excess.",true,"So every ion of the analysed kind precipitates (Examples 1-19 and 1-20)."],
      ["Simultaneous reactions are added together before you do any calculation.",false,"They are independent. You add the moles of the common product, not the equations."],
      ["An intermediate appears on the product side of the overall equation.",false,"It never appears in the overall equation."],
      ["When two salts in a mixture make the same precipitate, each one's share follows its own balanced equation.",true,"For example, 1 $\\ce{CaCl2}$ gives 2 AgCl but 1 NaCl gives 1 AgCl."]]}
  ],
  steps:[
    {type:"read", title:"Some reactions follow each other and some run side by side", ref:"p. 23", body:"<p>Think of a kitchen. Making toast and then buttering it is a chain: the toast from step 1 is what step 2 uses. Boiling an egg and making toast at the same time are two separate jobs that just happen together.</p><ul><li><b>Consecutive reactions</b> happen in sequence. A product of one step is a reactant in a later step.</li><li><b>Simultaneous reactions</b> are independent and happen at the same time. They are used to analyse mixtures.</li></ul><p>Before you add equations together, decide which kind you have. Only consecutive reactions can be added into one overall equation.</p>"},
    {type:"read", title:"Add consecutive steps so every intermediate cancels", ref:"p. 23", body:"<p>An <b>intermediate</b> is made in one step and used up in a later one. Since it is all used up, it never appears in the overall equation.</p><ol><li>Find each intermediate.</li><li>Multiply each step by a whole number so that the amount of intermediate made equals the amount used.</li><li>Add the steps and cross out every species that appears on both sides, in equal amounts.</li><li>If every coefficient shares a factor, divide it out.</li></ol><p>The notes' example is the synthesis of lidocaine, a dental anesthetic. Step 1 makes $\\ce{C10H12ClNO}$, step 2 uses it, and the two steps add to one overall equation with 2 HCl. (Step 2 in the notes has a typo in one formula; see the flag on this chapter.)</p>"},
    {type:"explore", title:"Find the multiplier that clears the intermediate", fig:"adder", ref:"p. 23", body:"<p>Start with the blast furnace. Step 1 makes 2 CO, but step 2 needs 3 CO. Try multipliers until the CO made equals the CO used: you need 6 of each.</p>"},
    {type:"example", title:"Two steps to iron", ref:"p. 23 (like Example 1-17)", ex:{q:"Iron is made from iron(III) oxide in two consecutive steps. Step 1: $\\ce{2C + O2 -> 2CO}$. Step 2: $\\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. What is the overall equation?", steps:[
      {t:"The intermediate is CO.",why:"Step 1 makes it and step 2 uses it."},
      {t:"Step 1 makes 2 CO and step 2 uses 3 CO. The lowest common multiple is 6.",why:"Made and used must match."},
      {t:"Step 1 × 3: $\\ce{6C + 3O2 -> 6CO}$. Step 2 × 2: $\\ce{2Fe2O3 + 6CO -> 4Fe + 6CO2}$.",why:"Now 6 CO are made and 6 are used."},
      {t:"Add and cancel 6 CO: $\\ce{6C + 3O2 + 2Fe2O3 -> 4Fe + 6CO2}$",why:"No common factor divides 6, 3, 2, 4 and 6, so these are the smallest whole numbers."},
      {t:"Check: C 6 = 6, O 6 + 6 = 12 = 12, Fe 4 = 4.",why:"The overall equation must balance too."}], ans:"$\\ce{6C + 3O2 + 2Fe2O3 -> 4Fe + 6CO2}$"}},
    {type:"try", title:"Spot the intermediate", gen:"M1C6.g.intermediate", diff:1},
    {type:"try", title:"Write the overall equation", gen:"M1C6.g.overall"},
    {type:"mcq", title:"Which kind of reactions are these?", q:"A Mg-Al alloy is dropped into HCl(aq). Mg and Al both react with the acid at the same time, and both make $\\ce{H2}$. How should the two reactions be treated?", opts:[["As simultaneous reactions: write each one separately and add the moles of $\\ce{H2}$ they make",true,"They are independent (Example 1-18). The common product links them."],["As consecutive reactions: add the equations into one",false,"Neither metal's products feed the other reaction."],["As one reaction with $\\ce{MgAl}$ as a single reactant",false,"An alloy is a mixture, not a compound with a fixed formula."]], after:"Example 1-18 writes the two equations: $\\ce{Mg + 2HCl -> MgCl2 + H2}$ and $\\ce{2Al + 6HCl -> 2AlCl3 + 3H2}$."},
    {type:"read", title:"A mixture reacts as its separate parts", ref:"pp. 24-25", body:"<p>When a mixture of two salts meets a reagent that reacts with both, two simultaneous reactions run at once. If they make the <b>same</b> product, you can weigh that product and work backwards to the composition. Add the reagent in excess so all of the analysed ion reacts.</p><p>The notes' method, in three statements:</p><ol><li><b>Let statement.</b> Let $x$ = mass of one component. The other is then $m_{\\text{sample}} - x$.</li><li><b>Total product statement.</b> Moles of product = moles from reaction 1 + moles from reaction 2.</li><li><b>Relate products to reactants.</b> Use each balanced equation: for example 1 RbCl gives 1 AgCl, but 1 $\\ce{CaCl2}$ gives 2 AgCl. Then solve for $x$.</li></ol><p>Do not assume a 1 : 1 mixture. The whole point is to find the ratio.</p>"},
    {type:"example", title:"Lithium chloride and barium chloride", ref:"p. 25 (like Example 1-19)", ex:{q:"A 2.40 g mixture of LiCl and $\\ce{BaCl2}$ is treated with excess $\\ce{AgNO3}$(aq). 4.75 g of AgCl forms. What is the percentage by mass of LiCl?", steps:[
      {t:"$\\ce{LiCl + AgNO3 -> AgCl + LiNO3}$ and $\\ce{BaCl2 + 2AgNO3 -> 2AgCl + Ba(NO3)2}$",why:"Two simultaneous reactions with a common product, AgCl."},
      {t:"Let $x$ = mass of LiCl; mass of $\\ce{BaCl2}$ $= 2.40 - x$.",why:"Let statement."},
      {t:"$n_{\\ce{AgCl}} = 4.75/143.35 = 0.03314$ mol",why:"$M = 107.9 + 35.45$."},
      {t:"$\\dfrac{x}{42.39} + 2\\,\\dfrac{2.40 - x}{208.20} = 0.03314$",why:"Total product statement: each $\\ce{BaCl2}$ gives 2 AgCl."},
      {t:"$0.02359x + 0.02305 - 0.009606x = 0.03314$, so $0.01398x = 0.01008$ and $x = 0.721$ g",why:"Expand and collect the $x$ terms."},
      {t:"$\\%\\ \\ce{LiCl} = 0.721/2.40\\times100 = 30.0\\%$",why:"Divide by the mass of the whole sample."}], ans:"30.0% LiCl"}},
    {type:"explore", title:"See why one mass gives one composition", fig:"mix", ref:"pp. 25-26", body:"<p>Slide from pure B to pure A. The precipitate mass changes in a straight line, so each mass matches exactly one composition. Try the NaCl + $\\ce{KNO3}$ mixture: $\\ce{KNO3}$ gives no precipitate, so all the AgCl comes from NaCl. Notice how flat the NaCl + $\\ce{CaCl2}$ line is: the two pure salts give almost the same mass, so a small weighing error moves the answer a lot.</p>"},
    {type:"try", title:"Mixture analysis", gen:"M1C6.g.mixture"},
    {type:"try", title:"Alloy analysis with hydrogen", gen:"M1C6.g.alloy"},
    {type:"firstline", title:"Find the first mistake", q:"A 1.50 g mixture of KBr and $\\ce{CaBr2}$ gives 2.60 g of AgBr with excess $\\ce{AgNO3}$. A student finds the mass of KBr:", lines:["$n_{\\ce{AgBr}} = 2.60/187.8 = 0.01384$ mol","Let $x$ = mass of KBr; mass of $\\ce{CaBr2}$ $= 1.50 - x$.","$\\dfrac{x}{119.0} + \\dfrac{1.50 - x}{199.88} = 0.01384$","Solve for $x$ and divide by 1.50."], wrong:2, why:"Each $\\ce{CaBr2}$ gives 2 AgBr ($\\ce{CaBr2 + 2AgNO3 -> 2AgBr + Ca(NO3)2}$), so the second term needs a factor of 2: $\\frac{x}{119.0} + 2\\,\\frac{1.50 - x}{199.88} = 0.01384$. That gives $x = 0.727$ g, 48.4% KBr. (Without the 2 you get $x = 1.86$ g, more than the whole sample.)"},
    {type:"formulas", title:"Rules and formulas to know"}
  ]
});
})();
