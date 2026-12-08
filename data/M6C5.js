/* Chapter 6.5 (Wed Dec 2): Intermolecular forces. Course notes Module 6, pp. 14-19 (section 6.3).
   Phases and phase changes, the physical properties of liquids (vapour pressure, normal boiling point, surface tension, viscosity),
   dipole moment and polarizability (p. 16 table), dipole-dipole forces, London dispersion forces, hydrogen bonds, the energy scale (p. 18),
   and Example 6-11 (ICl vs Br2, p. 19). Boiling points not printed in the notes are standard values and are labelled that way. */
(function(){
const M=C120;
/*@@DB*//* species data: key:[mhchem formula, name, electrons, IMF class (0 LDF only, 1 polar no H bonding, 2 hydrogen bonding), normal boiling point in °C (null = sublimes; standard values, or the notes where marked), source, reason] */
const DB={
He:["He","helium",2,0,-269,"std","a single atom: no dipole"],
Ne:["Ne","neon",10,0,-246,"std","a single atom: no dipole"],
Ar:["Ar","argon",18,0,-186,"std","a single atom: no dipole"],
Kr:["Kr","krypton",36,0,-153,"std","a single atom: no dipole"],
Xe:["Xe","xenon",54,0,-108,"std","a single atom: no dipole"],
H2:["H2","hydrogen",2,0,-253,"std","two identical atoms: no bond dipole"],
N2:["N2","nitrogen",14,0,-196,"std","two identical atoms: no bond dipole"],
O2:["O2","oxygen",16,0,-183,"std","two identical atoms: no bond dipole"],
F2:["F2","fluorine",18,0,-188,"std","two identical atoms: no bond dipole"],
Cl2:["Cl2","chlorine",34,0,-34,"std","two identical atoms: no bond dipole"],
Br2:["Br2","bromine",70,0,59,"notes","two identical atoms: no bond dipole"],
I2:["I2","iodine",106,0,184,"std","two identical atoms: no bond dipole"],
CH4:["CH4","methane",10,0,-162,"notes","tetrahedral, and the C–H dipoles cancel"],
C2H6:["C2H6","ethane",18,0,-89,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C3H8:["C3H8","propane",26,0,-42,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C4H10:["CH3CH2CH2CH3","butane",34,0,-1,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C5H12:["CH3(CH2)3CH3","pentane",42,0,36,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C6H14:["CH3(CH2)4CH3","hexane",50,0,69,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
C8H18:["CH3(CH2)6CH3","octane",66,0,126,"std","a hydrocarbon: C–H bonds are nearly nonpolar, so it has no useful dipole"],
CCl4:["CCl4","carbon tetrachloride",74,0,77,"notes","tetrahedral with four identical C–Cl dipoles that cancel"],
CO2:["CO2","carbon dioxide",22,0,null,"std","linear, so the two C=O dipoles cancel"],
BF3:["BF3","boron trifluoride",32,0,-100,"std","trigonal planar, so the three B–F dipoles cancel"],
SO3:["SO3","sulfur trioxide",40,0,45,"std","trigonal planar, so the three S–O dipoles cancel"],
CS2:["CS2","carbon disulfide",38,0,46,"std","linear, so the two C=S dipoles cancel"],
SF6:["SF6","sulfur hexafluoride",70,0,null,"std","octahedral, so the six S–F dipoles cancel"],
SiH4:["SiH4","silane",18,0,-112,"std","tetrahedral, and the Si–H dipoles cancel"],
GeH4:["GeH4","germane",36,0,-88,"std","tetrahedral, and the Ge–H dipoles cancel"],
SnH4:["SnH4","stannane",54,0,-52,"std","tetrahedral, and the Sn–H dipoles cancel"],
SiCl4:["SiCl4","silicon tetrachloride",82,0,58,"std","tetrahedral with four identical Si–Cl dipoles that cancel"],
C6H6:["C6H6","benzene",42,0,80,"std","a flat, symmetric hydrocarbon ring: nonpolar"],
PCl5:["PCl5","phosphorus pentachloride",100,0,null,"std","trigonal bipyramidal, so the P–Cl dipoles cancel"],
XeF4:["XeF4","xenon tetrafluoride",90,0,null,"std","square planar, so opposite Xe–F dipoles cancel"],
HCl:["HCl","hydrogen chloride",18,1,-85,"notes","one polar H–Cl bond; H is on Cl, not on N, O or F"],
HBr:["HBr","hydrogen bromide",36,1,-66,"notes","one polar H–Br bond; H is on Br, not on N, O or F"],
HI:["HI","hydrogen iodide",54,1,-35,"notes","one polar H–I bond; H is on I, not on N, O or F"],
H2S:["H2S","hydrogen sulfide",18,1,-60,"notes","bent and polar; H is on S, not on N, O or F"],
H2Se:["H2Se","hydrogen selenide",36,1,-41,"notes","bent and polar; H is on Se, not on N, O or F"],
H2Te:["H2Te","hydrogen telluride",54,1,-2,"notes","bent and polar; H is on Te, not on N, O or F"],
PH3:["PH3","phosphine",18,1,-88,"std","trigonal pyramidal and polar; H is on P, not on N, O or F"],
SO2:["SO2","sulfur dioxide",32,1,-10,"std","bent, so the S–O dipoles do not cancel; no H at all"],
CH3Cl:["CH3Cl","chloromethane",26,1,-24,"std","the C–Cl dipole is not cancelled; its H atoms are on C"],
CH2Cl2:["CH2Cl2","dichloromethane",42,1,40,"std","tetrahedral but the C–Cl and C–H dipoles do not cancel; H is on C"],
CHCl3:["CHCl3","chloroform",58,1,61,"std","tetrahedral but the dipoles do not cancel; its H is on C"],
acetone:["CH3COCH3","acetone",32,1,56,"notes","the C=O bond makes it polar, but every H is on C, so there is no O–H"],
ICl:["ICl","iodine monochloride",70,1,97,"notes","two different halogens: a polar bond; no H"],
OCS:["OCS","carbonyl sulfide",30,1,-50,"std","linear but the C=O and C=S dipoles differ, so it is polar; no H"],
H2CO:["H2CO","formaldehyde",16,1,-19,"std","the C=O bond makes it polar; both H atoms are on C"],
CH3CHO:["CH3CHO","acetaldehyde",24,1,20,"std","the C=O bond makes it polar; every H is on C"],
CH3OCH3:["CH3OCH3","dimethyl ether",26,1,-24,"std","bent at O, so polar; but both CH3 groups put every H on C, so there is no O–H"],
CH3CN:["CH3CN","acetonitrile",22,1,82,"std","the C≡N bond makes it polar; every H is on C"],
NMe3:["N(CH3)3","trimethylamine",34,1,3,"std","pyramidal at N, so polar; but every H is on C, so there is no N–H"],
PCl3:["PCl3","phosphorus trichloride",66,1,76,"std","trigonal pyramidal, so the P–Cl dipoles do not cancel; no H"],
NF3:["NF3","nitrogen trifluoride",34,1,-129,"std","trigonal pyramidal, so polar; no H"],
SCl2:["SCl2","sulfur dichloride",50,1,59,"std","bent, so polar; no H"],
CH3F:["CH3F","fluoromethane",18,1,-78,"std","the C–F dipole is not cancelled; its H atoms are on C, not on F"],
H2O:["H2O","water",10,2,100,"notes","bent and polar, with H on O and lone pairs on O"],
NH3:["NH3","ammonia",10,2,-33,"std","pyramidal and polar, with H on N and a lone pair on N"],
HF:["HF","hydrogen fluoride",10,2,19.5,"notes","polar, with H on F and lone pairs on F"],
CH3OH:["CH3OH","methanol",18,2,65,"std","has an O–H group"],
C2H5OH:["CH3CH2OH","ethanol",26,2,78,"std","has an O–H group"],
C3H7OH:["CH3CH2CH2OH","1-propanol",34,2,97,"notes","has an O–H group"],
CH3NH2:["CH3NH2","methylamine",18,2,-6,"std","has N–H bonds and a lone pair on N"],
Me2NH:["(CH3)2NH","dimethylamine",26,2,7,"std","has an N–H bond and a lone pair on N"],
CH3COOH:["CH3COOH","acetic acid",32,2,118,"std","has an O–H group"],
HCOOH:["HCOOH","formic acid",24,2,101,"std","has an O–H group"],
H2O2:["H2O2","hydrogen peroxide",18,2,150,"std","has two O–H groups"],
N2H4:["N2H4","hydrazine",18,2,114,"std","has four N–H bonds and lone pairs on N"],
glycol:["HOCH2CH2OH","ethylene glycol",34,2,197,"std","has two O–H groups"]};/*DB@@*/
const ce=f=>`$\\ce{${f}}$`;
const F=k=>ce(DB[k][0]), NAME=k=>DB[k][1], E=k=>DB[k][2], CAT=k=>DB[k][3], WHYP=k=>DB[k][6];
const KEYS=Object.keys(DB);
const COMBO=["London dispersion forces only","London dispersion and dipole-dipole forces","London dispersion, dipole-dipole and hydrogen bonding forces","Dipole-dipole forces only","Hydrogen bonding forces only"];
const CATWORD=["only London dispersion forces","London dispersion and dipole-dipole forces","London dispersion, dipole-dipole and hydrogen bonding forces"];
const hasNOF=k=>/N|O|F/.test(DB[k][0].replace(/Ne/g,""));
const ACCEPT_ONLY=["acetone","H2CO","CH3CHO","CH3OCH3","CH3CN","NMe3","CH3F"];
const imfWhy=k=>{ const c=CAT(k); return c===0?`${F(k)} is nonpolar (${WHYP(k)}), so only London dispersion forces act.`:c===1?`${F(k)} is polar (${WHYP(k)}), so dipole-dipole forces act on top of London dispersion forces. No hydrogen bonding.`:`${F(k)} ${WHYP(k)}: it hydrogen bonds. It is also polar (dipole-dipole) and, like every molecule, has London dispersion forces.`; };
/* p. 16 table: [molecule, dipole moment (D), polarizability relative to He] */
const POL=[["H2",0,4.1],["HF",1.91,3.9],["HCl",1.08,13],["HBr",0.80,18],["CO",0.12,10],["CO2",0,13],["H2O",1.85,7.5],["NH3",1.47,11],["He",0,1],["Ar",0,8.4],["CH4",0,13],["CCl4",0,53]];
/* series where size (and polarizability) clearly increases down the list */
const SERIES=[["He","Ne","Ar","Kr","Xe"],["F2","Cl2","Br2","I2"],["CH4","SiH4","GeH4","SnH4"],["HF","HCl","HBr","HI"],["H2O","H2S","H2Se","H2Te"],["CH4","C2H6","C3H8","C4H10","C5H12"]];

M.chapter({
  id:"M6C5", module:"m6", n:5, num:"6.5", date:"2026-12-02", added:"2026-12-08", quiz:"PC8",
  title:"Intermolecular forces", pages:"14-19", sections:["6.3"],
  summary:"Molecules attract each other through London dispersion forces (always present, stronger for larger, more polarizable molecules), dipole-dipole forces (only between polar molecules) and hydrogen bonds (H on N, O or F attracted to a lone pair on N, O or F). Stronger attractions mean a higher boiling point, surface tension and viscosity, and a lower vapour pressure.",
  flags:[],
  formulas:[
    {id:"M6C5.f.trend", name:"Stronger attractions, and what follows", tex:"\\text{stronger IMF} \\Rightarrow \\uparrow T_{\\text{b}},\\ \\uparrow \\gamma,\\ \\uparrow \\eta,\\ \\downarrow \\text{vapour pressure}", kind:"rule", note:"$T_\\text{b}$ boiling point, $\\gamma$ surface tension, $\\eta$ viscosity. The boxed rule on p. 15. Page 25 adds a higher enthalpy of vaporization.", ref:"p. 15",
      blank:{tex:"\\text{stronger IMF} \\Rightarrow \\boxed{\\,?\\,}\\ \\text{vapour pressure}", accept:["lower","lower vapour pressure","decreased","smaller","↓"]}},
    {id:"M6C5.f.nbp", name:"Normal boiling point", tex:"T_{\\text{vap}}:\\ \\text{vapour pressure of the liquid} = 1\\ \\mathrm{atm}", kind:"rule", ref:"p. 15",
      blank:{tex:"\\text{normal boiling point: vapour pressure} = \\boxed{\\,?\\,}", accept:["1 atm","1atm","one atm","1 atmosphere","101.325 kPa","760 mmHg"]}},
    {id:"M6C5.f.ldf", name:"London dispersion forces act in every substance", tex:"\\text{LDF strength} \\uparrow \\text{ as polarizability } \\alpha \\uparrow \\text{ (larger electron cloud)}", kind:"rule", ref:"pp. 16-17",
      blank:{tex:"\\text{larger molecule} \\Rightarrow \\text{larger } \\boxed{\\,?\\,} \\Rightarrow \\text{stronger LDF}", accept:["polarizability","α","alpha","polarisability"]}},
    {id:"M6C5.f.dd", name:"Dipole-dipole forces need a polar molecule", tex:"\\mu \\neq 0 \\Rightarrow \\text{dipole-dipole forces (head-to-tail)}", kind:"rule", ref:"p. 17"},
    {id:"M6C5.f.hb", name:"Hydrogen bond", tex:"\\mathrm{X{-}H}\\cdots{:}\\mathrm{Y}\\qquad \\mathrm{X},\\ \\mathrm{Y} = \\mathrm{N},\\ \\mathrm{O} \\text{ or } \\mathrm{F}", kind:"rule", note:"H must be covalently bonded to N, O or F, and it is attracted to a lone pair on N, O or F of another molecule (intermolecular) or another part of the same molecule (intramolecular).", ref:"p. 18",
      blank:{tex:"\\text{H bonding needs H bonded to } \\boxed{\\,?\\,}", accept:["N, O or F","N,O,F","N O F","NOF","N, O, or F","N O or F","nitrogen, oxygen or fluorine","F, O or N","O, N or F"]}},
    {id:"M6C5.f.energies", name:"How strong each attraction is", tex:"\\underbrace{0.1\\text{-}10}_{\\text{LDF, dipole-dipole}} \\;<\\; \\underbrace{10\\text{-}40}_{\\text{H bonds}} \\;<\\; \\underbrace{100\\text{s-}1000\\text{s}}_{\\text{covalent, ionic}}\\ \\ \\mathrm{kJ\\,mol^{-1}}", kind:"rule", ref:"p. 18"},
    {id:"M6C5.f.stp", name:"STP and SATP", tex:"\\text{STP: } 0\\ {}^{\\circ}\\mathrm{C},\\ 100\\ \\mathrm{kPa}\\qquad \\text{SATP: } 25\\ {}^{\\circ}\\mathrm{C},\\ 100\\ \\mathrm{kPa}", kind:"constant", note:"100 kPa = 1 bar.", ref:"p. 14",
      blank:{tex:"\\text{SATP: } \\boxed{\\,?\\,}\\ {}^{\\circ}\\mathrm{C},\\ 100\\ \\mathrm{kPa}", accept:["25","25 °C","25°C"]}},
    {id:"M6C5.f.endo", name:"Phase changes that need energy", tex:"\\text{fusion, vaporization, sublimation: endothermic}", kind:"rule", note:"Energy is needed to pull molecules apart against their attractions. The reverse changes (freezing, condensation, deposition) release energy.", ref:"p. 14"},
    {id:"M6C5.f.pe", name:"Distance dependence (Digging Deeper)", tex:"\\text{dipole-dipole: } PE \\propto -\\dfrac{\\mu_A^2\\mu_B^2}{d^6}\\qquad \\text{LDF: } PE \\propto -\\dfrac{\\alpha_A\\alpha_B}{d^6}", note:"Digging Deeper boxes on p. 17. Bigger dipoles or bigger polarizabilities mean stronger attraction; both fall off steeply with distance.", ref:"p. 17"},
    {id:"M6C5.f.coulomb", name:"Coulomb's law (FYI)", tex:"F \\propto \\dfrac{q_1 q_2}{d^2}", note:"Every intermolecular force is electrostatic in origin (FYI box, p. 18).", ref:"p. 18"}
  ],
  glossary:[
    {id:"M6C5.t.imf", term:"Intermolecular forces (IMF)", def:"Attractive forces between molecules in a substance. They are much weaker than the covalent bonds inside molecules.", ref:"p. 14"},
    {id:"M6C5.t.vp", term:"Vapour pressure", def:"The pressure of the vapour above a liquid in a closed container (liquid and vapour in equilibrium). Weaker IMFs mean more molecules escape, so a higher vapour pressure.", ref:"p. 15"},
    {id:"M6C5.t.nbp", term:"Normal boiling point", def:"The temperature at which the vapour pressure of a liquid equals 1 atm.", ref:"p. 15"},
    {id:"M6C5.t.st", term:"Surface tension (γ)", def:"The energy needed to increase the surface area of a liquid.", ref:"p. 15"},
    {id:"M6C5.t.visc", term:"Viscosity (η)", def:"A liquid's resistance to flow. The speed of flow through a tube is inversely proportional to the viscosity.", ref:"p. 15"},
    {id:"M6C5.t.dipole", term:"Dipole moment (μ)", def:"Present when the centres of positive and negative charge do not coincide, i.e. when bond dipoles do not cancel. Measured in debye (D).", ref:"p. 16"},
    {id:"M6C5.t.polz", term:"Polarizability (α)", def:"How easily a molecule's electron cloud is distorted by a neighbour. Larger, more diffuse clouds are more polarizable. He has the smallest polarizability of all.", ref:"p. 16"},
    {id:"M6C5.t.dd", term:"Dipole-dipole forces", def:"Attractions between the permanent dipoles of polar molecules, which line up roughly head-to-tail.", ref:"p. 17"},
    {id:"M6C5.t.ldf", term:"London dispersion forces (LDF)", def:"Attractions between an instantaneous dipole in one molecule and the dipole it induces in a neighbour. Present in every substance.", ref:"p. 17"},
    {id:"M6C5.t.inst", term:"Instantaneous and induced dipoles", def:"A brief uneven spread of electrons in one molecule (instantaneous dipole) that distorts the electron cloud next door (induced dipole).", ref:"p. 17"},
    {id:"M6C5.t.hb", term:"Hydrogen bond", def:"The attraction of an H atom covalently bonded to N, O or F toward a lone pair on N, O or F. Not a true chemical bond: 10-40 kJ/mol.", ref:"p. 18"},
    {id:"M6C5.t.intra", term:"Intermolecular vs intramolecular", def:"Inter means between molecules; intra means within one molecule.", ref:"p. 18"}
  ],
  figures:{
    polar:{title:"Polar or nonpolar: who gets dipole-dipole forces?", cap:"Molecules from Modules 4 and 6. Turn on Dipoles to see the bond dipoles and the net dipole. Only molecules with a net dipole feel dipole-dipole forces. Every molecule, polar or not, has London dispersion forces.", ref:"pp. 16-17",
      model:{type:"molecule", params:{molecule:"CCl4", dipoles:true, partial:true, choices:["CCl4","CH2Cl2","CH4","CH3Cl","H2O","NH3","HCl","Cl2","H2","CO2","SO2","SO3"], fcToggle:false}},
      predict:{q:"$\\ce{CCl4}$ has four polar C–Cl bonds. Which forces act between $\\ce{CCl4}$ molecules?", opts:[["London dispersion forces only",true,"The tetrahedral shape cancels the four C–Cl dipoles: no net dipole, so no dipole-dipole forces (p. 20)."],["London dispersion and dipole-dipole forces",false,"Polar bonds are not enough; the molecule must have a net dipole."],["Dipole-dipole forces only",false,"LDFs act in every substance, and here the dipoles cancel."],["Hydrogen bonding",false,"There is no H at all, let alone H on N, O or F."]], check:"With Dipoles on, look for the thick net-dipole arrow on $\\ce{CCl4}$, then switch to $\\ce{CH2Cl2}$."}},
    checker:{title:"Which forces act? A checklist", cap:"Pick a substance. The checklist asks the three questions in order: London dispersion (always), dipole-dipole (is there a net dipole?), hydrogen bonding (is H on N, O or F?). Boiling points are standard values unless the notes print them.", ref:"pp. 17-18",
      build(host,{PLOT,M}){
        const ctl=PLOT.controls(host); const sel=document.createElement("select"); sel.setAttribute("aria-label","Substance");
        KEYS.forEach(k=>{ const o=document.createElement("option"); o.value=k; o.textContent=`${NAME(k)} (${DB[k][0].replace(/[()]/g,m=>m)})`; sel.append(o); }); sel.value="C2H5OH"; ctl.append(sel);
        const out=document.createElement("div"); host.append(out);
        const row=(ok,t,why)=>`<tr><td style="padding:4px 8px;font-weight:600">${ok?"✓":"✗"}</td><td style="padding:4px 8px">${t}</td><td style="padding:4px 8px">${why}</td></tr>`;
        function draw(){ const k=sel.value, c=CAT(k), bp=DB[k][4];
          out.innerHTML=M.rich(`<table style="border-collapse:collapse;margin-top:8px">${row(true,"London dispersion","Every molecule has an electron cloud that can be polarized. "+E(k)+" electrons.")}${row(c>=1,"Dipole-dipole",c>=1?"Polar: "+WHYP(k)+".":"Nonpolar: "+WHYP(k)+".")}${row(c===2,"Hydrogen bonding",c===2?WHYP(k)+" (H on N, O or F, plus a lone pair on N, O or F).":"No H bonded to N, O or F.")}</table><p>${F(k)}: ${bp==null?"sublimes rather than boiling at 1 atm":"normal boiling point "+bp+" °C"}${DB[k][5]==="notes"?" (value from the notes)":" (standard value, not from the notes)"}.</p>`); }
        sel.onchange=draw; draw();
      }},
    polz:{title:"Dipole moments and polarizabilities", cap:"The p. 16 table drawn as bars. Polarizability is relative to He (He = 1). Sort by either column. Big electron clouds (CCl₄, HBr) are the most polarizable; the dipole moment has nothing to do with it.", ref:"p. 16",
      build(host,{PLOT,M}){
        let key=2; const ctl=PLOT.controls(host); const box=document.createElement("div"); host.append(box);
        PLOT.seg(ctl,{items:[[2,"Sort by α"],[1,"Sort by μ"]],value:2,label:"Sort",onchange:v=>{ key=v; draw(); }});
        function draw(){ const rows=POL.slice().sort((a,b)=>b[key]-a[key]); const W=560,rh=22,H=rows.length*rh+30,l=60,mid=300;
          let g=`<svg viewBox="0 0 ${W} ${H}" class="fig" role="img" aria-label="Dipole moments and polarizabilities">`;
          g+=`<text x="${l}" y="14" style="font-size:11px">polarizability α/α(He)</text><text x="${mid+10}" y="14" style="font-size:11px">dipole moment μ (D)</text>`;
          rows.forEach((r,i)=>{ const y=24+i*rh; const lab=r[0].replace(/(\d)/g,"<tspan baseline-shift='sub' style='font-size:9px'>$1</tspan>");
            g+=`<text x="${l-6}" y="${y+14}" text-anchor="end" style="font-size:12px">${lab}</text>`;
            const wa=r[2]/53*(mid-l-40); g+=`<rect x="${l}" y="${y+3}" width="${wa}" height="${rh-8}" rx="2" style="fill:var(--c,var(--accent));fill-opacity:.8"/><text x="${l+wa+4}" y="${y+14}" style="font-size:11px">${r[2]}</text>`;
            const wm=r[1]/1.91*(W-mid-50); g+=`<rect x="${mid+10}" y="${y+3}" width="${Math.max(1,wm)}" height="${rh-8}" rx="2" style="fill:var(--c2,var(--accent));fill-opacity:.8"/><text x="${mid+14+Math.max(1,wm)}" y="${y+14}" style="font-size:11px">${r[1]}</text>`; });
          g+=`</svg>`; box.innerHTML=g; }
        draw();
      }}
  },
  gens:[
    {id:"M6C5.g.which-imf", title:"Which forces act between the molecules?", skill:"LDF always; dipole-dipole if polar; H bonding if H is on N, O or F", ref:"pp. 17-18",
      gen(R,d){
        const pool=d===1?KEYS.filter(k=>["He","Ar","Cl2","CH4","CCl4","CO2","HCl","H2S","SO2","CH3Cl","H2O","NH3","HF","CH3OH"].includes(k)):KEYS;
        /* hard mode leans on the traps: polar bonds that cancel, H on C next to O, H on Cl or S */
        const TRAP=["CCl4","CO2","BF3","SO3","CS2","SF6","SiCl4","XeF4","PCl5","acetone","CH3OCH3","NMe3","H2CO","CH3CHO","CH3CN","CH3F","HCl","H2S","PH3","CHCl3","CH3NH2","Me2NH","H2O2","N2H4","HCOOH"];
        const k=d===3&&R()<0.75?R.pick(TRAP):R.pick(pool); const c=CAT(k);
        return {prompt:`Which intermolecular forces act between molecules of ${NAME(k)}, ${F(k)}, in the liquid?`,
          answer:{type:"mc",options:COMBO,correct:c,keep:true,why:[`${imfWhy(k)}`,`${imfWhy(k)}`,`${imfWhy(k)}`,"London dispersion forces act in every substance, so a single force other than LDF is never the whole answer.","London dispersion forces act in every substance, so a single force other than LDF is never the whole answer."]},
          hint:"Ask three questions. LDF: always. Dipole-dipole: does the molecule have a net dipole (shape)? Hydrogen bonding: is an H atom covalently bonded to N, O or F?",
          steps:["London dispersion forces: yes, in every substance (p. 17).",c>=1?`Dipole-dipole: yes. ${F(k)} is polar: ${WHYP(k)}.`:`Dipole-dipole: no. ${F(k)} is nonpolar: ${WHYP(k)}.`,c===2?`Hydrogen bonding: yes. ${F(k)} ${WHYP(k)}.`:`Hydrogen bonding: no. ${/H/.test(DB[k][0])?"Its H atoms are not bonded to N, O or F.":"It has no H atoms."}`,`So: ${CATWORD[c]}.`],
          answerTeX:COMBO[c]};
      }},
    {id:"M6C5.g.hbond", title:"Spot the hydrogen bonding", skill:"H must sit on N, O or F", ref:"p. 18",
      gen(R,d){
        const mode=d===3&&R()<0.5?"acceptor":"self";
        if(mode==="self"){
          const ans=R.pick(KEYS.filter(k=>CAT(k)===2));
          const trap=["acetone","CH3OCH3","NMe3","H2CO","CH3CHO","CH3F","HCl","H2S","PH3","CHCl3","CH3Cl","HBr","HI","SO2","CH3CN"];
          const easy=["CH4","C2H6","Cl2","CCl4","CO2","N2","O2","HCl","H2S"];
          const dis=R.shuffle(d===1?easy:trap).slice(0,4); const opts=R.shuffle([ans,...dis]);
          return {prompt:"Which of these substances forms hydrogen bonds between its own molecules?",
            answer:{type:"mc",options:opts.map(k=>`${F(k)} (${NAME(k)})`),correct:opts.indexOf(ans),why:opts.map(k=>k===ans?`${WHYP(k)}: H on N, O or F, and a lone pair on N, O or F to accept it.`:`${WHYP(k)}. No H is bonded to N, O or F.`)},
            hint:"Find an H atom covalently bonded to N, O or F. Having O or N somewhere in the molecule is not enough.",
            steps:["A hydrogen bond needs H covalently bonded to N, O or F, attracted to a lone pair on N, O or F of a neighbour (p. 18).",...opts.map(k=>`${F(k)}: ${WHYP(k)}.`),`Only ${F(ans)} has H on N, O or F.`],
            answerTeX:F(ans)};
        }
        const ans=R.pick(ACCEPT_ONLY);
        const donors=KEYS.filter(k=>CAT(k)===2), none=KEYS.filter(k=>!hasNOF(k)&&/H/.test(DB[k][0]));
        const dis=R.shuffle([...R.shuffle(donors).slice(0,2),...R.shuffle(none).slice(0,2)]); const opts=R.shuffle([ans,...dis]);
        return {prompt:"Which molecule has a lone pair on N, O or F that could <b>accept</b> a hydrogen bond from water, but cannot hydrogen bond with another molecule of itself?",
          answer:{type:"mc",options:opts.map(k=>`${F(k)} (${NAME(k)})`),correct:opts.indexOf(ans),why:opts.map(k=>k===ans?`It has a lone pair on ${/N/.test(DB[k][0])?"N":/F/.test(DB[k][0])?"F":"O"}, but ${WHYP(k)}.`:CAT(k)===2?`It has H on N, O or F, so it hydrogen bonds with itself.`:`It has no N, O or F, so it has no lone pair on N, O or F to accept an H bond.`)},
          hint:"Donor: H bonded to N, O or F. Acceptor: a lone pair on N, O or F. You want an acceptor with no donor.",
          steps:["To hydrogen bond with itself, a molecule needs both an H on N, O or F and a lone pair on N, O or F (p. 18).",`${F(ans)} has the lone pair but ${WHYP(ans)}.`,"Water can supply the O–H, so the two can hydrogen bond with each other, but the pure liquid cannot."],
          answerTeX:F(ans)};
      }},
    {id:"M6C5.g.polarizability", title:"Which is most polarizable?", skill:"Larger electron clouds are more polarizable", ref:"p. 16",
      gen(R,d){
        if(d===3&&R()<0.5){ const a=R.pick(POL.filter(r=>r[0]!=="He"&&r[0]!=="HF")); const b=R.pick(POL.filter(r=>r[2]<a[2]&&r[0]!=="He"));
          const ratio=a[2]/b[2];
          return {prompt:`Use the p. 16 table: $\\alpha/\\alpha_{\\text{He}}$ is ${a[2]} for ${ce(a[0])} and ${b[2]} for ${ce(b[0])}. How many times more polarizable is ${ce(a[0])} than ${ce(b[0])}?`,
            answer:{type:"num",value:ratio,sf:3},
            hint:"Both values are relative to He, so divide one by the other.",
            steps:[`$\\dfrac{\\alpha(\\ce{${a[0]}})}{\\alpha(\\ce{${b[0]}})} = \\dfrac{${a[2]}}{${b[2]}} = ${M.toSig(ratio,3)}$`,`So ${ce(a[0])} is about ${M.toSig(ratio,2)} times as polarizable${a[1]===0&&b[1]>0?", even though it is nonpolar and "+ce(b[0])+" is polar":""}.`],
            answerTeX:`about ${M.toSig(ratio,2)}`, verify:{value:a[2]/b[2]}}; }
        const ser=R.pick(SERIES); const most=R()<0.6; const set=ser.length>4?R.shuffle(ser).slice(0,4):ser.slice();
        const order=set.slice().sort((x,y)=>ser.indexOf(x)-ser.indexOf(y)); const ans=most?order[order.length-1]:order[0];
        const opts=R.shuffle(set);
        return {prompt:`Which of these has the ${most?"<b>largest</b>":"<b>smallest</b>"} polarizability?`,
          answer:{type:"mc",options:opts.map(F),correct:opts.indexOf(ans),why:opts.map(k=>`${F(k)}: ${E(k)} electrons.`)},
          hint:"Polarizability follows the size of the electron cloud. Going down a group or adding atoms makes the cloud bigger and easier to distort.",
          steps:["Larger, more diffuse electron clouds are easier to distort, so they are more polarizable (p. 16).",`Electron counts: ${order.map(k=>`${F(k)} ${E(k)}`).join(", ")}.`,`${most?"Largest":"Smallest"} cloud: ${F(ans)}.`],
          answerTeX:F(ans)};
      }},
    {id:"M6C5.g.property", title:"Stronger forces: which property goes up?", skill:"The p. 15 rule", ref:"p. 15",
      gen(R,d){
        const pair=R.pick([["H2O","C6H14"],["C3H7OH","acetone"],["glycol","C2H5OH"],["H2O","acetone"],["C8H18","C5H12"],["CCl4","C5H12"]]);  /* all liquids at 25 °C; standard bp, viscosity and surface tension all agree with the rule */
        const [s,w]=pair; /* s has the stronger attractions */
        const props=[["boiling point","higher"],["vapour pressure at 25 °C","lower"],["viscosity","higher"],["surface tension","higher"]];
        const [p,dir]=R.pick(props); const other=dir==="higher"?"lower":"higher";
        const right=`${F(s)} has the ${dir} ${p}.`;
        const wrongs=[`${F(s)} has the ${other} ${p}.`, ...props.filter(x=>x[0]!==p).map(x=>`${F(w)} has the ${x[1]} ${x[0]}.`)];
        const opts=R.shuffle([right,...wrongs.slice(0,d===1?3:4)]);
        return {prompt:`The attractions between ${NAME(s)} molecules (${F(s)}) are stronger than those between ${NAME(w)} molecules (${F(w)}). Which statement is correct?`,
          answer:{type:"mc",options:opts,correct:opts.indexOf(right)},
          hint:"Stronger attractions: higher boiling point, higher surface tension, higher viscosity, lower vapour pressure.",
          steps:["The p. 15 rule: the stronger the intermolecular attractions, the higher the boiling point, surface tension and viscosity, and the lower the vapour pressure.",`${F(s)} has the stronger attractions, so it has the ${dir} ${p}.`,`Every statement that gives ${F(w)} a higher boiling point, viscosity or surface tension, or a lower vapour pressure, is backwards.`],
          answerTeX:right};
      }}
  ],
  exam:[
    {id:"M6C5.q1", ref:"pp. 16-17", q:"Which substance has London dispersion forces as its <b>only</b> intermolecular attraction?", opts:[["$\\ce{CS2}$",true,"Linear, so the two C=S dipoles cancel: nonpolar, LDF only."],["$\\ce{CH2Cl2}$",false,"Tetrahedral but with two different kinds of bond: the dipoles do not cancel, so it is polar."],["$\\ce{H2S}$",false,"Bent and polar: dipole-dipole forces too."],["$\\ce{NH3}$",false,"Polar and hydrogen bonded."],["$\\ce{HBr}$",false,"A polar diatomic: dipole-dipole forces too."]]},
    {id:"M6C5.q2", ref:"pp. 17-18", multi:true, q:"Which attractions act between molecules in liquid methanol, $\\ce{CH3OH}$? Select all that apply.", opts:[["London dispersion forces",true,"Present in every substance."],["Dipole-dipole forces",true,"The C–O–H part is bent and polar, so methanol has a net dipole."],["Hydrogen bonding",true,"H is bonded to O, and O has lone pairs."],["Ionic bonding",false,"Methanol is a molecular compound with no ions."],["Covalent bonds between neighbouring molecules",false,"Covalent bonds hold atoms together inside each molecule, not between molecules."]]},
    {id:"M6C5.q3", ref:"p. 18", q:"Each molecule below contains an O atom. Which one <b>cannot</b> form hydrogen bonds with other molecules of the same substance?", opts:[["$\\ce{CH3OCH3}$ (dimethyl ether)",true,"Every H is on C. O has lone pairs to accept, but there is no O–H to donate."],["$\\ce{CH3CH2OH}$ (ethanol)",false,"It has an O–H group."],["$\\ce{H2O2}$ (hydrogen peroxide)",false,"Two O–H groups."],["$\\ce{HCOOH}$ (formic acid)",false,"The COOH group has an O–H."],["$\\ce{H2O}$",false,"Two O–H bonds and two lone pairs on O."]]},
    {id:"M6C5.q4", ref:"p. 16", q:"Which statement about polarizability is correct?", opts:[["A molecule with a larger, more diffuse electron cloud is usually more polarizable.",true,"The p. 16 rule: the larger the molecule, the larger the polarizability."],["Helium is the most polarizable atom.",false,"Helium is the <b>least</b> polarizable of all atoms and molecules; the table uses it as the reference."],["Polarizability depends on the mass of the nucleus, not on the electrons.",false,"The Learning Tip says to focus on the electron cloud, not the mass."],["Only polar molecules are polarizable.",false,"Every electron cloud can be distorted; $\\ce{CCl4}$ is nonpolar and very polarizable (53)."],["A molecule with a large dipole moment always has a large polarizability.",false,"HF has the largest dipole in the table (1.91 D) but one of the smallest polarizabilities (3.9)."]]},
    {id:"M6C5.q5", ref:"p. 18", q:"Which list puts these attractions in order of increasing typical strength?", opts:[["London dispersion < hydrogen bond < covalent bond",true,"About 0.1-10, 10-40 and hundreds to thousands of kJ/mol (p. 18)."],["Hydrogen bond < London dispersion < covalent bond",false,"Hydrogen bonds are typically stronger than LDFs between small molecules."],["Covalent bond < hydrogen bond < London dispersion",false,"Covalent bonds are by far the strongest."],["London dispersion < covalent bond < hydrogen bond",false,"A hydrogen bond is not a true chemical bond; it is much weaker than a covalent bond."],["Hydrogen bond < covalent bond < London dispersion",false,"Backwards."]]},
    {id:"M6C5.q6", ref:"p. 15", q:"Which statement describes the normal boiling point of a liquid?", opts:[["The temperature at which its vapour pressure equals 1 atm.",true,"The p. 15 definition."],["The temperature at which its vapour pressure becomes zero.",false,"Vapour pressure is zero only at absolute zero; it rises with temperature."],["The temperature at which the liquid and solid are in equilibrium at 1 atm.",false,"That is the normal melting point."],["The temperature at which its surface tension equals 1 atm.",false,"Surface tension is an energy per area, not a pressure."],["Any temperature at which bubbles form, whatever the outside pressure.",false,"The word normal fixes the pressure at 1 atm."]]},
    {id:"M6C5.q7", ref:"p. 19", q:"$\\ce{N2}$ and $\\ce{CO}$ have the same number of electrons (14) and about the same size, but $\\ce{CO}$ boils a few degrees higher (standard values: −196 °C and −191 °C, not from the notes). Which attraction accounts for the difference?", opts:[["Dipole-dipole forces between $\\ce{CO}$ molecules",true,"Same electron count, so similar LDFs. CO is slightly polar (0.12 D on p. 16) and $\\ce{N2}$ is not. The same reasoning as Example 6-11."],["Hydrogen bonding between $\\ce{CO}$ molecules",false,"CO has no H atoms."],["Much stronger London dispersion forces in $\\ce{CO}$",false,"Same number of electrons and about the same size: the LDFs are similar."],["Ionic bonding in $\\ce{CO}$",false,"CO is a molecular substance."],["Dipole-dipole forces between $\\ce{N2}$ molecules",false,"$\\ce{N2}$ has two identical atoms: no dipole."]]},
    {id:"M6C5.q8", ref:"p. 14", multi:true, q:"Which phase changes are endothermic? Select all that apply.", opts:[["Fusion (solid to liquid)",true,"Energy is needed to loosen the attractions in the solid."],["Vaporization (liquid to gas)",true,"Energy is needed to separate the molecules completely."],["Sublimation (solid to gas)",true,"Energy is needed to separate molecules straight from the solid."],["Condensation (gas to liquid)",false,"Molecules come together and release energy."],["Deposition (gas to solid)",false,"Releases energy."]]}
  ],
  steps:[
    {type:"read", title:"Molecules attract each other, and that is why liquids exist", ref:"pp. 14-15", body:"<p>In a gas the molecules are far apart and move freely. In liquids and solids they are packed close, held by <b>intermolecular forces</b> (IMFs): attractions <i>between</i> molecules, not the covalent bonds inside them. Without IMFs every substance would act like an ideal gas.</p><p>Pulling molecules apart takes energy, so <b>fusion, vaporization and sublimation are endothermic</b>. Freezing, condensation and deposition release energy.</p><p>A gas condenses when cooling slows the molecules so much that their kinetic energy can no longer beat the attractions. Freezing works the same way.</p><p>Reminder from p. 14: STP is 0 °C and 100 kPa; SATP is 25 °C and 100 kPa.</p>"},
    {type:"read", title:"Four properties that track the attractions", ref:"p. 15", body:"<ul><li><b>Vapour pressure</b>: the pressure of the vapour above a liquid in a closed container.</li><li><b>Normal boiling point</b>: the temperature where the vapour pressure reaches 1 atm.</li><li><b>Surface tension</b> ($\\gamma$): the energy needed to increase the surface area.</li><li><b>Viscosity</b> ($\\eta$): resistance to flow.</li></ul><p>Picture a crowd holding hands. The tighter they hold, the harder it is for anyone to break away (lower vapour pressure, higher boiling point), the harder it is to stretch the edge of the crowd (higher surface tension) and the harder it is to push through it (higher viscosity).</p><div class=\"box def\"><b class=\"t\">The rule (p. 15)</b>Stronger attractions: higher boiling point, greater surface tension, higher viscosity, <b>lower</b> vapour pressure.</div>"},
    {type:"try", title:"Which property goes up?", gen:"M6C5.g.property"},
    {type:"read", title:"Two molecular properties: dipole moment and polarizability", ref:"p. 16", fig:"polz", body:"<p>A <b>dipole moment</b> ($\\mu$) exists when the bond dipoles do not cancel, so one end of the molecule is slightly positive and the other slightly negative (Module 4).</p><p><b>Polarizability</b> ($\\alpha$) is how easily the electron cloud can be pushed out of shape by a neighbour. A small atom like F holds its electrons tightly, like a marble. A big atom like I has a large, loose cloud, like a marshmallow. The larger the molecule, the larger the polarizability.</p><p>From the table: $\\ce{CCl4}$ is about $53/13 \\approx 4.1$ times as polarizable as $\\ce{CH4}$. Helium is the least polarizable of all.</p><p><b>Size, not mass.</b> Heavier molecules are usually more polarizable only because they have more electrons in a bigger cloud. Reason with the electron cloud.</p>"},
    {type:"try", title:"Most polarizable", gen:"M6C5.g.polarizability"},
    {type:"read", title:"Dipole-dipole forces: only between polar molecules", ref:"p. 17", body:"<p>Polar molecules line up roughly <b>head-to-tail</b>, the δ+ end of one near the δ− end of the next. Their motion keeps jiggling them out of perfect lines, but on average the opposite ends attract.</p><p>The dipole is drawn as an arrow from the positive end to the negative end.</p>"},
    {type:"explore", title:"Polar bonds are not enough", fig:"polar", ref:"pp. 16-17", body:"<p>Turn on Dipoles and compare $\\ce{CCl4}$ with $\\ce{CH2Cl2}$, and $\\ce{CO2}$ with $\\ce{SO2}$. Only molecules with a net dipole have dipole-dipole forces. The shape decides.</p>"},
    {type:"read", title:"London dispersion forces: in every substance", ref:"p. 17", body:"<p>Electrons are always moving. For an instant, more of them may be at one end of a molecule: an <b>instantaneous dipole</b>. Its δ− end pushes the electrons of the next molecule away, creating an <b>induced dipole</b>. The two attract, head-to-tail.</p><p>These attractions are stronger when the electron clouds are more polarizable, so <b>larger molecules have stronger LDFs</b>. Because every molecule has electrons, <b>LDFs act in every substance</b>, polar or not.</p>"},
    {type:"read", title:"Hydrogen bonds: H on N, O or F", ref:"p. 18", body:"<p>When H is covalently bonded to N, O or F, those atoms pull its electron away so strongly that H carries a large δ+. It is then drawn to a <b>lone pair on N, O or F</b> of another molecule, bridging the two: $\\mathrm{X{-}H}\\cdots{:}\\mathrm{Y}$.</p><ul><li>Both conditions are needed: H on N, O or F, and a lone pair on N, O or F.</li><li>H on C, Cl or S does not count. Acetone and dimethyl ether contain O but have no O–H, so the pure liquids have no hydrogen bonds.</li><li>An <b>intermolecular</b> H bond links two molecules; an <b>intramolecular</b> one links two parts of the same molecule.</li></ul><p>Typical strengths (p. 18): LDF and dipole-dipole 0.1-10 kJ/mol, hydrogen bonds 10-40 kJ/mol, covalent and ionic bonds hundreds to thousands. A hydrogen bond is not a true chemical bond.</p><p>Hydrogen bonds give ice its open structure, give water its high boiling point, high surface tension and large heat capacity, and hold the two strands of DNA together.</p>"},
    {type:"explore", title:"Run the checklist", fig:"checker", ref:"pp. 17-18", body:"<p>Try these: ethanol, dimethyl ether (same formula, $\\ce{C2H6O}$), acetone, hydrogen chloride, carbon tetrachloride, trimethylamine. For each, predict the three answers before you look.</p>"},
    {type:"try", title:"Which forces act?", gen:"M6C5.g.which-imf"},
    {type:"try", title:"Spot the hydrogen bonding", gen:"M6C5.g.hbond"},
    {type:"example", title:"Same electrons, different boiling points", ref:"p. 19 (like Example 6-11)", ex:{q:"Propane, $\\ce{C3H8}$ (26 electrons), boils at −42 °C. Acetaldehyde, $\\ce{CH3CHO}$ (24 electrons), boils at 20 °C (standard values, not from the notes). The molecules are about the same size. Why does acetaldehyde boil higher?", steps:[{t:"LDF: both have them, and with 24 and 26 electrons in similar-sized molecules they are about equal.",why:"Similar electron clouds, similar polarizability."},{t:"Dipole-dipole: propane is a hydrocarbon and nonpolar. Acetaldehyde has a polar C=O bond that is not cancelled, so it has dipole-dipole forces.",why:"Check the shape for a net dipole."},{t:"Hydrogen bonding: neither. Every H in acetaldehyde is on C.",why:"O is present, but there is no O–H."},{t:"Acetaldehyde has an extra attraction (dipole-dipole) on top of similar LDFs, so it needs more energy to boil.",why:"Stronger total attractions, higher boiling point (p. 15)."}], ans:"Dipole-dipole forces in polar acetaldehyde; the LDFs are about the same."}},
    {type:"mcq", title:"The same idea with the notes' numbers", q:"ICl and $\\ce{Br2}$ both have 70 electrons, yet ICl boils at 97 °C and $\\ce{Br2}$ at 59 °C (p. 19). Which reasons apply? Select all that apply.", multi:true, opts:[["ICl is polar, so it has dipole-dipole forces that $\\ce{Br2}$ lacks.",true,"I and Cl differ in electronegativity; Br–Br does not."],["ICl is about 1.75 times as polarizable as $\\ce{Br2}$, which strengthens its LDFs.",true,"The side note on p. 19 says so."],["ICl forms hydrogen bonds.",false,"There is no H."],["$\\ce{Br2}$ has more electrons.",false,"Both have 70: I 53 + Cl 17, and Br 35 + 35."]], after:"The class answer focuses on the dipole-dipole forces: with the same number of electrons, the LDFs start out similar."},
    {type:"firstline", title:"Find the first mistake", q:"A student decides which forces act in liquid $\\ce{CH3Cl}$:", lines:["$\\ce{CH3Cl}$ has London dispersion forces, like every substance.","The C–Cl dipole is not cancelled by the C–H bonds, so the molecule is polar.","So $\\ce{CH3Cl}$ has dipole-dipole forces.","$\\ce{CH3Cl}$ contains H and a very electronegative atom, so it also hydrogen bonds."], wrong:3, why:"The H atoms are bonded to C, not to Cl, and Cl is not N, O or F anyway. No hydrogen bonding: LDF and dipole-dipole only."},
    {type:"formulas", title:"Rules to know"}
  ]
});
})();
