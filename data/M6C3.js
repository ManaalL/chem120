/* Chapter 6.3 (Fri Nov 27): Gas mixtures and partial pressures. Course notes Module 6, pp. 8-10 (section 6.1).
   Partial pressure P_A = x_A P_tot, mole fraction, the sum of partial pressures, PV = nRT for one gas or the whole mixture,
   partial volume, Example 6-6 (gas mixture from a decomposition) and Example 6-7 (two-gas mixture from its mass).
   R values and molar masses: data sheet. */
(function(){
const M=C120, CH=M.chem;
const RK=8.3145, RA=0.082058;
const q=(v,sf,u)=>M.qty(v,sf,u), s3=v=>M.toSig(v,3), t4=v=>M.numTeX(v,4);
const mm=f=>CH.mm(f), mmT=f=>{ const s=mm(f).toFixed(3); return s.endsWith("0")?mm(f).toFixed(2):s; };
const txtC=t=>`${t<0?"−"+(-t):t} °C`;
const ce=f=>`$\\ce{${f}}$`;
const MIX=["He","Ne","Ar","Kr","N2","O2","H2","CO2","CH4","CO","N2O","C2H6","SO2"];
const list=a=>a.length<3?a.join(" and "):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
/* decompositions into gas mixtures: solid, coefficients, gas products [formula, coeff] (and other products for the equation) */
const DEC=[
  {s:"NH4NO3",c:2,gas:[["N2",2],["O2",1],["H2O",4]],other:[]},
  {s:"(NH4)2Cr2O7",c:1,gas:[["N2",1],["H2O",4]],other:[["Cr2O3",1]]},
  {s:"NaHCO3",c:2,gas:[["H2O",1],["CO2",1]],other:[["Na2CO3",1]]},
  {s:"NH4HCO3",c:1,gas:[["NH3",1],["H2O",1],["CO2",1]],other:[]},
  {s:"Pb(NO3)2",c:2,gas:[["NO2",4],["O2",1]],other:[["PbO",2]]},
  {s:"Cu(NO3)2",c:2,gas:[["NO2",4],["O2",1]],other:[["CuO",2]]},
  {s:"(NH4)2CO3",c:1,gas:[["NH3",2],["CO2",1],["H2O",1]],other:[]}
];
const decEq=r=>{ const t=(c,f,st)=>`${c!==1?c:""}${f}(${st})`; const lhs=t(r.c,r.s,"s"), rhs=[...r.other.map(([f,c])=>t(c,f,"s")),...r.gas.map(([f,c])=>t(c,f,"g"))].join(" + "); return (lhs+rhs).replace(/\s/g,"").length>30?`\\begin{aligned}&\\ce{${lhs} ->}\\\\&\\qquad\\ce{${rhs}}\\end{aligned}`:`\\ce{${lhs} -> ${rhs}}`; }; /* long equations go on two lines so they fit a phone */

/* retry a generator (same seeded stream) until every 3-sf answer is unambiguous: below 999.5 and not rounding up to a power of ten */
const edgy=v=>{ const a=Math.abs(v); if(!(a>0)) return false; if(a>=999.5) return true; const e=Math.floor(Math.log10(a)); return Math.round(a/Math.pow(10,e-2))>=1000; };
const guard=f=>function(R,d){ let p; for(let i=0;i<60;i++){ p=f(R,d); const parts=p.parts||[{answer:p.answer}]; if(!parts.some(x=>x.answer.type==="num"&&x.answer.sf&&edgy(x.answer.value))) return p; } return p; };

M.chapter({
  id:"M6C3", module:"m6", n:3, num:"6.3", date:"2026-11-27", added:"2026-12-08", quiz:"PC8",
  title:"Gas mixtures and partial pressures", pages:"8-10", sections:["6.1"],
  summary:"In a mixture of ideal gases each gas pushes on the walls as if it were alone. Its share of the total pressure is its share of the moles: $P_A = x_A P_{tot}$, and the partial pressures add up to the total.",
  flags:[],
  formulas:[
    {id:"M6C3.f.partial", name:"Partial pressure", tex:"P_A = \\left(\\frac{n_A}{n_{tot}}\\right)P_{tot} = x_A P_{tot}", note:"$x_A = n_A/n_{tot}$ is the mole fraction of A, with $n_{tot} = n_A + n_B + n_C + \\dots$", ref:"p. 8",
      blank:{tex:"P_A = \\boxed{\\,?\\,}\\,P_{tot}", accept:["x_A","xA","nA/ntot","n_A/n_tot","mole fraction","χA","X_A"]}},
    {id:"M6C3.f.mole-fraction", name:"Mole fraction", tex:"x_A = \\frac{n_A}{n_{tot}} = \\frac{P_A}{P_{tot}},\\qquad x_A + x_B + x_C + \\dots = 1", note:"The second form follows from the first formula. Volume percent of an ideal gas mixture is the mole fraction times 100 (Example 6-7).", ref:"p. 8",
      blank:{tex:"x_A = \\frac{n_A}{\\boxed{\\,?\\,}}", accept:["ntot","n_tot","n total","total moles"]}},
    {id:"M6C3.f.dalton", name:"Partial pressures add up", tex:"P_A + P_B + P_C + \\dots = P_{tot}", kind:"rule", ref:"p. 8",
      blank:{tex:"P_A + P_B + P_C + \\dots = \\boxed{\\,?\\,}", accept:["Ptot","P_tot","P total","total pressure"]}},
    {id:"M6C3.f.each-gas", name:"Gas law for one gas or the whole mixture (fixed T and V)", tex:"P_A = \\frac{n_ART}{V}\\qquad P_{tot} = \\frac{n_{tot}RT}{V}", note:"Each gas fills the whole container, so it uses the full $V$.", ref:"p. 8"},
    {id:"M6C3.f.partial-volume", name:"Partial volume (fixed T and P)", tex:"V_A = \\frac{n_ART}{P}\\qquad V_{tot} = \\frac{n_{tot}RT}{P}", note:"$V_A$ is the volume gas A would take up alone at the mixture's $T$ and $P$. So $V_A/V_{tot} = x_A$.", ref:"p. 8"}
  ],
  glossary:[
    {id:"M6C3.t.partial-pressure", term:"Partial pressure", def:"The pressure one gas in a mixture would exert if it filled the container alone at the same temperature. $P_A = x_AP_{tot}$.", ref:"p. 8"},
    {id:"M6C3.t.mole-fraction", term:"Mole fraction, $x_A$", def:"Moles of A divided by total moles of gas. No units; all the mole fractions in a mixture add to 1.", ref:"p. 8"},
    {id:"M6C3.t.partial-volume", term:"Partial volume", def:"The volume gas A would occupy on its own at the mixture's temperature and pressure. Inside the mixture, A still fills the whole container.", ref:"p. 8"},
    {id:"M6C3.t.volume-percent", term:"Volume percent", def:"Partial volume over total volume, times 100. For ideal gases it equals the mole percent.", ref:"pp. 8, 10"}
  ],
  figures:{
    stack:{title:"Partial pressures stack up to the total", cap:"Three gases share a 10.0 L flask at 300 K. Each bar segment is one gas's partial pressure, $P_i = n_iRT/V$; together they make $P_{tot}$. A gas's share of the bar is its mole fraction. Change one gas and only its own segment changes.", ref:"p. 8",
      build(host,{PLOT,M}){
        const V=10, T=300; const N={"N2":0.30,"O2":0.15,"Ar":0.05}; const ctl=PLOT.controls(host);
        Object.keys(N).forEach(k=>PLOT.slider(ctl,{label:`Moles of ${k}`,min:0,max:0.6,step:0.01,value:N[k],fmt:v=>v.toFixed(2),oninput:v=>{ N[k]=v; draw(); }}));
        const box=document.createElement("div"); host.append(box); const out=PLOT.readout(host);
        const COL={"N2":"var(--c)","O2":"var(--warn)","Ar":"var(--ok)"};
        function draw(){ const W=520,H=90, ntot=Object.values(N).reduce((a,b)=>a+b,0), Pt=ntot*RK*T/V, max=0.6*3*RK*T/V; let x=10, g="";
          Object.keys(N).forEach(k=>{ const P=N[k]*RK*T/V, w=P/max*(W-20); if(w>0){ g+=`<rect x="${x}" y="20" width="${w}" height="34" style="fill:${COL[k]};fill-opacity:.8;stroke:var(--paper)"/>`; if(w>40) g+=`<text x="${x+4}" y="42" style="fill:var(--paper)">${k}</text>`; } x+=w; });
          g+=`<text x="10" y="14">0 kPa</text><text x="${Math.min(x,W-60)}" y="72">P_tot = ${Pt.toFixed(1)} kPa</text>`;
          box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" class="fig" role="img" aria-label="Stacked partial pressures">${g}</svg>`;
          out.innerHTML=ntot>0?M.rich(Object.keys(N).map(k=>`$P_{\\ce{${k}}} = ${M.toSig(N[k]*RK*T/V,3)}$ kPa ($x = ${M.toSig(N[k]/ntot,3)}$)`).join(" · ")+` · sum $= ${M.toSig(Pt,3)}$ kPa`):"Add some gas."; }
        draw();
      }}
  },
  gens:[
    {id:"M6C3.g.partial", title:"Partial pressure from the mixture's makeup", skill:"P_A = x_A P_tot", ref:"p. 8",
      gen:guard(function(R,d){
        const k=d===1?R.int(2,3):3; const g=R.shuffle(MIX).slice(0,k); const pu=R.pick(["kPa","atm"]);
        const Pt=pu==="kPa"?R.sig(80,500,3):R.sig(0.800,5.00,3); const A=R.pick(g);
        if(d===3){ /* partial pressures of the others and the total moles are known: find moles of the last gas */
          let n,ntot,ntx,P,Pl; const last=g[k-1]; do{ n=g.map(()=>R.sig(0.100,2.00,3)); ntot=n.reduce((a,b)=>a+b,0); ntx=+s3(ntot); P=g.map((x,i)=>+s3(n[i]/ntot*Pt)); Pl=Pt-P[0]-P[1]; }while(Pl<=0.05*Pt);
          const nl=Pl/Pt*ntx;
          return {prompt:`A ${list(g.map(x=>`$\\ce{${x}}$`))} mixture holds ${s3(ntx)} mol of gas in total at ${s3(Pt)} ${pu}. The partial pressures of $\\ce{${g[0]}}$ and $\\ce{${g[1]}}$ are ${s3(P[0])} ${pu} and ${s3(P[1])} ${pu}. How many moles of $\\ce{${last}}$ are present?`,
            answer:{type:"num",value:nl,unit:"mol",sf:3},
            hint:"The partial pressures add to the total, so find $P$ of the last gas first. Then $x = P_i/P_{tot}$ and $n_i = x\\,n_{tot}$.",
            steps:[`$P_{\\ce{${last}}} = P_{tot} - P_{\\ce{${g[0]}}} - P_{\\ce{${g[1]}}} = ${s3(Pt)} - ${s3(P[0])} - ${s3(P[1])} = ${q(Pl,4,pu)}$`,`$x_{\\ce{${last}}} = \\frac{${M.numTeX(Pl,4)}}{${s3(Pt)}} = ${M.toSig(Pl/Pt,4)}$`,`$n_{\\ce{${last}}} = ${M.toSig(Pl/Pt,4)}\\times${s3(ntx)} = ${q(nl,3,"mol")}$`],
            answerTeX:`$${q(nl,3,"mol")}$`, verify:{value:ntx*(1-P[0]/Pt-P[1]/Pt)}}; }
        const byMass=d===2; const n=g.map(()=>R.sig(0.0500,2.50,3)); const m=g.map((x,i)=>+s3(n[i]*mm(x)));
        const nn=byMass?g.map((x,i)=>m[i]/mm(x)):n; const ntot=nn.reduce((a,b)=>a+b,0); const iA=g.indexOf(A); const PA=nn[iA]/ntot*Pt;
        const desc=g.map((x,i)=>byMass?`${s3(m[i])} g of $\\ce{${x}}$`:`${s3(n[i])} mol of $\\ce{${x}}$`);
        return {prompt:`A gas mixture contains ${list(desc)}. The total pressure is ${s3(Pt)} ${pu}. What is the partial pressure of $\\ce{${A}}$?`,
          answer:{type:"num",value:PA,unit:pu,sf:3},
          hint:byMass?"Convert every mass to moles first (molar masses from the data sheet). Mole fraction of A times the total pressure.":"Mole fraction $x_A = n_A/n_{tot}$; then $P_A = x_AP_{tot}$.",
          steps:[...(byMass?[g.map((x,i)=>`$n_{\\ce{${x}}} = \\frac{${s3(m[i])}}{${mmT(x)}} = ${t4(nn[i])}$`).join("; ")]:[]),`$n_{tot} = ${nn.map(v=>t4(v)).join(" + ")} = ${q(ntot,4,"mol")}$`,`$x_{\\ce{${A}}} = \\frac{${t4(nn[iA])}}{${t4(ntot)}} = ${M.toSig(nn[iA]/ntot,4)}$`,`$P_{\\ce{${A}}} = ${M.toSig(nn[iA]/ntot,4)}\\times${s3(Pt)} = ${q(PA,3,pu)}$`],
          answerTeX:`$${q(PA,3,pu)}$`, verify:{value:Pt/(1+nn.filter((v,i)=>i!==iA).reduce((a,b)=>a+b,0)/nn[iA])}};
      })},
    {id:"M6C3.g.container", title:"Pressures in a container of mixed gases", skill:"P = nRT/V for each gas and the total", ref:"p. 8",
      gen:guard(function(R,d){
        const g=R.shuffle(MIX).slice(0,2); const A=g[0];
        const useC=d>1, tC=R.int(-20,150), T=useC?tC+273.15:R.int(250,500); const pu=d===1?"kPa":R.pick(["kPa","atm"]); const Rv=pu==="kPa"?RK:RA;
        let V,VL,n,m,nn,ntot,Ptot,PA; do{ V=R.sig(d===3?0.250:1.00,d===3?0.950:25.0,3); VL=V;
          n=g.map(()=>R.sig(d===3?0.00200:0.0500,d===3?0.0400:1.50,3)); m=g.map((x,i)=>+s3(n[i]*mm(x)));
          nn=d===1?n:g.map((x,i)=>m[i]/mm(x)); ntot=nn[0]+nn[1]; Ptot=ntot*Rv*T/VL; PA=nn[0]*Rv*T/VL; }while(Ptot*(pu==="kPa"?1:101.325)>900||Ptot*(pu==="kPa"?1:101.325)<30);
        const desc=g.map((x,i)=>d===1?`${s3(n[i])} mol of $\\ce{${x}}$`:`${s3(m[i])} g of $\\ce{${x}}$`);
        const Vtxt=d===3?`${s3(V*1000)} mL`:`${s3(V)} L`;
        return {prompt:`${list(desc)} are put into a ${Vtxt} flask at ${useC?txtC(tC):T+" K"}. Find the total pressure and the partial pressure of $\\ce{${A}}$, in ${pu}.`,
          parts:[{label:"Total pressure",answer:{type:"num",value:Ptot,unit:pu,sf:3}},{label:`Partial pressure of $\\ce{${A}}$`,answer:{type:"num",value:PA,unit:pu,sf:3}}],
          hint:"Every gas fills the whole flask. $P_{tot} = n_{tot}RT/V$ and $P_A = n_ART/V$ (fixed $T$ and $V$).",
          steps:[...(d>1?[g.map((x,i)=>`$n_{\\ce{${x}}} = \\frac{${s3(m[i])}}{${mmT(x)}} = ${t4(nn[i])}\\ \\mathrm{mol}$`).join("; ")]:[]),...(useC?[`$T = ${tC} + 273.15 = ${M.num(T,2)}\\ \\mathrm{K}$`]:[]),...(d===3?[`$V = ${s3(V*1000)}\\ \\mathrm{mL} = ${s3(V)}\\ \\mathrm{L}$`]:[]),`$R = ${pu==="kPa"?"8.3145\\ \\mathrm{kPa\\,L\\,K^{-1}\\,mol^{-1}}":"0.082058\\ \\mathrm{atm\\,L\\,K^{-1}\\,mol^{-1}}"}$`,
            `$P_{tot} = \\frac{(${t4(ntot)})(${pu==="kPa"?"8.3145":"0.082058"})(${M.num(T,2)})}{${s3(VL)}} = ${q(Ptot,3,pu)}$`,`$P_{\\ce{${A}}} = \\frac{(${t4(nn[0])})(${pu==="kPa"?"8.3145":"0.082058"})(${M.num(T,2)})}{${s3(VL)}} = ${q(PA,3,pu)}$`,`Check: $P_{\\ce{${A}}}/P_{tot} = ${M.toSig(PA/Ptot,3)} = x_{\\ce{${A}}}$.`],
          answerTeX:`$P_{tot} = ${q(Ptot,3,pu)}$, $P_{\\ce{${A}}} = ${q(PA,3,pu)}$`, verify:{values:[(nn[0]*Rv*T/VL)+(nn[1]*Rv*T/VL), Ptot*nn[0]/ntot]}};
      })},
    {id:"M6C3.g.decompose", title:"A solid that decomposes into a gas mixture", skill:"Total gas volume, then each gas's share", ref:"p. 9",
      gen:guard(function(R,d){
        const r=R.pick(DEC); const gsum=r.gas.reduce((a,b)=>a+b[1],0); const tC=R.int(110,300), T=tC+273.15; const pu=R.pick(["kPa","atm"]); const Rv=pu==="kPa"?RK:RA;
        const P=pu==="kPa"?R.sig(90,200,3):R.sig(0.850,2.00,3); const kg=d===3; const mg=R.sig(kg?0.100:2.00,kg?0.900:60.0,3); const m=kg?mg*1000:mg;
        const ns=m/mm(r.s), ng=ns*gsum/r.c, V=ng*Rv*T/P; const [G,cg]=R.pick(r.gas); const PG=cg/gsum*P;
        const parts=[{label:"Total volume of gas",answer:{type:"num",value:V,unit:"L",sf:3}}]; if(d>1) parts.push({label:`Partial pressure of $\\ce{${G}}$`,answer:{type:"num",value:PG,unit:pu,sf:3}});
        return {prompt:`$$${decEq(r)}$$ ${s3(mg)} ${kg?"kg":"g"} of $\\ce{${r.s}}$ decomposes completely at ${tC} °C and ${s3(P)} ${pu}. What total volume of gas forms${d>1?`, and what is the partial pressure of $\\ce{${G}}$ in the product gas`:""}?`,
          parts, hint:"Count only the gases on the right. Moles of solid, times (total gas coefficients over the solid's coefficient), then $V = nRT/P$. Each gas's share of $P$ is its share of the gas coefficients.",
          steps:[...(kg?[`$m = ${s3(mg)}\\ \\mathrm{kg} = ${M.toSig(m,3)}\\ \\mathrm{g}$`]:[]),`$n_{\\ce{${r.s}}} = \\frac{${M.toSig(m,3)}}{${mmT(r.s)}} = ${q(ns,4,"mol")}$`,`Gas coefficients: ${r.gas.map(([f,c])=>`${c} $\\ce{${f}}$`).join(" + ")} = ${gsum} mol gas per ${r.c} mol $\\ce{${r.s}}$`,`$n_{gas} = ${t4(ns)}\\times\\frac{${gsum}}{${r.c}} = ${q(ng,4,"mol")}$`,`$V = \\frac{n_{gas}RT}{P} = \\frac{(${t4(ng)})(${pu==="kPa"?"8.3145":"0.082058"})(${M.num(T,2)})}{${s3(P)}} = ${q(V,3,"L")}$`,
            ...(d>1?[`$P_{\\ce{${G}}} = \\frac{${cg}}{${gsum}}\\times${s3(P)} = ${q(PG,3,pu)}$`]:[])],
          answerTeX:`$${q(V,3,"L")}$${d>1?`; $P_{\\ce{${G}}} = ${q(PG,3,pu)}$`:""}`, verify:{values:[m/mm(r.s)/r.c*gsum*(pu==="kPa"?RK:RA*101.325)*T/(P*(pu==="kPa"?1:101.325)), d>1?P*cg/gsum:null]}};
      })},
    {id:"M6C3.g.two-gas", title:"Composition of a two-gas mixture from its mass", skill:"Two unknowns: total moles and total mass", ref:"p. 10",
      gen:guard(function(R,d){
        let A,B; do{ [A,B]=R.shuffle(MIX).slice(0,2); }while(Math.abs(mm(A)-mm(B))<6);
        const useC=d>1, tC=R.int(0,60), T=useC?tC+273.15:R.int(273,330); const pu=d===3?"atm":"kPa"; const Rv=pu==="kPa"?RK:RA;
        const P=pu==="kPa"?R.sig(90,250,3):R.sig(0.900,2.50,3); const V=R.sig(1.00,10.0,3);
        const ntot=P*V/(Rv*T); const xa0=R.real(0.15,0.85,2); const m=+s3(ntot*(xa0*mm(A)+(1-xa0)*mm(B)));
        const nA=(m-ntot*mm(B))/(mm(A)-mm(B)); const xA=nA/ntot; const PA=xA*P;
        const parts=[{label:`Partial pressure of $\\ce{${A}}$`,answer:{type:"num",value:PA,unit:pu,sf:3}},{label:`Volume percent of $\\ce{${A}}$`,answer:{type:"num",value:xA*100,unit:"%",sf:3}}];
        return {prompt:`A mixture of $\\ce{${A}(g)}$ and $\\ce{${B}(g)}$ has a mass of ${s3(m)} g and occupies ${s3(V)} L at ${useC?txtC(tC):T+" K"} and ${s3(P)} ${pu}. What is the partial pressure of $\\ce{${A}}$, and what is its volume percent?`,
          parts, hint:"The gas law gives the total moles. Then write the total mass as $n_A\\mathcal{M}_A + (n_{tot}-n_A)\\mathcal{M}_B$ and solve for $n_A$.",
          steps:[...(useC?[`$T = ${tC} + 273.15 = ${M.num(T,2)}\\ \\mathrm{K}$`]:[]),`$n_{tot} = \\frac{PV}{RT} = \\frac{(${s3(P)})(${s3(V)})}{(${pu==="kPa"?"8.3145":"0.082058"})(${M.num(T,2)})} = ${q(ntot,4,"mol")}$`,`$${mmT(A)}\\,n_A + ${mmT(B)}\\,(${t4(ntot)} - n_A) = ${s3(m)}$`,`$n_A = \\frac{${s3(m)} - (${mmT(B)})(${t4(ntot)})}{${mmT(A)} - ${mmT(B)}} = ${q(nA,4,"mol")}$`,`$x_{\\ce{${A}}} = \\frac{${t4(nA)}}{${t4(ntot)}} = ${M.toSig(xA,4)}$`,`$P_{\\ce{${A}}} = ${M.toSig(xA,4)}\\times${s3(P)} = ${q(PA,3,pu)}$; volume percent $= ${M.toSig(xA*100,3)}\\%$ (for ideal gases, volume fraction = mole fraction).`],
          answerTeX:`$${q(PA,3,pu)}$, $${M.toSig(xA*100,3)}\\%$`, verify:{values:[P*(m/ntot-mm(B))/(mm(A)-mm(B)), 100*(m-ntot*mm(B))/(ntot*(mm(A)-mm(B)))]}};
      })},
    {id:"M6C3.g.partial-volume", title:"Volume percent, partial pressure and partial volume", skill:"x_A = V_A/V_tot = P_A/P_tot", ref:"p. 8",
      gen:guard(function(R,d){
        const [A,B]=R.shuffle(MIX).slice(0,2); const pct=R.real(4,90,1); const pu=R.pick(["kPa","atm"]); const P=pu==="kPa"?R.sig(90,900,3):R.sig(0.900,9.00,3);
        if(d===1){ const PA=pct/100*P;
          return {prompt:`A cylinder holds a mixture that is ${pct}% $\\ce{${A}}$ by volume, the rest $\\ce{${B}}$, at a total pressure of ${s3(P)} ${pu}. What is the partial pressure of $\\ce{${A}}$?`, answer:{type:"num",value:PA,unit:pu,sf:3},
            hint:"For ideal gases, volume percent = mole percent, so the mole fraction is the volume percent over 100.", steps:[`$x_{\\ce{${A}}} = ${pct}/100 = ${M.num(pct/100,4)}$`,`$P_{\\ce{${A}}} = ${M.num(pct/100,4)}\\times${s3(P)} = ${q(PA,3,pu)}$`], answerTeX:`$${q(PA,3,pu)}$`, verify:{value:P*pct*0.01}}; }
        const Vt=R.sig(2.00,50.0,3); const PA=+s3(pct/100*P); const x=PA/P; const VA=x*Vt;
        if(d===2) return {prompt:`In a ${s3(Vt)} L mixture of $\\ce{${A}}$ and $\\ce{${B}}$ at ${s3(P)} ${pu}, the partial pressure of $\\ce{${A}}$ is ${s3(PA)} ${pu}. What is the partial volume of $\\ce{${A}}$, the volume it would take up alone at the same temperature and total pressure?`, answer:{type:"num",value:VA,unit:"L",sf:3},
          hint:"$x_A = P_A/P_{tot}$ and $V_A = x_AV_{tot}$ (both come from $PV = nRT$, p. 8).", steps:[`$x_{\\ce{${A}}} = \\frac{${s3(PA)}}{${s3(P)}} = ${M.toSig(x,4)}$`,`$V_{\\ce{${A}}} = ${M.toSig(x,4)}\\times${s3(Vt)} = ${q(VA,3,"L")}$`], answerTeX:`$${q(VA,3,"L")}$`, verify:{value:Vt*PA/P}};
        const tC=R.int(0,80), T=tC+273.15; const Rv=pu==="kPa"?RK:RA; const nA=PA*Vt/(Rv*T);
        return {prompt:`A ${s3(Vt)} L tank at ${tC} °C holds $\\ce{${A}}$ and $\\ce{${B}}$ at a total pressure of ${s3(P)} ${pu}. The partial pressure of $\\ce{${A}}$ is ${s3(PA)} ${pu}. How many grams of $\\ce{${A}}$ are in the tank?`, answer:{type:"num",value:nA*mm(A),unit:"g",sf:3},
          hint:"Apply $PV = nRT$ to $\\ce{"+A+"}$ alone: its partial pressure and the whole tank volume.", steps:[`$T = ${tC} + 273.15 = ${M.num(T,2)}\\ \\mathrm{K}$`,`$n_{\\ce{${A}}} = \\frac{P_{\\ce{${A}}}V}{RT} = \\frac{(${s3(PA)})(${s3(Vt)})}{(${pu==="kPa"?"8.3145":"0.082058"})(${M.num(T,2)})} = ${q(nA,4,"mol")}$`,`$m = ${t4(nA)}\\times${mmT(A)} = ${q(nA*mm(A),3,"g")}$`,"The total pressure is not needed: each gas obeys the gas law with its own partial pressure and the full volume."],
          answerTeX:`$${q(nA*mm(A),3,"g")}$`, verify:{value:mm(A)*Vt/(Rv*T)*PA}};
      })}
  ],
  exam:[
    {id:"M6C3.q1", ref:"p. 8", q:"A mixture contains 0.40 mol He, 0.10 mol Ar and 0.50 mol $\\ce{N2}$ at a total pressure of 2.00 atm. What is the partial pressure of Ar?", opts:[["0.200 atm",true,"$x_{\\ce{Ar}} = 0.10/1.00 = 0.10$; $P = 0.10\\times2.00 = 0.200$ atm."],["0.667 atm",false,"That splits the pressure equally among three gases. Partial pressure follows moles."],["0.100 atm",false,"That is the mole fraction (or the moles), not the pressure."],["20.0 atm",false,"This divided 2.00 by 0.10 instead of multiplying."],["1.00 atm",false,"That is the $\\ce{N2}$ partial pressure (0.50 × 2.00)."]]},
    {id:"M6C3.q2", ref:"p. 8", q:"A gas mixture at 101 kPa contains $\\ce{N2}$, $\\ce{O2}$ and $\\ce{CO2}$. The partial pressures of $\\ce{N2}$ and $\\ce{CO2}$ are 55 kPa and 16 kPa. What is the mole fraction of $\\ce{O2}$?", opts:[["0.297",true,"$P_{\\ce{O2}} = 101 - 55 - 16 = 30$ kPa; $x = 30/101 = 0.297$."],["30",false,"That is the partial pressure of $\\ce{O2}$ in kPa. Divide by the total."],["0.333",false,"That assumes equal amounts of the three gases."],["0.545",false,"That is the mole fraction of $\\ce{N2}$ (55/101)."],["0.703",false,"That is $1 - 0.297$: the mole fraction of everything except $\\ce{O2}$."]]},
    {id:"M6C3.q3", ref:"p. 8", q:"A flask holds 4.00 g of He and 16.0 g of $\\ce{O2}$ at a total pressure of 300. kPa. What is the partial pressure of He?", opts:[["200. kPa",true,"$n_{\\ce{He}} = 4.00/4.003 = 0.999$ mol, $n_{\\ce{O2}} = 16.0/32.00 = 0.500$ mol; $x_{\\ce{He}} = 0.667$; $P = 0.667\\times300. = 200.$ kPa."],["60.0 kPa",false,"This used the mass fraction (4.00/20.0). Partial pressure follows the mole fraction."],["150. kPa",false,"That splits the pressure equally. He has twice the moles of $\\ce{O2}$."],["240. kPa",false,"That is the mass fraction of $\\ce{O2}$ times the total."],["100. kPa",false,"That is the partial pressure of $\\ce{O2}$."]]},
    {id:"M6C3.q4", ref:"p. 8", q:"A rigid flask holds $\\ce{N2}$ at 50 kPa. Argon is added at the same temperature until the total pressure is 80 kPa. What is the partial pressure of $\\ce{N2}$ now?", opts:[["50 kPa",true,"At fixed $T$ and $V$, $P_{\\ce{N2}} = n_{\\ce{N2}}RT/V$. Adding argon does not change $n_{\\ce{N2}}$, $T$ or $V$."],["30 kPa",false,"30 kPa is the argon's partial pressure."],["80 kPa",false,"That is the total pressure: the sum of both partial pressures."],["31 kPa",false,"That treats 50/80 of 50 kPa as the new pressure. The $\\ce{N2}$ molecules hit the walls just as before."],["40 kPa",false,"The gases do not share the pressure equally; each keeps its own."]]},
    {id:"M6C3.q5", ref:"p. 8", multi:true, q:"Which statements about a mixture of ideal gases are true? Select all that apply.", opts:[["The partial pressures add up to the total pressure.",true,"$P_A + P_B + \\dots = P_{tot}$."],["The mole fraction of a gas equals its partial pressure divided by the total pressure.",true,"From $P_A = x_AP_{tot}$."],["The volume percent of a gas equals its mole percent.",true,"$V_A/V_{tot} = n_A/n_{tot}$ at fixed $T$ and $P$."],["A gas with a larger molar mass has a larger partial pressure, for the same number of moles.",false,"Partial pressure depends on moles, not on molar mass."],["Each gas fills only its own part of the container.",false,"Each gas fills the whole container. The partial volume is only the volume it would have alone at the same $T$ and $P$."]]},
    {id:"M6C3.q6", ref:"p. 9", q:"$\\ce{2NH4NO3(s) -> 2N2(g) + O2(g) + 4H2O(g)}$. The gas formed is at a total pressure of 105 kPa. What is the partial pressure of $\\ce{O2}$?", opts:[["15.0 kPa",true,"7 mol of gas form per 2 mol of solid, 1 of them $\\ce{O2}$: $P = \\frac17\\times105 = 15.0$ kPa."],["35.0 kPa",false,"This left out the water. $\\ce{H2O}$ is a gas here, so it counts."],["11.7 kPa",false,"This counted the solid's 2 in the total (9). Only gas moles count."],["60.0 kPa",false,"That is the water's share (4/7)."],["52.5 kPa",false,"$\\ce{O2}$ is 1 of 7 mol of gas, not half."]]},
    {id:"M6C3.q7", ref:"p. 10", q:"A mixture of helium and argon has a mass of 5.00 g and occupies 8.00 L at 290. K and 150. kPa. What is the volume percent of helium?", opts:[["83.2%",true,"$n_{tot} = \\frac{(150.)(8.00)}{(8.3145)(290.)} = 0.4977$ mol. $4.003n + 39.95(0.4977 - n) = 5.00$ gives $n_{\\ce{He}} = 0.4140$ mol; $0.4140/0.4977 = 83.2\\%$."],["16.8%",false,"That is the argon."],["33.1%",false,"That is the mass percent of helium (1.66 g of 5.00 g). Volume percent is mole percent."],["50.0%",false,"That assumes equal moles. The masses only work out with much more helium."],["9.11%",false,"That is $4.003/(4.003 + 39.95)$, which compares molar masses, not amounts."]]},
    {id:"M6C3.q8", ref:"p. 8", q:"What is the partial volume of $\\ce{O2}$ in a gas mixture at temperature $T$ and pressure $P$?", opts:[["The volume the $\\ce{O2}$ would occupy by itself at the same $T$ and $P$",true,"That is the notes' meaning of $V_A$."],["The volume of the container",false,"Inside the mixture the $\\ce{O2}$ fills the whole container, but that is $V_{tot}$, not $V_{\\ce{O2}}$."],["The volume of the $\\ce{O2}$ molecules themselves",false,"Ideal gas molecules are treated as having no volume."],["The volume the $\\ce{O2}$ would occupy at 0 °C and 1 atm",false,"Partial volume uses the mixture's own $T$ and $P$."],["The container volume times the mass fraction of $\\ce{O2}$",false,"Use the mole fraction: $V_A = x_AV_{tot}$."]]}
  ],
  steps:[
    {type:"read", title:"Each gas acts as if it were alone", ref:"p. 8", body:"<p>Ideal gas molecules don't attract or repel each other, so in a mixture each kind of gas behaves as though the others weren't there. Think of a room of people talking: the total noise is the sum of every voice, and each voice is as loud as it would be alone.</p><p>The pressure from one gas is its <b>partial pressure</b>. Its share of the total is its share of the molecules: $$P_A = \\left(\\frac{n_A}{n_{tot}}\\right)P_{tot} = x_AP_{tot}$$ $x_A$ is the <b>mole fraction</b>. If 10% of the molecules are A, A supplies 10% of the pressure.</p>"},
    {type:"read", title:"Partial pressures add to the total", ref:"p. 8", body:"<p>Add every gas's share and the fractions add to 1: $$P_A + P_B + P_C + \\dots = \\frac{n_A + n_B + n_C + \\dots}{n_{tot}}P_{tot} = P_{tot}$$</p><p>You can also use $PV = nRT$ on one gas or on the whole mixture. At fixed $T$ and $V$:</p><div class=\"box def\"><b class=\"t\">One gas or all of them (p. 8)</b>$P_A = \\dfrac{n_ART}{V}\\qquad P_{tot} = \\dfrac{n_{tot}RT}{V}$</div><p>Each gas fills the whole container, so $V$ is the full volume in both.</p>"},
    {type:"explore", title:"Stack the partial pressures", fig:"stack", ref:"p. 8", body:"<p>Double the moles of $\\ce{N2}$: only the $\\ce{N2}$ segment doubles, and the others stay the same length. Their mole fractions drop, though, because the total went up.</p>"},
    {type:"mcq", title:"Mole fraction, not mass fraction", q:"Equal masses of $\\ce{H2}$ and $\\ce{N2}$ are mixed. Which gas has the larger partial pressure?", opts:[["$\\ce{H2}$",true,"Equal masses means far more moles of $\\ce{H2}$ (2.016 vs 28.02 g mol<sup>−1</sup>), and partial pressure follows moles."],["$\\ce{N2}$",false,"Heavier molecules do not push harder in total: there are fewer of them, and average kinetic energy depends only on $T$."],["They are equal, because the masses are equal",false,"Partial pressure depends on moles, not grams."]], after:"Always turn masses into moles before using $P_A = x_AP_{tot}$."},
    {type:"try", title:"Partial pressure from the mixture", gen:"M6C3.g.partial"},
    {type:"try", title:"Gases in a flask", gen:"M6C3.g.container"},
    {type:"read", title:"Partial volume and volume percent", ref:"p. 8", body:"<p>At fixed $T$ and $P$ the gas law gives volumes instead: $$V_A = \\frac{n_ART}{P}\\qquad V_{tot} = \\frac{n_{tot}RT}{P}$$ $V_A$ is the <b>partial volume</b>: the volume A would take up if you pulled it out of the mixture and kept it at the same $T$ and $P$. Inside the mixture, A still spreads through the whole container.</p><p>Divide the two and $V_A/V_{tot} = n_A/n_{tot} = x_A$. So for ideal gases, <b>volume percent = mole percent</b>. A mix that is 21% oxygen by volume has $x_{\\ce{O2}} = 0.21$.</p>"},
    {type:"try", title:"Volume percent and partial volume", gen:"M6C3.g.partial-volume"},
    {type:"example", title:"A decomposition that makes a gas mixture", ref:"p. 9 (like Example 6-6)", ex:{q:"$$\\begin{aligned}&\\ce{2Pb(NO3)2(s) ->}\\\\&\\qquad\\ce{2PbO(s) + 4NO2(g) + O2(g)}\\end{aligned}$$. 10.0 g of lead(II) nitrate decomposes at 200. °C and 1.10 atm. (a) What total volume of gas forms? (b) What is the partial pressure of $\\ce{O2}$?", steps:[
      {t:"$\\mathcal{M} = 207.2 + 2(14.01) + 6(16.00) = 331.22\\ \\mathrm{g\\,mol^{-1}}$; $n = 10.0/331.22 = 0.030191\\ \\mathrm{mol}$",why:"Step 1: to moles."},
      {t:"$n_{gas} = 0.030191\\times\\frac{4 + 1}{2} = 0.075479\\ \\mathrm{mol}$",why:"Step 2: 5 mol of gas ($\\ce{NO2}$ and $\\ce{O2}$) per 2 mol of solid. $\\ce{PbO}$ is a solid and does not count."},
      {t:"$V = \\frac{nRT}{P} = \\frac{(0.075479)(0.082058)(473.15)}{1.10} = 2.66\\ \\mathrm{L}$",why:"Step 3, with $T = 200. + 273.15$ K and $R$ in atm."},
      {t:"(b) $x_{\\ce{O2}} = \\frac{1}{5}$, so $P_{\\ce{O2}} = \\frac15\\times1.10 = 0.220\\ \\mathrm{atm}$",why:"The gases form in a fixed 4 : 1 ratio, so the mole fraction comes straight from the coefficients."}], ans:"(a) 2.66 L of gas. (b) $P_{\\ce{O2}} = 0.220$ atm."}},
    {type:"try", title:"Decomposition into a gas mixture", gen:"M6C3.g.decompose", diff:2},
    {type:"example", title:"What is in the mixture?", ref:"p. 10 (like Example 6-7)", ex:{q:"A mixture of $\\ce{CH4}$ and $\\ce{CO2}$ has a mass of 6.40 g and fills 5.00 L at 300. K and 124 kPa. What is the partial pressure of $\\ce{CH4}$?", steps:[
      {t:"$n_{tot} = \\frac{PV}{RT} = \\frac{(124)(5.00)}{(8.3145)(300.)} = 0.24856\\ \\mathrm{mol}$",why:"The gas law on the whole mixture."},
      {t:"$16.04\\,n + 44.01\\,(0.24856 - n) = 6.40$",why:"Two unknowns, two facts: total moles and total mass. Let $n$ be the moles of $\\ce{CH4}$."},
      {t:"$10.939 - 27.97\\,n = 6.40$, so $n = 0.16229\\ \\mathrm{mol}$",why:"Solve the linear equation."},
      {t:"$x_{\\ce{CH4}} = 0.16229/0.24856 = 0.6529$; $P = 0.6529\\times124 = 81.0\\ \\mathrm{kPa}$",why:"Mole fraction times total pressure. It is also 65.3% $\\ce{CH4}$ by volume."}], ans:"$P_{\\ce{CH4}} = 81.0$ kPa"}},
    {type:"try", title:"Composition from mass", gen:"M6C3.g.two-gas", diff:2},
    {type:"firstline", title:"Find the first mistake", q:"A tank holds 8.0 g of $\\ce{O2}$ and 14.0 g of $\\ce{N2}$ at 150 kPa. A student finds $P_{\\ce{O2}}$:", lines:["$n_{\\ce{O2}} = 8.0/32.00 = 0.25\\ \\mathrm{mol}$","$n_{\\ce{N2}} = 14.0/28.02 = 0.50\\ \\mathrm{mol}$","$x_{\\ce{O2}} = 0.25/0.50 = 0.50$","$P_{\\ce{O2}} = 0.50\\times150 = 75\\ \\mathrm{kPa}$"], wrong:2, why:"The mole fraction divides by the total moles: $x = 0.25/0.75 = 0.33$, so $P_{\\ce{O2}} = 50$ kPa."},
    {type:"try", title:"Pressures in a flask (harder)", gen:"M6C3.g.container", diff:3},
    {type:"formulas", title:"Equations and rules"}
  ]
});
})();
