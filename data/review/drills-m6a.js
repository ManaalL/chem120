/* Module 6 part A drills (course notes pp. 1-10): one drill per kind of gas question the sample final asks about these pages,
   plus the ideal gas law, molar mass and partial pressure skills behind them. Every question is written for this site.
   gen(R) gets a seeded random source (C120.rng) and returns {q, opts:[[text, correct, why]], multi?}.
   Constants: R = 8.3145 kPa L K^-1 mol^-1 = 0.082058 atm L K^-1 mol^-1; 1 atm = 101.325 kPa = 760 Torr = 760 mmHg (data sheet). Molar masses: data sheet. */
(function(){
const M=()=>C120, CH=()=>C120.chem;
const RK=8.3145, RA=0.082058;
const s3=v=>C120.toSig(v,3);
const ce=f=>`$\\ce{${f}}$`;
const mm=f=>CH().mm(f);
const mmT=f=>{ const s=mm(f).toFixed(3); return s.endsWith("0")?mm(f).toFixed(2):s; };
const fx=(v,u)=>`${s3(v)} ${u}`;
/* one right option + up to four distinct wrong ones (compared as displayed) */
function mc(q,right,wrongs,extra={}){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x && isFinite(x.v==null?0:x.v) && !seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } return {q,opts:[[right[0],true,right[1]],...w.map(x=>[x[0],false,x[1]])],...extra}; }
/* numeric wrong options from mistakes, padded with plain multiples so there are always four */
function numWrongs(v,u,list){ const out=list.filter(([x])=>isFinite(x)&&x>0).map(([x,why])=>[fx(x,u),why]); [2,0.5,3,1/3,10].forEach(f=>out.push([fx(v*f,u),"Check each step: this is not what $PV = nRT$ gives with the data in matching units."])); return out; }
const term=(c,s,st)=>`${c!==1?c:""}${s}(${st})`;
/* an equation; long ones are split over two display lines so they fit a phone */
const split=(L,Rr)=>(L+Rr).replace(/\s/g,"").length>30?`$$\\begin{aligned}&\\ce{${L} ->}\\\\&\\qquad\\ce{${Rr}}\\end{aligned}$$`:`$\\ce{${L} -> ${Rr}}$`;
const eq=(sp,co,st,nr)=>split(sp.slice(0,nr).map((s,i)=>term(co[i],s,st[i])).join(" + "),sp.slice(nr).map((s,i)=>term(co[nr+i],s,st[nr+i])).join(" + "));

const TRUE_S=[
  ["A real gas comes closest to ideal behaviour at high temperature and low pressure.","Fast molecules far apart: attractions and molecular size hardly matter (Module 6, p. 2)."],
  ["The average translational kinetic energy of gas molecules is proportional to the kelvin temperature.","KMT assumption 6: $KE_{avg} = \\frac32RT$ (p. 1)."],
  ["In the kinetic model, gas pressure is caused by molecules colliding with the container walls.","KMT assumption 3 (p. 1)."],
  ["Collisions in an ideal gas are perfectly elastic: total kinetic energy is conserved.","KMT assumption 4 (p. 1)."],
  ["In an ideal gas the molecules are very far apart compared with their own size.","KMT assumption 1: most of a gas is empty space (p. 1)."],
  ["An ideal gas has no forces between its molecules except during collisions.","KMT assumption 5 (p. 1)."],
  ["Deviations from ideal behaviour are largest at very high pressure or very low temperature.","Molecules are crowded or slow, so intermolecular forces stop being negligible (p. 2)."]
];
const FALSE_S=[
  ["A real gas comes closest to ideal behaviour at low temperature and high pressure.","That is where deviations are largest. Ideal behaviour needs high $T$ and low $P$."],
  ["The average speed of gas molecules is directly proportional to the kelvin temperature.","It is the average kinetic energy that is proportional to $T$. Speed grows only as $\\sqrt{T}$ (speed equations on the data sheet)."],
  ["Heating a gas from 20 °C to 40 °C doubles the average kinetic energy of its molecules.","Kinetic energy follows the kelvin temperature: 293.15 K to 313.15 K is only about 7% more."],
  ["Ideal gas molecules attract each other weakly between collisions.","KMT assumes no forces at all between collisions."],
  ["Gas molecules lose a little kinetic energy every time they hit a wall.","Collisions are elastic in the kinetic model: no kinetic energy is lost."],
  ["A gas behaves ideally when its molecules are close together compared with their size.","Ideal behaviour needs the molecules to be far apart."],
  ["A gas behaves ideally when the forces between its molecules are strong.","Ideal behaviour needs those forces to be negligible."],
  ["Most of the volume of a gas is taken up by the molecules themselves.","Most of a gas is empty space (KMT assumption 1)."],
  ["The motion of gas molecules in a container is orderly, with most moving in the same direction.","The motion is random: rough walls scatter any orderly motion (p. 1)."]
];
/* species for the drills */
const GASES=["CH4","C2H6","C3H8","C4H10","C2H4","CO2","CO","N2O","SO2","H2S","NH3","Cl2","Ar","Kr","Ne","O2","N2","SF6","CF4","NF3","HCl","Xe"];
const RXN=[
  {sp:["KClO3","KCl","O2"],co:[2,2,3],st:["s","s","g"],nr:1,k:0,g:2},
  {sp:["CaCO3","CaO","CO2"],co:[1,1,1],st:["s","s","g"],nr:1,k:0,g:2},
  {sp:["Zn","HCl","ZnCl2","H2"],co:[1,2,1,1],st:["s","aq","aq","g"],nr:2,k:0,g:3},
  {sp:["Al","HCl","AlCl3","H2"],co:[2,6,2,3],st:["s","aq","aq","g"],nr:2,k:0,g:3},
  {sp:["CaC2","H2O","C2H2","Ca(OH)2"],co:[1,2,1,1],st:["s","l","g","s"],nr:2,k:0,g:2},
  {sp:["Fe","O2","Fe2O3"],co:[4,3,2],st:["s","g","s"],nr:2,k:2,g:1},
  {sp:["Mg","O2","MgO"],co:[2,1,2],st:["s","g","s"],nr:2,k:2,g:1},
  {sp:["C6H12O6","O2","CO2","H2O"],co:[1,6,6,6],st:["s","g","g","l"],nr:2,k:0,g:1},
  {sp:["Li3N","H2O","LiOH","NH3"],co:[1,3,3,1],st:["s","l","aq","g"],nr:2,k:0,g:3},
  {sp:["NH4NO3","N2O","H2O"],co:[1,1,2],st:["s","g","l"],nr:1,k:0,g:1},
  {sp:["Al","O2","Al2O3"],co:[4,3,2],st:["s","g","s"],nr:2,k:2,g:1}
];
const GRX=[
  {sp:["N2","H2","NH3"],co:[1,3,2]},{sp:["H2","O2","H2O"],co:[2,1,2]},{sp:["CO","O2","CO2"],co:[2,1,2]},{sp:["CH4","O2","CO2","H2O"],co:[1,2,1,2]},
  {sp:["C2H6","O2","CO2","H2O"],co:[2,7,4,6]},{sp:["SO2","O2","SO3"],co:[2,1,2]},{sp:["NH3","O2","NO","H2O"],co:[4,5,4,6]},{sp:["NO","O2","NO2"],co:[2,1,2]},
  {sp:["C4H10","O2","CO2","H2O"],co:[2,13,8,10]},{sp:["C2H4","O2","CO2","H2O"],co:[1,3,2,2]},{sp:["C2H2","O2","CO2","H2O"],co:[2,5,4,2]},{sp:["CO","H2","CH3OH"],co:[1,2,1]},
  {sp:["CO","H2","C4H10","H2O"],co:[4,9,1,4]},{sp:["CO","H2","C2H6","H2O"],co:[2,5,1,2]},{sp:["H2S","O2","SO2","H2O"],co:[2,3,2,2]},{sp:["C3H6","O2","CO2","H2O"],co:[2,9,6,6]}
];
const geq=r=>eq(r.sp,r.co,r.sp.map(()=>"g"),2);
const DEC=[
  {s:"NH4NO3",c:2,gas:[["N2",2],["O2",1],["H2O",4]],other:[]},
  {s:"(NH4)2Cr2O7",c:1,gas:[["N2",1],["H2O",4]],other:[["Cr2O3",1]]},
  {s:"NH4HCO3",c:1,gas:[["NH3",1],["H2O",1],["CO2",1]],other:[]},
  {s:"Pb(NO3)2",c:2,gas:[["NO2",4],["O2",1]],other:[["PbO",2]]},
  {s:"(NH4)2CO3",c:1,gas:[["NH3",2],["CO2",1],["H2O",1]],other:[]}
];
const decEq=r=>{ const t=(c,f,st)=>`${c!==1?c:""}${f}(${st})`; return split(t(r.c,r.s,"s"),[...r.other.map(([f,c])=>t(c,f,"s")),...r.gas.map(([f,c])=>t(c,f,"g"))].join(" + ")); };

C120.addDrills([
{id:"D.m6.ideal-behaviour", lec:"M6C1", title:"Ideal gas assumptions and when a gas is close to ideal", ref:"Module 6, pp. 1-2",
 how:`<p>An ideal gas fits the kinetic molecular model exactly:</p><ul><li>molecules tiny and far apart (mostly empty space), in random straight-line motion;</li><li>pressure comes from hits on the walls; collisions are elastic;</li><li>no attractions or repulsions between collisions;</li><li>average <b>kinetic energy</b> (not speed) is proportional to the <b>kelvin</b> temperature.</li></ul><p>A real gas is closest to ideal at <b>high $T$ and low $P$</b>. It deviates most at high $P$ or low $T$, where molecules are crowded or slow and their attractions matter.</p><p>Traps: \"speed is proportional to $T$\" (false), Celsius doubling (not a doubling of $T$), \"ideal when forces are strong\" (false).</p>`,
 gen(R){ const v=R.int(0,2);
  if(v===0){ const t=R.pick(TRUE_S); return mc("Which statement about gases is correct?",t,R.shuffle(FALSE_S)); }
  if(v===1){ const f=R.pick(FALSE_S); return mc("Which statement about gases is <b>not</b> correct?",[f[0],f[1]],R.shuffle(TRUE_S).map(([a,b])=>[a,"This one is correct. "+b])); }
  /* pick the (T, P) closest to or furthest from ideal; the right one beats every other on both counts */
  const close=R.int(0,1)===0; const Ts=R.shuffle([150,200,250,300,400,500,600]).slice(0,3).sort((a,b)=>a-b), Ps=R.shuffle([0.2,0.5,1,5,20,50,100]).slice(0,3).sort((a,b)=>a-b);
  const best=close?[Ts[2],Ps[0]]:[Ts[0],Ps[2]]; const txt=([T,P])=>`${T} K and ${P} atm`;
  const pool=[[Ts[0],Ps[2]],[Ts[2],Ps[0]],[Ts[0],Ps[0]],[Ts[2],Ps[2]],[Ts[1],Ps[1]],[Ts[1],Ps[0]],[Ts[2],Ps[1]],[Ts[0],Ps[1]],[Ts[1],Ps[2]]].filter(x=>!(x[0]===best[0]&&x[1]===best[1]));
  return mc(`For the same gas, at which conditions would $PV = nRT$ be ${close?"most":"least"} accurate?`,[txt(best),close?"Highest temperature and lowest pressure: molecules fast and far apart.":"Lowest temperature and highest pressure: molecules slow and crowded, so attractions and their own volume matter most."],
    R.shuffle(pool).map(x=>[txt(x),close?(x[0]<best[0]?"A lower temperature makes attractions matter more.":"A higher pressure crowds the molecules."):(x[0]>best[0]?"A higher temperature moves the gas toward ideal.":"A lower pressure moves the gas toward ideal.")])); }},

{id:"D.m6.gas-law", lec:"M6C1", title:"Ideal gas law with unit conversions", ref:"Module 6, pp. 2-4",
 how:`<ol><li>Write the data. Convert: $T = t + 273.15$; mL to L; Torr or mmHg to atm (÷ 760) or to kPa (× 101.325/760).</li><li>Pick $R$ to match the pressure: 8.3145 with kPa, 0.082058 with atm (litres and kelvin both times).</li><li>Rearrange $PV = nRT$ for the unknown, then substitute.</li><li>Same gas, two conditions: $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$, temperatures in kelvin.</li></ol><p>Sanity check: one mole near room conditions is about 24 L.</p>`,
 gen(R){ const v=R.int(0,2);
  if(v<2){ let n,tC,T,V,Pk; do{ n=+s3(R.sig(0.0500,2.50,3)); tC=R.int(5,160); T=tC+273.15; V=+s3(R.sig(0.500,30.0,3)); Pk=n*RK*T/V; }while(Pk<40||Pk>900);
    if(v===0){ /* find P in kPa or atm */ const atm=R.int(0,1)===1; const P=atm?n*RA*T/V:Pk; const u=atm?"atm":"kPa";
      return mc(`${s3(n)} mol of an ideal gas is held in a ${s3(V)} L container at ${tC} °C. What is the pressure? Choose the closest answer.`,[fx(P,u),`$P = \\frac{nRT}{V} = \\frac{(${s3(n)})(${atm?"0.082058":"8.3145"})(${C120.num(T,2)})}{${s3(V)}} = ${s3(P)}$ ${u}`],
        numWrongs(P,u,[[n*(atm?RA:RK)*tC/V,"The temperature must be in kelvin, not °C."],[atm?n*RK*T/V:n*RA*T/V,atm?"$R = 8.3145$ gives kPa, not atm.":"$R = 0.082058$ gives atm, not kPa."],[V/(n*(atm?RA:RK)*T),"That is $V/(nRT)$: the formula upside down."],[n*(atm?RA:RK)*T/(V*1000),"The volume is already in litres."]])); }
    /* find n from P in mmHg or Torr and V in mL */ const pu=R.pick(["mmHg","Torr"]); const Px=Math.round(Pk/101.325*760); const VmL=+s3(V*1000>950?R.sig(100,950,3):V*1000); const nn=(Px/760)*(VmL/1000)/(RA*T);
    return mc(`How many moles of gas are in a ${s3(VmL)} mL flask at ${tC} °C and ${Px} ${pu}? Choose the closest answer.`,[fx(nn,"mol"),`$P = ${Px}/760 = ${C120.toSig(Px/760,4)}$ atm, $V = ${C120.toSig(VmL/1000,3)}$ L. $n = \\frac{PV}{RT} = \\frac{(${C120.toSig(Px/760,4)})(${C120.toSig(VmL/1000,3)})}{(0.082058)(${C120.num(T,2)})}$`],
      numWrongs(nn,"mol",[[nn*1000,"The volume must be in litres: divide mL by 1000."],[nn*760,"Convert mmHg or Torr to atm before using 0.082058."],[nn*T/tC,"The temperature must be in kelvin."],[Px*(VmL/1000)/(RK*T),"The Torr value was used as if it were kPa with $R = 8.3145$. Convert the pressure first."]])); }
  /* two states */ let V1,t1,t2,P1,P2; do{ V1=+s3(R.sig(1.00,20.0,3)); t1=R.int(5,60); t2=R.int(70,250); P1=+s3(R.sig(80,250,3)); P2=+s3(R.sig(80,250,3)); }while(Math.abs(P2/P1-1)<0.15);
  const T1=t1+273.15, T2=t2+273.15, V2=V1*P1/P2*T2/T1;
  return mc(`A gas occupies ${s3(V1)} L at ${t1} °C and ${s3(P1)} kPa. What volume does it occupy at ${t2} °C and ${s3(P2)} kPa? Choose the closest answer.`,[fx(V2,"L"),`$V_2 = ${s3(V1)}\\times\\frac{${s3(P1)}}{${s3(P2)}}\\times\\frac{${C120.num(T2,2)}}{${C120.num(T1,2)}} = ${s3(V2)}$ L`],
    numWrongs(V2,"L",[[V1*P1/P2*t2/t1,"Use kelvin temperatures, not °C."],[V1*P2/P1*T2/T1,"The pressure ratio is upside down: higher pressure must shrink the gas."],[V1*P1/P2*T1/T2,"The temperature ratio is upside down: warming must expand the gas."],[V1*P1/P2,"The temperature change was left out."],[V1*T2/T1,"The pressure change was left out."]])); }},

{id:"D.m6.molar-mass", lec:"M6C2", title:"Molar mass and density from gas data", ref:"Module 6, p. 5",
 how:`<p>Two routes, same physics:</p><ul><li>From mass, $P$, $V$, $T$: $n = \\frac{PV}{RT}$, then $\\mathcal{M} = \\frac{m}{n}$.</li><li>From density: $\\mathcal{M} = \\frac{dRT}{P}$, or the other way, $d = \\frac{P\\mathcal{M}}{RT}$ (g/L when $R$ uses litres).</li></ul><p>At the same $T$ and $P$, density is proportional to molar mass, so the heaviest gas is the densest.</p>`,
 gen(R){ const v=R.int(0,2); const f=R.pick(GASES); const Mt=mm(f);
  if(v===2){ let pick,ms; do{ pick=R.shuffle(GASES).slice(0,5); ms=pick.map(mm); }while(new Set(ms.map(x=>x.toFixed(0))).size<5); const most=R.int(0,1)===0; const k=ms.indexOf(most?Math.max(...ms):Math.min(...ms));
    return mc(`All at the same temperature and pressure, which gas has the ${most?"greatest":"lowest"} density?`,[ce(pick[k]),`$d = P\\mathcal{M}/RT$, so density follows molar mass: $\\ce{${pick[k]}}$ is ${mmT(pick[k])} g/mol.`],pick.filter((x,i)=>i!==k).map(x=>[ce(x),`$\\ce{${x}}$ is ${mmT(x)} g/mol.`])); }
  const tC=R.int(0,150), T=tC+273.15, atm=R.int(0,1)===1; const P=atm?+s3(R.sig(0.800,2.50,3)):+s3(R.sig(85,250,3)); const Rv=atm?RA:RK, u=atm?"atm":"kPa";
  if(v===0){ const n0=R.real(0.01,0.1,4); const V=+s3(n0*Rv*T/P); const m=+s3(n0*Mt); const Mv=m*Rv*T/(P*V);
    return mc(`A ${s3(m)} g sample of a gas occupies ${s3(V)} L at ${tC} °C and ${s3(P)} ${u}. What is its molar mass? Choose the closest answer.`,[fx(Mv,"g/mol"),`$n = \\frac{PV}{RT} = ${C120.toSig(P*V/(Rv*T),4)}$ mol; $\\mathcal{M} = m/n = ${s3(Mv)}$ g/mol.`],
      numWrongs(Mv,"g/mol",[[m*Rv*Math.max(tC,1)/(P*V),"Use the kelvin temperature."],[atm?m*RK*T/(P*V):m*RA*T/(P*V),"$R$ does not match the pressure unit."],[P*V/(Rv*T)/m,"That is $n/m$: moles per gram, upside down."],[Mv/1000,"The volume is already in litres."]])); }
  const dv=+s3(P*Mt/(Rv*T)); const Mv=dv*Rv*T/P;
  return mc(`A gas has a density of ${s3(dv)} g/L at ${tC} °C and ${s3(P)} ${u}. What is its molar mass? Choose the closest answer.`,[fx(Mv,"g/mol"),`$\\mathcal{M} = \\frac{dRT}{P} = \\frac{(${s3(dv)})(${atm?"0.082058":"8.3145"})(${C120.num(T,2)})}{${s3(P)}} = ${s3(Mv)}$ g/mol (close to $\\ce{${f}}$).`],
    numWrongs(Mv,"g/mol",[[dv*Rv*Math.max(tC,1)/P,"Use the kelvin temperature."],[dv*P/(Rv*T),"That is $dP/RT$. Molar mass is $dRT/P$."],[atm?dv*RK*T/P:dv*RA*T/P,"$R$ does not match the pressure unit."],[P/(dv*Rv*T),"Upside down: $\\mathcal{M} = dRT/P$."]])); }},

{id:"D.m6.stoich-volume", lec:"M6C2", title:"Gas stoichiometry: grams to litres of gas", ref:"Module 6, pp. 5-6",
 how:`<p>Three steps (Example 6-4):</p><ol><li><b>To moles</b>: grams ÷ molar mass.</li><li><b>Between moles</b>: × coefficient of the gas ÷ coefficient of the known.</li><li><b>From moles</b>: $V = \\frac{nRT}{P}$ with $T$ in kelvin and $R$ matched to $P$.</li></ol><p>Going the other way (gas volume to grams), run the same steps backwards. The $T$ and $P$ belong to the gas only.</p>`,
 gen(R){ const r=R.pick(RXN); const K=r.sp[r.k], G=r.sp[r.g]; const tC=R.int(0,120), T=tC+273.15; const atm=R.int(0,1)===1; const P=atm?+s3(R.sig(0.900,1.50,3)):+s3(R.sig(95,150,3)); const Rv=atm?RA:RK, u=atm?"atm":"kPa";
  let m,nG,V; do{ m=+s3(R.sig(1.00,60.0,3)); nG=m/mm(K)*r.co[r.g]/r.co[r.k]; V=nG*Rv*T/P; }while(V<0.3||V>90);
  const gasR=r.g<r.nr, kR=r.k<r.nr;
  return mc(`${eq(r.sp,r.co,r.st,r.nr)}<br>What volume of $\\ce{${G}}$, measured at ${tC} °C and ${s3(P)} ${u}, is ${gasR?"consumed":"produced"} when ${s3(m)} g of $\\ce{${K}}$ ${kR?"reacts":"forms"}? Choose the closest answer.`,
    [fx(V,"L"),`$n_{\\ce{${K}}} = ${s3(m)}/${mmT(K)} = ${C120.toSig(m/mm(K),4)}$ mol; $n_{\\ce{${G}}} = ${C120.toSig(m/mm(K),4)}\\times\\frac{${r.co[r.g]}}{${r.co[r.k]}} = ${C120.toSig(nG,4)}$ mol; $V = \\frac{nRT}{P} = ${s3(V)}$ L.`],
    numWrongs(V,"L",[[V*r.co[r.k]/r.co[r.g],"The mole ratio was left out."],[V*(r.co[r.k]/r.co[r.g])**2,"The mole ratio is upside down."],[V*Math.max(tC,1)/T,"Use the kelvin temperature."],[atm?V*RK/RA:V*RA/RK,"$R$ does not match the pressure unit."],[m*Rv*T/P,"The grams were used as if they were moles."]])); }},

{id:"D.m6.volume-ratio", lec:"M6C2", title:"Volume ratios and the limiting reagent for gases", ref:"Module 6, p. 7",
 how:`<p>When every gas is measured at the same $T$ and $P$, $V = n(RT/P)$ with the same bracket for all of them, so <b>volume ratio = mole ratio</b>. Use the coefficients on litres directly.</p><ul><li>Litres of B per litre of A $= c_B/c_A$.</li><li>Limiting reagent: work out the product volume from each reactant; the smaller one is the answer.</li><li>Leftover: start volume of the excess minus what the limiting reagent used.</li></ul><p>The temperature and pressure numbers are not needed.</p>`,
 gen(R){ const r=R.pick(GRX); const v=R.int(0,2);
  if(v===0){ let i,j; do{ i=R.int(0,r.sp.length-1); j=R.int(0,r.sp.length-1); }while(i===j||r.co[i]===r.co[j]); const rat=r.co[j]/r.co[i];
    const others=[]; for(let a=0;a<r.sp.length;a++) for(let b=0;b<r.sp.length;b++) if(a!==b&&!(a===i&&b===j)) others.push([fx(r.co[b]/r.co[a],"L"),`That is litres of $\\ce{${r.sp[b]}}$ per litre of $\\ce{${r.sp[a]}}$.`]);
    return mc(`${geq(r)}<br>At constant temperature and pressure, how many litres of $\\ce{${r.sp[j]}}$ ${j<2?"are used":"form"} for every litre of $\\ce{${r.sp[i]}}$ ${i<2?"used":"formed"}?`,[fx(rat,"L"),`Volume ratio = mole ratio $= ${r.co[j]}/${r.co[i]}$.`],
      [[fx(1/rat,"L"),"Upside down."],[fx(1,"L"),"Equal volumes only if the coefficients are equal."],...R.shuffle(others),[fx(r.co[j]+r.co[i],"L"),"Coefficients are not added."]]); }
  let VA,VB,p,fa,fb; do{ p=R.int(2,r.sp.length-1); VA=+s3(R.sig(5.0,40.0,3)); VB=+s3(R.sig(5.0,60.0,3)); fa=VA*r.co[p]/r.co[0]; fb=VB*r.co[p]/r.co[1]; }while(Math.abs(fa/fb-1)<0.1);
  const lim=fa<fb?0:1, prod=Math.min(fa,fb); const tC=R.int(120,800), Pa=+s3(R.sig(0.800,2.00,3));
  if(v===1) return mc(`${geq(r)}<br>${s3(VA)} L of $\\ce{${r.sp[0]}}$ and ${s3(VB)} L of $\\ce{${r.sp[1]}}$ react, all gases measured at ${tC} °C and ${s3(Pa)} atm. What is the maximum volume of $\\ce{${r.sp[p]}}$ that can form? Choose the closest answer.`,
    [fx(prod,"L"),`From $\\ce{${r.sp[0]}}$: ${s3(fa)} L. From $\\ce{${r.sp[1]}}$: ${s3(fb)} L. $\\ce{${r.sp[lim]}}$ limits.`],
    [[fx(Math.max(fa,fb),"L"),`That assumes $\\ce{${r.sp[1-lim]}}$ limits. It is in excess.`],[fx(VA+VB,"L"),"Reactant volumes do not add up to the product."],[fx((lim===0?VA:VB)*r.co[lim]/r.co[p],"L"),"The ratio is upside down."],[fx((lim===0?VA:VB),"L"),"The coefficients were ignored."],[fx(prod*2,"L"),"Check the coefficient of the product."],[fx(prod/2,"L"),"Check the coefficient of the product."]]);
  const ex=1-lim, used=(lim===0?VA:VB)*r.co[ex]/r.co[lim], left=(ex===0?VA:VB)-used;
  return mc(`${geq(r)}<br>${s3(VA)} L of $\\ce{${r.sp[0]}}$ and ${s3(VB)} L of $\\ce{${r.sp[1]}}$ react at constant temperature and pressure. How much of the excess reactant is left?`,
    [`${s3(left)} L of $\\ce{${r.sp[ex]}}$`,`$\\ce{${r.sp[lim]}}$ limits. It uses ${s3(used)} L of $\\ce{${r.sp[ex]}}$, leaving ${s3(left)} L.`],
    [[`${s3(used)} L of $\\ce{${r.sp[ex]}}$`,"That is the amount used, not the amount left."],[`${s3(Math.abs((ex===0?VA:VB)-(lim===0?VA:VB)))} L of $\\ce{${r.sp[ex]}}$`,"That subtracts the volumes 1 : 1; use the coefficients."],[`${s3(Math.abs((lim===0?VA:VB)-(ex===0?VA:VB)*r.co[lim]/r.co[ex]))} L of $\\ce{${r.sp[lim]}}$`,`$\\ce{${r.sp[lim]}}$ is the limiting reagent: none of it is left.`],["None: the reactants are in the exact ratio","Compare the volumes with the coefficient ratio: they don't match."],[`${s3(left*2)} L of $\\ce{${r.sp[ex]}}$`,"Check the coefficients."]]); }},

{id:"D.m6.partial-pressure", lec:"M6C3", title:"Partial pressures and mole fractions", ref:"Module 6, pp. 8-10",
 how:`<p>$P_A = x_AP_{tot}$ with $x_A = n_A/n_{tot}$, and the partial pressures add to the total.</p><ul><li>Masses given? Turn each into moles first. Mass fraction is not mole fraction.</li><li>Gases made in a reaction: the mole fraction comes straight from the gas coefficients. Count only the gases; solids don't count, water does when it is a gas.</li><li>Volume percent of an ideal gas mixture = mole percent.</li></ul>`,
 gen(R){ const v=R.int(0,2); const u=R.pick(["kPa","atm"]); const Pt=u==="kPa"?+s3(R.sig(90,400,3)):+s3(R.sig(0.900,4.00,3));
  if(v===0){ const [A,B]=R.shuffle(["He","Ne","Ar","N2","O2","CH4","CO2","H2","Kr"]).slice(0,2); const mA=+s3(R.sig(1.00,30.0,3)), mB=+s3(R.sig(1.00,30.0,3)); const nA=mA/mm(A), nB=mB/mm(B); const PA=nA/(nA+nB)*Pt;
    return mc(`A container holds ${s3(mA)} g of $\\ce{${A}}$ and ${s3(mB)} g of $\\ce{${B}}$ at a total pressure of ${s3(Pt)} ${u}. What is the partial pressure of $\\ce{${A}}$?`,[fx(PA,u),`$n_{\\ce{${A}}} = ${C120.toSig(nA,4)}$, $n_{\\ce{${B}}} = ${C120.toSig(nB,4)}$ mol; $x_{\\ce{${A}}} = ${C120.toSig(nA/(nA+nB),3)}$; $P = ${s3(PA)}$ ${u}.`],
      [[fx(mA/(mA+mB)*Pt,u),"That used the mass fraction. Convert grams to moles first."],[fx(Pt/2,u),"The pressure is not split equally: it follows moles."],[fx(Pt-PA,u),`That is the partial pressure of $\\ce{${B}}$.`],[fx(nA/nB*Pt,u),"Divide by the total moles, not by the moles of the other gas."],[fx(PA*2,u),"Check the mole fraction."],[fx(PA/2,u),"Check the mole fraction."]]); }
  if(v===1){ const r=R.pick(DEC); const [G,cg]=R.pick(r.gas); const tot=r.gas.reduce((a,b)=>a+b[1],0); const PG=cg/tot*Pt; const noW=r.gas.filter(([f])=>f!=="H2O").reduce((a,b)=>a+b[1],0);
    return mc(`${decEq(r)}<br>The gas produced is collected at a total pressure of ${s3(Pt)} ${u}${r.gas.some(([f])=>f==="H2O")?", with the water still a gas":""}. What is the partial pressure of $\\ce{${G}}$?`,[fx(PG,u),`${tot} mol of gas form in all, ${cg} of them $\\ce{${G}}$: $P = \\frac{${cg}}{${tot}}\\times${s3(Pt)} = ${s3(PG)}$ ${u}.`],
      [[fx(G==="H2O"||noW===tot?Pt*cg/(tot+r.c):cg/noW*Pt,u),G==="H2O"||noW===tot?"The solid reactant was counted in the total. Only gas moles count.":"The water was left out. It is a gas here, so it counts."],[fx(cg/(tot+r.c)*Pt,u),"The solid reactant was counted. Only gas moles count."],[fx(Pt/r.gas.length,u),"The gases are not formed in equal amounts."],[fx((tot-cg)/tot*Pt,u),`That is all the other gases together.`],[fx(Pt*cg/tot*2,u),"Check the coefficients."],[fx(Pt*cg/tot/2,u),"Check the coefficients."]]); }
  const pct=R.real(5,85,1); const [A,B]=R.shuffle(["He","Ne","Ar","N2","O2","CH4","CO2","H2"]).slice(0,2); const PA=pct/100*Pt;
  return mc(`A gas mixture is ${pct}% $\\ce{${A}}$ by volume, the rest $\\ce{${B}}$, at ${s3(Pt)} ${u}. What is the partial pressure of $\\ce{${A}}$?`,[fx(PA,u),`Volume percent = mole percent for ideal gases: $x = ${C120.num(pct/100,4)}$, $P = ${s3(PA)}$ ${u}.`],
    [[fx(Pt-PA,u),`That is $\\ce{${B}}$.`],[fx(Pt/2,u),"Not an equal split."],[fx(pct*Pt,u),"Convert the percent to a fraction first."],[fx(PA*mm(A)/mm(B),u),"Molar mass does not enter: volume fraction is already the mole fraction."],[fx(PA/2,u),"Check the fraction."],[fx(Math.min(PA*2,Pt*0.99),u),"Check the fraction."]]); }}
]);
})();
