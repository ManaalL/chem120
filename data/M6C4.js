/* Chapter 6.4 (Mon Nov 30): Real gases. Course notes Module 6, pp. 11-13 (section 6.2).
   Compressibility factor Z = PV/(nRT), the p. 11 table, the two things the ideal model ignores (molecular size and attractions),
   the meaning of the van der Waals constants a and b (p. 12), and the virial equation (p. 13, FYI).
   Final exam: pp. 11-13 are theory only. No van der Waals or virial calculations (Examples 6-9 and 6-10) appear in any generator or exam question here. */
(function(){
const M=C120;
const RBAR=0.083145, RATM=0.082058;  /* data sheet */
/* p. 11 table: [gas, Z at STP, Z at 300 K and 10 bar (null = liquid)] */
const ZTAB=[["H2",1.0006,1.006],["He",1.0005,1.005],["N2",0.9996,0.998],["CO",0.9993,0.997],["O2",0.9990,0.994],["CH4",0.9976,0.983],["NF3",0.9949,0.965],["CO2",0.9933,0.950],["N2O",0.9929,0.945],["C2H6",0.9900,0.922],["NH3",0.9852,0.887],["SF6",0.9852,0.880],["C3H8",0.9790,null],["SO2",0.9754,null]];
/* tiers that agree with both columns of the p. 11 table: every gas in a higher tier has Z further below 1 than every gas in a lower tier */
const TIER={H2:0,He:0,N2:1,CO:1,O2:1,CH4:2,NF3:2,CO2:2,N2O:2,C2H6:2,NH3:3,SF6:3,C3H8:3,SO2:3};
const WHY={H2:"tiny, with only 2 electrons: almost no attraction, so the small size effect wins and $Z$ is just above 1",He:"a tiny atom with 2 electrons: almost no attraction, so $Z$ is just above 1",
  N2:"a small nonpolar molecule with weak dispersion forces",CO:"small, with a very small dipole: weak attractions",O2:"a small nonpolar molecule with weak dispersion forces",
  CH4:"nonpolar but larger than the diatomics, so its attractions are a little stronger",NF3:"a larger molecule with more electrons",CO2:"bigger and more polarizable than the diatomics",N2O:"bigger and more polarizable than the diatomics",C2H6:"a bigger molecule with 18 electrons",
  NH3:"polar and hydrogen bonded, so its attractions are strong for its size",SF6:"a very large molecule with 70 electrons: strong dispersion forces",C3H8:"large enough that it is a liquid at 300 K and 10 bar",SO2:"polar and fairly large; a liquid at 300 K and 10 bar"};
const ce=f=>`$\\ce{${f}}$`;
/* van der Waals constants from p. 12: used only to draw the demo curve in the zcurve figure, never in a question */
const VDW={H2:[0.24646,0.026665],O2:[1.3820,0.03186],CO:[1.4734,0.039523],CO2:[3.6551,0.048216]};
function zVdw(gas,P,T){ const [a,b]=VDW[gas]; const f=V=>RBAR*T/(V-b)-a/(V*V)-P; let lo=b*(1+1e-9), hi=RBAR*T/P+b; for(let i=0;i<200;i++){ const m=(lo+hi)/2; if(f(m)>0) lo=m; else hi=m; } const V=(lo+hi)/2; return P*V/(RBAR*T); }

M.chapter({
  id:"M6C4", module:"m6", n:4, num:"6.4", date:"2026-11-30", added:"2026-12-08", quiz:"PC8",
  title:"Real gases", pages:"11-13", sections:["6.2"],
  summary:"Real gases follow $PV = nRT$ only at low pressure and high temperature. The compressibility factor $Z = PV/(nRT)$ measures the deviation: attractions pull $Z$ below 1, and the space taken up by the molecules pushes it above 1. On the final this section is theory only.",
  flags:[
    {ref:"p. 11", text:"A handwritten note on the annotated copy writes $Z = nRT/PV$. That fraction is upside down. The printed footnote is right: $Z = PV/(nRT)$, so a gas whose molar volume is smaller than ideal has $Z < 1$."}
  ],
  formulas:[
    {id:"M6C4.f.z", name:"Compressibility factor", tex:"Z=\\dfrac{PV}{nRT}=\\dfrac{V_{\\text{real}}}{V_{\\text{ideal}}}", note:"$Z = 1$ for an ideal gas. $Z < 1$: attractions win (the gas takes less room than ideal). $Z > 1$: molecular size wins (more room than ideal). The second form compares molar volumes at the same $T$ and $P$.", ref:"p. 11",
      blank:{tex:"Z=\\dfrac{PV}{\\boxed{\\,?\\,}}", accept:["nRT","n R T","nrt"]}},
    {id:"M6C4.f.vm-stp", name:"Ideal molar volume at STP", tex:"V_m = 22.711\\ \\mathrm{L\\,mol^{-1}}\\ \\ (0\\ {}^{\\circ}\\mathrm{C},\\ 1\\ \\mathrm{bar})", kind:"constant", note:"The \"ideal gas\" row of the p. 11 table (marked \"memorize\" in class). STP here is 0 °C and 1 bar = 100 kPa.", ref:"p. 11",
      blank:{tex:"V_m(\\text{STP}) = \\boxed{\\,?\\,}\\ \\mathrm{L\\,mol^{-1}}", accept:["22.711","22.7","22.71"]}},
    {id:"M6C4.f.when", name:"When gases are least ideal", tex:"\\text{deviations grow at high } P \\text{ and at low } T", kind:"rule", ref:"p. 11",
      note:"Most ideal: high temperature and low pressure.",
      blank:{tex:"\\text{a gas behaves most ideally at high } T \\text{ and } \\boxed{\\,?\\,}\\ P", accept:["low","low pressure"]}},
    {id:"M6C4.f.neglects", name:"What the ideal gas model ignores", tex:"(1)\\ \\text{the sizes of the molecules}\\qquad(2)\\ \\text{intermolecular forces}", kind:"rule", ref:"p. 11"},
    {id:"M6C4.f.vdw", name:"van der Waals equation", tex:"\\left(P+\\dfrac{an^2}{V^2}\\right)(V-nb)=nRT", note:"On the data sheet. $a$ measures the strength of the intermolecular attractions; $b$ measures the size of the molecules. Both grow with molecular size. Use bar with the p. 12 constants. Theory only: not tested as a calculation on the final (Example 6-9).", ref:"p. 12",
      blank:{tex:"\\left(P+\\dfrac{an^2}{V^2}\\right)(V-\\boxed{\\,?\\,})=nRT", accept:["nb","n b","bn"]}},
    {id:"M6C4.f.ab", name:"Meaning of a and b", tex:"a \\leftrightarrow \\text{strength of attractions};\\qquad b \\leftrightarrow \\text{size of the molecules}", kind:"rule", ref:"p. 12",
      blank:{tex:"b \\leftrightarrow \\boxed{\\,?\\,}", accept:["size","size of the molecules","molecular size","molecule size","volume of the molecules","volume"]}},
    {id:"M6C4.f.virial", name:"Virial equation of state (FYI)", tex:"\\dfrac{P\\bar V}{RT}=1+\\dfrac{B}{\\bar V}+\\dfrac{C}{\\bar V^2}+\\cdots,\\qquad \\bar V=\\dfrac{V}{n}", note:"The left side is $Z$. The extra terms matter more as $\\bar V$ shrinks (high pressure). Marked FYI in class. Not tested on the final.", ref:"p. 13", notOn:["FX"]}
  ],
  glossary:[
    {id:"M6C4.t.real", term:"Real gas", def:"A gas whose molecules take up some space and attract each other, so it does not follow $PV = nRT$ exactly. All gases are real; they act ideal at low pressure and high temperature.", ref:"p. 11"},
    {id:"M6C4.t.z", term:"Compressibility factor (Z)", def:"$Z = PV/(nRT)$. Equal to 1 for an ideal gas; the further from 1, the larger the deviation.", ref:"p. 11"},
    {id:"M6C4.t.eos", term:"Equation of state", def:"An equation that links $P$, $V$, $T$ and $n$ for a gas. $PV = nRT$, the van der Waals equation and the virial equation are all equations of state.", ref:"pp. 12-13"},
    {id:"M6C4.t.a", term:"van der Waals a", def:"A constant for each gas that measures the strength of its intermolecular attractions. It corrects the pressure.", ref:"p. 12"},
    {id:"M6C4.t.b", term:"van der Waals b", def:"A constant for each gas that measures the size of its molecules. It corrects the volume.", ref:"p. 12"},
    {id:"M6C4.t.stp", term:"STP", def:"Standard temperature and pressure: 0 °C and 1 bar (100 kPa) in this course.", ref:"p. 11"}
  ],
  figures:{
    ztable:{title:"How far each gas is from ideal", cap:"Compressibility factors from the p. 11 table. The dashed line is $Z = 1$ (ideal). Switch between STP and 300 K, 10 bar. Gases are listed in the table's order, which is roughly increasing molecular complexity. Propane and SO₂ are liquids at 300 K and 10 bar.", ref:"p. 11",
      build(host,{PLOT,M}){
        let col=1; const ctl=PLOT.controls(host); const box=document.createElement("div"); host.append(box); const out=PLOT.readout(host);
        PLOT.seg(ctl,{items:[[1,"At STP"],[2,"300 K, 10 bar"]],value:1,label:"Conditions",onchange:v=>{ col=v; draw(); }});
        function draw(){
          const W=560,H=330,l=60,r=12,t=14,b=56; const lo=col===1?0.97:0.86, hi=col===1?1.005:1.015;
          const Y=z=>t+(hi-z)/(hi-lo)*(H-t-b); const bw=(W-l-r)/ZTAB.length;
          let g=`<svg viewBox="0 0 ${W} ${H}" class="fig" role="img" aria-label="Bar chart of compressibility factors">`;
          for(let k=0;k<=5;k++){ const z=lo+(hi-lo)*k/5; g+=`<line x1="${l}" x2="${W-r}" y1="${Y(z)}" y2="${Y(z)}" class="gr"/><text x="${l-6}" y="${Y(z)+4}" text-anchor="end" style="font-size:11px">${z.toFixed(3)}</text>`; }
          ZTAB.forEach((row,i)=>{ const z=row[col]; const x=l+i*bw+3; const lab=row[0].replace(/(\d)/g,"<tspan baseline-shift='sub' style='font-size:9px'>$1</tspan>");
            if(z==null){ g+=`<text x="${x+(bw-6)/2}" y="${Y(1)-6}" text-anchor="middle" style="font-size:10px">liquid</text>`; }
            else { const y0=Y(1), y1=Y(z); g+=`<rect x="${x}" y="${Math.min(y0,y1)}" width="${bw-6}" height="${Math.max(1,Math.abs(y1-y0))}" rx="2" style="fill:${z>=1?"var(--c2,var(--accent))":"var(--c,var(--accent))"};fill-opacity:.85"><title>${row[0]}: Z = ${z}</title></rect>`; }
            g+=`<text x="${x+(bw-6)/2}" y="${H-b+16}" text-anchor="middle" style="font-size:11px">${lab}</text>`; });
          g+=`<line x1="${l}" x2="${W-r}" y1="${Y(1)}" y2="${Y(1)}" style="stroke:var(--ink,currentColor);stroke-dasharray:6 4;stroke-width:1.5"/><text x="${W-r}" y="${Y(1)-5}" text-anchor="end" style="font-size:11px">ideal, Z = 1</text>`;
          g+=`<text x="${l}" y="${H-12}" style="font-size:11px">bars below the line: attractions win · bars above: molecular size wins</text></svg>`;
          box.innerHTML=g;
          const pts=ZTAB.filter(r=>r[col]!=null); const worst=pts.reduce((a,c)=>Math.abs(c[col]-1)>Math.abs(a[col]-1)?c:a);
          out.innerHTML=M.rich(col===1?`At STP every gas is within 2.5% of ideal. Largest deviation: $\\ce{${worst[0]}}$, $Z = ${worst[1]}$.`:`At 10 bar the deviations are several times larger. Largest among the gases: $\\ce{${worst[0]}}$, $Z = ${worst[2]}$. Only $\\ce{H2}$ and $\\ce{He}$ sit above 1.`);
        }
        draw();
      }},
    zcurve:{title:"Z as the pressure rises",
      cap:"Demo curves of $Z$ against pressure for the four gases in the p. 12 table, worked out from the van der Waals equation with the notes' $a$ and $b$ values. You will never be asked to do this calculation; the figure is here to show the shape. Raise the temperature and every curve moves toward the ideal line.",
      ref:"pp. 11-12",
      build(host,{PLOT,M}){
        let T=300, gas="CO2"; const ctl=PLOT.controls(host);
        PLOT.seg(ctl,{items:[["H2","H₂"],["O2","O₂"],["CO","CO"],["CO2","CO₂"]],value:gas,label:"Gas",onchange:v=>{ gas=v; draw(); }});
        PLOT.slider(ctl,{label:"Temperature",min:300,max:1000,step:10,value:T,fmt:v=>`${v} K`,oninput:v=>{ T=v; draw(); }});
        const G=PLOT.graph(host,{x:[0,500],y:[0.4,1.5],xlabel:"P (bar)",ylabel:"Z",xstep:100,ystep:0.1});
        G.hline(1,{cls:"lt dash"}); G.label(470,1.02,"ideal",{anchor:"end"});
        const curve=G.fn(P=>zVdw(gas,Math.max(P,0.01),T),{from:0.5,to:500});
        const out=PLOT.readout(host);
        function draw(){ curve.update(P=>zVdw(gas,Math.max(P,0.01),T),0.5,500);
          const z50=zVdw(gas,50,T), z400=zVdw(gas,400,T);
          out.innerHTML=M.rich(`$\\ce{${gas}}$ at ${T} K: $Z \\approx ${z50.toFixed(3)}$ at 50 bar and $${z400.toFixed(3)}$ at 400 bar. ${Math.abs(z50-1)<0.002?"At 50 bar the two effects nearly cancel ($Z \\approx 1$).":z50<1?"At moderate pressure attractions win ($Z<1$).":"Even at moderate pressure the size of the molecules wins ($Z>1$)."} ${z400>1?"At very high pressure the molecules are packed so tightly that their own volume wins ($Z>1$).":""}`); }
        draw();
      }}
  },
  gens:[
    {id:"M6C4.g.least-ideal", title:"Which gas is least (or most) ideal?", skill:"Rank deviations by molecular size and attractions", ref:"p. 11",
      gen(R,d){
        const most=R()<0.6; const cond=R.pick(["at 300 K and 10 bar","at STP"]);
        const gases=Object.keys(TIER).filter(g=>cond==="at STP"||ZTAB.find(x=>x[0]===g)[2]!=null);
        let ans=null, others=[];
        for(let t=0;t<200;t++){
          const a=R.pick(gases), ta=TIER[a];
          if(most && ta<2) continue; if(!most && ta>1) continue;
          const o=most? gases.filter(g=>TIER[g]<ta && (d===1?TIER[g]<=ta-2:true)) : gases.filter(g=>TIER[g]>=2 && TIER[g]>ta && (d===1?TIER[g]>=ta+2:true));
          if(o.length>=3){ ans=a; others=o; break; } }
        if(!ans){ ans=most?"NH3":"N2"; others=most?["H2","He","N2","O2"]:["NH3","SF6","CO2","C2H6"]; }
        const pick=R.shuffle(others).slice(0,d===1?3:4);
        const opts=R.shuffle([ans,...pick]); const col=cond==="at STP"?1:2;
        return {prompt:`Which of these gases would you expect to deviate ${most?"<b>most</b>":"<b>least</b>"} from ideal behaviour ${cond}?`,
          answer:{type:"mc",options:opts.map(ce),correct:opts.indexOf(ans),why:opts.map(g=>`${ce(g)}: ${WHY[g]}.`)},
          hint:most?"Look for the largest, most polarizable molecule, or one that is polar or hydrogen bonded. Stronger attractions mean a bigger deviation.":"Look for the smallest molecule with the weakest attractions.",
          steps:[`Real gases deviate because molecules attract each other and take up space (p. 11).`,`Rank the attractions: ${opts.map(g=>`${ce(g)} (${WHY[g]})`).join("; ")}.`,most?`${ce(ans)} has the strongest attractions here, so its $Z$ is furthest below 1.`:`${ce(ans)} has the weakest attractions here, so its $Z$ is closest to 1.`,`Check with the p. 11 table: ${opts.map(g=>{ const r=ZTAB.find(x=>x[0]===g); return `${ce(g)} $Z = ${r[col]}$`; }).join(", ")} (${cond==="at STP"?"STP":"300 K, 10 bar"}).`],
          answerTeX:ce(ans)};
      }},
    {id:"M6C4.g.conditions", title:"Pick the most (or least) ideal conditions", skill:"High T and low P are most ideal", ref:"p. 11",
      gen(R,d){
        const most=R()<0.5; const gas=R.pick(["N2","CH4","O2","Ar"]);  /* all stay gases at every option (critical temperatures below 200 K) */
        const Ts=[R.pick([200,250,273]),R.pick([350,400,500]),R.pick([700,800,1000])];
        const Ps=[R.pick([0.1,0.5,1]),R.pick([10,20,50]),R.pick([200,300,500])];
        const best=[Ts[2],Ps[0]], worst=[Ts[0],Ps[2]];
        const target=most?best:worst;
        const pool=[]; for(const T of Ts) for(const P of Ps){ const k=`${T}|${P}`; if(T===target[0]&&P===target[1]) continue;
          /* keep only distractors that are clearly worse (or, for "least ideal", clearly better) on at least one variable and not better on the other */
          const ok= most ? (T<=target[0] && P>=target[1]) : (T>=target[0] && P<=target[1]); if(ok) pool.push([T,P]); }
        const dis=R.shuffle(pool).slice(0,d===1?2:3);
        const opts=R.shuffle([target,...dis]); const lab=x=>`${x[0]} K and ${x[1]} bar`;
        return {prompt:`Under which conditions would ${ce(gas)} behave ${most?"<b>most</b> like an ideal gas":"<b>least</b> like an ideal gas"}?`,
          answer:{type:"mc",options:opts.map(lab),correct:opts.indexOf(target),why:opts.map(x=>x===target?"Right.":most?"Lower temperature or higher pressure than the best choice.":"Higher temperature or lower pressure than the worst choice.")},
          hint:"Deviations grow as pressure rises and as temperature falls (p. 11).",
          steps:["High pressure squeezes the molecules together: their own size and their attractions both start to matter.","Low temperature means slow molecules, so attractions have more effect.",most?`So the most ideal choice has the highest $T$ and the lowest $P$: ${lab(target)}.`:`So the least ideal choice has the lowest $T$ and the highest $P$: ${lab(target)}.`],
          answerTeX:lab(target)};
      }},
    {id:"M6C4.g.z-from-vm", title:"Is Z above or below 1?", skill:"Compare a measured molar volume with the ideal one", ref:"p. 11",
      gen(R,d){
        const big=R()<0.65; const ZR={CO2:[0.85,0.93],C2H6:[0.84,0.92],N2O:[0.86,0.93],CH4:[0.94,0.97],H2:[1.03,1.15],He:[1.03,1.15]};  /* gases that stay gaseous at these T and P */
        const gas=big?R.pick(["CO2","C2H6","N2O","CH4"]):R.pick(["H2","He"]);
        const T=big?R.pick([300,320,350,400]):R.pick([200,250,273,300]);
        const P=big?R.pick([10.0,15.0,20.0,25.0]):R.pick([100,150,200,300]);
        const unit=d===3?"atm":"bar"; const Rv=unit==="atm"?RATM:RBAR;
        const Videal=Rv*T/P;
        const Zt=R.real(ZR[gas][0],ZR[gas][1],3);
        const Vreal=+M.toSig(Videal*Zt,3); const Z=Vreal/Videal;
        const optsT=["$Z < 1$: attractions between molecules have the bigger effect","$Z > 1$: the volume of the molecules themselves has the bigger effect","$Z = 1$: the gas is ideal here","$Z < 1$: the volume of the molecules themselves has the bigger effect","$Z > 1$: attractions between molecules have the bigger effect"];
        const corr=Z<1?0:1;
        return {prompt:`One mole of ${ce(gas)} at ${T} K and ${P} ${unit} has a measured volume of ${M.toSig(Vreal,3)} L. Find the ideal molar volume and $Z$, then say which effect dominates.`,
          parts:[{label:"Ideal molar volume (L)",answer:{type:"num",value:Videal,unit:"L",sf:3}},{label:"$Z$",answer:{type:"num",value:Z,sf:3}},{label:"What dominates?",answer:{type:"mc",options:optsT,correct:corr,keep:true}}],
          hint:`$V_{\\text{ideal}} = RT/P$ for 1 mol, with $R = ${unit==="atm"?"0.082058\\ \\mathrm{atm\\,L\\,K^{-1}mol^{-1}}":"0.083145\\ \\mathrm{bar\\,L\\,K^{-1}mol^{-1}}"}$. Then $Z = V_{\\text{real}}/V_{\\text{ideal}}$.`,
          steps:[`$V_{\\text{ideal}} = \\dfrac{RT}{P} = \\dfrac{(${unit==="atm"?"0.082058":"0.083145"})(${T})}{${P}} = ${M.toSig(Videal,4)}\\ \\mathrm{L}$`,`$Z = \\dfrac{PV}{nRT} = \\dfrac{V_{\\text{real}}}{V_{\\text{ideal}}} = \\dfrac{${M.toSig(Vreal,3)}}{${M.toSig(Videal,4)}} = ${M.toSig(Z,3)}$`,Z<1?`$Z < 1$: the gas takes less room than an ideal gas, because attractions pull the molecules together. Typical of a larger or polar molecule like ${ce(gas)}.`:`$Z > 1$: the gas takes more room than an ideal gas, because the molecules themselves fill part of the container. Typical of $\\ce{H2}$ and $\\ce{He}$, whose attractions are tiny.`],
          answerTeX:`$V_{\\text{ideal}} = ${M.toSig(Videal,3)}$ L, $Z = ${M.toSig(Z,3)}$: ${Z<1?"attractions dominate":"molecular size dominates"}`,
          verify:{value:Videal}};
      }},
    {id:"M6C4.g.vdw-constants", title:"Read the van der Waals constants", skill:"$a$ is attraction, $b$ is size (no calculation)", ref:"p. 12",
      gen(R,d){
        const T=[["H2",0.24646,0.026665],["O2",1.3820,0.03186],["CO",1.4734,0.039523],["CO2",3.6551,0.048216],["C5H12",19.124,0.14510]];
        const [x,y]=R.shuffle(T).slice(0,2); const askA=R()<0.5;
        const big=askA?(x[1]>y[1]?x:y):(x[2]>y[2]?x:y); const small=big===x?y:x;
        const prop=askA?"stronger attractions between its molecules":"larger molecules";
        const opts=[`${ce(big[0])}, because its ${askA?"$a$":"$b$"} is larger`,`${ce(small[0])}, because its ${askA?"$a$":"$b$"} is smaller`,`${ce(big[0])}, because its ${askA?"$b$":"$a$"} is larger`,`${ce(small[0])}, because its ${askA?"$b$":"$a$"} is larger`,"You cannot tell without solving the van der Waals equation"];
        const uniq=[...new Set(opts)];
        return {prompt:`The van der Waals constants (p. 12) are ${ce(x[0])}: $a = ${x[1]}$ L² bar mol⁻², $b = ${x[2]}$ L mol⁻¹; ${ce(y[0])}: $a = ${y[1]}$ L² bar mol⁻², $b = ${y[2]}$ L mol⁻¹. Which gas has ${prop}?`,
          answer:{type:"mc",options:uniq,correct:0},
          hint:"$a$ corrects the pressure for attractions. $b$ corrects the volume for the size of the molecules.",
          steps:[`$a$ measures the strength of the intermolecular attractions; $b$ measures the size of the molecules (p. 12).`,askA?`Compare $a$: ${ce(big[0])} has $a = ${big[1]}$, larger than ${small[1]}.`:`Compare $b$: ${ce(big[0])} has $b = ${big[2]}$, larger than ${small[2]}.`,`So ${ce(big[0])} has ${prop}. No calculation is needed.`],
          answerTeX:ce(big[0])};
      }}
  ],
  exam:[
    {id:"M6C4.q1", ref:"p. 11", q:"A sample of $\\ce{CO2}$ is held at each of the conditions below. At which one is its compressibility factor closest to 1?", opts:[["1000 K and 0.5 bar",true,"Highest temperature and lowest pressure: fast molecules far apart, so attractions and molecular size barely matter."],["250 K and 0.5 bar",false,"Same low pressure, but the low temperature lets attractions matter more."],["1000 K and 300 bar",false,"At 300 bar the molecules are crowded together, so they deviate a lot."],["250 K and 300 bar",false,"This is the least ideal choice: cold and crowded."],["$Z$ is the same at all of these conditions",false,"$Z$ depends on $T$ and $P$; it only equals 1 for an ideal gas."]]},
    {id:"M6C4.q2", ref:"p. 11", multi:true, q:"Which features of real gas molecules does the ideal gas model leave out? Select all that apply.", opts:[["The volume taken up by the molecules themselves",true,"The ideal model treats molecules as points (p. 11)."],["Attractive forces between molecules",true,"The ideal model has no intermolecular forces (p. 11)."],["The motion of the molecules",false,"Kinetic molecular theory is built on molecular motion."],["Collisions of molecules with the container walls",false,"Those collisions are what pressure is in the ideal model."],["The mass of the molecules",false,"Mass is part of the ideal model: it sets the speeds at a given temperature."]]},
    {id:"M6C4.q3", ref:"p. 11", q:"At 300 K and 10 bar, $Z$ is 0.887 for $\\ce{NH3}$ but 0.998 for $\\ce{N2}$ (p. 11). Which statement best explains the difference?", opts:[["$\\ce{NH3}$ molecules are polar and hydrogen bond, so they attract each other much more strongly than $\\ce{N2}$ molecules do.",true,"Stronger attractions pull the molecules together, so the gas takes less room than ideal and $Z$ drops further below 1."],["$\\ce{NH3}$ molecules are much heavier than $\\ce{N2}$ molecules.",false,"$\\ce{NH3}$ (17 g/mol) is lighter than $\\ce{N2}$ (28 g/mol)."],["$\\ce{NH3}$ molecules take up more space, which makes $Z$ smaller.",false,"The volume of the molecules pushes $Z$ above 1, not below."],["$\\ce{N2}$ molecules move more slowly at 300 K.",false,"Both gases have the same average kinetic energy at 300 K, and lighter $\\ce{NH3}$ is the faster one."],["$\\ce{N2}$ has stronger dispersion forces than $\\ce{NH3}$.",false,"Then $\\ce{N2}$ would deviate more, which is the opposite of the data."]]},
    {id:"M6C4.q4", ref:"p. 11", q:"At very high pressure, the measured molar volume of helium is slightly <b>larger</b> than the ideal gas law predicts. Why?", opts:[["The He atoms themselves occupy part of the volume, and their attractions are too weak to offset this.",true,"Size pushes $Z$ above 1. He has almost no attractions (smallest polarizability of any atom), so size wins."],["Helium atoms repel each other strongly at all distances.",false,"There is no long-range repulsion in the course model; the effect is the space the atoms fill."],["Attractions between He atoms push them apart.",false,"Attractions pull molecules together and make $Z$ smaller, not larger."],["Helium has the strongest intermolecular forces of any gas.",false,"It has the weakest."],["Helium atoms move faster at high pressure.",false,"At fixed temperature the average kinetic energy does not change with pressure."]]},
    {id:"M6C4.q5", ref:"p. 11", q:"A real gas pushes on the walls of its container with <b>less</b> pressure than an ideal gas would at the same $n$, $V$ and $T$. What causes this?", opts:[["Attractions to the surrounding molecules pull each molecule back as it nears the wall, so it hits the wall less hard.",true,"This is the p. 11 explanation: the inward pull lowers the pressure."],["The molecules have less kinetic energy than ideal gas molecules.",false,"At the same $T$ the average kinetic energy is the same."],["The molecules take up part of the volume.",false,"That makes the free volume smaller and tends to raise the pressure."],["Real molecules collide with each other less often.",false,"Collisions between molecules are not what lowers the pressure."],["The container walls absorb some of the molecules.",false,"Nothing in the model removes molecules."]]},
    {id:"M6C4.q6", ref:"p. 12", q:"In the van der Waals equation, $\\left(P+\\dfrac{an^2}{V^2}\\right)(V-nb)=nRT$, which statement is correct?", opts:[["$a$ reflects the strength of the attractions between molecules, and $b$ reflects the size of the molecules.",true,"This is how p. 12 defines them."],["$a$ reflects the size of the molecules, and $b$ the strength of the attractions.",false,"Swapped. The $nb$ term is subtracted from the volume, so it is about size."],["$a$ and $b$ are the same for every gas.",false,"They are molecule-dependent constants (p. 12)."],["$a$ and $b$ both get smaller as molecules get larger.",false,"Both tend to increase with the size of the molecule (p. 12 table)."],["$b$ is zero for a gas of large molecules.",false,"$b$ is zero only for an ideal gas; it is largest for large molecules such as pentane."]]},
    {id:"M6C4.q7", ref:"p. 12", q:"Which noble gas would you expect to have the largest van der Waals constant $a$?", opts:[["Xe",true,"Largest, most polarizable atom: strongest dispersion attractions, so the largest $a$."],["He",false,"Smallest and least polarizable: the smallest $a$."],["Ne",false,"Small with only 10 electrons."],["Ar",false,"Larger than Ne but smaller than Kr and Xe."],["Kr",false,"Kr is big, but Xe is bigger and more polarizable."]]},
    {id:"M6C4.q8", ref:"p. 11", q:"One mole of a gas at 300 K and 10.0 bar has a volume of 2.20 L. The ideal gas law predicts 2.49 L. Which conclusion is correct?", opts:[["$Z < 1$, so attractions between the molecules dominate under these conditions.",true,"$Z = 2.20/2.494 = 0.882$. Less room than ideal means attractions are pulling the molecules together."],["$Z > 1$, so the size of the molecules dominates.",false,"$2.20 < 2.49$, so $Z < 1$."],["$Z < 1$, so the size of the molecules dominates.",false,"Molecular size makes the volume larger than ideal, not smaller."],["The gas is behaving ideally.",false,"A 12% difference is a large deviation."],["The gas must be helium or hydrogen.",false,"$\\ce{H2}$ and He have $Z > 1$ (p. 11)."]]}
  ],
  steps:[
    {type:"read", title:"The ideal gas law is an approximation", ref:"p. 11", body:"<p>$PV = nRT$ works for every gas when the pressure is low enough. Squeeze the gas or cool it, and the measured values drift away from the prediction.</p><p>Think of people in a big empty hall: they wander freely and their own size does not matter. Pack the same people into a small room and two things change. Bodies take up real space, and people start to cluster around friends. Gas molecules do the same.</p><div class=\"box def\"><b class=\"t\">Compressibility factor (p. 11)</b>$$Z = \\frac{PV}{nRT}$$ $Z = 1$ for an ideal gas. The further $Z$ is from 1, the less ideal the gas.</div><p>For one mole at a given $T$ and $P$, $Z$ is just the real molar volume divided by the ideal one. The ideal molar volume at STP (0 °C, 1 bar) is <b>22.711 L/mol</b>, the row marked \"memorize\" on p. 11.</p>"},
    {type:"explore", title:"Read the p. 11 table as a picture", fig:"ztable", ref:"p. 11", body:"<p>Switch between the two columns.</p><ul><li>At STP every gas is within a few tenths of a percent of ideal, except the bigger ones, and even they stay within 2.5%.</li><li>At 10 bar the deviations are several times larger.</li><li>Going down the table, molecules get bigger and more complex, and $Z$ drops further below 1. Propane and $\\ce{SO2}$ even turn into liquids.</li><li>Only $\\ce{H2}$ and $\\ce{He}$ have $Z$ above 1.</li></ul>"},
    {type:"mcq", title:"Which gas is furthest from ideal?", q:"Using the trend in the p. 11 table, which gas would you expect to have the smallest $Z$ at 300 K and 10 bar?", opts:[["$\\ce{SF6}$",true,"A very large molecule with 70 electrons: strong attractions. The table gives $Z = 0.880$."],["$\\ce{N2}$",false,"Small, nonpolar: $Z = 0.998$, almost ideal."],["$\\ce{CH4}$",false,"$Z = 0.983$: closer to 1 than $\\ce{SF6}$."],["$\\ce{He}$",false,"He has $Z > 1$ ($1.005$)."]], after:"Bigger, more polarizable or polar molecules attract each other more, so they deviate more."},
    {type:"read", title:"Two things the ideal model ignores", ref:"p. 11", body:"<p>The ideal gas model leaves out (1) the <b>size of the molecules</b> and (2) <b>intermolecular forces</b>. Each one pushes $Z$ a different way.</p><ul><li><b>Attractions lower $Z$.</b> A molecule heading for the wall is tugged back by its neighbours, so it hits the wall less hard. The pressure is lower than ideal, or at fixed pressure the gas squeezes into less volume. $Z < 1$.</li><li><b>Molecular size raises $Z$.</b> The molecules fill part of the container, so the gas cannot be squeezed as far as the ideal law says. Its volume can never be less than that of the same amount of liquid. $Z > 1$.</li></ul><p>For most gases at moderate pressure, attractions win ($Z < 1$). For $\\ce{H2}$ and $\\ce{He}$, attractions are so weak that size wins ($Z > 1$) even at 10 bar.</p>"},
    {type:"explore", title:"Watch Z change with pressure", fig:"zcurve", ref:"pp. 11-12", body:"<p>Pick $\\ce{CO2}$ at 300 K. As pressure rises, $Z$ first dips below 1 (attractions win), then climbs above 1 at very high pressure (the molecules are packed so tight that their own volume wins).</p><p>Now pick $\\ce{H2}$: its curve rises from the start. Then raise the temperature for $\\ce{CO2}$ and watch the dip shrink. Hot molecules move too fast for attractions to hold them.</p>"},
    {type:"example", title:"Is ethane more or less compressible than ideal?", ref:"p. 11", ex:{q:"One mole of ethane, $\\ce{C2H6}$, at 320 K and 15.0 bar has a measured volume of 1.58 L. Find $Z$ and say which effect dominates.", steps:[{t:"Ideal molar volume: $V = \\dfrac{RT}{P} = \\dfrac{(0.083145)(320)}{15.0} = 1.774\\ \\mathrm{L}$.",why:"Use $R$ in bar L K⁻¹ mol⁻¹ because $P$ is in bar."},{t:"$Z = \\dfrac{V_{\\text{real}}}{V_{\\text{ideal}}} = \\dfrac{1.58}{1.774} = 0.891$.",why:"Same as $PV/(nRT)$ with $n = 1$."},{t:"$Z < 1$: the gas takes up less room than an ideal gas would.",why:"Something is pulling the molecules together."},{t:"Attractions between the ethane molecules dominate.",why:"Ethane is larger and more polarizable than the gases near the top of the p. 11 table."}], ans:"$Z = 0.891$; attractions dominate."}},
    {type:"try", title:"Find Z and decide what dominates", gen:"M6C4.g.z-from-vm"},
    {type:"read", title:"The van der Waals equation adds two corrections", ref:"pp. 12-13", body:"<p>Van der Waals built both ideas into one equation of state (on your data sheet): $$\\left(P+\\frac{an^2}{V^2}\\right)(V-nb)=nRT$$</p><ul><li>$a$ corrects the <b>pressure</b>: it measures the strength of the attractions.</li><li>$b$ corrects the <b>volume</b>: it measures the size of the molecules.</li></ul><p>Both depend on molecular structure and both grow with molecular size. On p. 12, $\\ce{H2}$ has the smallest values ($a = 0.24646$, $b = 0.026665$) and pentane, $\\ce{C5H12}$, the largest ($a = 19.124$, $b = 0.14510$).</p><p><b>Final exam:</b> this section is theory only. You will not calculate a pressure with the van der Waals equation (Example 6-9) or the virial equation (Example 6-10). You do need to know what $a$ and $b$ mean. The virial equation on p. 13 is FYI. Not tested on the final.</p>"},
    {type:"mcq", title:"Which constant is which?", q:"Gas X has a larger van der Waals $b$ than gas Y. What does that tell you?", opts:[["X has larger molecules than Y.",true,"$b$ measures molecular size."],["X has stronger attractions than Y.",false,"That is $a$."],["X behaves more ideally than Y.",false,"A larger $b$ means a larger size correction, so less ideal."],["X has a higher temperature.",false,"$a$ and $b$ are properties of the molecule, not of the conditions."]]},
    {type:"try", title:"Read a and b", gen:"M6C4.g.vdw-constants"},
    {type:"read", title:"When does a gas behave ideally?", ref:"p. 11", body:"<p>Both corrections matter only when molecules are close together or slow:</p><ul><li><b>High pressure</b> crowds the molecules. Their size is a larger share of the volume and they spend more time near each other.</li><li><b>Low temperature</b> slows them down, so attractions have time to act. Cool a gas far enough and it condenses.</li></ul><div class=\"box def\"><b class=\"t\">Rule</b>Most ideal: <b>high temperature and low pressure</b>. Least ideal: low temperature and high pressure.</div>"},
    {type:"try", title:"Pick the conditions", gen:"M6C4.g.conditions"},
    {type:"firstline", title:"Find the first mistake", q:"A student explains why $\\ce{H2}$ has $Z = 1.006$ at 300 K and 10 bar:", lines:["$Z = PV/(nRT)$, and $Z > 1$ means the gas occupies more volume than an ideal gas would.","The ideal model treats the molecules as points with no volume.","Real $\\ce{H2}$ molecules take up some of the space, which makes the volume larger than ideal.","Strong attractions between $\\ce{H2}$ molecules also make the volume larger than ideal."], wrong:3, why:"Attractions pull molecules together and make $Z$ smaller. $\\ce{H2}$ has very weak attractions, which is why the size effect wins."},
    {type:"try", title:"Which gas is least ideal?", gen:"M6C4.g.least-ideal"},
    {type:"formulas", title:"Rules to know"}
  ]
});
})();
