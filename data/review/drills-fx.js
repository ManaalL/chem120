/* Final exam drills for Modules 2, 3 and 4: question types the official sample final asks that the Test 2 drills don't cover.
   Same format as drills-t2.js. Written for this site; no official question is reproduced.
   Ionic radii in D.fx.lattice are standard values (not from the notes), used only to decide which lattice energy is larger.
   MgF2 is left out of D.fx.lattice: its measured lattice energy beats BaS even though BaS has the larger charge product. */
(function(){
const CH=()=>C120.chem, K=()=>C120.chem.CONST;
const sci=(v,sf=3)=>{ const [m,e]=Number(v).toExponential(sf-1).split("e"); return +e===0?m:`${m}\\times10^{${+e}}`; };
function mc(q,right,wrongs,extra={}){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x&&!seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } return {q,opts:[[right[0],true,right[1]],...w.map(x=>[x[0],false,x[1]])],...extra}; }
const pickN=(R,a,n)=>R.shuffle(a).slice(0,n);
const ce=f=>`$\\ce{${f}}$`;

const EM=["gamma rays","X-rays","ultraviolet","visible light","infrared","microwaves","radio waves"];
const SHAPE=[["CO2",2,0],["CS2",2,0],["HCN",2,0],["BeCl2",2,0],["XeF2",5,3],["I3-",5,3],["N3-",2,0],["SO2",3,1],["O3",3,1],["NO2-",3,1],["SO3",3,0],["BF3",3,0],["CO3^2-",3,0],["NO3-",3,0],["CH4",4,0],["NH4+",4,0],["SO4^2-",4,0],["ClO4-",4,0],["NH3",4,1],["PCl3",4,1],["H3O+",4,1],["ClO3-",4,1],["H2O",4,2],["SCl2",4,2],["OF2",4,2],["PCl5",5,0],["SF4",5,1],["TeCl4",5,1],["ClF3",5,2],["BrF3",5,2],["SF6",6,0],["BrF5",6,1],["IF5",6,1],["XeF4",6,2],["ICl4-",6,2]];
const NAME={"2-0":"linear","3-0":"trigonal planar","3-1":"bent","4-0":"tetrahedral","4-1":"trigonal pyramidal","4-2":"bent","5-0":"trigonal bipyramidal","5-1":"see-saw","5-2":"T-shaped","5-3":"linear","6-0":"octahedral","6-1":"square pyramidal","6-2":"square planar"};
const GEO={2:"linear",3:"trigonal planar",4:"tetrahedral",5:"trigonal bipyramidal",6:"octahedral"};
const POLAR=[["H2O","bent: the two O–H dipoles don't cancel"],["NH3","trigonal pyramidal: the N–H dipoles add up"],["SO2","bent: the S–O dipoles don't cancel"],["CH3Cl","tetrahedral but one C–Cl among C–H bonds"],["CHCl3","tetrahedral but the four bonds are not all the same"],["CH2Cl2","tetrahedral with two different kinds of bonds"],["HCl","one polar bond"],["SF4","see-saw: the dipoles don't cancel"],["ClF3","T-shaped: the dipoles don't cancel"],["BrF5","square pyramidal: the dipoles don't cancel"],["PCl3","trigonal pyramidal"],["OF2","bent"],["H2S","bent"],["HCN","linear but the two ends are different (H–C and C≡N)"],["NF3","trigonal pyramidal"]];
const NONPOLAR=[["CO2","linear: the two C=O dipoles cancel"],["CH4","tetrahedral with four identical bonds"],["BF3","trigonal planar with three identical bonds"],["SF6","octahedral with six identical bonds"],["XeF4","square planar: opposite dipoles cancel"],["PCl5","trigonal bipyramidal with identical bonds"],["CCl4","tetrahedral with four identical bonds"],["CS2","linear and symmetric"],["BeCl2","linear and symmetric"],["XeF2","linear: the lone pairs sit around the middle and the two dipoles cancel"],["SO3","trigonal planar and symmetric"]];
const COV=["CO2","H2O","NH3","CH4","SO2","PCl3","HCl","N2O","CCl4","SF6","H2S","OF2","NO2"], ION=["NaCl","MgO","KBr","CaF2","Li2O","Al2O3","NH4Cl","K2SO4","NaNO3","BaCl2"];
const RAD={"Li+":76,"Na+":102,"K+":138,"Rb+":152,"Mg^2+":72,"Ca^2+":100,"Sr^2+":118,"Ba^2+":135,"F-":133,"Cl-":181,"Br-":196,"I-":220,"O^2-":140,"S^2-":184};
const SALTS=[["LiF","Li+","F-"],["NaF","Na+","F-"],["NaCl","Na+","Cl-"],["KCl","K+","Cl-"],["KBr","K+","Br-"],["RbI","Rb+","I-"],["NaI","Na+","I-"],["MgO","Mg^2+","O^2-"],["CaO","Ca^2+","O^2-"],["SrO","Sr^2+","O^2-"],["BaS","Ba^2+","S^2-"],["CaCl2","Ca^2+","Cl-"],["Na2O","Na+","O^2-"],["K2S","K+","S^2-"],["CaS","Ca^2+","S^2-"]];
const chg=i=>{ const m=i.match(/\^?(\d?)([+-])$/); return (m[1]?+m[1]:1)*(m[2]==="+"?1:-1); };

C120.addDrills([
{id:"D.fx.emorder", lec:"M2C1", title:"Order of the electromagnetic spectrum", ref:"Module 2, pp. 1-3",
 how:`<p>The info page says you must know this order. From shortest wavelength (highest frequency and energy) to longest:</p><p><b>gamma rays &lt; X-rays &lt; ultraviolet &lt; visible &lt; infrared &lt; microwaves &lt; radio waves</b></p><p>Inside visible light: violet (about 400 nm) &lt; blue &lt; green &lt; yellow &lt; orange &lt; red (about 700 nm). Shorter wavelength means higher frequency ($c = \\lambda\\nu$) and more energy per photon ($E = h\\nu$).</p>`,
 gen(R){ const v=R.int(0,2); const set=pickN(R,EM,5); const idx=s=>EM.indexOf(s);
  if(v<2){ const want=R.pick(["shortest wavelength","longest wavelength","highest frequency","lowest frequency","highest energy per photon","lowest energy per photon"]); const small=/shortest|highest/.test(want);
    const a=set.slice().sort((x,y)=>small?idx(x)-idx(y):idx(y)-idx(x))[0];
    return mc(`Which of these has the <b>${want}</b>?`,[a,`Order by wavelength: ${EM.join(" < ")}. ${small?"Short wavelength goes with high frequency and high energy.":"Long wavelength goes with low frequency and low energy."}`],set.filter(s=>s!==a).map(s=>[s,`The wavelength of ${s} is ${idx(s)<idx(a)?"shorter":"longer"} than that of ${a}.`])); }
  const four=pickN(R,EM,4).sort((x,y)=>idx(x)-idx(y)); const T=a=>a.join(" < ");
  return mc("Which list is in order of <b>increasing wavelength</b>?",[T(four),"Gamma, X-ray, UV, visible, IR, microwave, radio: shortest to longest."],[[T(four.slice().reverse()),"That is increasing frequency (decreasing wavelength)."],[T([four[1],four[0],four[2],four[3]]),"Check the first two."],[T([four[0],four[2],four[1],four[3]]),"Check the middle two."],[T([four[0],four[1],four[3],four[2]]),"Check the last two."]]); }},

{id:"D.fx.threshold", lec:"M2C2", title:"Photoelectric effect: threshold wavelength and kinetic energy", ref:"Module 2, pp. 5-7",
 how:`<p>A photon frees an electron only if $h\\nu$ is at least the work function $w$ (the minimum energy to remove one electron). At the threshold, $w = h\\nu_0 = hc/\\lambda_0$, so</p><p>$$\\lambda_0 = \\frac{hc}{w}$$</p><p>Above threshold, the extra goes into kinetic energy: $E_{\\text{photon}} = w + (KE)_{e^-}$, so $(KE)_{e^-} = h\\nu - w$. If $w$ is given per mole (kJ mol$^{-1}$), divide by $N_A$ (and convert kJ to J) to get the energy for one electron first.</p>`,
 gen(R){ const {h,c,NA}=K(); const perMol=R()<0.5; const phiJ=R.sig(3.0e-19,8.0e-19,3); const phiK=phiJ*NA/1000;
  const given=perMol?`$${phiK.toFixed(0)}$ kJ mol$^{-1}$`:`$${sci(phiJ,3)}$ J`;
  const phi=perMol?(+phiK.toFixed(0))*1000/NA:phiJ;
  if(R()<0.6){ const lam=h*c/phi*1e9; const nm=x=>`${x.toFixed(0)} nm`;
    return mc(`A metal has a work function of ${given}. What is the longest wavelength of light that can eject electrons from it? Choose the closest answer.`,[nm(lam),`${perMol?`One electron: $\\frac{${phiK.toFixed(0)}\\times10^3}{6.022\\times10^{23}} = ${sci(phi,4)}$ J. `:""}$\\lambda_0 = \\frac{hc}{w} = \\frac{(6.626\\times10^{-34})(2.998\\times10^{8})}{${sci(phi,4)}} = ${sci(lam*1e-9,3)}$ m.`],
      [[nm(lam/2),"Not $hc/w$."],[nm(lam*1.5),"Not $hc/w$."],[perMol?`$${sci(h*c/(phiK*1000)*1e9,3)}$ nm`:nm(lam*0.75),perMol?"The per-mole value was used without dividing by $N_A$.":"Not $hc/w$."],[nm(c/(phi/h)*1e9*0.5),"Check the arithmetic."],[nm(lam*2),"Not $hc/w$."]]); }
  const lam=Math.round(h*c/phi*1e9*R.pick([0.55,0.65,0.75,0.85])); const E=h*c/(lam*1e-9)-phi;
  return mc(`Light of wavelength ${lam} nm shines on a metal with work function ${given}. What is the maximum kinetic energy of an ejected electron? Choose the closest answer.`,[`$${sci(E,3)}$ J`,`Photon: $hc/\\lambda = ${sci(h*c/(lam*1e-9),4)}$ J. $(KE)_{e^-} = h\\nu - w = ${sci(E,3)}$ J.`],
    [[`$${sci(h*c/(lam*1e-9),3)}$ J`,"That is the whole photon energy; subtract $w$."],[`$${sci(h*c/(lam*1e-9)+phi,3)}$ J`,"Subtract the work function, don't add it."],[`$${sci(phi,3)}$ J`,"That is the work function."],[`$${sci(E*NA/1000,3)}$ kJ`,"That is the energy for a mole of electrons in kJ, not one electron in J."],[`$${sci(E*2,3)}$ J`,"Check the subtraction."]]); }},

{id:"D.fx.findn", lec:"M2C3", title:"Hydrogen emission: find the final level from the wavelength", ref:"Module 2, pp. 9-10",
 how:`<ol><li>Photon energy from the wavelength: $E_{\\text{photon}} = hc/\\lambda$ (wavelength in m).</li><li>For emission from $n_i$ down to $n_f$, the atom loses that energy: $\\Delta E = -R_H\\left(\\frac{1}{n_f^2}-\\frac{1}{n_i^2}\\right) = -E_{\\text{photon}}$, so $E_{\\text{photon}} = R_H\\left(\\frac{1}{n_f^2}-\\frac{1}{n_i^2}\\right)$.</li><li>Solve: $\\frac{1}{n_f^2} = \\frac{E_{\\text{photon}}}{R_H} + \\frac{1}{n_i^2}$, then $n_f$ should come out a whole number.</li></ol><p>Visible lines end on $n_f = 2$; ultraviolet lines end on $n_f = 1$; infrared lines end on 3 or higher.</p>`,
 gen(R){ const {h,c,RH}=K(); const ni=R.int(3,7); const nf=R.int(1,ni-1); const dE=RH*(1/nf**2-1/ni**2); const lam=h*c/dE*1e9;
  const lamS=lam>=100?lam.toFixed(0):lam.toPrecision(3);
  const opts=[]; for(let k=1;k<=7;k++) if(k!==nf) opts.push([`$n = ${k}$`,k>=ni?`The electron starts at $n = ${ni}$ and emits, so it must end lower.`:`From $n = ${ni}$ to $n = ${k}$ gives $\\lambda = ${(h*c/(RH*(1/k**2-1/ni**2))*1e9).toFixed(0)}$ nm.`]);
  return mc(`An electron in a hydrogen atom starts in the $n = ${ni}$ level and emits a photon with wavelength ${lamS} nm. In which level does it end?`,[`$n = ${nf}$`,`$E_{\\text{photon}} = hc/\\lambda = ${sci(dE,4)}$ J (the atom's $\\Delta E$ is $-${sci(dE,4)}$ J). $\\frac{1}{n_f^2} = \\frac{${sci(dE,4)}}{2.179\\times10^{-18}} + \\frac{1}{${ni}^2} = ${(1/nf**2).toFixed(4)}$, so $n_f = ${nf}$.`],R.shuffle(opts)); }},

{id:"D.fx.countelec", lec:"M3C2", title:"Count electrons with a given n, l or m_l", ref:"Module 3, pp. 3-5",
 how:`<ol><li>Write the full configuration.</li><li><b>Given $n$:</b> add every electron in subshells with that $n$ (3s, 3p and 3d all have $n = 3$).</li><li><b>Given $l$:</b> add every s ($l = 0$), p ($l = 1$) or d ($l = 2$) electron, whatever the shell.</li><li><b>Given $m_l$:</b> each subshell with $l \\ge |m_l|$ has exactly one orbital with that $m_l$. A full subshell puts 2 electrons there, a half-filled one puts 1 (Hund's rule).</li></ol>`,
 gen(R){ const atoms=[4,7,10,12,15,18,20,25,24,29,30,33,36,38,48,54];
  const z=R.pick(atoms); const occ=CH().occupancy(z); const s=CH().sym(z); const cfg=`$${CH().config(z,0,{short:false,tex:true})}$`;
  const sub=Object.keys(occ); const L="spdf";
  const kind=R.pick(["n","l","ml"]); let ans, txt, why;
  if(kind==="n"){ const ns=[...new Set(sub.map(k=>+k[0]))]; const n=R.pick(ns); ans=sub.filter(k=>+k[0]===n).reduce((a,k)=>a+occ[k],0); txt=`$n = ${n}$`; why=`${sub.filter(k=>+k[0]===n).map(k=>`${k}: ${occ[k]}`).join(", ")}.`; }
  else if(kind==="l"){ const l=R.int(0,sub.some(k=>k[1]==="d")?2:1); ans=sub.filter(k=>L.indexOf(k[1])===l).reduce((a,k)=>a+occ[k],0); txt=`$l = ${l}$`; why=`Every ${L[l]} subshell: ${sub.filter(k=>L.indexOf(k[1])===l).map(k=>`${k}: ${occ[k]}`).join(", ")}.`; }
  else { const ml=R.pick([0,1,-1,...(sub.some(k=>k[1]==="d")?[2,-2]:[])]); const cnt=k=>{ const l=L.indexOf(k[1]); if(l<Math.abs(ml)) return 0; const orb=2*l+1, e=occ[k]; return e>=2*orb?2:e===orb?1:e<=orb?(e>0?1:0):2; };
    ans=sub.reduce((a,k)=>a+cnt(k),0); txt=`$m_l = ${ml}$`; why=`Each subshell with $l \\ge ${Math.abs(ml)}$ has one orbital with $m_l = ${ml}$: ${sub.filter(k=>L.indexOf(k[1])>=Math.abs(ml)).map(k=>`${k} gives ${cnt(k)}`).join(", ")}.`; }
  const near=[ans-4,ans-2,ans-1,ans+1,ans+2,ans+4,ans+6].filter(x=>x>=0);
  return mc(`How many electrons in a ground-state ${s} atom (${cfg}) have ${txt}?`,[String(ans),why],R.shuffle(near).map(x=>[String(x),"Go subshell by subshell through the configuration."])); }},

{id:"D.fx.isoelec", lec:"M3C4", title:"Isoelectronic ions", ref:"Module 3, p. 8",
 how:`<p>Isoelectronic species have the same number of electrons. Count: atomic number minus the charge. $\\ce{Na+}$: $11 - 1 = 10$. $\\ce{F-}$: $9 + 1 = 10$. So $\\ce{Na+}$ and $\\ce{F-}$ are isoelectronic (both like Ne).</p><p>Main-group ions usually end up with the electron count of the nearest noble gas, so in an ionic compound the cation and anion match when the metal and nonmetal sit on either side of the same noble gas.</p>`,
 gen(R){ const ions=[["Li+",2],["Na+",10],["K+",18],["Mg^2+",10],["Ca^2+",18],["Al^3+",10],["Sr^2+",36],["F-",10],["Cl-",18],["Br-",36],["O^2-",10],["S^2-",18],["N^3-",10],["Se^2-",36],["H-",2]];
  if(R()<0.5){ const yes=[["NaF","Na+","F-"],["MgO","Mg^2+","O^2-"],["KCl","K+","Cl-"],["CaS","Ca^2+","S^2-"],["AlN","Al^3+","N^3-"],["SrSe","Sr^2+","Se^2-"],["CaCl2","Ca^2+","Cl-"],["K2S","K+","S^2-"],["Na2O","Na+","O^2-"],["MgF2","Mg^2+","F-"]];
    const no=[["NaCl","Na+","Cl-"],["KF","K+","F-"],["MgS","Mg^2+","S^2-"],["CaO","Ca^2+","O^2-"],["LiCl","Li+","Cl-"],["LiF","Li+","F-"],["KBr","K+","Br-"],["Na2S","Na+","S^2-"],["CaF2","Ca^2+","F-"],["MgCl2","Mg^2+","Cl-"]];
    const e=x=>(ions.find(i=>i[0]===x)||[0,0])[1]; const a=R.pick(yes);
    return mc("In which compound are the cation and the anion isoelectronic with each other?",[ce(a[0]),`${ce(a[1])} and ${ce(a[2])} both have ${e(a[1])} electrons.`],pickN(R,no,4).map(n=>[ce(n[0]),`${ce(n[1])} has ${e(n[1])} electrons but ${ce(n[2])} has ${e(n[2])}.`])); }
  const tgt=R.pick([10,18,36]); const ng={10:"Ne",18:"Ar",36:"Kr"}[tgt]; const a=R.pick(ions.filter(i=>i[1]===tgt));
  return mc(`Which ion is isoelectronic with ${ng}?`,[ce(a[0]),`It has ${tgt} electrons, like ${ng}.`],pickN(R,ions.filter(i=>i[1]!==tgt),4).map(i=>[ce(i[0]),`${i[1]} electrons, not ${tgt}.`])); }},

{id:"D.fx.polarbond", lec:"M4C6", title:"Most polar bond from electronegativity", ref:"Module 4, pp. 19-20; EN values Module 3, p. 15",
 how:`<p>Bond polarity grows with the electronegativity difference, $\\Delta\\text{EN}$. Look up both atoms (Module 3, p. 15) and subtract. The biggest difference is the most polar bond; a difference of zero is nonpolar.</p><p>Quick anchors: F 4.0, O 3.5, N 3.0, Cl 3.0, C 2.5, S 2.5, H 2.1, P 2.1.</p>`,
 gen(R){ const EN=CH().EN; const pairs=[["C","H"],["O","H"],["N","H"],["H","F"],["C","O"],["C","Cl"],["S","O"],["P","Cl"],["B","F"],["C","N"],["H","Cl"],["N","O"],["C","F"],["S","H"],["Br","Cl"],["P","H"],["Li","F"],["Na","Cl"],["C","S"],["N","F"],["O","F"],["Mg","O"]];
  for(let t=0;t<200;t++){ const set=pickN(R,pairs.filter(p=>!(["Li","Na","Mg"].includes(p[0]))||R()<0.3),5); const d=set.map(([a,b])=>Math.abs(EN[a]-EN[b])); const mx=Math.max(...d), mn=Math.min(...d);
    const most=R()<0.75; const tgt=most?mx:mn; if(d.filter(x=>Math.abs(x-tgt)<1e-9).length!==1) continue; const k=d.indexOf(tgt); const lab=([a,b])=>`${a}–${b}`;
    return mc(`Which bond is the <b>${most?"most":"least"} polar</b>?`,[lab(set[k]),`$\\Delta$EN = |${EN[set[k][0]]} − ${EN[set[k][1]]}| = ${tgt.toFixed(1)}, the ${most?"largest":"smallest"} here.`],set.map((p,i)=>i===k?null:[lab(p),`$\\Delta$EN = ${d[i].toFixed(1)}.`]).filter(Boolean)); }
  return null; }},

{id:"D.fx.shape", lec:"M4C5", title:"VSEPR shapes: name the shape, or find the linear one", ref:"Module 4, pp. 17-18",
 how:`<ol><li>Draw the Lewis structure and count electron groups on the central atom: each bonded atom is one group (single, double or triple), each lone pair is one group.</li><li>The groups set the electron geometry: 2 linear, 3 trigonal planar, 4 tetrahedral, 5 trigonal bipyramidal, 6 octahedral.</li><li>The molecular shape only "sees" the atoms. 3 groups with 1 lone pair: bent. 4 with 1: trigonal pyramidal; 4 with 2: bent. 5 with 1: see-saw; with 2: T-shaped; with 3: linear. 6 with 1: square pyramidal; with 2: square planar.</li></ol><p>Linear shows up three ways: 2 groups, 5 groups with 3 lone pairs ($\\ce{XeF2}$, $\\ce{I3-}$), and any two-atom species.</p>`,
  gen(R){ const tex=ce;
  const nm=([f,sn,lp])=>NAME[`${sn}-${lp}`];
  if(R()<0.6){ const sp=R.pick(SHAPE); const ans=nm(sp); const all=[...new Set(Object.values(NAME))].filter(x=>x!==ans);
    return mc(`What is the molecular shape of ${tex(sp[0])}?`,[ans,`${sp[1]} electron groups on the central atom (${sp[1]-sp[2]} bonded atom${sp[1]-sp[2]>1?"s":""}, ${sp[2]} lone pair${sp[2]===1?"":"s"}): electron geometry ${GEO[sp[1]]}, molecular shape ${ans}.`],R.shuffle(all).map(x=>[x,x===GEO[sp[1]]&&sp[2]?"That is the electron geometry; the shape only counts atoms.":`That needs a different count of groups or lone pairs.`])); }
  const lin=SHAPE.filter(x=>nm(x)==="linear"), non=SHAPE.filter(x=>nm(x)!=="linear");
  const a=R.pick(lin);
  return mc("Which of these species is <b>linear</b>?",[tex(a[0]),`${a[1]} groups with ${a[2]} lone pair${a[2]===1?"":"s"} on the central atom: linear.`],pickN(R,non,4).map(x=>[tex(x[0]),`${x[1]} groups, ${x[2]} lone pair${x[2]===1?"":"s"}: ${nm(x)}.`])); }},

{id:"D.fx.polar", lec:"M4C6", title:"Polar or nonpolar molecule", ref:"Module 4, pp. 19-20",
 how:`<ol><li>Find the shape with VSEPR.</li><li>If every bond to the central atom is the same and the shape is symmetric (linear with 2 atoms, trigonal planar, tetrahedral, trigonal bipyramidal, square planar, octahedral), the bond dipoles cancel: nonpolar.</li><li>Lone pairs that break the symmetry (bent, trigonal pyramidal, see-saw, T-shaped, square pyramidal) or different atoms around the centre leave a net dipole: polar.</li></ol>`,
 gen(R){ const wantP=R()<0.5;
  const a=wantP?R.pick(POLAR):R.pick(NONPOLAR); const others=pickN(R,wantP?NONPOLAR:POLAR,4);
  return mc(wantP?"Which molecule has a permanent dipole moment (is polar)?":"Which molecule is <b>nonpolar</b>?",[ce(a[0]),`${a[1]}.`],others.map(x=>[ce(x[0]),`${wantP?"Nonpolar":"Polar"}: ${x[1]}.`])); }},

{id:"D.fx.lattice", lec:"M4C4", title:"Comparing lattice energies", ref:"Module 4, pp. 15-16",
 how:`<p>Lattice energy follows Coulomb's law: the attraction grows with the product of the ion charges and shrinks as the ions get farther apart (bigger ions).</p><ol><li>Compare charges first: $\\ce{Mg^2+}$ with $\\ce{O^2-}$ (2 × 2 = 4) beats $\\ce{Na+}$ with $\\ce{Cl-}$ (1 × 1) by a lot.</li><li>Same charges: smaller ions win. Ions grow down a group: $\\ce{F-} < \\ce{Cl-} < \\ce{Br-} < \\ce{I-}$ and $\\ce{Li+} < \\ce{Na+} < \\ce{K+}$.</li></ol>`,
 gen(R){ const val=([f,c,a])=>Math.abs(chg(c)*chg(a))/(RAD[c]+RAD[a]);
  for(let t=0;t<300;t++){ const set=pickN(R,SALTS,4); const v=set.map(val); const big=R()<0.7; const tgt=big?Math.max(...v):Math.min(...v); const k=v.indexOf(tgt);
    if(v.some((x,i)=>i!==k&&Math.abs(x-tgt)/tgt<0.08)) continue;
    const d=s=>`${ce(s[1])} (charge ${chg(s[1])>0?"+":""}${chg(s[1])}) and ${ce(s[2])} (${chg(s[2])})`;
    return mc(`Which compound has the <b>${big?"largest":"smallest"}</b> lattice energy (in magnitude)?`,[ce(set[k][0]),`${d(set[k])}: ${big?"the biggest charge product, or the smallest ions at the same charges":"the smallest charge product, or the biggest ions at the same charges"}.`],set.map((s,i)=>i===k?null:[ce(s[0]),`${d(s)}: ${big?"weaker":"stronger"} attraction than ${ce(set[k][0])}.`]).filter(Boolean)); }
  return null; }},

{id:"D.fx.bondlen", lec:"M4C4", title:"Bond length and bond strength", ref:"Module 4, pp. 15-16",
 how:`<ul><li>More bonds between the same two atoms: shorter and stronger. C≡C &lt; C=C &lt; C–C in length; the order reverses for strength.</li><li>Bigger atoms: longer, usually weaker bonds. H–F &lt; H–Cl &lt; H–Br &lt; H–I in length. One exception in the p. 16 table: F–F (159 kJ/mol) is weaker than Cl–Cl (243 kJ/mol), though still shorter.</li><li>With resonance, use the bond order: nitrate's N–O (1⅓) is longer than nitrite's (1½).</li></ul>`,
 gen(R){ const sets=[[["C≡C",1],["C=C",2],["C–C",3]],[["N≡N",1],["N=N",2],["N–N",3]],[["C≡O",1],["C=O",2],["C–O",3]],[["C≡N",1],["C=N",2],["C–N",3]],[["H–F",1],["H–Cl",2],["H–Br",3],["H–I",4]],[["F–F",1],["Cl–Cl",2],["Br–Br",3],["I–I",4]],[["C–F",1],["C–Cl",2],["C–Br",3],["C–I",4]]];
  const s=R.pick(sets); const hal=s[0][0]==="F–F"; const v=hal?R.pick([0,1,3]):R.int(0,3); const want=["shortest","longest","strongest","weakest"][v];  /* F–F (159 kJ/mol, p. 16) is weaker than Cl–Cl (243), so no "strongest" question for the halogens */
  const pick=(v===0||v===2)?s[0]:s[s.length-1];
  const why=s.length===3?"More shared pairs pull the atoms closer and hold them tighter.":"Bigger atoms sit farther apart and overlap less well.";
  return mc(`Which bond is the <b>${want}</b>?`,[pick[0],`Order by length: ${s.map(x=>x[0]).join(" < ")}. ${why} Strength goes the other way.`],s.filter(x=>x!==pick).map(x=>[x[0],`Not the ${want}: length order is ${s.map(y=>y[0]).join(" < ")}.`]).concat(s.length===3?[[`All three are about the same ${v<2?"length":"strength"}`,"No: each extra shared pair makes the bond clearly shorter and stronger (p. 16 table)."]]:[])); }},

{id:"D.fx.ionic", lec:"M4C1", title:"Ionic or covalent compounds", ref:"Module 4, pp. 1-2; Module 1, pp. 5-6",
 how:`<p>Ionic: a metal with a nonmetal, or anything that contains an ion such as $\\ce{NH4+}$, $\\ce{NO3-}$ or $\\ce{SO4^2-}$. Covalent: nonmetals sharing electrons. Watch for $\\ce{NH4Cl}$: every element is a nonmetal, but it is made of $\\ce{NH4+}$ and $\\ce{Cl-}$ ions.</p>`,
 gen(R){ const T=a=>a.map(ce).join(", ");
  const good=pickN(R,COV,3); const bad=[]; for(let i=0;i<6;i++){ const n=R.int(1,2); bad.push(R.shuffle([...pickN(R,COV,3-n),...pickN(R,ION,n)])); }
  return mc("Which set contains <b>only covalent</b> compounds?",[T(good),"All three are nonmetals sharing electrons."],bad.map(b=>[T(b),`${b.filter(x=>ION.includes(x)).map(ce).join(" and ")} ${b.filter(x=>ION.includes(x)).length>1?"are":"is"} ionic.`])); }}
]);
})();
