/* Chapter 6.2 (Wed Nov 25): Molar mass, density and gas stoichiometry. Course notes Module 6, pp. 5-7 (section 6.1).
   Molar mass from m, P, V and T (Example 6-3), M = dRT/P (p. 5), mass-to-gas-volume stoichiometry (Example 6-4),
   and volume ratios for all-gas reactions at the same T and P, including the limiting reagent (Example 6-5).
   R and pressure conversions are the data-sheet values. Molar masses are summed from data-sheet atomic masses. */
(function(){
const M=C120, CH=M.chem;
const RK=8.3145, RA=0.082058;
const TO_KPA={kPa:1, atm:101.325, mmHg:101.325/760, Torr:101.325/760};
const TO_ATM={kPa:1/101.325, atm:1, mmHg:1/760, Torr:1/760};
const RK_T="8.3145\\ \\mathrm{kPa\\,L\\,K^{-1}\\,mol^{-1}}", RA_T="0.082058\\ \\mathrm{atm\\,L\\,K^{-1}\\,mol^{-1}}";
const q=(v,sf,u)=>M.qty(v,sf,u), s3=v=>M.toSig(v,3), t4=v=>M.numTeX(v,4);
const mm=f=>CH.mm(f), mmT=f=>{ const s=mm(f).toFixed(3); return s.endsWith("0")?mm(f).toFixed(2):s; };
const txtC=t=>`${t<0?"−"+(-t):t} °C`;
const ce=f=>`$\\ce{${f}}$`;
function pLine(x,u,route){
  if(route==="kPa"){ if(u==="kPa") return `$P = ${q(x,3,"kPa")}$`; const f=u==="atm"?"\\frac{101.325\\ \\mathrm{kPa}}{1\\ \\mathrm{atm}}":`\\frac{101.325\\ \\mathrm{kPa}}{760\\ \\mathrm{${u}}}`; return `$P = ${q(x,3,u)}\\times${f} = ${q(x*TO_KPA[u],4,"kPa")}$`; }
  if(u==="atm") return `$P = ${q(x,3,"atm")}$`; const f=u==="kPa"?"\\frac{1\\ \\mathrm{atm}}{101.325\\ \\mathrm{kPa}}":`\\frac{1\\ \\mathrm{atm}}{760\\ \\mathrm{${u}}}`; return `$P = ${q(x,3,u)}\\times${f} = ${q(x*TO_ATM[u],4,"atm")}$`;
}
const routeOf=u=>u==="kPa"?"kPa":"atm";
const Rof=r=>r==="kPa"?RK:RA, RT_=r=>r==="kPa"?RK_T:RA_T, Rs=r=>r==="kPa"?"8.3145":"0.082058";
/* conditions: d1 kelvin and kPa; d2 Celsius and kPa or atm; d3 Celsius and mmHg, Torr, atm or kPa */
function conditions(R,d){
  const pu=d===1?"kPa":d===2?R.pick(["kPa","atm"]):R.pick(["mmHg","Torr","atm","kPa"]);
  const Px=pu==="kPa"?R.sig(85.0,250,3):pu==="atm"?R.sig(0.800,2.50,3):+s3(R.int(620,1500));
  const useC=d>1; const tC=R.int(-10,180); const T=useC?tC+273.15:R.int(260,480);
  const route=routeOf(pu); const Pr=Px*(route==="kPa"?TO_KPA[pu]:TO_ATM[pu]);
  return {pu,Px,useC,tC,T,route,Pr,Ptxt:`${s3(Px)} ${pu}`,Ttxt:useC?txtC(tC):`${T} K`,
    lines:[pLine(Px,pu,route), useC?`$T = ${tC} + 273.15 = ${M.num(T,2)}\\ \\mathrm{K}$`:`$T = ${T}\\ \\mathrm{K}$`]};
}
const GASES=[["CH4","methane"],["C2H6","ethane"],["C3H8","propane"],["C4H10","butane"],["C2H4","ethene"],["C2H2","ethyne"],["CO2","carbon dioxide"],["CO","carbon monoxide"],["N2O","dinitrogen monoxide"],["SO2","sulfur dioxide"],["H2S","hydrogen sulfide"],["NH3","ammonia"],["Cl2","chlorine"],["Ar","argon"],["Kr","krypton"],["Ne","neon"],["O2","oxygen"],["N2","nitrogen"],["SF6","sulfur hexafluoride"],["CF4","tetrafluoromethane"],["NF3","nitrogen trifluoride"],["HCl","hydrogen chloride"],["HBr","hydrogen bromide"],["C3H6","propene"],["CH3Cl","chloromethane"],["Xe","xenon"]];
/* reactions with one gas: species, coefficients, states, number of reactants, the condensed species whose mass is known (k) and the gas (g) */
const RXN=[
  {sp:["KClO3","KCl","O2"],co:[2,2,3],st:["s","s","g"],nr:1,k:0,g:2},
  {sp:["CaCO3","CaO","CO2"],co:[1,1,1],st:["s","s","g"],nr:1,k:0,g:2},
  {sp:["Zn","HCl","ZnCl2","H2"],co:[1,2,1,1],st:["s","aq","aq","g"],nr:2,k:0,g:3},
  {sp:["Mg","HCl","MgCl2","H2"],co:[1,2,1,1],st:["s","aq","aq","g"],nr:2,k:0,g:3},
  {sp:["Al","HCl","AlCl3","H2"],co:[2,6,2,3],st:["s","aq","aq","g"],nr:2,k:0,g:3},
  {sp:["Na","H2O","NaOH","H2"],co:[2,2,2,1],st:["s","l","aq","g"],nr:2,k:0,g:3},
  {sp:["CaC2","H2O","C2H2","Ca(OH)2"],co:[1,2,1,1],st:["s","l","g","s"],nr:2,k:0,g:2},
  {sp:["H2O2","H2O","O2"],co:[2,2,1],st:["l","l","g"],nr:1,k:0,g:2},
  {sp:["C6H12O6","O2","CO2","H2O"],co:[1,6,6,6],st:["s","g","g","l"],nr:2,k:0,g:1},
  {sp:["Fe","O2","Fe2O3"],co:[4,3,2],st:["s","g","s"],nr:2,k:2,g:1},
  {sp:["Mg","O2","MgO"],co:[2,1,2],st:["s","g","s"],nr:2,k:2,g:1},
  {sp:["NaHCO3","Na2CO3","H2O","CO2"],co:[2,1,1,1],st:["s","s","g","g"],nr:1,k:0,g:3},
  {sp:["C8H18","O2","CO2","H2O"],co:[2,25,16,18],st:["l","g","g","g"],nr:2,k:0,g:2},
  {sp:["Li3N","H2O","LiOH","NH3"],co:[1,3,3,1],st:["s","l","aq","g"],nr:2,k:0,g:3},
  {sp:["NH4NO3","N2O","H2O"],co:[1,1,2],st:["s","g","l"],nr:1,k:0,g:1}
];
/* all-gas reactions (water and methanol are gases at the temperatures used) */
const GRX=[
  {sp:["N2","H2","NH3"],co:[1,3,2]},{sp:["H2","O2","H2O"],co:[2,1,2]},{sp:["CO","O2","CO2"],co:[2,1,2]},{sp:["CH4","O2","CO2","H2O"],co:[1,2,1,2]},
  {sp:["C2H6","O2","CO2","H2O"],co:[2,7,4,6]},{sp:["SO2","O2","SO3"],co:[2,1,2]},{sp:["NH3","O2","NO","H2O"],co:[4,5,4,6]},{sp:["NO","O2","NO2"],co:[2,1,2]},
  {sp:["H2","Cl2","HCl"],co:[1,1,2]},{sp:["C4H10","O2","CO2","H2O"],co:[2,13,8,10]},{sp:["C2H4","O2","CO2","H2O"],co:[1,3,2,2]},{sp:["C2H2","O2","CO2","H2O"],co:[2,5,4,2]},
  {sp:["CO","H2","CH3OH"],co:[1,2,1]},{sp:["CO","H2","C4H10","H2O"],co:[4,9,1,4]},{sp:["CO","H2","C2H6","H2O"],co:[2,5,1,2]},{sp:["N2","O2","NO"],co:[1,1,2]},{sp:["H2S","O2","SO2","H2O"],co:[2,3,2,2]}
];
const term=(c,s,st)=>`${c!==1?c:""}${s}${st?`(${st})`:""}`;
const eqTeX=r=>{ const st=r.st||r.sp.map(()=>"g"); const nr=r.nr||2; const L=r.sp.slice(0,nr).map((s,i)=>term(r.co[i],s,st[i])).join(" + "), Rr=r.sp.slice(nr).map((s,i)=>term(r.co[nr+i],s,st[nr+i])).join(" + "); return (L+Rr).replace(/\s/g,"").length>30?`\\begin{aligned}&\\ce{${L} ->}\\\\&\\qquad\\ce{${Rr}}\\end{aligned}`:`\\ce{${L} -> ${Rr}}`; }; /* long equations go on two lines so they fit a phone */
const ratioT=(a,b)=>`\\frac{${a}}{${b}}`;

/* retry a generator (same seeded stream) until every 3-sf answer is unambiguous: below 999.5 and not rounding up to a power of ten */
const edgy=v=>{ const a=Math.abs(v); if(!(a>0)) return false; if(a>=999.5) return true; const e=Math.floor(Math.log10(a)); return Math.round(a/Math.pow(10,e-2))>=1000; };
const guard=f=>function(R,d){ let p; for(let i=0;i<60;i++){ p=f(R,d); const parts=p.parts||[{answer:p.answer}]; if(!parts.some(x=>x.answer.type==="num"&&x.answer.sf&&edgy(x.answer.value))) return p; } return p; };

M.chapter({
  id:"M6C2", module:"m6", n:2, num:"6.2", date:"2026-11-25", added:"2026-12-08", quiz:"PC8",
  title:"Molar mass, density and gas stoichiometry", pages:"5-7", sections:["6.1"],
  summary:"Measure a gas's mass, pressure, volume and temperature and $PV = nRT$ gives its moles, so its molar mass and density. In reactions, gas volumes turn into moles the same way, and when every gas is at the same $T$ and $P$, volume ratios equal mole ratios.",
  flags:[],
  formulas:[
    {id:"M6C2.f.molar-mass", name:"Molar mass from gas data", tex:"\\mathcal{M} = \\frac{m}{n} = \\frac{mRT}{PV}", note:"Find $n = PV/RT$ first, then divide the mass by it (Example 6-3). Script $\\mathcal{M}$ is molar mass in the notes.", ref:"p. 5",
      blank:{tex:"\\mathcal{M} = \\frac{m}{\\boxed{\\,?\\,}}", accept:["n","PV/RT","moles"]}},
    {id:"M6C2.f.density", name:"Molar mass and density", tex:"\\mathcal{M} = \\frac{dRT}{P}\\qquad d = \\frac{P\\mathcal{M}}{RT}", note:"From $PV = (m/\\mathcal{M})RT$ with $d = m/V$. With $R$ in L units, $d$ comes out in g L<sup>−1</sup>.", ref:"p. 5",
      blank:{tex:"\\mathcal{M} = \\frac{\\boxed{\\,?\\,}RT}{P}", accept:["d","density","ρ","rho"]}},
    {id:"M6C2.f.path", name:"Gas stoichiometry in three steps", tex:"V_A \\xrightarrow{\\;n = PV/RT\\;} n_A \\xrightarrow{\\;\\text{mole ratio}\\;} n_B \\xrightarrow{\\;m = n\\mathcal{M}\\;} m_B", kind:"rule", note:"1) convert to moles, 2) convert between moles with the coefficients, 3) convert from moles (Example 6-4). Run it backwards to go from a mass to a gas volume.", ref:"p. 6"},
    {id:"M6C2.f.volume-ratio", name:"Volume ratio equals mole ratio", tex:"\\frac{V_A}{V_B} = \\frac{n_A}{n_B}\\quad(\\text{same } T \\text{ and } P)", kind:"rule", note:"For gases measured at the same temperature and pressure, $V = n(RT/P)$ with the same $RT/P$ for every gas, so you can use the coefficients directly on litres (Example 6-5).", ref:"p. 7",
      blank:{tex:"\\frac{V_A}{V_B} = \\boxed{\\,?\\,}\\quad(\\text{same } T, P)", accept:["nA/nB","n_A/n_B","mole ratio","n_A / n_B"]}},
    {id:"M6C2.f.limiting", name:"Limiting reagent by volume", tex:"V_{\\text{product}} = \\min\\left(V_A\\frac{c_P}{c_A},\\ V_B\\frac{c_P}{c_B}\\right)", kind:"rule", note:"Work out the product each reactant could make; the smaller volume wins. Leftover excess $= V_{\\text{start}} - V_{\\text{used}}$.", ref:"p. 7"}
  ],
  glossary:[
    {id:"M6C2.t.molar-mass", term:"Molar mass, $\\mathcal{M}$", def:"Mass of one mole of a substance, in g mol<sup>−1</sup>. For a gas it can be measured from $m$, $P$, $V$ and $T$.", ref:"p. 5"},
    {id:"M6C2.t.density", term:"Gas density, $d$", def:"Mass per volume, usually g L<sup>−1</sup> for gases. $d = P\\mathcal{M}/RT$: it rises with pressure and molar mass and falls with temperature.", ref:"p. 5"},
    {id:"M6C2.t.volume-ratio", term:"Volume ratio", def:"For gases at the same $T$ and $P$, equal volumes hold equal moles, so reacting volumes are in the same ratio as the coefficients.", ref:"p. 7"},
    {id:"M6C2.t.limiting", term:"Limiting reagent", def:"The reactant that runs out first and sets the maximum product. For all-gas reactions you can find it with litres instead of moles.", ref:"p. 7"}
  ],
  figures:{
    dens:{title:"Gas density against molar mass", cap:"$d = P\\mathcal{M}/RT$ is a straight line through the origin: at a fixed $T$ and $P$, a gas's density is proportional to its molar mass. Raise $P$ and the line gets steeper; raise $T$ and it gets flatter. Molar masses from the data sheet.", ref:"p. 5",
      build(host,{PLOT,M}){
        let T=298, P=100;
        const ctl=PLOT.controls(host);
        PLOT.slider(ctl,{label:"Temperature, T (K)",min:200,max:600,step:5,value:T,oninput:v=>{ T=v; draw(); }});
        PLOT.slider(ctl,{label:"Pressure, P (kPa)",min:20,max:400,step:5,value:100,oninput:v=>{ P=v; draw(); }});
        const g=PLOT.graph(host,{x:[0,160],y:[0,12],xlabel:"molar mass (g/mol)",ylabel:"d (g/L)",label:"Density against molar mass"});
        const LIST=["He","CH4","N2","O2","CO2","SO2","Cl2","Kr","SF6"]; const pts=LIST.map(f=>({f,M:CH.mm(f),dot:null,lab:null}));
        let line=null; const out=PLOT.readout(host);
        function draw(){ if(line) line.remove(); line=g.fn(x=>P*x/(RK*T),{cls:"cv c"});
          pts.forEach(p=>{ const d=P*p.M/(RK*T); if(!p.dot){ p.dot=g.dot(p.M,Math.min(d,12),{filled:true}); p.lab=g.label(p.M,Math.min(d,12),p.f,{dx:5,dy:-6}); } else { p.dot.set(p.M,Math.min(d,12)); p.lab.set(p.M,Math.min(d,12)); } });
          const dC=P*CH.mm("CO2")/(RK*T); out.innerHTML=M.rich(`For $\\ce{CO2}$ ($${M.num(CH.mm("CO2"),2)}$ g/mol): $d = \\dfrac{(${P})(${M.num(CH.mm("CO2"),2)})}{(8.3145)(${T})} = ${M.toSig(dC,3)}\\ \\mathrm{g\\,L^{-1}}$. Air is about 29 g/mol, so gases to the right of 29 sink in air.`); }
        draw();
      }},
    bars:{title:"Limiting reagent by volume", cap:"$\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$, every gas at the same $T$ and $P$. Each bar is the volume of $\\ce{NH3}$ that reactant could make by itself. The shorter bar is the real yield, and the readout gives the leftover reactant. No moles needed.", ref:"p. 7",
      build(host,{PLOT,M}){
        let a=10, b=24; const ctl=PLOT.controls(host);
        PLOT.slider(ctl,{label:"Volume of N2 (L)",min:1,max:30,step:1,value:a,oninput:v=>{ a=v; draw(); }});
        PLOT.slider(ctl,{label:"Volume of H2 (L)",min:1,max:60,step:1,value:b,oninput:v=>{ b=v; draw(); }});
        const host2=document.createElement("div"); host.append(host2); const out=PLOT.readout(host);
        function draw(){ const fa=2*a, fb=2*b/3, lim=fa<=fb?0:1, prod=Math.min(fa,fb); const W=520,H=96, max=Math.max(fa,fb,1)*1.15, X=v=>120+v/max*(W-200);
          const bar=(y,v,t,on)=>`<text x="0" y="${y+15}">${t}</text><rect x="120" y="${y}" width="${Math.max(1,X(v)-120)}" height="22" rx="4" style="fill:var(--c);fill-opacity:${on?.85:.25};stroke:var(--c)"/><text x="${X(v)+6}" y="${y+15}">${M.num(v,2)} L NH3${on?" (limits)":""}</text>`;
          host2.innerHTML=`<svg viewBox="0 0 ${W} ${H}" class="fig" role="img" aria-label="Ammonia possible from each reactant">${bar(10,fa,"from N2",lim===0)}${bar(50,fb,"from H2",lim===1)}</svg>`;
          const left=lim===0?b-3*a:a-b/3;
          out.innerHTML=M.rich(lim===0&&Math.abs(fa-fb)<1e-9?`Exact ratio: ${a} L $\\ce{N2}$ and ${b} L $\\ce{H2}$ make ${M.num(prod,2)} L $\\ce{NH3}$ with nothing left.`:`${lim===0?"$\\ce{N2}$":"$\\ce{H2}$"} limits: ${M.num(prod,2)} L $\\ce{NH3}$. Left over: ${M.num(left,2)} L ${lim===0?"$\\ce{H2}$":"$\\ce{N2}$"} (used ${lim===0?`$3\\times${a}$`:`$${b}/3$`} = ${M.num(lim===0?3*a:b/3,2)} L).`); }
        draw();
      }}
  },
  gens:[
    {id:"M6C2.g.molar-mass", title:"Molar mass of a gas from P, V, T and mass", skill:"n = PV/RT, then M = m/n", ref:"p. 5",
      gen:guard(function(R,d){
        const [f,name]=R.pick(GASES); const Mt=mm(f); const C=conditions(R,d);
        const n0=R.real(0.008,0.12,4); const V=n0*Rof(C.route)*C.T/C.Pr; const vu=d===3&&V<1?"mL":"L";
        const Vx=+s3(vu==="mL"?V*1000:V), VL=vu==="mL"?Vx/1000:Vx; const m=+s3(n0*Mt);
        const n=C.Pr*VL/(Rof(C.route)*C.T), Mv=m/n;
        const others=R.shuffle(GASES.filter(([g])=>g!==f && Math.abs(mm(g)/Mt-1)>0.08)).slice(0,4).map(x=>x[0]);
        const opts=R.shuffle([f,...others]);
        const parts=[{label:"Molar mass",answer:{type:"num",value:Mv,unit:"g/mol",sf:3}}];
        if(d===3) parts.push({label:"Which gas is it most likely to be?",answer:{type:"mc",options:opts.map(x=>ce(x)),correct:opts.indexOf(f)}});
        return {prompt:`A ${s3(m)} g sample of a gas occupies ${vu==="mL"?`${s3(Vx)} mL`:`${s3(Vx)} L`} at ${C.Ttxt} and ${C.Ptxt}. What is the molar mass of the gas?${d===3?" Then pick the gas from the list.":""}`,
          parts, hint:"Find the moles from $n = PV/RT$ (litres, kelvin, $R$ to match the pressure unit). Molar mass $= m/n$.",
          steps:[...C.lines, ...(vu==="mL"?[`$V = ${q(Vx,3,"mL")} = ${q(VL,3,"L")}$`]:[]), `$n = \\frac{PV}{RT} = \\frac{(${M.num(C.Pr,4)})(${M.toSig(VL,3)})}{(${Rs(C.route)})(${M.num(C.T,2)})} = ${q(n,4,"mol")}$`, `$\\mathcal{M} = \\frac{m}{n} = \\frac{${s3(m)}\\ \\mathrm{g}}{${t4(n)}\\ \\mathrm{mol}} = ${q(Mv,3,"g/mol")}$`, ...(d===3?[`Closest match: $\\ce{${f}}$ (${name}), $${mmT(f)}\\ \\mathrm{g\\,mol^{-1}}$ from the data sheet.`]:[])],
          answerTeX:`$${q(Mv,3,"g/mol")}$${d===3?`, $\\ce{${f}}$`:""}`, verify:{values:[m*Rof(C.route)*C.T/(C.Pr*VL)]}};
      })},
    {id:"M6C2.g.density", title:"Gas density and molar mass", skill:"Use M = dRT/P both ways", ref:"p. 5",
      gen:guard(function(R,d){
        const [f,name]=R.pick(GASES); const Mt=mm(f); const C=conditions(R,d); const Rv=Rof(C.route);
        if(d===1){ const dv=C.Pr*Mt/(Rv*C.T);
          return {prompt:`What is the density of ${name}, $\\ce{${f}}$, at ${C.Ttxt} and ${C.Ptxt}? Give it in g/L.`, answer:{type:"num",value:dv,unit:"g/L",sf:3},
            hint:"Rearrange $\\mathcal{M} = dRT/P$ to $d = P\\mathcal{M}/RT$.", steps:[...C.lines,`$\\mathcal{M} = ${CH.mmWork(f)}$`,`$d = \\frac{P\\mathcal{M}}{RT} = \\frac{(${M.num(C.Pr,4)})(${mmT(f)})}{(${Rs(C.route)})(${M.num(C.T,2)})} = ${q(dv,3,"g/L")}$`],
            answerTeX:`$${q(dv,3,"g/L")}$`, verify:{value:(C.Pr*(C.route==="kPa"?1000:101325))*(Mt/1000)/((C.route==="kPa"?RK:RA*101.325)*C.T)}}; }
        if(d===2){ const dx=+s3(C.Pr*Mt/(Rv*C.T)); const Mv=dx*Rv*C.T/C.Pr;
          return {prompt:`An unknown gas has a density of ${s3(dx)} g/L at ${C.Ttxt} and ${C.Ptxt}. What is its molar mass?`, answer:{type:"num",value:Mv,unit:"g/mol",sf:3},
            hint:"$\\mathcal{M} = \\frac{dRT}{P}$ with $d$ in g/L, so $R$ must use litres.", steps:[...C.lines,`$\\mathcal{M} = \\frac{dRT}{P} = \\frac{(${s3(dx)})(${Rs(C.route)})(${M.num(C.T,2)})}{${M.num(C.Pr,4)}} = ${q(Mv,3,"g/mol")}$`,`This is close to $\\ce{${f}}$ (${mmT(f)} g/mol).`],
            answerTeX:`$${q(Mv,3,"g/mol")}$`, verify:{value:dx/(C.Pr/(Rv*C.T))}}; }
        const dx=R.sig(0.500,6.00,3); const Pans=dx*Rv*C.T/Mt; const unit=C.route==="kPa"?"kPa":"atm";
        return {prompt:`At ${C.Ttxt}, what pressure (in ${unit}) gives ${name}, $\\ce{${f}}$, a density of ${s3(dx)} g/L?`, answer:{type:"num",value:Pans,unit,sf:3},
          hint:"Solve $\\mathcal{M} = dRT/P$ for $P$: $P = dRT/\\mathcal{M}$.", steps:[C.lines[1],`$\\mathcal{M} = ${CH.mmWork(f)}$`,`$R = ${RT_(C.route)}$ gives the pressure in ${unit}.`,`$P = \\frac{dRT}{\\mathcal{M}} = \\frac{(${s3(dx)})(${Rs(C.route)})(${M.num(C.T,2)})}{${mmT(f)}} = ${q(Pans,3,unit)}$`],
          answerTeX:`$${q(Pans,3,unit)}$`, verify:{value:dx*C.T*Rv/Mt}};
      })},
    {id:"M6C2.g.mass-volume", title:"Mass of a solid or liquid to volume of gas", skill:"Three-step gas stoichiometry", ref:"pp. 5-6",
      gen:guard(function(R,d){
        const r=R.pick(RXN); const K=r.sp[r.k], G=r.sp[r.g]; const C=conditions(R,d); const Rv=Rof(C.route);
        const gasIsReactant=r.g<r.nr, kIsReactant=r.k<r.nr;
        const Vt=R.real(0.8,30,2); const nG0=C.Pr*Vt/(Rv*C.T); const nK0=nG0*r.co[r.k]/r.co[r.g];
        const eq=eqTeX(r);
        if(d<3){ const m=+s3(nK0*mm(K)); const nK=m/mm(K), nG=nK*r.co[r.g]/r.co[r.k], V=nG*Rv*C.T/C.Pr;
          return {prompt:`$$${eq}$$ What volume of $\\ce{${G}}$, measured at ${C.Ttxt} and ${C.Ptxt}, is ${gasIsReactant?"consumed":"produced"} when ${s3(m)} g of $\\ce{${K}}$ ${kIsReactant?"reacts":"forms"}?`,
            answer:{type:"num",value:V,unit:"L",sf:3},
            hint:"To moles ($m/\\mathcal{M}$), between moles (coefficients), from moles ($V = nRT/P$).",
            steps:[`1) To moles: $\\mathcal{M}_{\\ce{${K}}} = ${CH.mmWork(K)}$; $n = \\frac{${s3(m)}}{${mmT(K)}} = ${q(nK,4,"mol")}$`,`2) Between moles: $n_{\\ce{${G}}} = ${t4(nK)}\\times\\frac{${r.co[r.g]}}{${r.co[r.k]}} = ${q(nG,4,"mol")}$`,`3) From moles: ${C.lines.join(", ")}`,`$V = \\frac{nRT}{P} = \\frac{(${t4(nG)})(${Rs(C.route)})(${M.num(C.T,2)})}{${M.num(C.Pr,4)}} = ${q(V,3,"L")}$`],
            answerTeX:`$${q(V,3,"L")}$`, verify:{value:(m/mm(K))*(r.co[r.g]/r.co[r.k])*(C.route==="kPa"?RK:RA*101.325)*C.T/(C.Pr*(C.route==="kPa"?1000:101325))*1000}}; }
        const vu=Vt<2?"mL":"L"; const Vx=+s3(vu==="mL"?Vt*1000:Vt), VL=vu==="mL"?Vx/1000:Vx;
        const nG=C.Pr*VL/(Rv*C.T), nK=nG*r.co[r.k]/r.co[r.g], m=nK*mm(K);
        return {prompt:`$$${eq}$$ What mass of $\\ce{${K}}$ ${kIsReactant?"must react":"forms"} ${kIsReactant?"to "+(gasIsReactant?"use up":"give"):"when"} ${vu==="mL"?`${s3(Vx)} mL`:`${s3(Vx)} L`} of $\\ce{${G}}$, measured at ${C.Ttxt} and ${C.Ptxt}${kIsReactant?"":(gasIsReactant?", is consumed":", is produced")}?`,
          answer:{type:"num",value:m,unit:"g",sf:3},
          hint:"This is Example 6-4's direction: gas volume to moles with $n = PV/RT$, then the coefficients, then grams.",
          steps:[`1) To moles: ${C.lines.join(", ")}${vu==="mL"?`, $V = ${q(VL,3,"L")}$`:""}`,`$n_{\\ce{${G}}} = \\frac{PV}{RT} = \\frac{(${M.num(C.Pr,4)})(${M.toSig(VL,3)})}{(${Rs(C.route)})(${M.num(C.T,2)})} = ${q(nG,4,"mol")}$`,`2) Between moles: $n_{\\ce{${K}}} = ${t4(nG)}\\times\\frac{${r.co[r.k]}}{${r.co[r.g]}} = ${q(nK,4,"mol")}$`,`3) From moles: $m = n\\mathcal{M} = ${t4(nK)}\\times${mmT(K)} = ${q(m,3,"g")}$`],
          answerTeX:`$${q(m,3,"g")}$`, verify:{value:(C.Pr*(C.route==="kPa"?1000:101325))*(VL/1000)/((C.route==="kPa"?RK:RA*101.325)*C.T)/r.co[r.g]*r.co[r.k]*mm(K)}};
      })},
    {id:"M6C2.g.volume-ratio", title:"Volume of one gas from the volume of another", skill:"Volume ratio = mole ratio at the same T and P", ref:"p. 7",
      gen:guard(function(R,d){
        const r=R.pick(GRX); let i,j; do{ i=R.int(0,r.sp.length-1); j=R.int(0,r.sp.length-1); }while(i===j||(d===1&&r.co[i]===r.co[j]));
        const A=r.sp[i], B=r.sp[j], eq=eqTeX(r); const verbA=i<2?"reacts":"forms", verbB=j<2?"consumed":"produced";
        if(d===2 && R.int(0,1)===0){ const ratio=r.co[j]/r.co[i];
          return {prompt:`$$${eq}$$ How many litres of $\\ce{${B}}$ are ${verbB} for every litre of $\\ce{${A}}$ that ${verbA}? All gases are at the same temperature and pressure.`, answer:{type:"num",value:ratio,unit:"L",sf:3},
            hint:"At the same $T$ and $P$, litres react in the same ratio as moles: use the coefficients.", steps:[`$\\frac{V_{\\ce{${B}}}}{V_{\\ce{${A}}}} = \\frac{n_{\\ce{${B}}}}{n_{\\ce{${A}}}} = ${ratioT(r.co[j],r.co[i])}$`,`So $${r.co[j]}/${r.co[i]} = ${M.toSig(ratio,3)}$ L of $\\ce{${B}}$ per litre of $\\ce{${A}}$.`],
            answerTeX:`$${q(ratio,3,"L")}$`, verify:{value:1*r.co[j]/r.co[i]}}; }
        const VA=R.sig(1.00,60.0,3);
        if(d<3){ const VB=VA*r.co[j]/r.co[i];
          return {prompt:`$$${eq}$$ ${s3(VA)} L of $\\ce{${A}}$ ${verbA}. What volume of $\\ce{${B}}$ is ${verbB}? Both volumes are measured at the same temperature (above 100 °C) and pressure.`, answer:{type:"num",value:VB,unit:"L",sf:3},
            hint:"Same $T$ and $P$: skip the moles and use the coefficients on litres (p. 7).", steps:[`$\\frac{V_{\\ce{${B}}}}{V_{\\ce{${A}}}} = ${ratioT(r.co[j],r.co[i])}$`,`$V_{\\ce{${B}}} = ${s3(VA)}\\times${ratioT(r.co[j],r.co[i])} = ${q(VB,3,"L")}$`],
            answerTeX:`$${q(VB,3,"L")}$`, verify:{value:VA/r.co[i]*r.co[j]}}; }
        /* d3: the product is measured at different conditions */
        const t1=R.int(110,400), P1=R.sig(0.900,3.00,3), t2=R.int(110,400); let P2; do{ P2=R.sig(0.500,3.00,3); }while(Math.abs(P2/P1-1)<0.1);
        const V1=VA*r.co[j]/r.co[i]; const V2=V1*(P1/P2)*((t2+273.15)/(t1+273.15));
        return {prompt:`$$${eq}$$ ${s3(VA)} L of $\\ce{${A}}$ at ${t1} °C and ${s3(P1)} atm ${verbA}. What volume does the $\\ce{${B}}$ that is ${verbB} occupy at ${t2} °C and ${s3(P2)} atm?`, answer:{type:"num",value:V2,unit:"L",sf:3},
          hint:"First use the coefficients at the starting conditions. Then move that gas to the new conditions with $P_1V_1/T_1 = P_2V_2/T_2$.",
          steps:[`At ${t1} °C and ${s3(P1)} atm: $V_{\\ce{${B}}} = ${s3(VA)}\\times${ratioT(r.co[j],r.co[i])} = ${q(V1,4,"L")}$`,`$T_1 = ${M.num(t1+273.15,2)}\\ \\mathrm{K}$, $T_2 = ${M.num(t2+273.15,2)}\\ \\mathrm{K}$`,`$V_2 = ${t4(V1)}\\times\\frac{${s3(P1)}}{${s3(P2)}}\\times\\frac{${M.num(t2+273.15,2)}}{${M.num(t1+273.15,2)}} = ${q(V2,3,"L")}$`],
          answerTeX:`$${q(V2,3,"L")}$`, verify:{value:(P1*VA/(RA*(t1+273.15)))*r.co[j]/r.co[i]*RA*(t2+273.15)/P2}};
      })},
    {id:"M6C2.g.limiting-volume", title:"Limiting reagent with gas volumes", skill:"Compare product volumes, then find the leftover", ref:"p. 7",
      gen:guard(function(R,d){
        let r,VA,VB,fa,fb,p; for(;;){ r=R.pick(d===1?GRX.filter(x=>x.sp.length===3):GRX); p=R.int(2,r.sp.length-1); VA=R.sig(5.0,40.0,3); VB=R.sig(5.0,60.0,3); fa=VA*r.co[p]/r.co[0]; fb=VB*r.co[p]/r.co[1]; if(Math.abs(fa/fb-1)>0.08) break; }
        const A=r.sp[0], B=r.sp[1], P=r.sp[p], lim=fa<fb?0:1, prod=Math.min(fa,fb), ex=lim===0?B:A, exStart=lim===0?VB:VA, used=lim===0?VA*r.co[1]/r.co[0]:VB*r.co[0]/r.co[1], left=exStart-used;
        const T=R.int(150,750), Pa=R.sig(0.800,2.50,3);
        const parts=[{label:`Maximum volume of $\\ce{${P}}$`,answer:{type:"num",value:prod,unit:"L",sf:3}},{label:"Limiting reagent",answer:{type:"mc",options:[ce(A),ce(B)],correct:lim}}];
        if(d>1) parts.push({label:`Volume of $\\ce{${ex}}$ left over`,answer:{type:"num",value:left,unit:"L",sf:3}});
        return {prompt:`$$${eqTeX(r)}$$ ${s3(VA)} L of $\\ce{${A}}$ and ${s3(VB)} L of $\\ce{${B}}$ react, all volumes measured at ${T} °C and ${s3(Pa)} atm. What is the maximum volume of $\\ce{${P}}$ that can form${d>1?", and how much of the excess reactant is left":""}?`,
          parts, hint:"Work out the product volume each reactant could make with the coefficients. The smaller one is the answer and that reactant is limiting.",
          steps:[`From $\\ce{${A}}$: $${s3(VA)}\\times${ratioT(r.co[p],r.co[0])} = ${q(fa,4,"L")}$ $\\ce{${P}}$`,`From $\\ce{${B}}$: $${s3(VB)}\\times${ratioT(r.co[p],r.co[1])} = ${q(fb,4,"L")}$ $\\ce{${P}}$`,`$\\ce{${lim===0?A:B}}$ gives less, so it limits: $${q(prod,3,"L")}$ of $\\ce{${P}}$. The temperature and pressure are not needed, only that they are the same for every gas.`,
            ...(d>1?[`$\\ce{${ex}}$ used: $${s3(lim===0?VA:VB)}\\times${ratioT(r.co[lim===0?1:0],r.co[lim])} = ${q(used,4,"L")}$`,`Left: $${s3(exStart)} - ${t4(used)} = ${q(left,3,"L")}$`]:[])],
          answerTeX:`$${q(prod,3,"L")}$ of $\\ce{${P}}$; $\\ce{${lim===0?A:B}}$ limits${d>1?`; $${q(left,3,"L")}$ of $\\ce{${ex}}$ left`:""}`, verify:{values:[Math.min(VA/r.co[0],VB/r.co[1])*r.co[p],null,d>1?(lim===0?VB-VA/r.co[0]*r.co[1]:VA-VB/r.co[1]*r.co[0]):null]}};
      })}
  ],
  exam:[
    {id:"M6C2.q1", ref:"p. 5", q:"A 1.25 g sample of a gas occupies 0.500 L at 25 °C and 105 kPa. What is its molar mass?", opts:[["59.0 g mol<sup>−1</sup>",true,"$n = \\frac{(105)(0.500)}{(8.3145)(298.15)} = 0.02118$ mol; $\\mathcal{M} = 1.25/0.02118 = 59.0$ g mol<sup>−1</sup>."],["4.95 g mol<sup>−1</sup>",false,"This used $T = 25$. Convert to kelvin: 298.15 K."],["0.0590 g mol<sup>−1</sup>",false,"This used 500 mL in place of 0.500 L."],["0.583 g mol<sup>−1</sup>",false,"This used $R = 0.082058$ with the pressure in kPa. The units of $R$ must match the pressure."],["0.0169 g mol<sup>−1</sup>",false,"This is $n/m$, upside down. Molar mass is grams per mole."]]},
    {id:"M6C2.q2", ref:"p. 5", q:"What is the density of $\\ce{CO2(g)}$ at 27 °C and 1.00 atm?", opts:[["1.79 g L<sup>−1</sup>",true,"$d = \\frac{P\\mathcal{M}}{RT} = \\frac{(1.00)(44.01)}{(0.082058)(300.15)} = 1.79$ g L<sup>−1</sup>"],["19.9 g L<sup>−1</sup>",false,"This used $T = 27$ instead of 300.15 K."],["0.560 g L<sup>−1</sup>",false,"This is $RT/\\mathcal{M}$, the reciprocal. $d = P\\mathcal{M}/RT$."],["0.0176 g L<sup>−1</sup>",false,"This used $R = 8.3145$ with the pressure in atm."],["44.0 g L<sup>−1</sup>",false,"That is the molar mass. Density also depends on $P$ and $T$."]]},
    {id:"M6C2.q3", ref:"p. 5", q:"Five gases are held at the same temperature and pressure. Which has the greatest density?", opts:[["$\\ce{SO2}$",true,"$d = P\\mathcal{M}/RT$, so at equal $T$ and $P$ density follows molar mass: $\\ce{SO2}$ is 64.07 g mol<sup>−1</sup>."],["$\\ce{CH4}$",false,"16.04 g mol<sup>−1</sup>: the least dense here."],["$\\ce{Ne}$",false,"20.18 g mol<sup>−1</sup>."],["$\\ce{N2}$",false,"28.02 g mol<sup>−1</sup>."],["$\\ce{CO2}$",false,"44.01 g mol<sup>−1</sup>: dense, but less than $\\ce{SO2}$."]]},
    {id:"M6C2.q4", ref:"pp. 5-6", q:"$\\ce{2KClO3(s) -> 2KCl(s) + 3O2(g)}$. What volume of $\\ce{O2}$, measured at 30 °C and 100. kPa, forms when 5.00 g of $\\ce{KClO3}$ decomposes? ($\\mathcal{M}_{\\ce{KClO3}} = 122.55$ g mol<sup>−1</sup>)", opts:[["1.54 L",true,"$n_{\\ce{KClO3}} = 5.00/122.55 = 0.04080$ mol; $n_{\\ce{O2}} = 0.04080\\times\\frac32 = 0.06120$ mol; $V = \\frac{(0.06120)(8.3145)(303.15)}{100.} = 1.54$ L."],["1.03 L",false,"This skipped the mole ratio (3 mol $\\ce{O2}$ per 2 mol $\\ce{KClO3}$)."],["0.686 L",false,"The mole ratio is upside down: multiply by 3/2, not 2/3."],["0.153 L",false,"This used $T = 30$ instead of 303.15 K."],["0.0152 L",false,"This used $R = 0.082058$ with the pressure in kPa."]]},
    {id:"M6C2.q5", ref:"p. 7", q:"$\\ce{2C2H6(g) + 7O2(g) -> 4CO2(g) + 6H2O(g)}$. At constant temperature and pressure, how many litres of $\\ce{CO2}$ form for each litre of $\\ce{O2}$ used?", opts:[["0.571 L",true,"Volume ratio = mole ratio: $4/7 = 0.571$."],["1.75 L",false,"That is $7/4$, the ratio upside down."],["2.00 L",false,"That is $\\ce{CO2}$ per $\\ce{C2H6}$ (4/2)."],["0.857 L",false,"That is $\\ce{H2O}$ per $\\ce{O2}$ (6/7)."],["1.00 L",false,"Equal volumes would need equal coefficients."]]},
    {id:"M6C2.q6", ref:"p. 7", q:"$\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$. 10.0 L of $\\ce{N2}$ and 24.0 L of $\\ce{H2}$, at the same temperature and pressure, react as far as possible. What is the maximum volume of $\\ce{NH3}$, at the same conditions?", opts:[["16.0 L",true,"From $\\ce{N2}$: $10.0\\times2 = 20.0$ L. From $\\ce{H2}$: $24.0\\times\\frac23 = 16.0$ L. $\\ce{H2}$ limits."],["20.0 L",false,"That assumes $\\ce{N2}$ limits. $\\ce{H2}$ runs out first: 10.0 L $\\ce{N2}$ would need 30.0 L $\\ce{H2}$."],["34.0 L",false,"Volumes of reactants do not simply add to give the product."],["8.00 L",false,"This used $\\frac13$ instead of $\\frac23$ for $\\ce{NH3}$ per $\\ce{H2}$."],["36.0 L",false,"The ratio is upside down: $\\ce{NH3}/\\ce{H2} = 2/3$, not $3/2$."]]},
    {id:"M6C2.q7", ref:"p. 7", q:"$\\ce{2CO(g) + O2(g) -> 2CO2(g)}$. 18.0 L of $\\ce{CO}$ and 12.0 L of $\\ce{O2}$ react at constant temperature and pressure. How much of the excess reactant is left?", opts:[["3.0 L of $\\ce{O2}$",true,"$\\ce{CO}$ limits: 18.0 L $\\ce{CO}$ uses $18.0/2 = 9.0$ L $\\ce{O2}$, leaving $12.0 - 9.0 = 3.0$ L."],["6.0 L of $\\ce{CO}$",false,"$\\ce{CO}$ is the limiting reagent, so none of it is left."],["6.0 L of $\\ce{O2}$",false,"This used a 1:1 ratio. Each litre of $\\ce{O2}$ reacts with 2 L of $\\ce{CO}$."],["9.0 L of $\\ce{O2}$",false,"That is the $\\ce{O2}$ used, not the $\\ce{O2}$ left."],["None: the reactants are in the exact ratio",false,"The exact ratio would be 18.0 L $\\ce{CO}$ to 9.0 L $\\ce{O2}$."]]},
    {id:"M6C2.q8", ref:"p. 5", multi:true, q:"Which statements about the density of an ideal gas are true? Select all that apply.", opts:[["At constant temperature, doubling the pressure doubles the density.",true,"$d = P\\mathcal{M}/RT$: $d \\propto P$."],["Heating a gas at constant pressure lowers its density.",true,"$d \\propto 1/T$: the gas expands, so the same mass fills more volume."],["At the same $T$ and $P$, a gas with a larger molar mass is denser.",true,"$d \\propto \\mathcal{M}$."],["All gases have the same density at the same $T$ and $P$.",false,"They have the same moles per litre, not the same grams per litre."],["Density does not depend on temperature, because the mass does not change.",false,"The volume changes with $T$, so $m/V$ does too."]]}
  ],
  steps:[
    {type:"read", title:"Counting molecules with a pressure gauge", ref:"p. 5", body:"<p>You can't count gas molecules directly, but $PV = nRT$ counts them for you. Measure $P$, $V$ and $T$ and you know $n$. Weigh the same sample and you know its mass. Mass divided by moles is the molar mass: $$\\mathcal{M} = \\frac{m}{n},\\qquad n = \\frac{PV}{RT}$$</p><p>It is like finding the mass of one marble by weighing a bag and counting how many marbles are in it. The gas law does the counting.</p>"},
    {type:"example", title:"Identify a gas from its molar mass", ref:"p. 5 (like Example 6-3)", ex:{q:"A 0.815 g sample of a gas fills a 375 mL bulb at 45 °C and 98.5 kPa. What is its molar mass, and which of $\\ce{C2H6}$, $\\ce{C3H8}$ and $\\ce{C4H10}$ could it be?", steps:[
      {t:"$V = 375\\ \\mathrm{mL} = 0.375\\ \\mathrm{L}$; $T = 45 + 273.15 = 318.15\\ \\mathrm{K}$",why:"Litres and kelvin for $R = 8.3145$, which matches kPa."},
      {t:"$n = \\frac{PV}{RT} = \\frac{(98.5)(0.375)}{(8.3145)(318.15)} = 0.013964\\ \\mathrm{mol}$",why:"Step 1: moles from the gas law."},
      {t:"$\\mathcal{M} = \\frac{m}{n} = \\frac{0.815\\ \\mathrm{g}}{0.013964\\ \\mathrm{mol}} = 58.4\\ \\mathrm{g\\,mol^{-1}}$",why:"Step 2: grams per mole."},
      {t:"$\\ce{C2H6}$: 30.07, $\\ce{C3H8}$: 44.09, $\\ce{C4H10}$: 58.12 g mol<sup>−1</sup>",why:"Data-sheet masses. Butane is the match."}], ans:"$\\mathcal{M} = 58.4\\ \\mathrm{g\\,mol^{-1}}$, so the gas is $\\ce{C4H10}$."}},
    {type:"try", title:"Molar mass from gas data", gen:"M6C2.g.molar-mass"},
    {type:"read", title:"Density and molar mass are linked", ref:"p. 5", body:"<p>Put $n = m/\\mathcal{M}$ into the gas law: $PV = \\frac{m}{\\mathcal{M}}RT$. Then $\\frac{m}{V}$ is the density $d$, and $$\\mathcal{M} = \\frac{dRT}{P}\\qquad\\text{or}\\qquad d = \\frac{P\\mathcal{M}}{RT}$$</p><p>At the same $T$ and $P$, every gas has the same number of moles per litre. So the gas with heavier molecules is denser. That is why a $\\ce{CO2}$ (44 g/mol) cloud from dry ice sinks to the floor, and a helium (4 g/mol) balloon rises in air (about 29 g/mol).</p>"},
    {type:"explore", title:"Density follows molar mass", fig:"dens", ref:"p. 5", body:"<p>Every gas sits on the same straight line. Squeeze (raise $P$) and they all get denser; heat them and they all get less dense. The order never changes: at equal $T$ and $P$ density is decided by molar mass alone.</p>"},
    {type:"try", title:"Density both ways", gen:"M6C2.g.density"},
    {type:"read", title:"Gas stoichiometry: to moles, between moles, from moles", ref:"p. 6", body:"<p>Reactions run on moles, not on litres or grams. When a gas is involved, $PV = nRT$ is the bridge between its volume and its moles:</p><div class=\"box def\"><b class=\"t\">Three steps (Example 6-4)</b>1) <b>To moles</b>: grams $\\div\\,\\mathcal{M}$, or gas volume with $n = PV/RT$.<br>2) <b>Between moles</b>: multiply by the coefficient ratio, wanted over given.<br>3) <b>From moles</b>: moles $\\times\\,\\mathcal{M}$ for grams, or $V = nRT/P$ for a gas.</div><p>The conditions $T$ and $P$ belong only to the gas. Use them in step 1 or step 3, wherever the gas is.</p>"},
    {type:"example", title:"Mass of a metal to volume of hydrogen", ref:"p. 6 (like Example 6-4)", ex:{q:"$$\\begin{aligned}&\\ce{2Al(s) + 6HCl(aq) ->}\\\\&\\qquad\\ce{2AlCl3(aq) + 3H2(g)}\\end{aligned}$$. What volume of $\\ce{H2}$, collected at 24 °C and 0.975 atm, forms when 1.35 g of aluminum reacts completely?", steps:[
      {t:"1) $n_{\\ce{Al}} = \\frac{1.35\\ \\mathrm{g}}{26.98\\ \\mathrm{g\\,mol^{-1}}} = 0.050037\\ \\mathrm{mol}$",why:"To moles, with the data-sheet mass of Al."},
      {t:"2) $n_{\\ce{H2}} = 0.050037\\times\\frac{3}{2} = 0.075056\\ \\mathrm{mol}$",why:"3 mol $\\ce{H2}$ per 2 mol $\\ce{Al}$."},
      {t:"3) $T = 24 + 273.15 = 297.15\\ \\mathrm{K}$; $R = 0.082058$ because $P$ is in atm",why:"Now the gas law, from moles to volume."},
      {t:"$V = \\frac{nRT}{P} = \\frac{(0.075056)(0.082058)(297.15)}{0.975} = 1.88\\ \\mathrm{L}$",why:"About 1.9 L of gas from a little over a gram of metal."}], ans:"$V_{\\ce{H2}} = 1.88\\ \\mathrm{L}$"}},
    {type:"try", title:"Mass to gas volume", gen:"M6C2.g.mass-volume"},
    {type:"try", title:"Gas volume to mass", gen:"M6C2.g.mass-volume", diff:3},
    {type:"read", title:"Same T and P: litres act like moles", ref:"p. 7", body:"<p>If every gas in a reaction is measured at the same $T$ and $P$, then $V = n\\left(\\frac{RT}{P}\\right)$ with the same bracket for all of them. Volume is just moles times a constant, so $$\\frac{V_A}{V_B} = \\frac{n_A}{n_B}$$ You can skip the \"to moles\" and \"from moles\" steps and use the coefficients on litres directly. In $\\ce{N2 + 3H2 -> 2NH3}$, 1 L of $\\ce{N2}$ reacts with 3 L of $\\ce{H2}$ to give 2 L of $\\ce{NH3}$.</p><p>The temperature and pressure numbers drop out. If a question gives them, they are there to tell you the conditions match.</p>"},
    {type:"try", title:"Volume ratios", gen:"M6C2.g.volume-ratio"},
    {type:"explore", title:"Find the limiting reagent with litres", fig:"bars", ref:"p. 7", body:"<p>Set 10 L of $\\ce{N2}$ and 24 L of $\\ce{H2}$. $\\ce{N2}$ alone could make 20 L of $\\ce{NH3}$, $\\ce{H2}$ alone only 16 L, so $\\ce{H2}$ limits. Then try 10 L and 30 L: the exact 1 : 3 ratio, nothing left over.</p>"},
    {type:"mcq", title:"Which runs out?", q:"$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)}$. 6.0 L of $\\ce{CH4}$ and 10.0 L of $\\ce{O2}$ react at the same $T$ and $P$. Which is limiting, and what volume of $\\ce{CO2}$ forms?", opts:[["$\\ce{O2}$ limits; 5.0 L of $\\ce{CO2}$",true,"From $\\ce{CH4}$: 6.0 L $\\ce{CO2}$. From $\\ce{O2}$: $10.0/2 = 5.0$ L. $\\ce{O2}$ gives less."],["$\\ce{CH4}$ limits; 6.0 L of $\\ce{CO2}$",false,"6.0 L $\\ce{CH4}$ would need 12.0 L $\\ce{O2}$, and there is only 10.0 L."],["$\\ce{O2}$ limits; 10.0 L of $\\ce{CO2}$",false,"Each 2 L of $\\ce{O2}$ gives only 1 L of $\\ce{CO2}$."],["$\\ce{CH4}$ limits; 3.0 L of $\\ce{CO2}$",false,"$\\ce{CH4}$ is in excess, and $\\ce{CH4}$ to $\\ce{CO2}$ is 1 : 1."]], after:"1.0 L of $\\ce{CH4}$ is left over: 5.0 L of it reacted with the 10.0 L of $\\ce{O2}$."},
    {type:"try", title:"Limiting reagent by volume", gen:"M6C2.g.limiting-volume", diff:2},
    {type:"firstline", title:"Find the first mistake", q:"$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$. A student finds the volume of $\\ce{CO2}$ at 25 °C and 101 kPa from 2.50 g of $\\ce{CaCO3}$:", lines:["$n_{\\ce{CaCO3}} = 2.50/100.09 = 0.02498\\ \\mathrm{mol}$","$n_{\\ce{CO2}} = 0.02498\\ \\mathrm{mol}$ (1 : 1)","$V = \\frac{(0.02498)(8.3145)(25)}{101}$","$V = 0.0514\\ \\mathrm{L}$"], wrong:2, why:"The temperature must be in kelvin: $T = 298.15$ K, so $V = 0.613$ L."},
    {type:"formulas", title:"Equations and rules"}
  ]
});
})();
