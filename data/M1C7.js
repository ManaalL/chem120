/* Chapter 1.7 (Wed Sep 23): Atom economy and the E-factor. Course notes Module 1, pp. 27-31 (section 1.4).
   Green chemistry, % atom economy from a stoichiometric mixture, the E-factor (water not counted as waste),
   reaction types and 100% atom economy (Example 1-21), multi-step routes (Example 1-22), the twelve principles (p. 31).
   Final exam: E-factor calculations and the p. 31 Digging Deeper are not tested; atom economy is. */
(function(){
const M=C120, CH=M.chem;
const ceD=f=>String(f).replace(/NaN/g,"Na{}N");
const mm=f=>CH.mm(f);
const q=(v,sf,u)=>M.qty(v,sf,u);
const side=(sp,co)=>sp.map((s,i)=>(co[i]!==1?co[i]:"")+s).join(" + ");
const eqTeX=(L,R,co)=>`\\ce{${ceD(side(L,co.slice(0,L.length)))} -> ${ceD(side(R,co.slice(L.length)))}}`;
const bare=(L,R)=>`\\ce{${ceD(L.join(" + "))} -> ${ceD(R.join(" + "))}}`;
const pct=v=>`${M.toSig(v,3)}\\%`;
const fx=(v)=>(+v).toFixed(2);
/* the denominator, written out: "2(58.44) + 2(18.02)" */
const denom=(L,co)=>L.map((s,i)=>co[i]>1?`${co[i]}(${fx(mm(s),2)})`:fx(mm(s),2)).join(" + ");

/* single-step reactions with one desired product (balanced; checked by script). Not from the notes. */
const SINGLE=[
  {L:["CH4","Cl2"],R:["CH3Cl","HCl"],co:[1,1,1,1],d:"CH3Cl"},
  {L:["CaCO3"],R:["CaO","CO2"],co:[1,1,1],d:"CaO"},
  {L:["KClO3"],R:["KCl","O2"],co:[2,2,3],d:"O2"},
  {L:["Fe2O3","CO"],R:["Fe","CO2"],co:[1,3,2,3],d:"Fe"},
  {L:["C6H12O6"],R:["C2H5OH","CO2"],co:[1,2,2],d:"C2H5OH"},
  {L:["NaCl","H2O"],R:["NaOH","H2","Cl2"],co:[2,2,2,1,1],d:"Cl2"},
  {L:["C2H5Cl","NaOH"],R:["C2H5OH","NaCl"],co:[1,1,1,1],d:"C2H5OH"},
  {L:["NH3","CO2"],R:["CO(NH2)2","H2O"],co:[2,1,1,1],d:"CO(NH2)2"},
  {L:["CaC2","H2O"],R:["C2H2","Ca(OH)2"],co:[1,2,1,1],d:"C2H2"},
  {L:["Mg","H2SO4"],R:["MgSO4","H2"],co:[1,1,1,1],d:"H2"},
  {L:["SiO2","C"],R:["SiC","CO"],co:[1,3,1,2],d:"SiC"},
  {L:["NH3","O2"],R:["NO","H2O"],co:[4,5,4,6],d:"NO"},
  {L:["C3H8"],R:["C3H6","H2"],co:[1,1,1],d:"C3H6"},
  {L:["Al2O3","C","Cl2"],R:["AlCl3","CO"],co:[1,3,3,2,3],d:"AlCl3"},
  {L:["ZnS","O2"],R:["ZnO","SO2"],co:[2,3,2,2],d:"ZnO"},
  {L:["CO","H2"],R:["CH4","H2O"],co:[1,3,1,1],d:"CH4"},
  {L:["CH3OH"],R:["CH3OCH3","H2O"],co:[2,1,1],d:"CH3OCH3"}
];
/* reactions whose atom economy is 100% (one product) */
const ALLIN=[
  {L:["C2H4","H2O"],R:["C2H5OH"],co:[1,1,1],t:"addition"},
  {L:["C2H4","HBr"],R:["C2H5Br"],co:[1,1,1],t:"addition"},
  {L:["C3H6","H2"],R:["C3H8"],co:[1,1,1],t:"addition"},
  {L:["CH3OH","CO"],R:["CH3COOH"],co:[1,1,1],t:"addition"},
  {L:["N2","H2"],R:["NH3"],co:[1,3,2],t:"synthesis"},
  {L:["SO2","O2"],R:["SO3"],co:[2,1,2],t:"synthesis"},
  {L:["C4H6","C2H4"],R:["C6H10"],co:[1,1,1],t:"addition (two molecules join into a ring)"}
];
const ROLE=r=>{ const by=r.R.filter(s=>s!==r.d); if(!by.length) return "none"; return by.every(s=>s==="H2O")?"water":"waste"; };
const ae=(L,R,co,d)=>{ const i=R.indexOf(d); return 100*co[L.length+i]*mm(d)/L.reduce((s,x,j)=>s+co[j]*mm(x),0); };

/* consecutive routes with a desired product (balanced; checked by script). regen = used in one step and made again later. */
const ROUTES=[
  {name:"Nitrogen dioxide from ammonia", steps:[[["NH3","O2"],["NO","H2O"],[4,5,4,6]],[["NO","O2"],["NO2"],[2,1,2]]], mult:[1,2], d:"NO2"},
  {name:"Iron from iron(III) oxide", steps:[[["C","O2"],["CO"],[2,1,2]],[["Fe2O3","CO"],["Fe","CO2"],[1,3,2,3]]], mult:[3,2], d:"Fe"},
  {name:"Slaked lime from limestone", steps:[[["CaCO3"],["CaO","CO2"],[1,1,1]],[["CaO","H2O"],["Ca(OH)2"],[1,1,1]]], mult:[1,1], d:"Ca(OH)2"},
  {name:"Hydrogen from methane", steps:[[["CH4","H2O"],["CO","H2"],[1,1,1,3]],[["CO","H2O"],["CO2","H2"],[1,1,1,1]]], mult:[1,1], d:"H2"},
  {name:"Titanium from titanium dioxide", steps:[[["TiO2","Cl2","C"],["TiCl4","CO"],[1,2,2,1,2]],[["TiCl4","Mg"],["Ti","MgCl2"],[1,2,1,2]]], mult:[1,1], d:"Ti"},
  {name:"Copper from copper(I) sulfide", steps:[[["Cu2S","O2"],["Cu2O","SO2"],[2,3,2,2]],[["Cu2O","Cu2S"],["Cu","SO2"],[2,1,6,1]]], mult:[1,1], d:"Cu"},
  {name:"Urea from ammonia", steps:[[["NH3","CO2"],["NH2COONH4"],[2,1,1]],[["NH2COONH4"],["CO(NH2)2","H2O"],[1,1,1]]], mult:[1,1], d:"CO(NH2)2"},
  {name:"Acetylene from limestone", steps:[[["CaCO3"],["CaO","CO2"],[1,1,1]],[["CaO","C"],["CaC2","CO"],[1,3,1,1]],[["CaC2","H2O"],["C2H2","Ca(OH)2"],[1,2,1,1]]], mult:[1,1,1], d:"C2H2"},
  {name:"Sulfuric acid from sulfur", steps:[[["S","O2"],["SO2"],[1,1,1]],[["SO2","O2"],["SO3"],[2,1,2]],[["SO3","H2O"],["H2SO4"],[1,1,1]]], mult:[2,1,2], d:"H2SO4"},
  {name:"Ethanol from ethene with sulfuric acid", steps:[[["C2H4","H2SO4"],["C2H5OSO3H"],[1,1,1]],[["C2H5OSO3H","H2O"],["C2H5OH","H2SO4"],[1,1,1,1]]], mult:[1,1], d:"C2H5OH", regen:"H2SO4"}
];
function combine(steps,mult){ const net={}, order=[];
  steps.forEach(([L,R,co],k)=>{ L.forEach((s,i)=>{ if(!(s in net)){ net[s]=0; order.push(s); } net[s]-=mult[k]*co[i]; }); R.forEach((s,i)=>{ if(!(s in net)){ net[s]=0; order.push(s); } net[s]+=mult[k]*co[L.length+i]; }); });
  const re=order.filter(s=>net[s]<0), pr=order.filter(s=>net[s]>0); const g=[...re,...pr].map(s=>Math.abs(net[s])).reduce((a,b)=>M.gcd(a,b));
  return {re,pr,co:[...re.map(s=>-net[s]/g),...pr.map(s=>net[s]/g)],gone:order.filter(s=>net[s]===0),g}; }
const stepLine=(st,k)=>`\\ce{${ceD(side(st[0],st[2].slice(0,st[0].length).map(c=>c*k)))} -> ${ceD(side(st[1],st[2].slice(st[0].length).map(c=>c*k)))}}`;

M.chapter({
  id:"M1C7", module:"m1", n:7, num:"1.7", date:"2026-09-23", added:"2026-12-08", quiz:"PC2",
  title:"Atom economy and the E-factor", pages:"27-31", sections:["1.4"],
  summary:"Atom economy is the share of the reactants' mass that can end up in the desired product, worked out from the balanced equation. The E-factor is the mass of waste per mass of product, with water left out. On the final, atom economy is tested; E-factor calculations are not.",
  flags:[
    {ref:"p. 31", text:"The Digging Deeper box says green chemistry eliminates \"more than 6 million kilograms (60,000 metric tonnes)\" of hazardous substances and prevents \"25 million kilograms (26,000 metric tonnes)\" of $\\ce{CO2}$. 1 tonne = 1000 kg, so 6 million kg is 6,000 tonnes and 25 million kg is 25,000 tonnes. The two units don't match. This box is not tested on the final."}
  ],
  formulas:[
    {id:"M1C7.f.atom-economy", name:"Percent atom economy", ref:"p. 28", tex:"\\%\\ \\text{atom economy} = \\frac{\\text{stoichiometric mass of the desired product}}{\\text{mass of a stoichiometric mixture of reactants}}\\times100", note:"Use the balanced equation: coefficient × molar mass for the desired product on top, and the sum of coefficient × molar mass for every reactant on the bottom. Catalysts are left out.",
      blank:{tex:"\\%\\ \\text{AE} = \\frac{\\text{stoichiometric mass of the }\\boxed{\\,?\\,}}{\\text{mass of a stoichiometric mixture of reactants}}\\times100", accept:["desired product","product","desired product mass"]}},
    {id:"M1C7.f.stoich-mixture", name:"Stoichiometric mixture", kind:"rule", ref:"p. 28", tex:"\\text{reactant mole ratio} = \\text{ratio of the coefficients; nothing in excess}", note:"So the denominator is $\\sum(\\text{coefficient}\\times M)$ over all reactants, and the numerator is the most product that mixture can give.",
      blank:{tex:"\\text{In a stoichiometric mixture, no reactant is in }\\boxed{\\,?\\,}", accept:["excess"]}},
    {id:"M1C7.f.multistep", name:"Atom economy of a multi-step route", kind:"rule", ref:"p. 30", tex:"\\text{add the steps (intermediates cancel), then use the overall equation}", note:"Reagents written over the arrow (catalysts, such as $\\ce{H2SO4}$) are not counted. A reagent used in one step and made again in a later step cancels too.",
      blank:{tex:"\\text{For a multi-step route, find the }\\boxed{\\,?\\,}\\text{ equation first}", accept:["overall","overall reaction","net","overall balanced"]}},
    {id:"M1C7.f.efactor", name:"E-factor", ref:"p. 28", tex:"\\text{E-factor} = \\frac{\\text{mass of waste produced}}{\\text{mass of product obtained}}", note:"Water is not counted as waste, but anything dissolved in it is. Smaller is better. Not tested on the final: there are no E-factor calculations.", notOn:["FX"],
      blank:{tex:"\\text{E-factor} = \\frac{\\text{mass of waste produced}}{\\boxed{\\,?\\,}}", accept:["mass of product","mass of product obtained","product","product mass"]}},
    {id:"M1C7.f.water", name:"Water in the two metrics", kind:"rule", ref:"p. 28", tex:"\\text{water: counted in atom economy, not counted as E-factor waste}", note:"So a reaction whose only by-product is water has atom economy below 100% but a theoretical E-factor of 0 (Example 1-21, elimination).",
      blank:{tex:"\\text{The mass of }\\boxed{\\,?\\,}\\text{ is not included in the E-factor's waste}", accept:["water","H2O","wastewater"]}}
  ],
  glossary:[
    {id:"M1C7.t.green", term:"Green chemistry", def:"Chemistry designed to use atoms and energy efficiently and to cut or remove substances that are hazardous to health or the environment. The term came from the US Environmental Protection Agency in the 1990s.", ref:"p. 27"},
    {id:"M1C7.t.atom-economy", term:"Atom economy", def:"The mass of the desired product as a percentage of the mass of a stoichiometric mixture of reactants. 100% means every reactant atom can end up in the product.", ref:"p. 28"},
    {id:"M1C7.t.stoich-mixture", term:"Stoichiometric mixture", def:"Reactants mixed in exactly the mole ratio of their coefficients, so none is in excess.", ref:"p. 28"},
    {id:"M1C7.t.stoich-mass", term:"Stoichiometric mass", def:"The maximum mass of the desired product that a stoichiometric mixture of reactants can give.", ref:"p. 28"},
    {id:"M1C7.t.efactor", term:"E-factor (environmental factor)", def:"Mass of waste divided by mass of product. Water is left out of the waste. A large value means many kilograms of waste per kilogram of product.", ref:"p. 28"},
    {id:"M1C7.t.byproduct", term:"By-product", def:"Any product other than the desired one. It lowers the atom economy, and unless it is water it adds to the E-factor.", ref:"pp. 28-29"}
  ],
  figures:{
    econ3d:{title:"Where do the atoms go?", cap:"Every reactant atom is tinted by where it ends up: in the desired product or in waste. The atom economy is the mass in the desired product over the mass of all the reactants.", ref:"pp. 28-29",
      model:{type:"particles", params:{scenario:"atomecon", reaction:"methane-chlorine"}},
      predict:{q:"In $\\ce{CH4 + Cl2 -> CH3Cl + HCl}$, with $\\ce{CH3Cl}$ as the desired product, which atoms end up as waste?", opts:[["One H atom and one Cl atom",true,"They leave as HCl. So the atom economy is below 100% (58.1%)."],["Both Cl atoms",false,"One Cl atom stays in $\\ce{CH3Cl}$."],["None: every atom ends up in $\\ce{CH3Cl}$",false,"HCl is also made, so some atoms are wasted."]], check:"Run the reaction and find the atoms tinted as waste."}},
    add3d:{title:"An addition puts every atom in the product", cap:"Ethene and water join into ethanol, the only product. Every reactant atom ends up in the desired product.", ref:"p. 29",
      model:{type:"particles", params:{scenario:"atomecon", reaction:"ethene-water"}},
      predict:{q:"What is the atom economy of $\\ce{C2H4 + H2O -> C2H5OH}$?", opts:[["100%",true,"Ethanol is the only product, so all of the reactant mass ends up in it."],["About 50%",false,"There is no by-product to lose mass to."],["It depends on the percent yield",false,"Atom economy is worked out from the balanced equation, not from what you collect."]], check:"Run the reaction and check whether any atom is tinted as waste."}}
  },
  gens:[
    {id:"M1C7.g.ae", title:"Atom economy of one reaction", skill:"Desired product over a stoichiometric mixture", ref:"p. 28",
      gen(R,d){
        const pool=d===1?SINGLE.filter(r=>r.co.every(c=>c===1)):SINGLE.filter(r=>r.co.some(c=>c>1));
        const r=R.pick(pool); const i=r.R.indexOf(r.d); const cd=r.co[r.L.length+i]; const top=cd*mm(r.d); const bot=r.L.reduce((s,x,j)=>s+r.co[j]*mm(x),0); const v=100*top/bot;
        const shown=d===3?bare(r.L,r.R):eqTeX(r.L,r.R,r.co);
        return {prompt:`What is the percent atom economy for making $\\ce{${ceD(r.d)}}$ by this reaction? $$${shown}$$${d===3?"(The equation is not balanced.) ":""}Use data-sheet molar masses.`,
          answer:{type:"num",value:v,unit:"%",sf:3},
          hint:d===3?"Balance the equation first: the coefficients go into both the top and the bottom.":"Top: coefficient × molar mass of the desired product. Bottom: the sum of coefficient × molar mass for every reactant.",
          steps:[...(d===3?[`Balance: $$${eqTeX(r.L,r.R,r.co)}$$`]:[]),`Stoichiometric mass of $\\ce{${ceD(r.d)}}$: $${cd>1?`${cd}(${fx(mm(r.d))}) = `:""}${fx(top)}$ g`,`Mass of a stoichiometric mixture of reactants: $${denom(r.L,r.co)} = ${fx(bot,2)}$ g`,`$\\%\\ \\text{AE} = \\dfrac{${fx(top,2)}}{${fx(bot,2)}}\\times100 = ${pct(v)}$`],
          answerTeX:`$${pct(v)}$`, verify:{value:ae(r.L,r.R,r.co,r.d)}};
      }},
    {id:"M1C7.g.route", title:"Atom economy of a multi-step route", skill:"Add the steps, cancel, then use the overall equation", ref:"p. 30",
      gen(R,d){
        const pool=d===1?ROUTES.filter(r=>r.mult.every(x=>x===1)&&r.steps.length===2&&!r.regen):d===2?ROUTES.filter(r=>r.mult.some(x=>x>1)||r.steps.length>2):ROUTES;
        const r=R.pick(pool); const S=combine(r.steps,r.mult); const all=[...S.re,...S.pr]; const L=S.re, Rr=S.pr; const v=ae(L,Rr,S.co,r.d);
        const top=S.co[L.length+Rr.indexOf(r.d)]*mm(r.d), bot=L.reduce((s,x,j)=>s+S.co[j]*mm(x),0);
        return {prompt:`${r.name} is made in consecutive steps:${r.steps.map((st,k)=>`Step ${k+1}: $$${stepLine(st,1)}$$`).join("")}What is the percent atom economy of the whole route for making $\\ce{${ceD(r.d)}}$? Use data-sheet molar masses.`,
          answer:{type:"num",value:v,unit:"%",sf:3},
          hint:"Multiply steps so the intermediates cancel, add them to get the overall equation, then use only the overall equation.",
          steps:[...r.steps.map((st,k)=>`Step ${k+1}${r.mult[k]>1?` × ${r.mult[k]}`:""}: $$${stepLine(st,r.mult[k])}$$`),`Cancel ${S.gone.map(s=>`$\\ce{${ceD(s)}}$`).join(", ")}${r.regen?` ($\\ce{${r.regen}}$ is used and then made again)`:""}${S.g>1?` and divide by ${S.g}`:""}. Overall: $$${eqTeX(L,Rr,S.co)}$$`,
            `Top: $${fx(top,2)}$ g of $\\ce{${ceD(r.d)}}$. Bottom: $${denom(L,S.co)} = ${fx(bot,2)}$ g`,`$\\%\\ \\text{AE} = \\dfrac{${fx(top,2)}}{${fx(bot,2)}}\\times100 = ${pct(v)}$`],
          answerTeX:`$${pct(v)}$`, verify:{value:100*top/Rr.reduce((s,x,j)=>s+S.co[L.length+j]*mm(x),0)}};
      }},
    {id:"M1C7.g.green", title:"100% atom economy? E-factor of zero?", skill:"Reaction types and what counts as waste", ref:"pp. 28-29",
      gen(R,d){
        const describe=r=>{ const v=ROLE(r); return v==="none"?["100%","0","The desired product is the only product, so every atom ends up in it and nothing is wasted."]:v==="water"?["below 100%","0","Water is the only by-product. It lowers the atom economy, but water is not counted as waste in the E-factor."]:["below 100%","above 0",`${r.R.filter(s=>s!==r.d&&s!=="H2O").map(s=>`$\\ce{${ceD(s)}}$`).join(" and ")} ${r.R.filter(s=>s!==r.d&&s!=="H2O").length>1?"are":"is"} waste, so the atom economy is below 100% and the E-factor is above 0.`]; };
        const asR=a=>({L:a.L,R:a.R,co:a.co,d:a.R[0]});
        if(d===3){ const yes=R.shuffle(ALLIN).slice(0,R.int(1,2)).map(asR), no=R.shuffle(SINGLE.filter(r=>r.R.length>1)).slice(0,5-yes.length); const set=R.shuffle([...yes,...no]);
          return {prompt:"Which of these reactions have 100% atom economy for the product named? Select all that apply.",
            answer:{type:"multi",options:set.map(r=>`$${eqTeX(r.L,r.R,r.co)}$ (making $\\ce{${ceD(r.d)}}$)`),correct:set.map((r,i)=>ROLE(r)==="none"?i:-1).filter(i=>i>=0)},
            hint:"100% atom economy needs the desired product to be the only product.",
            steps:set.map(r=>`$${eqTeX(r.L,r.R,r.co)}$: ${ROLE(r)==="none"?"one product, 100%.":"has a by-product, below 100%."}`), answerTeX:set.filter(r=>ROLE(r)==="none").map(r=>`$\\ce{${ceD(r.d)}}$`).join(", ")}; }
        const r=R.int(0,2)===0?asR(R.pick(ALLIN)):R.pick(SINGLE); const [a,e,why]=describe(r);
        const OPTS=[["100%","0"],["100%","above 0"],["below 100%","0"],["below 100%","above 0"]];
        if(d===1){ const yes=ROLE(r)==="none";
          return {prompt:`Does this reaction have 100% atom economy for making $\\ce{${ceD(r.d)}}$? $$${eqTeX(r.L,r.R,r.co)}$$`,
            answer:{type:"mc",options:["Yes: 100%","No: below 100%"],correct:yes?0:1,keep:true},
            hint:"Is the desired product the only product?", steps:[why], answerTeX:yes?"Yes, 100%":"No, below 100%"}; }
        return {prompt:`For $$${eqTeX(r.L,r.R,r.co)}$$ with $\\ce{${ceD(r.d)}}$ as the desired product, which describes the atom economy and the theoretical E-factor (at 100% yield)?`,
          answer:{type:"mc",options:OPTS.map(([x,y])=>`atom economy ${x}; E-factor ${y}`),correct:OPTS.findIndex(o=>o[0]===a&&o[1]===e),keep:true},
          hint:"Atom economy counts every by-product, water included. The E-factor counts waste, but not water.", steps:[why], answerTeX:`atom economy ${a}; E-factor ${e}`};
      }},
    {id:"M1C7.g.efactor", title:"E-factor of a process", skill:"Waste over product, water left out", ref:"p. 28", notOn:["FX"],
      gen(R,d){
        if(d===1){ const p=R.sig(2,50,3), w=+(p*R.real(0.3,25,3)).toPrecision(3); const e=w/p;
          return {prompt:`A process makes ${M.toSig(p,3)} kg of product and ${M.toSig(w,3)} kg of waste (no water). What is its E-factor? (E-factor calculations are not tested on the final.)`,
            answer:{type:"num",value:e,sf:3}, hint:"E-factor = mass of waste ÷ mass of product.", steps:[`$\\text{E-factor} = \\dfrac{${M.toSig(w,3)}}{${M.toSig(p,3)}} = ${M.toSig(e,3)}$`], answerTeX:`$${M.toSig(e,3)}$`, verify:{value:w/p}}; }
        if(d===2){ const p=R.sig(2,40,3), raw=+(p*R.real(2,20,3)).toPrecision(3); const e=(raw-p)/p;
          return {prompt:`A company buys ${M.toSig(raw,3)} kg of raw materials and sells ${M.toSig(p,3)} kg of product. Treating everything else as waste (none of it water), what is the E-factor? (Not tested on the final.)`,
            answer:{type:"num",value:e,sf:3}, hint:"Waste = raw materials − product. Then divide by the product.", steps:[`Waste $= ${M.toSig(raw,3)} - ${M.toSig(p,3)} = ${fx(raw-p,3)}$ kg`,`$\\text{E-factor} = \\dfrac{${fx(raw-p,3)}}{${M.toSig(p,3)}} = ${M.toSig(e,3)}$`], answerTeX:`$${M.toSig(e,3)}$`, verify:{value:raw/p-1}}; }
        const p=R.sig(2,30,3), by=+(p*R.real(0.5,12,3)).toPrecision(3), wa=+(p*R.real(0.3,6,3)).toPrecision(3); const e=by/p;
        return {prompt:`A process makes ${M.toSig(p,3)} kg of product, ${M.toSig(by,3)} kg of by-products and ${M.toSig(wa,3)} kg of water. What is its E-factor? (Not tested on the final.)`,
          answer:{type:"num",value:e,sf:3}, hint:"Water is not counted as waste (p. 28).", steps:[`Waste = by-products only: ${M.toSig(by,3)} kg (the ${M.toSig(wa,3)} kg of water is left out).`,`$\\text{E-factor} = \\dfrac{${M.toSig(by,3)}}{${M.toSig(p,3)}} = ${M.toSig(e,3)}$`], answerTeX:`$${M.toSig(e,3)}$`, verify:{value:by/p}};
      }}
  ],
  exam:[
    {id:"M1C7.q1", ref:"p. 28", q:"How is the percent atom economy of a reaction defined?", opts:[
      ["Stoichiometric mass of the desired product divided by the mass of a stoichiometric mixture of reactants, times 100",true,"p. 28. It comes from the balanced equation."],
      ["Actual mass of product divided by theoretical mass of product, times 100",false,"That is percent yield (p. 18)."],
      ["Mass of waste divided by mass of product",false,"That is the E-factor."],
      ["Mass of the limiting reagent divided by the mass of all reactants, times 100",false,"Atom economy assumes no reactant is in excess, and compares product with reactants."],
      ["Number of product molecules divided by number of reactant molecules, times 100",false,"Atom economy is a ratio of masses."]]},
    {id:"M1C7.q2", ref:"p. 28", q:"What is the percent atom economy for making $\\ce{O2}$ by $\\ce{2KClO3 -> 2KCl + 3O2}$?", opts:[
      ["39.2%",true,"$\\frac{3(32.00)}{2(122.55)}\\times100 = \\frac{96.00}{245.10}\\times100$."],
      ["26.1%",false,"The coefficients were left out: $32.00/122.55$."],
      ["60.8%",false,"That is the share that ends up in KCl, the by-product."],
      ["13.1%",false,"Only one $\\ce{O2}$ was counted on top; the equation makes 3."],
      ["100%",false,"KCl is a by-product, so it can't be 100%."]]},
    {id:"M1C7.q3", ref:"p. 30", q:"Nitrogen dioxide is made in two steps: $\\ce{4NH3 + 5O2 -> 4NO + 6H2O}$, then $\\ce{2NO + O2 -> 2NO2}$. What is the percent atom economy of the route for making $\\ce{NO2}$?", opts:[
      ["63.0%",true,"Double step 2 and add: $\\ce{4NH3 + 7O2 -> 4NO2 + 6H2O}$. $\\frac{4(46.01)}{4(17.03) + 7(32.00)}\\times100 = \\frac{184.04}{292.12}\\times100$."],
      ["93.8%",false,"The coefficients were left out of the overall equation."],
      ["52.6%",false,"That is the atom economy of step 1 for NO, not of the route for $\\ce{NO2}$."],
      ["44.7%",false,"The intermediate NO was added to the reactants. It cancels and is not counted."],
      ["100%",false,"Water is also made, so some mass is lost."]]},
    {id:"M1C7.q4", ref:"p. 29", multi:true, q:"Which of these reactions have 100% atom economy for the product named? Select all that apply.", opts:[
      ["$\\ce{C3H6 + H2 -> C3H8}$ (propane)",true,"Addition: one product."],
      ["$\\ce{N2 + 3H2 -> 2NH3}$ (ammonia)",true,"One product: every atom ends up in it."],
      ["Turning cis-2-butene into trans-2-butene (a rearrangement)",true,"Same atoms, rearranged: nothing is lost."],
      ["$\\ce{C2H5Cl + NaOH -> C2H5OH + NaCl}$ (ethanol)",false,"Substitution: NaCl is a by-product."],
      ["$\\ce{C3H7OH -> C3H6 + H2O}$ (propene)",false,"Elimination: water is a by-product, and it counts in atom economy."]]},
    {id:"M1C7.q5", ref:"pp. 28-29", q:"For $\\ce{CO + 3H2 -> CH4 + H2O}$ with $\\ce{CH4}$ as the desired product, which statement is correct?", opts:[
      ["Atom economy is below 100% and the theoretical E-factor is 0",true,"Water lowers the atom economy (47.1%), but water is not counted as waste in the E-factor."],
      ["Atom economy is 100% and the E-factor is 0",false,"Water is a second product, so not every atom ends up in $\\ce{CH4}$."],
      ["Atom economy is below 100% and the E-factor is above 0",false,"The only by-product is water, which the E-factor leaves out."],
      ["Atom economy is 100% and the E-factor is above 0",false,"Neither part fits: water lowers the atom economy and is not E-factor waste."],
      ["Both depend on the percent yield, so they can't be found",false,"Atom economy comes from the balanced equation alone."]]},
    {id:"M1C7.q6", ref:"p. 28", notOn:["FX"], q:"A process makes 4.50 kg of product, 9.80 kg of by-products and 3.20 kg of water. What is its E-factor? (E-factor calculations are not tested on the final.)", opts:[
      ["2.18",true,"$9.80/4.50$. Water is not counted as waste."],
      ["2.89",false,"That counts the water as waste."],
      ["0.459",false,"That is product over waste, upside down."],
      ["3.89",false,"That divides everything made by the product."],
      ["21.8",false,"Check the division: $9.80/4.50$."]]},
    {id:"M1C7.q7", ref:"p. 28", q:"Route X for a dye has an E-factor of 2.5 and route Y has an E-factor of 25. Which statement is correct?", opts:[
      ["Route Y makes about 10 times more waste per kilogram of dye, so route X is greener by this measure.",true,"E-factor = kg waste per kg product. Smaller is better."],
      ["Route Y is greener because its E-factor is larger.",false,"A large E-factor means a lot of waste."],
      ["Route Y has the higher atom economy.",false,"The E-factor doesn't tell you the atom economy."],
      ["The two routes make the same amount of waste.",false,"25 is ten times 2.5."],
      ["Route X makes no waste at all.",false,"An E-factor of 2.5 means 2.5 kg of waste per kg of product."]]},
    {id:"M1C7.q8", ref:"p. 30", q:"How do you find the atom economy of a route with several consecutive steps?", opts:[
      ["Add the steps into the overall equation (intermediates cancel, catalysts over the arrow are left out), then use only that equation.",true,"Example 1-22, method 2."],
      ["Work out the atom economy of each step and add the percentages.",false,"Percentages from different steps can't be added."],
      ["Use only the last step, because it makes the product.",false,"The earlier steps use reactants too."],
      ["Include every intermediate in the mass of the reactants.",false,"Intermediates cancel and are not counted."],
      ["Include the catalyst in the mass of the reactants.",false,"A catalyst is not used up, so it is left out."]]}
  ],
  steps:[
    {type:"read", title:"Atoms are the currency of chemistry", ref:"p. 27", body:"<p>Every product we make comes from a limited supply of atoms on Earth. Think of cutting cookies from rolled dough: the scraps between the cutters are dough you paid for but didn't turn into cookies. Chemists try to design reactions with as few scraps as possible.</p><p><b>Green chemistry</b> (a term from the US Environmental Protection Agency in the 1990s) aims to use atoms and energy efficiently and to cut out substances that harm health or the environment. Two of its principles:</p><ol><li>Preventing waste is better than cleaning it up afterwards.</li><li>Design methods so as much as possible of everything used ends up in the final product.</li></ol><p>The full list of twelve principles is in the Digging Deeper on p. 31. You don't need to know it, and it is not tested on the final.</p>"},
    {type:"read", title:"Atom economy: how much of the reactants can become product", ref:"p. 28", body:"<div class=\"box def\"><b class=\"t\">Percent atom economy (p. 28)</b>$$\\%\\ \\text{AE} = \\frac{\\text{stoichiometric mass of the desired product}}{\\text{mass of a stoichiometric mixture of reactants}}\\times100$$</div><p>A <b>stoichiometric mixture</b> has the reactants in exactly the ratio of their coefficients, with nothing in excess. So in practice:</p><ul><li>Bottom: for every reactant, coefficient × molar mass, all added up.</li><li>Top: coefficient × molar mass of the desired product.</li></ul><p>Atom economy comes from the balanced equation alone. It is not the percent yield: a reaction can have a 100% yield and still waste most of its atoms in a by-product. Comparing atom economies tells you which route to a product wastes the fewest atoms.</p>"},
    {type:"example", title:"Ethanol by fermentation", ref:"p. 28", ex:{q:"Glucose ferments to ethanol: $\\ce{C6H12O6 -> 2C2H5OH + 2CO2}$. What is the percent atom economy for ethanol?", steps:[
      {t:"$M(\\ce{C6H12O6}) = 6(12.01) + 12(1.008) + 6(16.00) = 180.16$ g mol$^{-1}$; $M(\\ce{C2H5OH}) = 46.07$ g mol$^{-1}$",why:"Data-sheet atomic masses."},
      {t:"Bottom: 1 × 180.16 = 180.16 g",why:"One mole of glucose is the stoichiometric mixture."},
      {t:"Top: 2 × 46.07 = 92.14 g",why:"The coefficient of ethanol is 2."},
      {t:"$\\%\\ \\text{AE} = 92.14/180.16\\times100 = 51.1\\%$",why:"The other 48.9% of the mass leaves as $\\ce{CO2}$."}], ans:"51.1%"}},
    {type:"try", title:"Atom economy of one reaction", gen:"M1C7.g.ae"},
    {type:"explore", title:"Watch the atoms split between product and waste", fig:"econ3d", ref:"pp. 28-29", body:"<p>Each atom is marked by where it ends up. The atoms that leave as HCl are the scraps. Count the mass on each side and you get the atom economy.</p>"},
    {type:"read", title:"Some reaction types waste nothing", ref:"p. 29", body:"<p>Example 1-21 sorts four reaction types:</p><table class=\"cn-table\"><tr><th>Type</th><th>What happens</th><th>Atom economy</th><th>E-factor</th></tr><tr><td>Rearrangement</td><td>one molecule's atoms are rearranged</td><td>100%</td><td>0</td></tr><tr><td>Addition</td><td>two molecules join into one</td><td>100%</td><td>0</td></tr><tr><td>Substitution</td><td>one group swaps for another; a salt is left over</td><td>below 100%</td><td>above 0</td></tr><tr><td>Elimination</td><td>a small molecule (here water) is removed</td><td>below 100%</td><td>0 when water is the only by-product</td></tr></table><p>The rule behind it: atom economy is 100% only when the desired product is the <b>only</b> product. Water counts against atom economy, but the E-factor leaves water out of the waste (p. 28). A catalyst written over the arrow, like $\\ce{H2SO4}$, is ignored.</p>"},
    {type:"explore", title:"Check an addition", fig:"add3d", ref:"p. 29", body:"<p>Compare this with the last model. Here no atom is tinted as waste: every atom of ethene and water ends up in ethanol.</p>"},
    {type:"try", title:"100% or not?", gen:"M1C7.g.green"},
    {type:"read", title:"For a route with several steps, use the overall equation", ref:"p. 30", body:"<p>Example 1-22 compares two routes from benzene to aniline: one step with four reactants, or two consecutive steps. For a consecutive route:</p><ol><li>Multiply and add the steps as in the last chapter, so every intermediate cancels.</li><li>Leave out anything written over the arrow (a catalyst).</li><li>A reagent used in one step and made again in a later one cancels too.</li><li>Work out the atom economy from the overall equation only.</li></ol><p>A route with more steps is not automatically worse. In Example 1-22 the two-step route has the higher atom economy, because the one-step route uses heavy reagents that all end up as waste.</p>"},
    {type:"example", title:"Titanium in two steps", ref:"p. 30 (like Example 1-22)", ex:{q:"Titanium is made from $\\ce{TiO2}$ in two steps. Step 1: $$\\ce{TiO2 + 2Cl2 + 2C -> TiCl4 + 2CO}$$ Step 2: $$\\ce{TiCl4 + 2Mg -> Ti + 2MgCl2}$$ What is the percent atom economy of the route for Ti?", steps:[
      {t:"Add the steps; $\\ce{TiCl4}$ cancels: $$\\ce{TiO2 + 2Cl2 + 2C + 2Mg -> Ti + 2CO + 2MgCl2}$$",why:"$\\ce{TiCl4}$ is the intermediate. One is made and one is used, so no multiplier is needed."},
      {t:"Bottom: $79.88 + 2(70.90) + 2(12.01) + 2(24.31) = 294.32$ g",why:"Coefficient × molar mass for every reactant in the overall equation."},
      {t:"Top: 47.88 g",why:"One Ti."},
      {t:"$\\%\\ \\text{AE} = 47.88/294.32\\times100 = 16.3\\%$",why:"Most of the mass ends up in CO and $\\ce{MgCl2}$."}], ans:"16.3%"}},
    {type:"try", title:"Atom economy of a route", gen:"M1C7.g.route"},
    {type:"read", title:"The E-factor weighs the waste you actually make", ref:"p. 28", body:"<div class=\"box def\"><b class=\"t\">E-factor (p. 28)</b>$$\\text{E-factor} = \\frac{\\text{mass of waste produced}}{\\text{mass of product obtained}}$$</div><ul><li>Water is not counted as waste, but anything dissolved in it is.</li><li>A large E-factor means many kilograms of waste for each kilogram of product. Small is good.</li><li>It uses measured masses, so it works for any process, however many steps. A company can compare its E-factor before and after a change using kilograms of raw materials bought and kilograms of product sold.</li></ul><p><b>For the final:</b> there are no E-factor calculations. You still need to know what it means, that smaller is better, and when it is 0 (no by-product, or only water). When choosing a route, chemists also weigh how easy the product is to purify, side reactions and hazards.</p>"},
    {type:"try", title:"E-factor of a process", gen:"M1C7.g.efactor", body:"<p>Not tested on the final.</p>"},
    {type:"mcq", title:"Atom economy or E-factor?", q:"A reaction has a 100% percent yield, and its only products are the desired product and NaCl. Which is true?", opts:[["Its atom economy is below 100% and its E-factor is above 0",true,"NaCl is a by-product: it lowers the atom economy and it is waste."],["Its atom economy is 100% because the yield is 100%",false,"Atom economy and percent yield are different. Atom economy comes from the equation."],["Its E-factor is 0 because the yield is 100%",false,"The NaCl is still made, and it is waste."]], after:"Percent yield, atom economy and E-factor answer three different questions."},
    {type:"firstline", title:"Find the first mistake", q:"A student finds the atom economy for $\\ce{Cl2}$ made by $\\ce{2NaCl + 2H2O -> 2NaOH + H2 + Cl2}$:", lines:["Desired product: $\\ce{Cl2}$, 70.90 g mol$^{-1}$, coefficient 1.","Mass of reactants: $58.44 + 18.02 = 76.46$ g","$\\%\\ \\text{AE} = 70.90/76.46\\times100 = 92.7\\%$"], wrong:1, why:"The coefficients belong in the bottom too: $2(58.44) + 2(18.02) = 152.92$ g. Then $\\%\\ \\text{AE} = 70.90/152.92\\times100 = 46.4\\%$."},
    {type:"formulas", title:"Formulas and rules to know"}
  ]
});
})();
