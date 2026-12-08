/* Chapter 5.4 (Fri Nov 20): Molecular orbital theory for diatomics. Course notes Module 5, pp. 9-13 (section 5.6).
   MOs as one-electron orbitals over all nuclei, n AOs give n MOs, LCAO with 1s, the MOs from 2s and 2p, shapes, phases and nodal planes.
   The Digging Deeper boxes at the bottom of p. 11 and on p. 12 are not tested on the final. */
(function(){
const M=C120;
function mcA(right,wrongs,keep){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x&&!seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } const all=[right,...w]; return {type:"mc",options:all.map(x=>x[0]),correct:0,why:all.map(x=>x[1]),keep:!!keep}; }
/* the eight MOs the notes ask you to know (p. 13). perp = nodal plane perpendicular to the axis between the nuclei; axial = nodal plane containing the axis */
const MOS=[
  {k:"s1",tex:"\\sigma_{1s}",from:"two 1s orbitals",how:"added (in phase)",anti:false,perp:false,axial:false,shape:"one egg-shaped region around both nuclei, extra density between them"},
  {k:"s1x",tex:"\\sigma^*_{1s}",from:"two 1s orbitals",how:"subtracted (out of phase)",anti:true,perp:true,axial:false,shape:"two separate regions, + on one nucleus and − on the other, empty at the midpoint"},
  {k:"s2",tex:"\\sigma_{2s}",from:"two 2s orbitals",how:"added (in phase)",anti:false,perp:false,axial:false,shape:"like $\\sigma_{1s}$ but larger"},
  {k:"s2x",tex:"\\sigma^*_{2s}",from:"two 2s orbitals",how:"subtracted (out of phase)",anti:true,perp:true,axial:false,shape:"like $\\sigma^*_{1s}$ but larger"},
  {k:"sp",tex:"\\sigma_{2p}",from:"two 2p orbitals pointing at each other along the axis",how:"combined so the lobes facing each other have the same sign",anti:false,perp:false,axial:false,shape:"a large lobe between the nuclei with a small lobe of opposite sign beyond each nucleus"},
  {k:"spx",tex:"\\sigma^*_{2p}",from:"two 2p orbitals pointing at each other along the axis",how:"combined so the lobes facing each other have opposite signs",anti:true,perp:true,axial:false,shape:"two halves of opposite sign, each with a big outer lobe and a small inner lobe, cut by a node at the midpoint"},
  {k:"p",tex:"\\pi_{2p}",from:"two parallel 2p orbitals side by side",how:"added (in phase)",anti:false,perp:false,axial:true,shape:"one sausage above the axis and one below, each spread over both nuclei, opposite signs"},
  {k:"px",tex:"\\pi^*_{2p}",from:"two parallel 2p orbitals side by side",how:"subtracted (out of phase)",anti:true,perp:true,axial:true,shape:"four lobes, two above and two below the axis, with the sign changing across the axis and across the midpoint"}];
const byK=k=>MOS.find(m=>m.k===k);

M.chapter({
  id:"M5C4", module:"m5", n:4, num:"5.4", date:"2026-11-20", added:"2026-12-08", quiz:"PC7",
  title:"Molecular orbital theory for diatomics", pages:"9-13", sections:["5.6"],
  summary:"In MO theory the atomic orbitals of the two atoms combine into molecular orbitals that cover both nuclei. Each pair of atomic orbitals gives one bonding MO (lower in energy, density between the nuclei) and one antibonding MO (higher in energy, a nodal plane between the nuclei). Overlap on the axis gives σ and σ*; side-by-side p overlap gives π and π*.",
  flags:[],
  formulas:[
    {id:"M5C4.f.conserve", name:"Orbitals are conserved", tex:"n \\text{ atomic orbitals} \\rightarrow n \\text{ molecular orbitals}", kind:"rule", ref:"p. 9",
      note:"Two atoms with 1s, 2s and three 2p each: 10 AOs, so 10 MOs.",
      blank:{tex:"n \\text{ AOs} \\rightarrow \\boxed{\\,?\\,} \\text{ MOs}", accept:["n","the same number","same number"]}},
    {id:"M5C4.f.pair", name:"Two AOs give two MOs", tex:"\\phi_A + \\phi_B \\rightarrow \\text{bonding};\\qquad \\phi_A - \\phi_B \\rightarrow \\text{antibonding } (*)", kind:"rule", ref:"p. 10",
      note:"Adding piles up density between the nuclei; subtracting cancels it there and leaves a node. The star marks antibonding.",
      blank:{tex:"1s_A - 1s_B \\rightarrow \\boxed{\\,?\\,}", accept:["σ*1s","σ*","sigma*1s","sigma*","σ1s*","antibonding","σ*_1s"]}},
    {id:"M5C4.f.energy", name:"Energies of MOs", tex:"E_{\\text{bonding}} < E_{\\text{AO}} < E_{\\text{antibonding}}", kind:"rule", ref:"p. 10",
      blank:{tex:"E_{\\text{bonding}} \\ \\boxed{\\,?\\,}\\ E_{\\text{AO}}", accept:["<","less than","lower"]}},
    {id:"M5C4.f.sigma-pi", name:"σ or π MO", tex:"\\sigma:\\ s \\text{ or } p \\text{ overlap on the axis}\\qquad \\pi:\\ p \\text{ overlap off the axis}", kind:"rule", ref:"p. 13"},
    {id:"M5C4.f.nodes", name:"Nodal planes", tex:"\\text{antibonding: nodal plane} \\perp \\text{axis between the nuclei};\\ \\ \\pi,\\pi^*:\\ \\text{nodal plane containing the axis}", kind:"rule", ref:"p. 13",
      note:"Bonding MOs have no nodal plane between the nuclei (p. 13). A π bonding MO still has one nodal plane: the one that contains the axis (p. 11 picture). So it is false that bonding MOs have no nodal planes at all."}
  ],
  glossary:[
    {id:"M5C4.t.mo", term:"Molecular orbital (MO)", def:"A one-electron wavefunction that describes how a single electron moves around all the nuclei of the molecule.", ref:"p. 9"},
    {id:"M5C4.t.lcao", term:"LCAO-MO method", def:"Approximating each MO as a sum or difference (linear combination) of atomic orbitals on the atoms.", ref:"p. 10"},
    {id:"M5C4.t.bonding", term:"Bonding MO", def:"The in-phase combination. Density builds up between the nuclei and the energy is lower than the atomic orbitals.", ref:"p. 10"},
    {id:"M5C4.t.antibonding", term:"Antibonding MO", def:"The out-of-phase combination, marked with *. It has a nodal plane perpendicular to the axis between the nuclei and is higher in energy than the atomic orbitals.", ref:"pp. 10, 13"},
    {id:"M5C4.t.nonbonding", term:"Nonbonding MO", def:"An MO that does not help or hurt the bond. Core electrons sit in nonbonding MOs that are essentially the atoms' own orbitals.", ref:"p. 9"},
    {id:"M5C4.t.phase", term:"Phase (+ or −)", def:"The sign of the wavefunction in a region, shown by colour or + and −. Same signs overlapping add; opposite signs cancel.", ref:"p. 10"}
  ],
  figures:{
    density:{title:"Density along the bond axis", cap:"Probability density along the internuclear axis for two 1s orbitals at separation $R$ (sketch from simple exponentials, not to scale). Dashed: the two atoms' densities added with no interaction. Solid: the MO.", ref:"p. 10",
      build(host,{PLOT,M}){
        let mode="b", R=2.0; const ctl=PLOT.controls(host);
        PLOT.seg(ctl,{label:"MO",items:[["b","bonding σ₁ₛ"],["a","antibonding σ*₁ₛ"]],value:mode,onchange:v=>{ mode=v; draw(); }});
        PLOT.slider(ctl,{label:"R (bohr)",min:1,max:4,step:0.1,value:R,fmt:v=>(+v).toFixed(1),oninput:v=>{ R=v; draw(); }});
        const G=PLOT.graph(host,{x:[-5,5],y:[0,1.6],xlabel:"position on axis",ylabel:"density",grid:false}); const out=PLOT.readout(host);
        function draw(){ G.clear();
          const fa=x=>Math.exp(-Math.abs(x+R/2)), fb=x=>Math.exp(-Math.abs(x-R/2));
          const S=Math.exp(-R)*(1+R+R*R/3), N=mode==="b"?1/(2+2*S):1/(2-2*S);
          G.fn(x=>(fa(x)**2+fb(x)**2)/2,{dash:"5 4"});
          G.fn(x=>N*(mode==="b"?(fa(x)+fb(x)):(fa(x)-fb(x)))**2*1.0,{width:2.5});
          const mid=N*(mode==="b"?4*Math.exp(-R):0);
          out.innerHTML=M.rich(mode==="b"?`Bonding: the two waves add between the nuclei, so the density there (${mid.toFixed(2)}) is higher than the dashed no-bond curve. That shared density holds the nuclei together; the energy is lower than the 1s orbitals.`:`Antibonding: the waves cancel at the midpoint, so the density there is exactly 0: a nodal plane perpendicular to the axis. Density is pushed outside the nuclei; the energy is higher than the 1s orbitals.`);
        }
        draw();
      }},
    gallery:{title:"The eight MOs to know", cap:"Sketches of the MOs on p. 13, with the internuclear axis horizontal. Solid lobes are +, hatched lobes are −. Dashed lines are nodal planes.", ref:"pp. 10-13",
      build(host,{PLOT,M}){
        let k="s1"; const ctl=PLOT.controls(host);
        PLOT.seg(ctl,{label:"MO",items:[["s1","σ1s"],["s1x","σ*1s"],["s2","σ2s"],["s2x","σ*2s"],["sp","σ2p"],["spx","σ*2p"],["p","π2p"],["px","π*2p"]],value:k,onchange:v=>{ k=v; draw(); }});
        const svgHost=document.createElement("div"); host.append(svgHost); const out=PLOT.readout(host);
        const XA=230, XB=330, Y=120;
        const L=(cx,cy,rx,ry,pos,lab=true)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:${pos?"var(--phase-pos)":"var(--phase-neg)"};fill-opacity:.5;stroke:var(--ink);stroke-width:1.4${pos?"":";stroke-dasharray:4 3"}"/>`+(lab?`<text x="${cx}" y="${cy+5}" text-anchor="middle" style="font-size:15px;fill:var(--ink)">${pos?"+":"−"}</text>`:"");
        const node=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--accent);stroke-width:2;stroke-dasharray:7 5"/>`;
        function shape(k){ const big=k==="s2"||k==="s2x"?1.35:1;
          switch(k){
            case "s1": case "s2": return L(280,Y,95*big,48*big,true);
            case "s1x": case "s2x": return L(XA-12*big,Y,48*big,44*big,true)+L(XB+12*big,Y,48*big,44*big,false)+node(280,30,280,210);
            case "sp": return L(280,Y,62,40,true)+L(XA-38,Y,26,22,false)+L(XB+38,Y,26,22,false);
            case "spx": return L(XA-55,Y,48,44,true)+L(XA+18,Y,18,16,false)+L(XB-18,Y,18,16,true)+L(XB+55,Y,48,44,false)+node(280,30,280,210);
            case "p": return L(280,Y-42,90,32,true)+L(280,Y+42,90,32,false)+node(150,Y,410,Y);
            case "px": return L(XA-10,Y-42,40,34,true)+L(XB+10,Y-42,40,34,false)+L(XA-10,Y+42,40,34,false)+L(XB+10,Y+42,40,34,true)+node(150,Y,410,Y)+node(280,30,280,210);
          } }
        function draw(){ const m=byK(k);
          let g=`<svg viewBox="0 0 560 240" class="fig" role="img" aria-label="sketch of the ${k} molecular orbital">`;
          g+=`<line x1="60" y1="${Y}" x2="500" y2="${Y}" style="stroke:var(--ink2);stroke-width:1"/>`+shape(k)+`<circle cx="${XA}" cy="${Y}" r="4" style="fill:var(--ink)"/><circle cx="${XB}" cy="${Y}" r="4" style="fill:var(--ink)"/>`;
          g+=`<text x="${XA}" y="${Y+25}" text-anchor="middle" style="font-size:12px;fill:var(--ink2)">A</text><text x="${XB}" y="${Y+25}" text-anchor="middle" style="font-size:12px;fill:var(--ink2)">B</text></svg>`;
          svgHost.innerHTML=g;
          out.innerHTML=M.rich(`<b>$${m.tex}$</b> (${m.anti?"antibonding":"bonding"}): ${m.from}, ${m.how}. Shape: ${m.shape}. Nodal plane between the nuclei, perpendicular to the axis: <b>${m.perp?"yes":"no"}</b>. Nodal plane containing the axis: <b>${m.axial?"yes":"no"}</b>. Energy: ${m.anti?"higher":"lower"} than the atomic orbitals it comes from.${m.k==="sp"||m.k==="spx"?" Each 2p brings its own nodal plane through its nucleus, so this MO also changes sign close to each nucleus (that is why the small lobes have the opposite sign).":""}`);
        }
        draw();
      }}
  },
  gens:[
    {id:"M5C4.g.identify", title:"Name the MO from its description", skill:"Link shape, phase and nodes to a label", ref:"pp. 10-13",
      gen(R,d){
        const m=R.pick(d===1?MOS.filter(x=>x.k[0]==="s"&&x.k.length<=3&&x.k!=="sp"&&x.k!=="spx"):MOS);
        const mode=d===3?1:R.int(0,1);
        const desc=mode===0?`It is made from ${m.from}, ${m.how}.`:`Its shape: ${m.shape}. It ${m.perp?"has":"has no"} nodal plane between the nuclei and ${m.axial?"has":"has no"} nodal plane containing the axis.`;
        const pool=R.shuffle(MOS.filter(x=>x!==m)).sort((a,b)=>((b.from===m.from)-(a.from===m.from))||((b.anti===m.anti)-(a.anti===m.anti)));
        const ans=mcA([`$${m.tex}$`,`${m.anti?"Out of phase":"In phase"}, from ${m.from}.`],pool.map(x=>[`$${x.tex}$`,`$${x.tex}$: ${x.from}, ${x.how}.`]));
        return {prompt:`A molecular orbital of a second-row diatomic (axis horizontal). ${desc} Which MO is it?`, answer:ans,
          hint:"Which atomic orbitals? s or p end to end gives σ; p side by side gives π. In phase (density between the nuclei, no node there) is bonding; out of phase (node between the nuclei) gets a *.",
          steps:[`Made from ${m.from}: ${m.k[0]==="p"?"side by side, so π":"on the axis, so σ"}.`,m.anti?"Out of phase, with a nodal plane between the nuclei: antibonding (*).":"In phase, no nodal plane between the nuclei: bonding.",`So it is $${m.tex}$.`],
          answerTeX:`$${m.tex}$`};
      }},
    {id:"M5C4.g.nodes", title:"Which MOs have which nodal planes?", skill:"Apply the p. 13 rules", ref:"p. 13",
      gen(R,d){
        const kind=d===1?"perp":R.pick(["perp","axial"]); let set=R.shuffle(MOS).slice(0,5); for(let t=0;t<20&&!set.some(m=>m[kind]);t++) set=R.shuffle(MOS).slice(0,5);
        const corr=set.map((m,i)=>m[kind]?i:-1).filter(i=>i>=0);
        const desc=kind==="perp"?"a nodal plane perpendicular to the internuclear axis, halfway between the nuclei":"a nodal plane that contains the internuclear axis";
        return {prompt:`Which of these MOs have ${desc}? Select all that apply.`,
          answer:{type:"multi",options:set.map(m=>`$${m.tex}$`),correct:corr},
          hint:kind==="perp"?"Every antibonding (*) MO has one; no bonding MO does (p. 13).":"Only π-type MOs (made from p orbitals side by side) have a nodal plane along the axis.",
          steps:[kind==="perp"?"Antibonding MOs have a nodal plane perpendicular to the bond axis between the nuclei; bonding MOs don't (p. 13).":"π and π* come from p orbitals that are zero along the axis, so the axis lies in a nodal plane. σ-type MOs have density on the axis.",`Answer: ${corr.length?corr.map(i=>`$${set[i].tex}$`).join(", "):"none of them"}.`],
          answerTeX:corr.length?corr.map(i=>`$${set[i].tex}$`).join(", "):"none"};
      }},
    {id:"M5C4.g.combine", title:"What two AOs make", skill:"Predict σ, σ*, π or π* from the overlap", ref:"pp. 10-11",
      gen(R,d){
        const C=[["two 1s orbitals","s1","s1x"],["two 2s orbitals","s2","s2x"],["two 2p orbitals that point at each other along the axis","sp","spx"],["two parallel 2p orbitals perpendicular to the axis","p","px"]];
        const [txt,kb,ka]=R.pick(C); const anti=R.int(0,1)===1; const m=byK(anti?ka:kb);
        const howTxt=anti?"so that their phases cancel between the nuclei":"so that their phases add between the nuclei";
        const ans=mcA([`$${m.tex}$, ${anti?"higher":"lower"} in energy than the AOs`,`${anti?"Out of phase: antibonding, higher":"In phase: bonding, lower"} (p. 10).`],
          R.shuffle([[`$${byK(anti?kb:ka).tex}$, ${anti?"lower":"higher"} in energy than the AOs`,anti?"Cancelling between the nuclei makes the antibonding MO.":"Adding between the nuclei makes the bonding MO."],
            [`$${m.tex}$, ${anti?"lower":"higher"} in energy than the AOs`,anti?"Antibonding MOs are higher than their AOs.":"Bonding MOs are lower than their AOs."],
            [`$${m.tex}$, the same energy as the AOs`,"Only nonbonding MOs stay at the AO energy."],
            [`$${kb==="p"?"\\sigma_{2p}":"\\pi_{2p}"}$, lower in energy than the AOs`,kb==="p"?"Side by side overlap gives π-type MOs.":"On-axis overlap gives σ-type MOs."],
            [`$${kb==="p"?"\\sigma^*_{2p}":"\\pi^*_{2p}"}$, higher in energy than the AOs`,kb==="p"?"Side by side overlap gives π-type MOs.":"On-axis overlap gives σ-type MOs; π needs parallel p orbitals."]]));
        return {prompt:`Two atoms in a diatomic molecule combine ${txt} ${howTxt}. What MO forms, and where is its energy compared with the atomic orbitals?`, answer:ans,
          hint:"On the axis: σ. Side by side (p only): π. Phases add between the nuclei: bonding, lower. Phases cancel: antibonding (*), higher.",
          steps:[`${txt[0].toUpperCase()+txt.slice(1)}: ${kb==="p"?"π type":"σ type"}.`,anti?"Phases cancel between the nuclei: antibonding, with a nodal plane there; higher in energy.":"Phases add between the nuclei: bonding, lower in energy.",`So $${m.tex}$.`],
          answerTeX:`$${m.tex}$`};
      }},
    {id:"M5C4.g.count", title:"How many MOs?", skill:"n AOs give n MOs", ref:"p. 9",
      gen(R,d){
        const E=[["Li",false],["B",true],["C",true],["N",true],["O",true],["F",true],["H",null],["He",null]];
        const [el,hasP]=R.pick(d===1?E.slice(1,6):E); const which=hasP===null?"1s":R.pick(["2s and 2p","1s, 2s and 2p"]);
        const per=which==="1s"?1:which==="2s and 2p"?4:5; const lab=which+(el==="Li"?" (Li's 2p orbitals are empty, but they still count)":"");
        return {prompt:`Two ${el} atoms form $\\ce{${el}2}$. If you build MOs from the ${lab} orbitals of both atoms, how many MOs form, and how many of them are bonding?`,
          parts:[{label:"MOs",answer:{type:"int",value:2*per}},{label:"Bonding MOs",answer:{type:"int",value:per}}],
          hint:"Count the AOs: each s is 1, each set of 2p is 3. Two atoms. Then $n$ AOs give $n$ MOs, half bonding and half antibonding.",
          steps:[`Each atom brings ${per} orbital${per>1?"s":""} (${which}).`,`$2\\times${per} = ${2*per}$ AOs, so ${2*per} MOs (p. 9).`,`Each pair gives one bonding and one antibonding: ${per} bonding.`],
          answerTeX:`${2*per} MOs, ${per} bonding`};
      }}
  ],
  exam:[
    {id:"M5C4.q1", ref:"pp. 10-13", q:"Which statement about molecular orbital theory is <b>false</b>?", opts:[["Combining two atomic orbitals gives two bonding MOs.",true,"False: one combination is bonding and the other antibonding (p. 10)."],["An antibonding MO is higher in energy than the atomic orbitals it comes from.",false,"True (p. 10)."],["σ MOs can form from s orbitals or from p orbitals that overlap along the axis.",false,"True (p. 13)."],["Electrons fill MOs from the lowest energy up, following Pauli and Hund.",false,"True (p. 13)."],["In MO theory, an electron can be spread over both nuclei.",false,"True: MOs extend over all nuclei (p. 9)."]]},
    {id:"M5C4.q2", ref:"p. 13", multi:true, q:"Which MOs have a nodal plane perpendicular to the internuclear axis, halfway between the nuclei? Select all that apply.", opts:[["$\\sigma^*_{1s}$",true,"Antibonding: yes."],["$\\sigma_{2s}$",false,"Bonding: density builds up between the nuclei."],["$\\pi_{2p}$",false,"Its nodal plane contains the axis; there is none between the nuclei."],["$\\sigma^*_{2p}$",true,"Antibonding: yes."],["$\\pi^*_{2p}$",true,"Antibonding: yes, plus a second plane that contains the axis."]]},
    {id:"M5C4.q3", ref:"pp. 11, 13", q:"Which MO has a nodal plane that contains the internuclear axis but no nodal plane between the nuclei?", opts:[["$\\pi_{2p}$",true,"Side-by-side p overlap in phase: lobes above and below the axis, density shared over both nuclei."],["$\\pi^*_{2p}$",false,"It also has a nodal plane between the nuclei."],["$\\sigma_{2p}$",false,"σ MOs have density on the axis, so the axis is not in a nodal plane."],["$\\sigma^*_{2s}$",false,"It has a node between the nuclei and density on the axis."],["$\\sigma_{1s}$",false,"No nodal plane at all."]]},
    {id:"M5C4.q4", ref:"pp. 10-11", q:"Two parallel 2p orbitals, both perpendicular to the bond axis, combine so that their phases cancel between the nuclei. What forms?", opts:[["$\\pi^*_{2p}$, higher in energy than the 2p orbitals",true,"Side by side gives π; cancelling gives antibonding."],["$\\pi_{2p}$, lower in energy than the 2p orbitals",false,"That is the in-phase combination."],["$\\sigma^*_{2p}$, higher in energy than the 2p orbitals",false,"σ*2p comes from p orbitals pointing at each other along the axis."],["$\\sigma_{2p}$, lower in energy than the 2p orbitals",false,"Not on the axis, and not in phase."],["$\\pi^*_{2p}$, lower in energy than the 2p orbitals",false,"Antibonding MOs are higher in energy."]]},
    {id:"M5C4.q5", ref:"p. 9", q:"How many MOs form when the 1s, 2s and 2p orbitals of two O atoms combine?", opts:[["10",true,"Each O has 1 + 1 + 3 = 5 orbitals; 10 AOs give 10 MOs."],["5",false,"That is one atom's orbitals. Both atoms contribute."],["8",false,"That leaves out the 1s orbitals."],["16",false,"That is the number of electrons in $\\ce{O2}$, not orbitals."],["6",false,"MOs come in equal number to the AOs used."]]},
    {id:"M5C4.q6", ref:"p. 10", q:"In the bonding MO formed from two 1s orbitals, compared with two separate atoms,", opts:[["there is more electron density between the nuclei, and the energy is lower",true,"In-phase addition piles up density between the nuclei (p. 10)."],["there is zero density at the midpoint, and the energy is higher",false,"That is $\\sigma^*_{1s}$."],["the density is unchanged, but the energy is lower",false,"The density between the nuclei goes up."],["the electron belongs to only one nucleus",false,"MOs extend over both nuclei."],["there is a nodal plane containing the axis",false,"σ MOs have density on the axis."]]},
    {id:"M5C4.q7", ref:"pp. 10-11", q:"A sketch shows an MO with two halves of opposite sign along the axis, a big lobe on the outside of each nucleus and a small lobe on the inside, and an empty plane halfway between the nuclei. Which MO is it?", opts:[["$\\sigma^*_{2p}$",true,"End-on 2p orbitals out of phase (p. 11)."],["$\\sigma_{2p}$",false,"σ2p has one big lobe between the nuclei and small lobes outside."],["$\\pi^*_{2p}$",false,"π* has lobes above and below the axis."],["$\\sigma^*_{1s}$",false,"Made from s orbitals, each half is one smooth lobe with no small inner lobe."],["$\\pi_{2p}$",false,"π has one lobe above and one below the axis."]]}
  ],
  steps:[
    {type:"read", title:"Orbitals that belong to the whole molecule", ref:"p. 9", body:"<p>MO theory builds a molecule the way Module 3 built atoms: work out the orbitals, then fill them with electrons. The difference is that a <b>molecular orbital</b> describes one electron moving around <b>all</b> the nuclei, not one.</p><p>In principle you would solve the Schrödinger equation for one electron and $N$ nuclei to get the MO energies and shapes. In practice the course uses MO theory qualitatively, and only for diatomic molecules: enough to get the order of the energy levels and the shapes.</p><p>A plain picture: in VB theory each electron pair is a couple sharing one desk between two people. In MO theory each electron gets a seat in a room that spans the whole building.</p>"},
    {type:"read", title:"Counting and classifying MOs", ref:"p. 9", body:"<div class=\"box def\"><b class=\"t\">Key ideas (p. 9)</b><ol><li>Valence electrons occupy orbitals that extend over all the nuclei.</li><li>$n$ atomic orbitals turn into $n$ molecular orbitals (orbitals are conserved).</li><li>Each MO is <b>bonding</b>, <b>antibonding</b> (marked *) or <b>nonbonding</b>.</li></ol></div><p>Core electrons sit in nonbonding MOs that look just like the atoms' own inner orbitals. That is why the inner $\\sigma_{1s}$ and $\\sigma^*_{1s}$ cancel out when you count bond order later.</p>"},
    {type:"read", title:"Adding and subtracting two 1s orbitals", ref:"p. 10", body:"<p>The LCAO-MO method makes MOs by combining atomic orbitals (a <b>l</b>inear <b>c</b>ombination of <b>a</b>tomic <b>o</b>rbitals). Two 1s orbitals, one on each atom, give two MOs:</p><ul><li>$1s_A + 1s_B$: the waves add between the nuclei. More density there, glue for the nuclei. This is $\\sigma_{1s}$, the <b>bonding</b> MO, lower in energy than 1s.</li><li>$1s_A - 1s_B$: the waves cancel between the nuclei. A nodal plane cuts the axis at the midpoint. This is $\\sigma^*_{1s}$, the <b>antibonding</b> MO, higher in energy than 1s.</li></ul><p>Like two water waves: crest meeting crest builds up; crest meeting trough flattens out.</p>"},
    {type:"explore", title:"Watch the density between the nuclei", fig:"density", ref:"p. 10", body:"<p>Switch between bonding and antibonding and slide $R$. The bonding curve rises above the dashed no-bond curve at the midpoint; the antibonding curve drops to zero there at every $R$.</p>"},
    {type:"mcq", title:"Antibonding energy", q:"Compared with the two 1s orbitals it comes from, the $\\sigma^*_{1s}$ MO is", opts:[["higher in energy",true,"Antibonding MOs are higher than their AOs (p. 10)."],["lower in energy",false,"That is the bonding MO."],["the same energy",false,"Only nonbonding MOs stay at the AO energy."]]},
    {type:"read", title:"MOs from 2s and 2p", ref:"p. 11", body:"<p>The same add-or-subtract rule works for the second shell (p. 11, drawn for $\\ce{F2}$):</p><ul><li>2s with 2s: $\\sigma_{2s}$ and $\\sigma^*_{2s}$, shaped like the 1s ones but bigger.</li><li>The two 2p orbitals that point along the axis meet end to end: $\\sigma_{2p}$ and $\\sigma^*_{2p}$.</li><li>The other two pairs of 2p meet side by side: two $\\pi_{2p}$ and two $\\pi^*_{2p}$, at right angles to each other and with the same energy.</li></ul><p>For p orbitals, \"in phase\" means the lobes that meet have the same sign. The notes call the axis $x$ on p. 11 and $z$ in the VB examples; the letter is a choice. What matters is which pair points along the axis.</p>"},
    {type:"explore", title:"The MO gallery", fig:"gallery", ref:"pp. 10-13", body:"<p>Step through all eight. For each one say: which AOs, in or out of phase, bonding or antibonding, and where the nodal planes are. Then check against the readout.</p>"},
    {type:"try", title:"Name the MO", gen:"M5C4.g.identify"},
    {type:"read", title:"The rules on p. 13", ref:"p. 13", body:"<ul><li>One combination is bonding, the other antibonding.</li><li><b>Antibonding MOs have a nodal plane perpendicular to the bond axis</b> (between the nuclei). Bonding MOs don't.</li><li>Bonding MOs are lower than their AOs; antibonding MOs are higher.</li><li>σ MOs come from s or p orbitals overlapping along the axis; π MOs from p orbitals overlapping off the axis.</li><li>For second-row diatomics you only need MOs from 1s, 2s, $2p_x$, $2p_y$ and $2p_z$, and you should be able to sketch $\\sigma_{1s}$, $\\sigma^*_{1s}$, $\\sigma_{2s}$, $\\sigma^*_{2s}$, $\\sigma_{2p}$, $\\sigma^*_{2p}$, $\\pi_{2p}$, $\\pi^*_{2p}$.</li></ul><p>Careful with \"bonding MOs have no nodal planes\". They have no nodal plane <i>between the nuclei</i>. A $\\pi_{2p}$ MO still has a nodal plane: the plane that contains the axis, inherited from the p orbitals. And $\\sigma_{2p}$ changes sign close to each nucleus (its small end lobes have the opposite sign), so it has nodes there too, just none between the nuclei. If a question asks which MOs have any nodal plane at all, only $\\sigma_{1s}$ and $\\sigma_{2s}$ have none.</p>"},
    {type:"mcq", title:"Bonding does not mean node-free", q:"Which bonding MO has a nodal plane?", opts:[["$\\pi_{2p}$",true,"The axis lies in its nodal plane, because the p orbitals are zero there."],["$\\sigma_{1s}$",false,"No nodal plane at all."],["$\\sigma_{2s}$",false,"No nodal plane between or along the nuclei."],["none: bonding MOs never have nodal planes",false,"$\\pi_{2p}$ is bonding and has one along the axis."]]},
    {type:"try", title:"Nodal planes", gen:"M5C4.g.nodes"},
    {type:"example", title:"Build the MOs from two sets of 2p orbitals", ref:"pp. 10-11", ex:{q:"Two N atoms approach along the $z$ axis. Which MOs come from their 2p orbitals, and which have a nodal plane between the nuclei?", steps:[
      {t:"Each N has $2p_x$, $2p_y$, $2p_z$: 6 AOs in all, so 6 MOs.",why:"$n$ AOs give $n$ MOs (p. 9)."},
      {t:"$2p_z$ points along the axis: $2p_z + 2p_z$ gives $\\sigma_{2p}$ and the out-of-phase pair gives $\\sigma^*_{2p}$.",why:"End-to-end overlap on the axis is σ."},
      {t:"$2p_x$ with $2p_x$ and $2p_y$ with $2p_y$ overlap side by side: two $\\pi_{2p}$ and two $\\pi^*_{2p}$.",why:"Off-axis overlap is π. The x and y sets are the same except for direction, so each pair has equal energy."},
      {t:"Nodal plane between the nuclei: $\\sigma^*_{2p}$ and both $\\pi^*_{2p}$.",why:"Every antibonding MO has one (p. 13)."}],
      ans:"$\\sigma_{2p}$, $\\sigma^*_{2p}$, two $\\pi_{2p}$, two $\\pi^*_{2p}$. The three antibonding ones have the node between the nuclei."}},
    {type:"try", title:"What forms?", gen:"M5C4.g.combine"},
    {type:"try", title:"Count the MOs", gen:"M5C4.g.count", diff:2},
    {type:"read", title:"Digging Deeper (not tested)", ref:"pp. 11-12", body:"<p>Not tested on the final. The box at the bottom of p. 11 notes that in heteronuclear diatomics the atomic orbital energies differ, the bonding MO leans toward the more electronegative atom and the antibonding MO toward the less electronegative one. The chart on p. 12 follows the $\\ce{F2}$ orbitals as the atoms move from 500 pm apart (plain atomic orbitals) to 60 pm; the measured F–F bond length is 141 pm. Use the p. 14 diagram, not the row order of the p. 12 chart, for MO energies.</p>"},
    {type:"firstline", title:"Find the first mistake", q:"A student describes $\\sigma^*_{1s}$:", lines:["It comes from $1s_A - 1s_B$.","The two waves cancel between the nuclei, so there is a nodal plane at the midpoint.","Because the electron avoids the region between the nuclei, the MO is lower in energy than 1s.","It is marked with a star because it is antibonding."], wrong:2, why:"Taking density away from between the nuclei makes the MO higher in energy than the 1s orbitals, not lower (p. 10)."},
    {type:"formulas", title:"Rules to know"}
  ]
});
})();
