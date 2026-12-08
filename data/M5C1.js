/* Chapter 5.1 (Fri Nov 13): Valence bond theory: orbital overlap. Course notes Module 5, pp. 1-4 (sections 5.1 and 5.2).
   VB vs MO, sigma and pi overlap, the VB descriptions of H2, HF, F2, O2 (and HCl, Br2), the CH4 problem and the hybridization table on p. 4. */
(function(){
const M=C120;
/* one right option plus distinct wrong ones (max 4), with a reason for each */
function mcA(right,wrongs,keep){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x&&!seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } const all=[right,...w]; return {type:"mc",options:all.map(x=>x[0]),correct:0,why:all.map(x=>x[1]),keep:!!keep}; }

/* diatomic molecules: [formula, atom A, AO on A, atom B, AO on B, pi bonds] (pp. 2-3 and new ones) */
const DIA=[
  ["H2","H","1s","H","1s",0],["HF","H","1s","F","2p",0],["HCl","H","1s","Cl","3p",0],["HBr","H","1s","Br","4p",0],["HI","H","1s","I","5p",0],
  ["F2","F","2p","F","2p",0],["Cl2","Cl","3p","Cl","3p",0],["Br2","Br","4p","Br","4p",0],["I2","I","5p","I","5p",0],
  ["ClF","Cl","3p","F","2p",0],["BrCl","Br","4p","Cl","3p",0],["IBr","I","5p","Br","4p",0],["BrF","Br","4p","F","2p",0],
  ["O2","O","2p","O","2p",1],["N2","N","2p","N","2p",2]];
const sig=(a,oa,b,ob)=>`$\\sigma(${oa}_{\\mathrm{${a}}}{-}${ob}_{\\mathrm{${b}}})$`;
const desc=d=>{ const [f,a,oa,b,ob,np]=d; let s=sig(a,oa,b,ob); if(np===1) s+=` + $\\pi(2p{-}2p)$`; if(np===2) s+=` + two $\\pi(2p{-}2p)$`; return s; };
/* central atoms for the hybridization table (p. 4): [species (mhchem), central atom, atoms bonded, lone pairs on centre] */
const CEN=[["CH4","C",4,0],["NH3","N",3,1],["H2O","O",2,2],["NH4+","N",4,0],["H3O+","O",3,1],["BF3","B",3,0],["BeCl2","Be",2,0],["CO2","C",2,0],["H2CO","C",3,0],["HCN","C",2,0],["CH3+","C",3,0],["CH3-","C",3,1],["NO2+","N",2,0],["NO2-","N",2,1],["NO3-","N",3,0],["CO3^2-","C",3,0],["O3","O (central)",2,1],["N3-","N (central)",2,0],["CCl4","C",4,0],["NF3","N",3,1],["OF2","O",2,2],["BH4-","B",4,0]];
const HY={2:"sp",3:"sp^2",4:"sp^3"}, AN={2:"180°",3:"120°",4:"109.5°"}, GE={2:"linear",3:"trigonal planar",4:"tetrahedral"};

M.chapter({
  id:"M5C1", module:"m5", n:1, num:"5.1", date:"2026-11-13", added:"2026-12-08", quiz:"PC7",
  title:"Valence bond theory: orbital overlap", pages:"1-4", sections:["5.1","5.2"],
  summary:"In valence bond theory a bond forms where an orbital on one atom overlaps an orbital on the other and the two electrons pair up. Overlap along the line between the nuclei is a $\\sigma$ bond; side-by-side overlap of p orbitals is a $\\pi$ bond. To explain shapes like tetrahedral $\\ce{CH4}$, the atom first mixes its orbitals into hybrid orbitals.",
  flags:[],
  formulas:[
    {id:"M5C1.f.sigma", name:"σ bond", tex:"\\sigma:\\ \\text{overlap along the internuclear axis}", kind:"rule", ref:"p. 1",
      note:"s with s, s with p, p with p end to end, or (later) hybrid with anything. Electron density sits between the nuclei.",
      blank:{tex:"\\sigma:\\ \\text{overlap }\\boxed{\\,?\\,}\\text{ the internuclear axis}", accept:["along","on","along the","on the"]}},
    {id:"M5C1.f.pi", name:"π bond", tex:"\\pi:\\ \\text{side-by-side overlap of two parallel } p \\text{ orbitals}", kind:"rule", ref:"p. 1",
      note:"Forms only after a σ bond is already there, so only in double and triple bonds. Density is above and below the axis, not on it.",
      blank:{tex:"\\pi:\\ \\text{side-by-side overlap of two parallel }\\boxed{\\,?\\,}\\text{ orbitals}", accept:["p","2p","unhybridized p"]}},
    {id:"M5C1.f.double", name:"A double bond", tex:"\\text{double bond} = 1\\,\\sigma + 1\\,\\pi", kind:"rule", ref:"p. 3",
      note:"σ overlaps better than π, so the σ part is the stronger of the two.",
      blank:{tex:"\\text{double bond} = 1\\,\\sigma + \\boxed{\\,?\\,}", accept:["1π","1 π","1pi","1 pi","π","pi","one pi"]}},
    {id:"M5C1.f.notation", name:"VB shorthand", tex:"\\sigma(1s_{\\mathrm H}{-}2p_{\\mathrm F})", kind:"rule", ref:"p. 2",
      note:"The Greek letter is the kind of bond. Inside the brackets: the orbital each atom uses."},
    {id:"M5C1.f.n-hybrids", name:"Hybridization keeps the orbital count", tex:"n \\text{ atomic orbitals} \\rightarrow n \\text{ hybrid orbitals}", kind:"rule", ref:"p. 4",
      blank:{tex:"n \\text{ atomic orbitals} \\rightarrow \\boxed{\\,?\\,} \\text{ hybrid orbitals}", accept:["n","the same number","same number"]}},
    {id:"M5C1.f.table", name:"Groups, hybrids and angles", tex:"4\\to sp^3\\ (109.5^\\circ)\\quad 3\\to sp^2\\ (120^\\circ)\\quad 2\\to sp\\ (180^\\circ)", kind:"rule", ref:"p. 4",
      note:"Groups = atoms bonded to the atom + its lone pairs. $s+p+p+p$ gives four $sp^3$, $s+p+p$ three $sp^2$, $s+p$ two $sp$.",
      blank:{tex:"3 \\text{ groups} \\to \\boxed{\\,?\\,}", accept:["sp2","sp^2","sp²"]}}
  ],
  glossary:[
    {id:"M5C1.t.vb", term:"Valence bond (VB) theory", def:"Bonds form when atomic orbitals on two atoms overlap and share a pair of electrons. Each bond belongs to two atoms (localized). Used with VSEPR to explain shapes.", ref:"p. 1"},
    {id:"M5C1.t.mo", term:"Molecular orbital (MO) theory", def:"Atomic orbitals combine into new orbitals that spread over the whole molecule (delocalized). Explains magnetism and bond order where VB cannot.", ref:"p. 1"},
    {id:"M5C1.t.ina", term:"Internuclear axis (INA)", def:"The straight line through the two bonded nuclei.", ref:"p. 1"},
    {id:"M5C1.t.sigma", term:"σ (sigma) bond", def:"A bond made by orbitals overlapping along the internuclear axis. Every single bond is a σ bond.", ref:"p. 1"},
    {id:"M5C1.t.pi", term:"π (pi) bond", def:"A bond made by two parallel p orbitals overlapping side by side, above and below the axis. Found only in double and triple bonds.", ref:"p. 1"},
    {id:"M5C1.t.hybrid", term:"Hybrid orbital", def:"One of a set of new orbitals made by mixing an atom's s and p orbitals. Mixing $n$ orbitals gives $n$ hybrids, pointed to match the VSEPR shape.", ref:"p. 4"},
    {id:"M5C1.t.groups", term:"Groups (on an atom)", def:"The atoms bonded to it plus its lone pairs. A double or triple bond counts as one group.", ref:"p. 4"}
  ],
  figures:{
    overlap:{title:"Head-on or side by side", cap:"Two atoms on the internuclear axis (dashed). Pick a pair of orbitals. Lobes are shaded by phase: solid for +, hatched for −. Overlap on the axis makes a σ bond; overlap above and below it makes a π bond.", ref:"pp. 1-3",
      build(host,{PLOT,M}){
        const CASES=[["ss","s + s"],["sp","s + p (end on)"],["pp","p + p (end on)"],["pi","p + p (side by side)"]];
        let c="ss"; const ctl=PLOT.controls(host);
        PLOT.seg(ctl,{label:"Orbitals",items:CASES,value:c,onchange:v=>{ c=v; draw(); }});
        const svgHost=document.createElement("div"); host.append(svgHost); const out=PLOT.readout(host);
        const XA=220, XB=340, Y=120;
        const s=(x)=>`<circle cx="${x}" cy="${Y}" r="48" style="fill:var(--phase-pos);fill-opacity:.45;stroke:var(--ink);stroke-width:1.5"/>`;
        const lobe=(cx,cy,rx,ry,pos)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:${pos?"var(--phase-pos)":"var(--phase-neg)"};fill-opacity:.45;stroke:var(--ink);stroke-width:1.5${pos?"":";stroke-dasharray:4 3"}"/>`;
        const pEnd=(x,dir)=>lobe(x+dir*40,Y,40,22,true)+lobe(x-dir*40,Y,40,22,false);
        const pSide=(x)=>lobe(x,Y-40,22,40,true)+lobe(x,Y+40,22,40,false);
        function draw(){
          let g=`<svg viewBox="0 0 560 240" class="fig" role="img" aria-label="orbital overlap: ${c}">`;
          g+=`<line x1="20" y1="${Y}" x2="540" y2="${Y}" style="stroke:var(--accent);stroke-width:1.5;stroke-dasharray:6 4"/><text x="540" y="${Y-8}" text-anchor="end" style="font-size:12px;fill:var(--ink2)">internuclear axis</text>`;
          const xa=c==="pi"?250:XA, xb=c==="pi"?310:XB;
          if(c==="ss") g+=s(xa)+s(xb);
          if(c==="sp") g+=s(xa-10)+pEnd(xb,-1);
          if(c==="pp") g+=pEnd(xa-20,1)+pEnd(xb+20,-1);
          if(c==="pi") g+=pSide(xa)+pSide(xb);
          g+=`<circle cx="${c==="sp"?xa-10:c==="pp"?xa-20:xa}" cy="${Y}" r="4" style="fill:var(--ink)"/><circle cx="${c==="pp"?xb+20:xb}" cy="${Y}" r="4" style="fill:var(--ink)"/>`;
          g+=c==="pi"?`<text x="280" y="30" text-anchor="middle" style="font-size:13px;fill:var(--ink)">overlap above and below the axis</text>`:`<text x="280" y="215" text-anchor="middle" style="font-size:13px;fill:var(--ink)">overlap on the axis, between the nuclei</text>`;
          g+=`</svg>`; svgHost.innerHTML=g;
          out.innerHTML=M.rich({ss:"Two s orbitals overlap between the nuclei: a $\\sigma$ bond, like $\\sigma(1s_{\\mathrm H}{-}1s_{\\mathrm H})$ in $\\ce{H2}$ (p. 2).",
            sp:"An s orbital meets the lobe of a p orbital that points at it: a $\\sigma$ bond, like $\\sigma(1s_{\\mathrm H}{-}2p_{\\mathrm F})$ in HF (p. 2).",
            pp:"Two p orbitals point at each other along the axis: a $\\sigma$ bond, like $\\sigma(2p_{\\mathrm F}{-}2p_{\\mathrm F})$ in $\\ce{F2}$ (p. 2).",
            pi:"Two parallel p orbitals overlap above and below the axis (+ with +, − with −): a $\\pi$ bond. There is no density on the axis itself. Less overlap than σ, so a weaker bond (p. 3)."}[c]);
        }
        draw();
      }},
    diatomics:{title:"Count the bonds in small molecules", cap:"Lewis structures in 3D. In VB terms every line between two atoms has one σ bond; each extra line is a π bond.", ref:"pp. 2-3",
      model:{type:"molecule", params:{molecule:"N2", choices:["H2","HCl","Cl2","O2","N2"], polarity:false, fcToggle:false, geoToggle:false}},
      predict:{q:"In VB theory, how many π bonds join the two atoms of $\\ce{N2}$?", opts:[["0",false,"$\\ce{N2}$ has a triple bond, not a single bond."],["1",false,"One π is a double bond, like $\\ce{O2}$."],["2",true,"Triple bond = 1 σ + 2 π. The two π bonds use the two p orbitals that are not on the axis."],["3",false,"Two atoms can share only one σ bond; the other two bonds are π."]], check:"Pick N2 and count the lines between the atoms, then compare O2 and Cl2."}}
  },
  gens:[
    {id:"M5C1.g.diatomic", title:"Describe the bond in a diatomic molecule", skill:"Pick the overlapping orbitals", ref:"pp. 2-3",
      gen(R,d){
        const pool=d===1?DIA.slice(0,6):d===2?DIA.slice(2,13):DIA; const D=R.pick(pool); const [f,a,oa,b,ob,np]=D;
        const right=desc(D);
        const wr=[];
        wr.push([`$\\pi(${oa}_{\\mathrm{${a}}}{-}${ob}_{\\mathrm{${b}}})$`,"A single bond, or the first bond between two atoms, is always σ: the orbitals point along the axis."]);
        if(oa!=="1s") wr.push([sig(a,"1s",b,ob),`${a} uses its half-filled valence p orbital, not 1s.`]);
        if(ob!=="1s") wr.push([sig(a,oa,b,"1s"),`${b} uses its half-filled valence p orbital, not 1s.`]);
        const nB=+ob[0], nA=+oa[0];
        if(ob.endsWith("p")){ wr.push([sig(a,oa,b,`${nB===2?3:nB-1}p`),`Wrong shell for ${b}: its valence electrons are in $n = ${nB}$.`]);
          wr.push([sig(a,oa,b,`${nB}s`),`${b}'s ${nB}s orbital is full. The unpaired electron is in a ${nB}p orbital.`]); }
        else wr.push([sig(a,"2s",b,"2s"),"H has one electron, in 1s."]);
        wr.push([`$\\sigma(sp^3{-}sp^3)$`,"Hybrids are needed for atoms with several bonds (p. 4). The notes describe diatomics with plain atomic orbitals."]);
        if(np===0) wr.push([desc([f,a,oa,b,ob,1]),"A π bond needs a double bond. This molecule has a single bond."]);
        if(np>0) wr.push([sig(a,oa,b,ob),`That is only the σ part. ${f==="O2"?"O=O":"N≡N"} also has ${np===1?"a π bond":"two π bonds"}.`]);
        if(np===1) wr.push([desc([f,a,oa,b,ob,2]),"Two π bonds would make a triple bond. $\\ce{O2}$ has a double bond."]);
        if(np===2) wr.push([desc([f,a,oa,b,ob,1]),"One π bond is a double bond. $\\ce{N2}$ has a triple bond."]);
        const ans=mcA([right,"The half-filled orbitals point at each other along the axis."],R.shuffle(wr));
        return {prompt:`Which valence bond description fits the bond in $\\ce{${f}}$?`, answer:ans,
          hint:"Write each atom's valence configuration and find its half-filled orbital. H uses 1s; a halogen uses its half-filled np. Then count the bonds in the Lewis structure: the first is σ, any others are π.",
          steps:[`${a}: half-filled ${oa}. ${b}: half-filled ${ob}.`,`The two orbitals overlap end to end along the axis: $\\sigma$.`,np?`The Lewis structure has ${np===1?"a double":"a triple"} bond, so ${np===1?"one":"two"} more pair${np===1?"":"s"} of p orbitals overlap side by side: ${np===1?"one π bond":"two π bonds"}.`:"Single bond: no π bonds.",`Answer: ${right}.`],
          answerTeX:right};
      }},
    {id:"M5C1.g.hybrid", title:"Hybridization from the number of groups", skill:"Use the table on p. 4", ref:"p. 4",
      gen(R,d){
        const pool=d===1?CEN.slice(0,10):CEN; const [sp,ce,nb,lp]=R.pick(pool); const g=nb+lp;
        const opts=["sp","sp^2","sp^3"].map(x=>`$${x}$`);
        const angOpts=["180°","120°","109.5°"];
        return {prompt:`What is the hybridization of the ${ce} atom in $\\ce{${sp}}$, and what is the ideal bond angle around it? Draw the Lewis structure first.`,
          parts:[{label:"Hybridization",answer:{type:"mc",options:opts,correct:4-g===2?0:4-g===1?1:2,keep:true}},
                 {label:"Ideal angle",answer:{type:"mc",options:angOpts,correct:g===2?0:g===3?1:2,keep:true}}],
          hint:"Count groups on that atom: each bonded atom is one group (single, double or triple bond alike), each lone pair is one group. 2 = sp, 3 = sp², 4 = sp³.",
          steps:[`Lewis structure: ${ce} has ${nb} atom${nb>1?"s":""} bonded and ${lp} lone pair${lp===1?"":"s"}.`,`Groups $= ${nb} + ${lp} = ${g}$.`,`${g} groups: ${GE[g]} electron geometry, $${HY[g]}$ hybridization, ideal angle ${AN[g]} (p. 4).`],
          answerTeX:`$${HY[g]}$, ${AN[g]}`};
      }},
    {id:"M5C1.g.kind", title:"σ or π from the overlap", skill:"Classify an overlap", ref:"pp. 1-3",
      gen(R,d){
        const L=[
          ["a 1s orbital of H and a 3p orbital of Cl pointing at each other",0],["two 2p orbitals lying side by side, both perpendicular to the internuclear axis",1],
          ["two $sp^3$ hybrid orbitals pointing at each other",0],["an $sp^2$ hybrid orbital of C and the 1s orbital of H",0],["two 1s orbitals",0],
          ["two 2p orbitals pointing at each other along the internuclear axis",0],["the second pair of parallel p orbitals in a triple bond",1],["the unhybridized 2p orbitals on two $sp^2$ carbons that are bonded together",1],
          ["two $sp$ hybrid orbitals pointing at each other",0],["two parallel 2p orbitals with electron density above and below the axis",1]];
        const [t,k]=R.pick(d===1?L.slice(0,6):L);
        return {prompt:`An overlap between ${t}. Does it make a σ bond or a π bond?`,
          answer:{type:"mc",options:["σ bond","π bond"],correct:k,keep:true,why:["Overlap on the internuclear axis.","Side-by-side overlap off the axis."]},
          hint:"Is the overlap on the line between the nuclei (σ) or above and below it (π)? Only parallel p orbitals can make π.",
          steps:[k?"The orbitals are parallel and overlap above and below the axis.":"The orbitals overlap on the internuclear axis.",k?"That is a π bond (p. 1).":"That is a σ bond (p. 1)."],
          answerTeX:k?"π bond":"σ bond"};
      }}
  ],
  exam:[
    {id:"M5C1.q1", ref:"pp. 1-3", multi:true, q:"Which overlaps can form a σ bond? Select all that apply.", opts:[
      ["a 1s orbital of one atom with a 1s orbital of another",true,"On the axis: σ, as in $\\ce{H2}$ (p. 2)."],
      ["a 1s orbital of H with a 2p orbital of F that points at it",true,"σ$(1s_{\\mathrm H}{-}2p_{\\mathrm F})$ in HF (p. 2)."],
      ["two parallel 2p orbitals perpendicular to the internuclear axis",false,"Side by side: that is a π bond."],
      ["two 2p orbitals that point at each other along the axis",true,"End to end: σ, as in $\\ce{F2}$ (p. 2)."],
      ["an $sp^3$ hybrid of C with a 1s orbital of H",true,"Hybrids point at the bonded atom: σ (p. 4)."]]},
    {id:"M5C1.q2", ref:"p. 3", q:"According to valence bond theory, the bond in HBr is", opts:[
      ["a σ bond from the overlap of the H 1s orbital and a Br 4p orbital",true,"Br is [Ar]$4s^2 3d^{10} 4p^5$: one half-filled 4p meets the H 1s on the axis."],
      ["a π bond from the overlap of the H 1s orbital and a Br 4p orbital",false,"An s orbital cannot overlap side by side to make π. The first bond between two atoms is σ."],
      ["a σ bond from the overlap of the H 1s orbital and the Br 4s orbital",false,"Br's 4s is full. The unpaired electron is in 4p."],
      ["a σ bond from the overlap of two 4p orbitals",false,"H has no 4p electrons; it uses 1s."],
      ["a σ bond from the overlap of the H 1s orbital and a Br 3p orbital",false,"Br's valence shell is $n = 4$."]]},
    {id:"M5C1.q3", ref:"p. 3", q:"Which statement about σ and π bonds is correct?", opts:[
      ["A σ bond is stronger than a π bond because its orbitals overlap more.",true,"Head-on overlap is better than side-by-side overlap (p. 3)."],
      ["A π bond can exist between two atoms that have no σ bond.",false,"A π bond forms only after a σ bond is there (p. 1)."],
      ["A π bond puts most of its electron density on the internuclear axis.",false,"π density is above and below the axis."],
      ["A double bond is two π bonds.",false,"Double bond = 1 σ + 1 π."],
      ["A π bond can form from two s orbitals.",false,"π needs parallel p orbitals."]]},
    {id:"M5C1.q4", ref:"p. 4", q:"Why does valence bond theory need hybrid orbitals to describe $\\ce{CH4}$?", opts:[
      ["Carbon's 2p orbitals are at 90° to each other, but the C–H bonds point to the corners of a tetrahedron.",true,"The p orbitals don't match the 109.5° geometry, and the 2s and 2p would give two different kinds of bond (p. 4)."],
      ["Carbon has no unpaired electrons, so it cannot bond without hybrids.",false,"Ground-state C ($2s^2 2p^2$) has two unpaired electrons; the problem is the number and direction of bonds."],
      ["Hydrogen's 1s orbital cannot overlap with a p orbital.",false,"It can: HF is $\\sigma(1s{-}2p)$."],
      ["Methane has π bonds that need hybrid orbitals.",false,"Methane has four single bonds: four σ, no π."],
      ["Hybrid orbitals make the C–H bonds longer.",false,"That is not why they are used."]]},
    {id:"M5C1.q5", ref:"p. 4", q:"An atom mixes one s orbital and two p orbitals. What does it make?", opts:[
      ["three $sp^2$ hybrid orbitals, with one p orbital left over",true,"Three orbitals in, three hybrids out (p. 4). The third p is not mixed."],
      ["two $sp^2$ hybrid orbitals",false,"$n$ orbitals in gives $n$ hybrids out: three, not two."],
      ["one $sp^2$ hybrid orbital",false,"Mixing never loses orbitals."],
      ["three $sp^3$ hybrid orbitals",false,"The superscript counts the p orbitals mixed in: two p gives $sp^2$."],
      ["four $sp^2$ hybrid orbitals",false,"Only three orbitals were mixed."]]},
    {id:"M5C1.q6", ref:"p. 4", q:"What is the hybridization of the central atom in $\\ce{NO2-}$?", opts:[
      ["$sp^2$",true,"N has two O atoms and one lone pair: 3 groups."],
      ["$sp$",false,"That would be 2 groups. Don't forget the lone pair on N."],
      ["$sp^3$",false,"N has 3 groups, not 4: two O and one lone pair."],
      ["$sp^3d$",false,"Five groups. The notes strike these out; N cannot have them anyway."],
      ["N is not hybridized",false,"Interior atoms with bonds to several atoms are hybridized in VB theory."]]},
    {id:"M5C1.q7", ref:"p. 3", q:"Which statement fits the valence bond description of $\\ce{O2}$?", opts:[
      ["One σ bond from two end-on 2p orbitals and one π bond from two side-by-side 2p orbitals",true,"$\\sigma(2p{-}2p)+\\pi(2p{-}2p)$ (p. 3)."],
      ["Two σ bonds from two pairs of 2p orbitals",false,"Two atoms share at most one σ bond."],
      ["One σ bond from two 2s orbitals and one π bond from two 2p orbitals",false,"The 2s orbitals of O are full; the half-filled orbitals are 2p."],
      ["Two π bonds and no σ bond",false,"A π bond needs a σ bond first."],
      ["One σ bond only, so $\\ce{O2}$ has a single bond",false,"The Lewis structure has O=O."]]}
  ],
  steps:[
    {type:"read", title:"Two ways to describe a bond with orbitals", ref:"p. 1", body:"<p>Module 4 described bonds as shared pairs of electrons. Module 5 asks where those electrons are, using orbitals. The notes use two models:</p><div class=\"box def\"><b class=\"t\">Valence bond (VB) theory</b>An orbital on one atom overlaps an orbital on the other, and the two electrons pair up in the shared region. Each bond belongs to two atoms. With VSEPR it explains shapes and angles.</div><div class=\"box def\"><b class=\"t\">Molecular orbital (MO) theory</b>The atomic orbitals combine into new orbitals that cover the whole molecule. Electrons fill them by energy. It explains magnetism and bond order where VB cannot (chapters 5.4 and 5.5).</div><p>Think of VB as describing a building room by room, and MO as describing it as one open floor plan.</p>"},
    {type:"read", title:"σ bonds overlap on the axis; π bonds overlap beside it", ref:"p. 1", body:"<p>Draw a line through the two nuclei: the <b>internuclear axis</b>. Where the orbitals overlap decides the kind of bond.</p><ul><li><b>σ bond</b>: overlap on the axis, right between the nuclei. Two hoses pointed straight at each other.</li><li><b>π bond</b>: two parallel p orbitals overlap side by side, above and below the axis. It only forms after a σ bond already holds the atoms, so π bonds appear only in double and triple bonds.</li></ul><p>Head-on overlap is bigger than side-by-side overlap, so a σ bond is stronger than a π bond (p. 3).</p>"},
    {type:"explore", title:"See the two kinds of overlap", fig:"overlap", ref:"pp. 1-3", body:"<p>Step through the four cases. In the first three the shared region is on the dashed line. In the last one the line itself has no overlap: the two + lobes meet above it and the two − lobes meet below it.</p>"},
    {type:"read", title:"Writing a VB description", ref:"p. 2", body:"<p>To describe a bond: write each atom's valence configuration, find the half-filled orbital on each, and say how they overlap.</p><ul><li>$\\ce{H2}$: each H has $1s^1$. $\\sigma(1s_{\\mathrm H}{-}1s_{\\mathrm H})$.</li><li>HF: H $1s^1$, F $2p^5$, which is $2p_x^2\\,2p_y^2\\,2p_z^1$. The half-filled $2p_z$ points at H: $\\sigma(1s_{\\mathrm H}{-}2p_{\\mathrm F})$.</li><li>$\\ce{F2}$: the two half-filled $2p_z$ meet end to end: $\\sigma(2p_{\\mathrm F}{-}2p_{\\mathrm F})$.</li><li>$\\ce{O2}$ ($2p^4$: two half-filled p orbitals on each O): $2p_z$ with $2p_z$ on the axis, $2p_y$ with $2p_y$ side by side. $\\sigma(2p{-}2p)+\\pi(2p{-}2p)$.</li></ul><p>Which p gets called $z$ is a choice; what matters is that the σ pair points along the axis. The orbitals must also be lined up: two p orbitals at right angles to each other don't make a bond.</p>"},
    {type:"example", title:"VB descriptions of ClF and N2", ref:"pp. 2-3", ex:{q:"Use valence bond theory to describe the bonding in ClF and in $\\ce{N2}$.", steps:[
      {t:"Cl: $[\\mathrm{Ne}]\\,3s^2 3p^5$, one half-filled 3p. F: $[\\mathrm{He}]\\,2s^2 2p^5$, one half-filled 2p.",why:"Only half-filled orbitals can pair up to make a bond."},
      {t:"ClF has a single bond: $\\sigma(3p_{\\mathrm{Cl}}{-}2p_{\\mathrm F})$.",why:"Different shells are fine; each atom uses its own valence orbital."},
      {t:"N: $[\\mathrm{He}]\\,2s^2 2p^3$, so $2p_x^1\\,2p_y^1\\,2p_z^1$: three half-filled p orbitals.",why:"Hund's rule spreads the three electrons out."},
      {t:"$2p_z$ with $2p_z$ end to end: one σ bond. $2p_x$ with $2p_x$ and $2p_y$ with $2p_y$ side by side: two π bonds.",why:"Matches N≡N: a triple bond is 1 σ + 2 π."}],
      ans:"ClF: $\\sigma(3p_{\\mathrm{Cl}}{-}2p_{\\mathrm F})$. $\\ce{N2}$: $\\sigma(2p{-}2p) + 2\\,\\pi(2p{-}2p)$."}},
    {type:"mcq", title:"What is in a double bond?", q:"The C=O bond in a molecule is described by VB theory as", opts:[["one σ bond and one π bond",true,"Double bond = 1 σ + 1 π (p. 3)."],["two σ bonds",false,"Only one σ fits between two atoms: there is only one axis."],["two π bonds",false,"A π bond needs a σ bond first."],["one σ bond only",false,"That is a single bond."]]},
    {type:"try", title:"Describe a diatomic bond", gen:"M5C1.g.diatomic"},
    {type:"explore", title:"Count σ and π in small molecules", fig:"diatomics", ref:"pp. 2-3", body:"<p>Switch between $\\ce{H2}$, HCl, $\\ce{Cl2}$, $\\ce{O2}$ and $\\ce{N2}$. One line: σ only. Two lines: σ + π. Three lines: σ + 2π.</p>"},
    {type:"read", title:"The methane problem", ref:"p. 4", body:"<p>VSEPR and experiment say $\\ce{CH4}$ is tetrahedral with four identical C–H bonds at 109.5°. But carbon's valence orbitals are one 2s and three 2p, and the three 2p orbitals point at 90° to each other. Using them as they are would give bonds at the wrong angles, and an s bond that differs from the p bonds.</p><p>The fix: as the H atoms approach, carbon mixes its 2s and three 2p orbitals into four new, identical <b>hybrid orbitals</b> that point to the corners of a tetrahedron. Each one overlaps an H 1s: four $\\sigma(sp^3{-}1s)$ bonds.</p>"},
    {type:"read", title:"Groups decide the hybridization", ref:"p. 4", body:"<div class=\"box def\"><b class=\"t\">Hybridization (p. 4)</b>Mix $n$ atomic orbitals, get $n$ hybrid orbitals.</div><table class=\"tbl\"><tr><th>Mix</th><th>Get</th><th>Groups on the atom</th><th>Ideal angle</th></tr><tr><td>s + p + p + p</td><td>four $sp^3$</td><td>4</td><td>109.5° (tetrahedral)</td></tr><tr><td>s + p + p</td><td>three $sp^2$</td><td>3</td><td>120° (trigonal planar)</td></tr><tr><td>s + p</td><td>two $sp$</td><td>2</td><td>180° (linear)</td></tr></table><p>Groups are the atoms bonded to it plus its lone pairs. A double or triple bond still counts as one group. So: draw the Lewis structure, count groups, read the row.</p>"},
    {type:"mcq", title:"Count groups, then hybridize", q:"In $\\ce{H2C=O}$, what is the hybridization of carbon?", opts:[["$sp^2$",true,"C is bonded to 2 H and 1 O, no lone pairs: 3 groups."],["$sp^3$",false,"That needs 4 groups. The C=O counts as one group."],["$sp$",false,"That needs 2 groups."]], after:"The double bond counts once. Its π part will come from a p orbital that was not mixed in (chapter 5.2)."},
    {type:"try", title:"Hybridization of a central atom", gen:"M5C1.g.hybrid"},
    {type:"firstline", title:"Find the first mistake", q:"A student describes the bond in HCl:", lines:["H is $1s^1$ and Cl is $[\\mathrm{Ne}]\\,3s^2 3p^5$.","The half-filled orbitals are H 1s and one Cl 3p.","They overlap side by side, so the bond is a π bond.","VB description: $\\pi(1s_{\\mathrm H}{-}3p_{\\mathrm{Cl}})$."], wrong:2, why:"The 1s and the 3p meet on the internuclear axis, so it is a σ bond: $\\sigma(1s_{\\mathrm H}{-}3p_{\\mathrm{Cl}})$. A single bond is always σ."},
    {type:"try", title:"σ or π?", gen:"M5C1.g.kind"},
    {type:"formulas", title:"Rules to know"}
  ]
});
})();
