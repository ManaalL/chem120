/* Chapter 6.1 (Wed Nov 25): Kinetic molecular theory and the ideal gas law. Course notes Module 6, pp. 1-4 (section 6.1).
   The six KMT assumptions, PV = nRT, the data-sheet values of R, pressure, volume and temperature units, what the law predicts,
   when it fails, and the two-state problems of Examples 6-1 and 6-2. p. 3 is a Digging Deeper box (not tested on the final).
   R and the pressure conversions are the data-sheet values: R = 8.3145 kPa L K^-1 mol^-1 = 0.082058 atm L K^-1 mol^-1, 1 atm = 101.325 kPa = 760 Torr = 760 mmHg = 1.01325 bar. */
(function(){
const M=C120;
const RK=8.3145, RA=0.082058;
const TO_KPA={kPa:1, atm:101.325, mmHg:101.325/760, Torr:101.325/760, bar:100};
const TO_ATM={kPa:1/101.325, atm:1, mmHg:1/760, Torr:1/760, bar:1/1.01325};
const RK_T="8.3145\\ \\mathrm{kPa\\,L\\,K^{-1}\\,mol^{-1}}", RA_T="0.082058\\ \\mathrm{atm\\,L\\,K^{-1}\\,mol^{-1}}";
const q=(v,sf,u)=>M.qty(v,sf,u), s3=v=>M.toSig(v,3);
const degC=t=>`${t}\\,{}^{\\circ}\\mathrm{C}`;
const txtC=t=>`${t<0?"−"+(-t):t} °C`;
/* "745 mmHg x (1 atm / 760 mmHg) = 0.9803 atm": the conversion line shown in solutions */
function pConv(x,u,route){
  if(route==="kPa"){ if(u==="kPa") return `$P = ${q(x,3,"kPa")}$`; const f=u==="atm"?"\\frac{101.325\\ \\mathrm{kPa}}{1\\ \\mathrm{atm}}":u==="bar"?"\\frac{100\\ \\mathrm{kPa}}{1\\ \\mathrm{bar}}":`\\frac{101.325\\ \\mathrm{kPa}}{760\\ \\mathrm{${u}}}`; return `$P = ${q(x,3,u)}\\times${f} = ${q(x*TO_KPA[u],4,"kPa")}$`; }
  if(u==="atm") return `$P = ${q(x,3,"atm")}$`; const f=u==="kPa"?"\\frac{1\\ \\mathrm{atm}}{101.325\\ \\mathrm{kPa}}":u==="bar"?"\\frac{1\\ \\mathrm{atm}}{1.01325\\ \\mathrm{bar}}":`\\frac{1\\ \\mathrm{atm}}{760\\ \\mathrm{${u}}}`; return `$P = ${q(x,3,u)}\\times${f} = ${q(x*TO_ATM[u],4,"atm")}$`;
}
const vText=(v,u)=>u==="mL"?`${s3(v)} mL`:`${s3(v)} L`;
const vConv=(v,u)=>u==="mL"?`$V = ${q(v,3,"mL")} = ${q(v/1000,3,"L")}$`:`$V = ${q(v,3,"L")}$`;
const tConv=(t,isC)=>isC?`$T = ${t} + 273.15 = ${M.num(t+273.15,2)}\\ \\mathrm{K}$`:`$T = ${t}\\ \\mathrm{K}$`;
const ROUTE_R=r=>r==="kPa"?`$R = ${RK_T}$ (pressure in kPa)`:`$R = ${RA_T}$ (pressure in atm)`;

/* retry a generator (same seeded stream) until every 3-sf answer is unambiguous: below 999.5 and not rounding up to a power of ten */
const edgy=v=>{ const a=Math.abs(v); if(!(a>0)) return false; if(a>=999.5) return true; const e=Math.floor(Math.log10(a)); return Math.round(a/Math.pow(10,e-2))>=1000; };
const guard=f=>function(R,d){ let p; for(let i=0;i<60;i++){ p=f(R,d); const parts=p.parts||[{answer:p.answer}]; if(!parts.some(x=>x.answer.type==="num"&&x.answer.sf&&edgy(x.answer.value))) return p; } return p; };

M.chapter({
  id:"M6C1", module:"m6", n:1, num:"6.1", date:"2026-11-25", added:"2026-12-08", quiz:"PC8",
  title:"Kinetic molecular theory and the ideal gas law", pages:"1-4", sections:["6.1"],
  summary:"An ideal gas is tiny particles in fast random motion with nothing pulling them together. That model gives $PV = nRT$, which works well except at very high pressure or very low temperature.",
  flags:[
    {ref:"p. 1", text:"The notes write the average translational kinetic energy \"of the molecules\" as $KE_{avg} = \\frac32 RT$. That expression has units of J mol<sup>−1</sup>, so it is the average kinetic energy of one mole of molecules. For a single molecule divide by $N_A$. The idea the exam tests is unchanged: average kinetic energy is proportional to the kelvin temperature."}
  ],
  formulas:[
    {id:"M6C1.f.ideal", name:"Ideal gas law", tex:"PV = nRT", note:"The only gas law you need to memorise (p. 2). $T$ must be in kelvin.", ref:"p. 2",
      blank:{tex:"PV = \\boxed{\\,?\\,}", accept:["nRT","nrt","n R T","RTn"]}},
    {id:"M6C1.f.r-kpa", name:"Gas constant for kPa", tex:"R = 8.3145\\ \\mathrm{kPa\\,L\\,K^{-1}\\,mol^{-1}} = 8.3145\\ \\mathrm{J\\,K^{-1}\\,mol^{-1}}", kind:"constant", note:"Use it with $P$ in kPa and $V$ in L. On the data sheet.", ref:"p. 2"},
    {id:"M6C1.f.r-atm", name:"Gas constant for atm", tex:"R = 0.082058\\ \\mathrm{atm\\,L\\,K^{-1}\\,mol^{-1}}", kind:"constant", note:"Use it with $P$ in atm and $V$ in L. The data sheet also gives $0.083145\\ \\mathrm{bar\\,L\\,K^{-1}\\,mol^{-1}}$.", ref:"p. 2"},
    {id:"M6C1.f.atm", name:"Pressure conversions", tex:"1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa} = 1.01325\\ \\mathrm{bar} = 760\\ \\mathrm{Torr} = 760\\ \\mathrm{mmHg}", kind:"constant", note:"Also $1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$ and $1\\ \\mathrm{kPa} = 10^3\\ \\mathrm{Pa}$. The mmHg line is on the data sheet; the notes give $1\\ \\mathrm{Torr} = 1\\ \\mathrm{mmHg}$ on p. 3.", ref:"p. 2",
      blank:{tex:"1\\ \\mathrm{atm} = \\boxed{\\,?\\,}\\ \\mathrm{kPa}", accept:["101.325","101.3"]}},
    {id:"M6C1.f.kelvin", name:"Kelvin temperature", tex:"T\\,(\\mathrm{K}) = t\\,({}^{\\circ}\\mathrm{C}) + 273.15", note:"Add 273.15, not 273. $T$ is always above 0 K.", ref:"p. 2",
      blank:{tex:"T = t + \\boxed{\\,?\\,}", accept:["273.15"]}},
    {id:"M6C1.f.volume", name:"Volume units", tex:"1\\ \\mathrm{m^3} = 1000\\ \\mathrm{L},\\quad 1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}", kind:"constant", note:"The mL line is not printed in Module 6, but you use it in every problem with mL.", ref:"p. 2"},
    {id:"M6C1.f.ke", name:"Average kinetic energy and temperature", tex:"KE_{avg} = \\tfrac{3}{2}RT", note:"Average translational kinetic energy is proportional to the kelvin temperature. Per mole of molecules (see the flag).", ref:"p. 1",
      blank:{tex:"KE_{avg} = \\tfrac{3}{2}\\boxed{\\,?\\,}", accept:["RT","R T"]}},
    {id:"M6C1.f.two-states", name:"Same gas, two sets of conditions", tex:"\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}\\quad(n\\ \\text{constant})", note:"Both sides equal $nR$. Written by hand in the notes beside Example 6-2. If $n$ changes too, use $\\frac{P_1V_1}{n_1T_1} = \\frac{P_2V_2}{n_2T_2}$.", ref:"p. 4",
      blank:{tex:"\\frac{P_1V_1}{T_1} = \\boxed{\\,?\\,}", accept:["P2V2/T2","(P2V2)/T2","P2 V2/T2","P_2V_2/T_2"]}},
    {id:"M6C1.f.predict", name:"What the ideal gas law predicts", tex:"T\\uparrow\\Rightarrow V\\uparrow\\ (P,n);\\quad V\\uparrow\\Rightarrow P\\downarrow\\ (T,n);\\quad n\\uparrow\\Rightarrow P\\uparrow\\ (T,V)", kind:"rule", note:"The letters in brackets are held constant.", ref:"p. 2"},
    {id:"M6C1.f.ideal-when", name:"When a gas is close to ideal", tex:"\\text{ideal at high } T \\text{ and low } P;\\ \\text{deviations largest at high } P \\text{ or low } T", kind:"rule", note:"At high pressure or low temperature the molecules spend time close together, so intermolecular forces are no longer negligible.", ref:"p. 2",
      blank:{tex:"\\text{Deviations are largest at high } P \\text{ or } \\boxed{\\,?\\,}\\ T", accept:["low","low temperature"]}}
  ],
  glossary:[
    {id:"M6C1.t.kmt", term:"Kinetic molecular theory", def:"A model of a gas as tiny particles in constant random motion that only interact when they collide. It explains the ideal gas law.", ref:"p. 1"},
    {id:"M6C1.t.ideal", term:"Ideal gas", def:"A gas that obeys $PV = nRT$ exactly: particles with no volume of their own and no forces between them. Real gases come close at high temperature and low pressure.", ref:"pp. 1-2"},
    {id:"M6C1.t.pressure", term:"Pressure", def:"Force per unit area. In a gas it comes from molecules hitting the walls of the container. SI unit: $1\\ \\mathrm{Pa} = 1\\ \\mathrm{N\\,m^{-2}}$.", ref:"pp. 1-2"},
    {id:"M6C1.t.elastic", term:"Elastic collision", def:"A collision in which total kinetic energy is conserved. KMT assumes every collision in a gas is elastic.", ref:"p. 1"},
    {id:"M6C1.t.r", term:"Universal gas constant, R", def:"The constant in $PV = nRT$. Its number depends on the pressure unit: 8.3145 with kPa, 0.082058 with atm.", ref:"p. 2"},
    {id:"M6C1.t.kelvin", term:"Kelvin temperature", def:"Temperature measured from absolute zero. It measures the average translational kinetic energy of the molecules. $T = t + 273.15$.", ref:"p. 2"},
    {id:"M6C1.t.torr", term:"Torr (mmHg)", def:"A pressure unit: $760\\ \\mathrm{Torr} = 1\\ \\mathrm{atm}$. One Torr equals one millimetre of mercury.", ref:"pp. 2-3"}
  ],
  figures:{
    box:{title:"A box of gas particles", cap:"Each dot is a molecule moving in a straight line until it hits another dot or a wall. Faster dots mean a higher temperature. The pressure in the readout comes from $P = nRT/V$ with $R = 8.3145\\ \\mathrm{kPa\\,L\\,K^{-1}\\,mol^{-1}}$. The dot count stands in for $n$; a real sample has about $10^{23}$ molecules.", ref:"pp. 1-2",
      build(host,{PLOT,M}){
        let T=300, V=12, n=1.0;
        const ctl=PLOT.controls(host);
        PLOT.slider(ctl,{label:"Temperature, T (K)",min:100,max:700,step:10,value:T,oninput:v=>{ T=v; upd(); }});
        PLOT.slider(ctl,{label:"Volume, V (L)",min:4,max:20,step:1,value:V,oninput:v=>{ V=v; upd(); }});
        PLOT.slider(ctl,{label:"Amount, n (mol)",min:0.2,max:2,step:0.1,value:n,fmt:v=>v.toFixed(1),oninput:v=>{ n=v; upd(); }});
        const W=520,H=220, NS="http://www.w3.org/2000/svg";
        const svg=document.createElementNS(NS,"svg"); svg.setAttribute("viewBox",`0 0 ${W} ${H}`); svg.setAttribute("class","fig"); svg.setAttribute("role","img"); svg.setAttribute("aria-label","Gas particles moving in a box"); host.append(svg);
        const wall=document.createElementNS(NS,"rect"); wall.setAttribute("y","10"); wall.setAttribute("height","170"); wall.setAttribute("x","10"); wall.setAttribute("rx","4"); wall.setAttribute("style","fill:var(--fig-fill);stroke:var(--fig-stroke);stroke-width:2"); svg.append(wall);
        const piston=document.createElementNS(NS,"rect"); piston.setAttribute("y","6"); piston.setAttribute("height","178"); piston.setAttribute("width","8"); piston.setAttribute("style","fill:var(--fig-stroke)"); svg.append(piston);
        const hits=document.createElementNS(NS,"text"); hits.setAttribute("x","10"); hits.setAttribute("y","205"); svg.append(hits);
        const out=PLOT.readout(host);
        const P=[]; for(let i=0;i<40;i++){ const c=document.createElementNS(NS,"circle"); c.setAttribute("r","4"); c.setAttribute("style","fill:var(--c)"); svg.append(c); const a=Math.random()*2*Math.PI; P.push({x:30+Math.random()*100,y:30+Math.random()*130,a,s:0.7+Math.random()*0.6,el:c}); }
        let wallHits=0, t0=performance.now(), rate=0, seen=false;
        const right=()=>10+V/20*490;
        function upd(){ const w=right()-10; wall.setAttribute("width",w); piston.setAttribute("x",right()); const k=Math.round(n*20); P.forEach((p,i)=>{ p.on=i<k; p.el.style.display=p.on?"":"none"; if(p.x>right()-6) p.x=right()-8; });
          const Pk=n*RK*T/V; out.innerHTML=M.rich(`$P = \\dfrac{nRT}{V} = \\dfrac{(${n.toFixed(1)})(8.3145)(${T})}{${V}} = ${M.toSig(Pk,3)}\\ \\mathrm{kPa}$ (${M.toSig(Pk/101.325,3)} atm). Average kinetic energy $\\tfrac32RT = ${M.toSig(1.5*RK*T/1000,3)}\\ \\mathrm{kJ\\,mol^{-1}}$.`); }
        function step(now){
          if(svg.isConnected) seen=true; else if(seen) return;
          const sp=Math.sqrt(T/300)*1.6, r=right();
          if(!M.reduceMotion()) P.forEach(p=>{ if(!p.on) return; p.x+=Math.cos(p.a)*p.s*sp; p.y+=Math.sin(p.a)*p.s*sp;
            if(p.x<16){ p.x=16; p.a=Math.PI-p.a; wallHits++; } if(p.x>r-6){ p.x=r-6; p.a=Math.PI-p.a; wallHits++; }
            if(p.y<16){ p.y=16; p.a=-p.a; wallHits++; } if(p.y>174){ p.y=174; p.a=-p.a; wallHits++; } });
          P.forEach(p=>{ if(p.on){ p.el.setAttribute("cx",p.x.toFixed(1)); p.el.setAttribute("cy",p.y.toFixed(1)); } });
          if(now-t0>1000){ rate=wallHits/((now-t0)/1000); wallHits=0; t0=now; hits.textContent=M.reduceMotion()?"Motion is paused (reduced motion is on).":`wall hits per second (per unit of wall): ${(rate/(2*(r-10)+340)*100).toFixed(1)}`; }
          requestAnimationFrame(step);
        }
        upd(); requestAnimationFrame(step);
      }},
    isotherm:{title:"Pressure against volume at constant temperature", cap:"For a fixed amount of gas at a fixed temperature, $P = nRT/V$: halve the volume and the pressure doubles. Raising $T$ moves the whole curve up. Drag the sliders and read a point off the curve.", ref:"p. 2",
      build(host,{PLOT,M}){
        let T=300, n=1.0, Vp=10;
        const ctl=PLOT.controls(host);
        const g=PLOT.graph(host,{x:[0,25],y:[0,1000],xlabel:"V (L)",ylabel:"P (kPa)",label:"Pressure against volume"});
        PLOT.slider(ctl,{label:"Temperature, T (K)",min:150,max:600,step:10,value:T,oninput:v=>{ T=v; draw(); }});
        PLOT.slider(ctl,{label:"Amount, n (mol)",min:0.2,max:2,step:0.1,value:n,fmt:v=>v.toFixed(1),oninput:v=>{ n=v; draw(); }});
        PLOT.slider(ctl,{label:"Point at V (L)",min:2,max:24,step:0.5,value:Vp,oninput:v=>{ Vp=v; draw(); }});
        const ref=g.fn(V=>1.0*RK*300/V,{cls:"lt dash"});
        let cur=g.fn(V=>n*RK*T/V,{cls:"cv c"}); const dot=g.dot(Vp,n*RK*T/Vp,{filled:true}); const out=PLOT.readout(host);
        function draw(){ cur.remove(); cur=g.fn(V=>n*RK*T/V,{cls:"cv c"}); const Pp=n*RK*T/Vp; dot.set(Vp,Math.min(Pp,1000));
          out.innerHTML=M.rich(`At $V = ${Vp}\\ \\mathrm{L}$: $P = ${M.toSig(Pp,3)}\\ \\mathrm{kPa}$. At $V = ${Vp/2}\\ \\mathrm{L}$: $P = ${M.toSig(2*Pp,3)}\\ \\mathrm{kPa}$ (double). Dashed curve: 1.0 mol at 300 K, for comparison.`); }
        draw();
      }}
  },
  gens:[
    {id:"M6C1.g.units", title:"Convert gas units", skill:"Pressure, volume and temperature units", ref:"p. 2",
      gen:guard(function(R,d){
        const kind=R.pick(d===1?["P","P","T"]:d===2?["P","P","V","T"]:["P","P","V"]);
        if(kind==="T"){ const t=d===1?R.int(-40,150):R.int(-80,400)+R.pick([0,0.5]); const T=t+273.15;
          return {prompt:`Convert ${txtC(t)} to kelvin.`, answer:{type:"num",value:T,unit:"K",abs:0.1},
            hint:"Add 273.15. Do not round it to 273 (p. 2).", steps:[`$T = t + 273.15 = ${t} + 273.15 = ${M.num(T,2)}\\ \\mathrm{K}$`], answerTeX:`$${M.num(T,2)}\\ \\mathrm{K}$`, verify:{value:t-(-273.15)}}; }
        if(kind==="V"){ const toL=R.int(0,1)===0; const v=toL?R.sig(d===3?5:25,d===3?95:950,3):R.sig(0.0200,0.950,3);
          if(d===3){ const m3=R.sig(1.20,9.80,3)*1e-3; return {prompt:`A gas cylinder has a volume of $${M.numTeX(m3,3,{sci:true})}\\ \\mathrm{m^3}$. What is its volume in litres?`, answer:{type:"num",value:m3*1000,unit:"L",sf:3},
            hint:"$1\\ \\mathrm{m^3} = 1000\\ \\mathrm{L}$ (p. 2).", steps:[`$V = ${M.numTeX(m3,3,{sci:true})}\\ \\mathrm{m^3}\\times\\frac{1000\\ \\mathrm{L}}{1\\ \\mathrm{m^3}} = ${q(m3*1000,3,"L")}$`], answerTeX:`$${q(m3*1000,3,"L")}$`, verify:{value:m3/1e-3}}; }
          return toL?{prompt:`A flask holds ${s3(v)} mL of gas. What is the volume in litres?`, answer:{type:"num",value:v/1000,unit:"L",sf:3}, hint:"$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$.", steps:[`$${q(v,3,"mL")}\\times\\frac{1\\ \\mathrm{L}}{1000\\ \\mathrm{mL}} = ${q(v/1000,3,"L")}$`], answerTeX:`$${q(v/1000,3,"L")}$`, verify:{value:v*1e-3}}
            :{prompt:`A syringe holds ${s3(v)} L of gas. What is the volume in millilitres?`, answer:{type:"num",value:v*1000,unit:"mL",sf:3}, hint:"$1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$.", steps:[`$${q(v,3,"L")}\\times\\frac{1000\\ \\mathrm{mL}}{1\\ \\mathrm{L}} = ${q(v*1000,3,"mL")}$`], answerTeX:`$${q(v*1000,3,"mL")}$`, verify:{value:v/1e-3}};
        }
        const pairs=d===1?[["atm","kPa"],["kPa","atm"]]:d===2?[["mmHg","atm"],["Torr","atm"],["mmHg","kPa"],["Torr","kPa"],["kPa","atm"]]:[["bar","atm"],["bar","kPa"],["mmHg","kPa"],["atm","kPa"],["kPa","atm"]];
        const [from,to]=R.pick(pairs);
        const x=from==="atm"?R.sig(0.150,9.50,3):from==="kPa"?R.sig(15.0,950,3):from==="bar"?R.sig(0.200,9.50,3):+s3(R.int(150,1500));
        const kPa=x*TO_KPA[from], ans=to==="kPa"?kPa:kPa/101.325;
        const f=to==="kPa"?(from==="atm"?"\\frac{101.325\\ \\mathrm{kPa}}{1\\ \\mathrm{atm}}":from==="bar"?"\\frac{100\\ \\mathrm{kPa}}{1\\ \\mathrm{bar}}":`\\frac{101.325\\ \\mathrm{kPa}}{760\\ \\mathrm{${from}}}`)
          :(from==="kPa"?"\\frac{1\\ \\mathrm{atm}}{101.325\\ \\mathrm{kPa}}":from==="bar"?"\\frac{1\\ \\mathrm{atm}}{1.01325\\ \\mathrm{bar}}":`\\frac{1\\ \\mathrm{atm}}{760\\ \\mathrm{${from}}}`);
        return {prompt:`Convert ${s3(x)} ${from} to ${to}.`, answer:{type:"num",value:ans,unit:to,sf:3},
          hint:"Data sheet: $1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa} = 1.01325\\ \\mathrm{bar} = 760\\ \\mathrm{Torr} = 760\\ \\mathrm{mmHg}$, and $1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$.",
          steps:[`$${q(x,3,from)}\\times${f} = ${q(ans,3,to)}$`,`Check the size: ${to==="kPa"?"a kPa is a small unit next to an atm or a bar, but a big one next to a Torr":"an atm is bigger than a kPa, a Torr or a bar, so the number in atm is smaller"}.`],
          answerTeX:`$${q(ans,3,to)}$`, verify:{value:to==="kPa"?x*TO_ATM[from]*101.325:x*TO_ATM[from]}};
      })},
    {id:"M6C1.g.ideal-solve", title:"Solve PV = nRT for any variable", skill:"Ideal gas law with unit conversions", ref:"pp. 2, 4",
      gen:guard(function(R,d){
        let n,T,V,Pk; do{ n=R.sig(d===1?0.200:0.0400,d===1?2.50:3.00,3); T=R.int(250,560); V=R.sig(0.400,45.0,3); Pk=n*RK*T/V; }while(Pk<25||Pk>900);
        const target=R.pick(["P","V","n","T"]);
        const pu=d===1?"kPa":d===2?R.pick(["kPa","atm"]):R.pick(["mmHg","Torr","atm","bar","kPa"]);
        const vu=d===1||V>=2?"L":"mL";
        const useC=d>1; const tC=useC?Math.round(T-273.15):null; const Tk=useC?tC+273.15:T;
        const Px=+s3(Pk/TO_KPA[pu]), Vx=+s3(vu==="mL"?V*1000:V), nx=+s3(n);
        const VL=vu==="mL"?Vx/1000:Vx;
        const ansU=target==="P"?(d===1?"kPa":R.pick(["kPa","atm"])):target==="V"?(d===3&&VL<1?"mL":"L"):target==="n"?"mol":"K";
        const route=target==="P"?(ansU==="atm"?"atm":"kPa"):(pu==="kPa"||pu==="bar")?"kPa":"atm";
        const Rv=route==="kPa"?RK:RA, Pr=Px*(route==="kPa"?TO_KPA[pu]:TO_ATM[pu]);
        let val, rearr, sub, ver;
        const RSI=route==="kPa"?RK:RA*101.325, PSI=Pr*(route==="kPa"?1000:101325), VSI=VL/1000, Rs=route==="kPa"?"8.3145":"0.082058";
        const tGiven=useC?txtC(tC):`${T} K`;
        const data={P:`a pressure of ${s3(Px)} ${pu}`, V:`a volume of ${vText(Vx,vu)}`, n:`${s3(nx)} mol of gas`, T:`a temperature of ${tGiven}`};
        const prU=route==="kPa"?"kPa":"atm";
        if(target==="P"){ val=nx*Rv*Tk/VL; rearr="P = \\frac{nRT}{V}"; sub=`P = \\frac{(${s3(nx)})(${Rs})(${M.num(Tk,2)})}{${M.toSig(VL,3)}} = ${q(val,4,prU)}`; ver=nx*RSI*Tk/VSI/(route==="kPa"?1000:101325); }
        if(target==="V"){ val=nx*Rv*Tk/Pr; rearr="V = \\frac{nRT}{P}"; sub=`V = \\frac{(${s3(nx)})(${Rs})(${M.num(Tk,2)})}{${M.num(Pr,4)}} = ${q(val,4,"L")}`; ver=nx*RSI*Tk/PSI*1000; }
        if(target==="n"){ val=Pr*VL/(Rv*Tk); rearr="n = \\frac{PV}{RT}"; sub=`n = \\frac{(${M.num(Pr,4)})(${M.toSig(VL,3)})}{(${Rs})(${M.num(Tk,2)})} = ${q(val,4,"mol")}`; ver=PSI*VSI/(RSI*Tk); }
        if(target==="T"){ val=Pr*VL/(nx*Rv); rearr="T = \\frac{PV}{nR}"; sub=`T = \\frac{(${M.num(Pr,4)})(${M.toSig(VL,3)})}{(${s3(nx)})(${Rs})} = ${q(val,4,"K")}`; ver=PSI*VSI/(nx*RSI); }
        const ansV=target==="V"&&ansU==="mL"?val*1000:val, verV=target==="V"&&ansU==="mL"?ver*1000:ver;
        const given=["P","V","n","T"].filter(k=>k!==target).map(k=>data[k]);
        const what={P:`the pressure in ${ansU}`,V:`the volume in ${ansU==="mL"?"millilitres":"litres"}`,n:"the amount of gas in moles",T:"the temperature in kelvin"}[target];
        const lines=[];
        if(target!=="P") lines.push(pConv(Px,pu,route)); if(target!=="V") lines.push(vConv(Vx,vu)); if(target!=="T") lines.push(tConv(useC?tC:T,useC));
        return {prompt:`An ideal gas sample has ${given.slice(0,2).join(", ")} and ${given[2]}. Find ${what}.`,
          answer:{type:"num",value:ansV,unit:ansU,sf:3},
          hint:`Put every quantity in units that match one value of $R$: kPa with 8.3145, atm with 0.082058, litres, kelvin. Then rearrange $PV = nRT$.`,
          steps:[...lines, ROUTE_R(route), `$${rearr}$`, `$${sub}$`, ...(target==="V"&&ansU==="mL"?[`$${q(val,4,"L")} = ${q(val*1000,3,"mL")}$`]:[])],
          answerTeX:`$${q(ansV,3,ansU)}$`, verify:{value:verV}};
      })},
    {id:"M6C1.g.two-states", title:"Change the conditions of a gas sample", skill:"Use P1V1/T1 = P2V2/T2", ref:"p. 4",
      gen:guard(function(R,d){
        const pu=R.pick(d===1?["kPa","atm"]:["kPa","atm","mmHg"]);
        const pr=u=>u==="kPa"?R.sig(60,400,3):u==="atm"?R.sig(0.500,4.00,3):+s3(R.int(400,2500));
        const V1=R.sig(0.500,20.0,3), P1=pr(pu);
        const t1=R.int(-20,60), t2=R.int(-30,250);
        if(d===1){ const mode=R.pick(["boyle","charles","gay"]);
          if(mode==="boyle"){ let P2; do{ P2=pr(pu); }while(Math.abs(P2/P1-1)<0.1); const V2=V1*P1/P2;
            return {prompt:`A gas sample at ${s3(P1)} ${pu} occupies ${s3(V1)} L. The temperature and amount stay the same while the pressure changes to ${s3(P2)} ${pu}. What is the new volume?`, answer:{type:"num",value:V2,unit:"L",sf:3},
              hint:"With $T$ and $n$ fixed, $P_1V_1 = P_2V_2$.", steps:["$T$ cancels: $P_1V_1 = P_2V_2$, so $V_2 = V_1\\frac{P_1}{P_2}$.",`$V_2 = ${s3(V1)}\\times\\frac{${s3(P1)}}{${s3(P2)}} = ${q(V2,3,"L")}$`,`Pressure ${P2>P1?"went up, so the volume went down":"went down, so the volume went up"}.`], answerTeX:`$${q(V2,3,"L")}$`, verify:{value:P1*V1/P2}}; }
          let ta,tb; do{ ta=R.int(-20,80); tb=R.int(-40,300); }while(Math.abs(tb-ta)<15);
          const T1=ta+273.15, T2=tb+273.15;
          if(mode==="charles"){ const V2=V1*T2/T1;
            return {prompt:`A balloon holds ${s3(V1)} L of gas at ${txtC(ta)}. At constant pressure it is moved to ${txtC(tb)}. What is its new volume?`, answer:{type:"num",value:V2,unit:"L",sf:3},
              hint:"With $P$ and $n$ fixed, $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$, with $T$ in kelvin.", steps:[`$T_1 = ${M.num(T1,2)}\\ \\mathrm{K}$, $T_2 = ${M.num(T2,2)}\\ \\mathrm{K}$`,`$V_2 = V_1\\frac{T_2}{T_1} = ${s3(V1)}\\times\\frac{${M.num(T2,2)}}{${M.num(T1,2)}} = ${q(V2,3,"L")}$`], answerTeX:`$${q(V2,3,"L")}$`, verify:{value:V1/T1*T2}}; }
          const P2=P1*T2/T1;
          return {prompt:`A sealed steel can (fixed volume) holds gas at ${s3(P1)} ${pu} and ${txtC(ta)}. It is brought to ${txtC(tb)}. What is the new pressure in ${pu==="mmHg"?"atm":pu}?`, answer:{type:"num",value:pu==="mmHg"?P2/760:P2,unit:pu==="mmHg"?"atm":pu,sf:3},
            hint:"With $V$ and $n$ fixed, $\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$, with $T$ in kelvin.", steps:[`$T_1 = ${M.num(T1,2)}\\ \\mathrm{K}$, $T_2 = ${M.num(T2,2)}\\ \\mathrm{K}$`,`$P_2 = P_1\\frac{T_2}{T_1} = ${s3(P1)}\\times\\frac{${M.num(T2,2)}}{${M.num(T1,2)}} = ${q(P2,3,pu)}$`], answerTeX:`$${q(P2,3,pu)}$`, verify:{value:P1/T1*T2}}; }
        const T1=t1+273.15, T2=t2+273.15;
        let P2; do{ P2=pr(pu); }while(Math.abs(P2/P1-1)<0.1);
        if(d===2){ const V2=V1*(P1/P2)*(T2/T1);
          return {prompt:`A gas occupies ${s3(V1)} L at ${txtC(t1)} and ${s3(P1)} ${pu}. What volume does it occupy at ${txtC(t2)} and ${s3(P2)} ${pu}?`, answer:{type:"num",value:V2,unit:"L",sf:3},
            hint:"$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ ($n$ is constant). Convert both temperatures to kelvin; the pressure units cancel as long as they match.",
            steps:[`$T_1 = ${M.num(T1,2)}\\ \\mathrm{K}$, $T_2 = ${M.num(T2,2)}\\ \\mathrm{K}$`,"$V_2 = V_1\\times\\frac{P_1}{P_2}\\times\\frac{T_2}{T_1}$",`$V_2 = ${s3(V1)}\\times\\frac{${s3(P1)}}{${s3(P2)}}\\times\\frac{${M.num(T2,2)}}{${M.num(T1,2)}} = ${q(V2,3,"L")}$`], answerTeX:`$${q(V2,3,"L")}$`, verify:{value:P1*V1*T2/(T1*P2)}}; }
        /* d3: find T2, or add or lose gas */
        if(R.int(0,1)===0){ const V2=+s3(R.int(200,900)*P1*V1/(T1*P2)); const T2x=T1*P2*V2/(P1*V1);
          return {prompt:`A gas sample is at ${s3(P1)} ${pu}, ${s3(V1)} L and ${txtC(t1)}. It is changed to ${s3(P2)} ${pu} and ${s3(V2)} L without adding or removing gas. What is the new temperature in kelvin?`, answer:{type:"num",value:T2x,unit:"K",sf:3},
            hint:"Solve $\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ for $T_2$. Use $T_1$ in kelvin.",
            steps:[`$T_1 = ${t1} + 273.15 = ${M.num(T1,2)}\\ \\mathrm{K}$`,"$T_2 = T_1\\times\\frac{P_2V_2}{P_1V_1}$",`$T_2 = ${M.num(T1,2)}\\times\\frac{(${s3(P2)})(${s3(V2)})}{(${s3(P1)})(${s3(V1)})} = ${q(T2x,3,"K")}$`,`That is ${M.num(T2x-273.15,1)} °C.`], answerTeX:`$${q(T2x,3,"K")}$`, verify:{value:P2*V2/(P1*V1/T1)}}; }
        const n1=R.sig(0.200,2.00,3); let n2; do{ n2=R.sig(0.150,3.00,3); }while(Math.abs(n2/n1-1)<0.1);
        const V2=V1*(n2/n1)*(P1/P2)*(T2/T1);
        return {prompt:`A cylinder with a movable piston holds ${s3(n1)} mol of gas in ${s3(V1)} L at ${txtC(t1)} and ${s3(P1)} ${pu}. Gas is ${n2>n1?"added":"let out"} until it holds ${s3(n2)} mol, and the conditions change to ${txtC(t2)} and ${s3(P2)} ${pu}. What is the new volume?`, answer:{type:"num",value:V2,unit:"L",sf:3},
          hint:"Now $n$ changes too: $\\frac{P_1V_1}{n_1T_1} = \\frac{P_2V_2}{n_2T_2}$ (both sides equal $R$).",
          steps:[`$T_1 = ${M.num(T1,2)}\\ \\mathrm{K}$, $T_2 = ${M.num(T2,2)}\\ \\mathrm{K}$`,"$V_2 = V_1\\times\\frac{n_2}{n_1}\\times\\frac{P_1}{P_2}\\times\\frac{T_2}{T_1}$",`$V_2 = ${s3(V1)}\\times\\frac{${s3(n2)}}{${s3(n1)}}\\times\\frac{${s3(P1)}}{${s3(P2)}}\\times\\frac{${M.num(T2,2)}}{${M.num(T1,2)}} = ${q(V2,3,"L")}$`], answerTeX:`$${q(V2,3,"L")}$`, verify:{value:(P1*V1/(n1*T1))*n2*T2/P2}};
      })},
    {id:"M6C1.g.predict", title:"Predict what happens to P or V", skill:"Read PV = nRT as proportions", ref:"pp. 2, 4",
      gen:guard(function(R,d){
        const OPTS=["It increases","It decreases","It does not change"];
        const word=f=>f===2?"doubled":f===3?"tripled":f===0.5?"halved":f===1/3?"cut to one third":f===1.5?"increased by half":"";
        if(d<3){
          const keys=d===1?[R.pick(["T","V","n"])]:R.shuffle(["T","V","n"]).slice(0,2);
          const F={T:1,V:1,n:1}; keys.forEach(k=>{ F[k]=R.pick([2,3,0.5,1/3,1.5]); });
          const ask=keys.includes("V")?"P":R.pick(["P","V"]);
          const fixed=ask==="P"?(keys.includes("V")?"":"in a rigid container (fixed volume)"):"in a cylinder with a free piston (fixed pressure)";
          const ratio=ask==="P"?F.n*F.T/F.V:F.n*F.T;
          const correct=Math.abs(ratio-1)<1e-9?2:ratio>1?0:1;
          const name={T:"kelvin temperature",V:"volume",n:"amount of gas (moles)"};
          const ch=keys.map(k=>`the ${name[k]} is ${word(F[k])}`).join(" and ");
          return {prompt:`An ideal gas is ${fixed||"in a container"}. ${ch[0].toUpperCase()+ch.slice(1)}. What happens to the ${ask==="P"?"pressure":"volume"}?`,
            answer:{type:"mc",options:OPTS,correct,keep:true},
            hint:ask==="P"?"$P = \\frac{nRT}{V}$: $P$ goes up with $n$ and $T$ and down with $V$.":"$V = \\frac{nRT}{P}$: at fixed $P$, $V$ goes up with $n$ and $T$.",
            steps:[ask==="P"?`$\\frac{P_2}{P_1} = \\frac{n_2}{n_1}\\times\\frac{T_2}{T_1}\\times\\frac{V_1}{V_2} = ${M.num(F.n,3)}\\times${M.num(F.T,3)}\\times\\frac{1}{${M.num(F.V,3)}} = ${M.num(ratio,3)}$`:`$\\frac{V_2}{V_1} = \\frac{n_2}{n_1}\\times\\frac{T_2}{T_1} = ${M.num(F.n,3)}\\times${M.num(F.T,3)} = ${M.num(ratio,3)}$`, `A ratio ${correct===2?"of exactly 1 means no change":correct===0?"above 1 means it increases":"below 1 means it decreases"}.`],
            answerTeX:OPTS[correct]};
        }
        let ta,tb; do{ ta=R.int(10,150); tb=R.pick([2,3])*ta; }while(tb>500);
        const f=(tb+273.15)/(ta+273.15);
        return {prompt:`A rigid container of gas is heated from ${ta} °C to ${tb} °C. The ${tb===2*ta?"Celsius temperature doubles":"Celsius temperature triples"}. By what factor does the pressure change? (Give $P_2/P_1$.)`,
          answer:{type:"num",value:f,sf:3},
          hint:"Pressure is proportional to the kelvin temperature, not the Celsius temperature.",
          steps:[`$T_1 = ${ta} + 273.15 = ${M.num(ta+273.15,2)}\\ \\mathrm{K}$, $T_2 = ${tb} + 273.15 = ${M.num(tb+273.15,2)}\\ \\mathrm{K}$`,`$\\frac{P_2}{P_1} = \\frac{T_2}{T_1} = \\frac{${M.num(tb+273.15,2)}}{${M.num(ta+273.15,2)}} = ${M.toSig(f,3)}$`,`Not ${tb/ta}: doubling or tripling the Celsius number does not double or triple the kelvin temperature.`],
          answerTeX:`$${M.toSig(f,3)}$`, verify:{value:(tb-(-273.15))/(ta-(-273.15))}};
      })}
  ],
  exam:[
    {id:"M6C1.q1", ref:"p. 2", q:"Under which conditions would a real gas follow $PV = nRT$ most closely?", opts:[["400 K and 0.5 atm",true,"High temperature and low pressure: the molecules are far apart and move fast, so attractions between them barely matter."],["100 K and 50 atm",false,"Low temperature and high pressure is where deviations are largest (p. 2)."],["100 K and 0.5 atm",false,"Low pressure helps, but at low temperature slow molecules feel their attractions more."],["400 K and 50 atm",false,"At high pressure the molecules are crowded together, so their own volume and attractions matter."],["The conditions make no difference: every gas obeys the ideal gas law exactly.",false,"The notes say deviations are significant at very high pressure or very low temperature."]]},
    {id:"M6C1.q2", ref:"p. 1", q:"Which statement agrees with kinetic molecular theory?", opts:[["The average translational kinetic energy of gas molecules is proportional to the kelvin temperature.",true,"Assumption 6: $KE_{avg} = \\frac32 RT$."],["The average speed of gas molecules is proportional to the kelvin temperature.",false,"It is the kinetic energy, $\\frac12mv^2$, that is proportional to $T$. Speed goes up more slowly (as $\\sqrt{T}$, from the speed equations on the data sheet)."],["Gas molecules attract one another between collisions.",false,"Assumption 5: no forces except during a collision."],["Some kinetic energy is lost every time two molecules collide.",false,"Assumption 4: collisions are perfectly elastic, so kinetic energy is conserved."],["The molecules themselves take up most of the volume of a gas.",false,"Assumption 1: most of the volume is empty space."]]},
    {id:"M6C1.q3", ref:"p. 1", multi:true, q:"Which are assumptions of kinetic molecular theory? Select all that apply.", opts:[["Gas molecules move randomly, so as many move in one direction as in any other.",true,"Assumption 2."],["Gas pressure comes from molecules hitting the walls of the container.",true,"Assumption 3."],["Between collisions, molecules travel in straight lines.",true,"Assumption 5: no forces act on them between collisions."],["Molecules slow down a little after every collision with the wall.",false,"Collisions are elastic: kinetic energy is conserved (assumption 4)."],["Molecules close together attract each other, which lowers the pressure.",false,"That is how real gases differ from the model. KMT assumes no attractions."]]},
    {id:"M6C1.q4", ref:"p. 2", q:"0.350 mol of an ideal gas is held in a 4.00 L flask at 45 °C. What is the pressure?", opts:[["231 kPa",true,"$P = \\frac{nRT}{V} = \\frac{(0.350)(8.3145)(318.15)}{4.00} = 231\\ \\mathrm{kPa}$"],["32.7 kPa",false,"This used $T = 45$. The temperature must be in kelvin: 318.15 K."],["2.28 kPa",false,"$R = 0.082058$ gives the pressure in atm (2.28 atm), not kPa."],["0.231 kPa",false,"This used the volume in mL. $R = 8.3145$ needs litres."],["0.00432 kPa",false,"This is $V/(nRT)$, the formula upside down. $P = nRT/V$."]]},
    {id:"M6C1.q5", ref:"p. 2", q:"A weather report gives the air pressure as 745 Torr. What is this pressure in kPa?", opts:[["99.3 kPa",true,"$745\\ \\mathrm{Torr}\\times\\frac{101.325\\ \\mathrm{kPa}}{760\\ \\mathrm{Torr}} = 99.3\\ \\mathrm{kPa}$"],["0.980 kPa",false,"0.980 is the pressure in atm ($745/760$). It still has to be multiplied by 101.325."],["7.35 kPa",false,"This divided 745 by 101.325. Torr and kPa are linked through the atm: 760 Torr = 101.325 kPa."],["$7.55\\times10^4$ kPa",false,"This multiplied 745 by 101.325 without dividing by 760."],["745 kPa",false,"A Torr is much smaller than a kPa: 760 Torr is only 101.325 kPa."]]},
    {id:"M6C1.q6", ref:"p. 4", q:"A sample of gas occupies 5.00 L at 20 °C and 98.0 kPa. What volume does it occupy at 40 °C and 120 kPa?", opts:[["4.36 L",true,"$V_2 = 5.00\\times\\frac{98.0}{120}\\times\\frac{313.15}{293.15} = 4.36\\ \\mathrm{L}$"],["8.17 L",false,"This used the Celsius temperatures (40/20). Use kelvin."],["6.54 L",false,"The pressure ratio is upside down. Higher pressure must shrink the gas: multiply by $P_1/P_2$."],["4.08 L",false,"This ignored the temperature change. Warming the gas makes it expand a little."],["3.82 L",false,"The temperature ratio is upside down. Warming the gas should increase its volume: multiply by $T_2/T_1$."]]},
    {id:"M6C1.q7", ref:"p. 2", q:"A rigid, sealed tank of gas is heated from 27 °C to 327 °C. What happens to the pressure?", opts:[["It about doubles.",true,"$T$ goes from 300.15 K to 600.15 K, close to double, and at fixed $V$ and $n$, $P \\propto T$."],["It increases about twelve times.",false,"$327/27$ uses Celsius temperatures. Pressure is proportional to the kelvin temperature."],["It about halves.",false,"Heating a gas at fixed volume raises its pressure."],["It does not change, because the volume is fixed.",false,"Faster molecules hit the walls harder and more often, so the pressure rises."],["It increases by exactly 300 kPa.",false,"The change depends on the starting pressure: $P_2 = P_1(T_2/T_1)$."]]},
    {id:"M6C1.q8", ref:"p. 2", q:"A gas sample has its pressure in atm and its volume in litres. Which value of $R$ gives $n$ in moles directly from $n = PV/RT$?", opts:[["0.082058 atm L K<sup>−1</sup> mol<sup>−1</sup>",true,"The units of $R$ must match the units of $P$ and $V$."],["8.3145 kPa L K<sup>−1</sup> mol<sup>−1</sup>",false,"That value needs the pressure in kPa."],["0.083145 bar L K<sup>−1</sup> mol<sup>−1</sup>",false,"That value needs the pressure in bar. 1 atm = 1.01325 bar, so the two are not the same."],["8.3145 Pa m<sup>3</sup> K<sup>−1</sup> mol<sup>−1</sup>",false,"That needs Pa and m<sup>3</sup>."],["Any of them, since $R$ is a constant",false,"$R$ is one constant written in different units; its number changes with the units."]]}
  ],
  steps:[
    {type:"read", title:"A gas is mostly empty space", ref:"p. 1", body:"<p>Picture a few dozen tennis balls bouncing around an empty gym. The balls are tiny next to the room, they fly in straight lines, and they only change direction when they hit a wall or each other. That is the <b>kinetic molecular theory</b> (KMT) of gases.</p><div class=\"box def\"><b class=\"t\">The six assumptions (p. 1)</b>1. Molecules are small and very far apart: most of a gas is empty space.<br>2. They move constantly and randomly, in every direction equally.<br>3. They collide with each other and with the walls. Hits on the walls are the <b>pressure</b>.<br>4. Collisions are perfectly elastic: total kinetic energy is conserved.<br>5. No attractions or repulsions except during collisions, so they move in straight lines between collisions.<br>6. Average translational kinetic energy is proportional to the kelvin temperature: $KE_{avg} = \\frac32 RT$.</div><p>All six together describe an <b>ideal gas</b>. The motion stays random because the walls are rough at the molecular scale: any orderly stream would be scattered by the first bump it hit.</p>"},
    {type:"explore", title:"Heat, squeeze or add gas", fig:"box", ref:"pp. 1-2", body:"<p>Raise $T$: the dots speed up and hit the walls more often and harder, so $P$ rises. Shrink $V$: the same dots hit a smaller wall area more often, so $P$ rises. Raise $n$: more dots, more hits.</p><p>Notice what the model leaves out: the dots never stick together and their size never matters. That is why it breaks down when molecules are crowded or slow.</p>"},
    {type:"mcq", title:"Where pressure comes from", q:"In the kinetic molecular model, what causes the pressure of a gas?", opts:[["Molecules colliding with the walls of the container",true,"Assumption 3 (p. 1)."],["Attractions between neighbouring molecules",false,"The model has no attractions. In real gases, attractions actually lower the pressure."],["The weight of the molecules pressing down",false,"Gas pressure acts equally on every wall, including the ceiling, so it is not weight."],["Molecules colliding with each other in the middle of the container",false,"Those collisions change directions but do not push on the walls."]], after:"Kinetic energy depends on temperature, so hotter molecules hit the walls harder: that is why $P$ rises with $T$."},
    {type:"read", title:"PV = nRT and the right value of R", ref:"p. 2", body:"<p>The four quantities that describe a gas sample are tied together by one equation, the <b>ideal gas law</b>: $$PV = nRT$$ $P$ is pressure, $V$ volume, $n$ moles and $T$ the kelvin temperature. The notes ask you to remember only this law; Boyle's and Charles' laws are special cases of it.</p><p>$R$ is one constant written in different units. Pick the value whose units match your data (data sheet):</p><div class=\"box def\"><b class=\"t\">R (p. 2)</b>$8.3145\\ \\mathrm{kPa\\,L\\,K^{-1}\\,mol^{-1}}$ when $P$ is in kPa<br>$0.082058\\ \\mathrm{atm\\,L\\,K^{-1}\\,mol^{-1}}$ when $P$ is in atm<br>$0.083145\\ \\mathrm{bar\\,L\\,K^{-1}\\,mol^{-1}}$ when $P$ is in bar</div><p>Volume always goes in litres and temperature always in kelvin. A number of moles that comes out 1000 times too big almost always means the volume was left in mL.</p>"},
    {type:"read", title:"Units of pressure, volume and temperature", ref:"p. 2", body:"<p>Pressure is force per area. The SI unit is the pascal, $1\\ \\mathrm{Pa} = 1\\ \\mathrm{N\\,m^{-2}}$, which is tiny, so chemists use kPa, atm, bar and Torr.</p><div class=\"box def\"><b class=\"t\">Conversions (data sheet)</b>$1\\ \\mathrm{atm} = 101.325\\ \\mathrm{kPa} = 1.01325\\ \\mathrm{bar} = 760\\ \\mathrm{Torr} = 760\\ \\mathrm{mmHg}$<br>$1\\ \\mathrm{bar} = 100\\ \\mathrm{kPa}$, $\\;1\\ \\mathrm{kPa} = 10^3\\ \\mathrm{Pa}$<br>$1\\ \\mathrm{m^3} = 1000\\ \\mathrm{L}$, $\\;1\\ \\mathrm{L} = 1000\\ \\mathrm{mL}$<br>$T\\,(\\mathrm{K}) = t\\,({}^{\\circ}\\mathrm{C}) + 273.15$</div><p>The kelvin scale starts at absolute zero, so $T$ is always positive. It measures the average kinetic energy of the molecules, which is why the gas law needs it: 20 °C is not \"twice as hot\" as 10 °C (293.15 K against 283.15 K).</p><p class=\"small muted\">The mercury barometer and manometer on p. 3 are a Digging Deeper box. Not tested on the final.</p>"},
    {type:"try", title:"Convert units", gen:"M6C1.g.units"},
    {type:"example", title:"Moles of gas in a flask", ref:"p. 4 (like Example 6-1)", ex:{q:"A 750. mL flask holds a gas at 28 °C and 742 mmHg. How many moles of gas are in the flask?", steps:[
      {t:"$P = 742\\ \\mathrm{mmHg}\\times\\frac{1\\ \\mathrm{atm}}{760\\ \\mathrm{mmHg}} = 0.9763\\ \\mathrm{atm}$",why:"mmHg links most easily to atm (760 mmHg = 1 atm), so use $R$ in atm."},
      {t:"$V = 750.\\ \\mathrm{mL} = 0.750\\ \\mathrm{L}$",why:"$R$ has litres in it."},
      {t:"$T = 28 + 273.15 = 301.15\\ \\mathrm{K}$",why:"Add 273.15, not 273."},
      {t:"$n = \\frac{PV}{RT} = \\frac{(0.9763)(0.750)}{(0.082058)(301.15)}$",why:"Rearranged $PV = nRT$."},
      {t:"$n = 0.0296\\ \\mathrm{mol}$",why:"About 30 mmol. A litre of gas near room conditions is roughly 0.04 mol, so this size makes sense."}], ans:"$n = 0.0296\\ \\mathrm{mol}$ ($2.96\\times10^{-2}$ mol)"}},
    {type:"try", title:"Solve the ideal gas law", gen:"M6C1.g.ideal-solve"},
    {type:"read", title:"What the law predicts, and when it fails", ref:"p. 2", body:"<p>Read $PV = nRT$ as proportions, holding everything else still:</p><ul><li>Heat a balloon ($P$, $n$ fixed): $V$ grows with $T$.</li><li>Squeeze a syringe ($T$, $n$ fixed): $P$ rises as $V$ falls.</li><li>Pump air into a tire ($T$, $V$ fixed): $P$ rises with $n$.</li></ul><p>The ideal model ignores the size of molecules and the forces between them. That is fine when the molecules are far apart and fast. It fails when they are crowded together (<b>very high pressure</b>) or slow enough to stick for a moment (<b>very low temperature</b>), close to where the gas would condense.</p><p>So a gas is most nearly ideal at <b>high temperature and low pressure</b>.</p>"},
    {type:"explore", title:"Pressure and volume trade off", fig:"isotherm", ref:"p. 2", body:"<p>Move the point to half the volume and the pressure doubles. Raise the temperature and every point on the curve moves up: hotter gas pushes harder at the same volume.</p>"},
    {type:"mcq", title:"Close to ideal", q:"For which sample would $PV = nRT$ give the least accurate prediction?", opts:[["Methane at 200 K and 40 atm",true,"Low temperature and high pressure together: molecules are slow and crowded, so attractions and their own volume matter."],["Helium at 500 K and 1 atm",false,"High temperature, low pressure: very close to ideal."],["Nitrogen at 300 K and 0.1 atm",false,"Low pressure: molecules are far apart."],["Argon at 600 K and 2 atm",false,"Hot and at modest pressure: close to ideal."]], after:"Deviations are largest at very high pressure or very low temperature (p. 2). Chapter 6.4 (Real gases) looks at how big they are."},
    {type:"example", title:"Same gas, new conditions", ref:"p. 4 (like Example 6-2)", ex:{q:"A weather balloon holds 12.0 L of helium at 22 °C and 99.5 kPa. It rises to where the temperature is −18 °C and the pressure is 62.0 kPa. What is its volume there?", steps:[
      {t:"$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$ since $n$ does not change",why:"Both sides equal $nR$ (handwritten beside Example 6-2)."},
      {t:"$T_1 = 22 + 273.15 = 295.15\\ \\mathrm{K}$; $T_2 = -18 + 273.15 = 255.15\\ \\mathrm{K}$",why:"Kelvin, always."},
      {t:"$V_2 = V_1\\times\\frac{P_1}{P_2}\\times\\frac{T_2}{T_1} = 12.0\\times\\frac{99.5}{62.0}\\times\\frac{255.15}{295.15}$",why:"The kPa cancel, so no $R$ is needed."},
      {t:"$V_2 = 16.6\\ \\mathrm{L}$",why:"Check: lower pressure makes it bigger, colder makes it smaller. The pressure change wins here."}], ans:"$V_2 = 16.6\\ \\mathrm{L}$"}},
    {type:"try", title:"Change the conditions", gen:"M6C1.g.two-states"},
    {type:"firstline", title:"Find the first mistake", q:"A student finds the pressure of 0.0820 mol of gas in 1.50 L at 35 °C:", lines:["$P = \\frac{nRT}{V}$","$T = 35 + 273.15 = 308.15\\ \\mathrm{K}$","$P = \\frac{(0.0820)(8.3145)(308.15)}{1.50}$","$P = 140\\ \\mathrm{atm}$"], wrong:3, why:"With $R = 8.3145$ the answer is in kPa: $P = 140\\ \\mathrm{kPa}$ (1.38 atm). The unit comes from the $R$ you used."},
    {type:"try", title:"Predict the change", gen:"M6C1.g.predict"},
    {type:"try", title:"Celsius trap", gen:"M6C1.g.predict", diff:3},
    {type:"formulas", title:"Equations, constants and rules"}
  ]
});
})();
