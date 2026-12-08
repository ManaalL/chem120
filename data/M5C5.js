/* Chapter 5.5 (Mon Nov 23): MO energy diagrams, bond order and magnetism. Course notes Module 5, pp. 14-16 (section 5.7), with the bond order rules on p. 13.
   The two energy orders (Li2 to N2: π2p below σ2p; O2 and F2: σ2p below π2p), Example 5-3 (B2, C2), Example 5-4 (O2), ions, bond order, magnetism. */
(function(){
const M=C120;
function mcA(right,wrongs,keep){ const seen=new Set([right[0]]), w=[]; for(const x of wrongs){ if(x&&!seen.has(x[0])){ seen.add(x[0]); w.push(x); } if(w.length>=4) break; } const all=[right,...w]; return {type:"mc",options:all.map(x=>x[0]),correct:0,why:all.map(x=>x[1]),keep:!!keep}; }

/* ---- MO engine (shared with the drills) ---- */
/*MO-BEGIN*/
/* ---- MO engine (Module 5, pp. 13-16). Homonuclear diatomics and their ions, H2 to Ne2.
   Li2, Be2, B2, C2, N2 use the first diagram on p. 14 (π2p below σ2p); O2, F2 (and Ne2) use the second (σ2p below π2p).
   Ions use the diagram of their element (as the sample final does for C2+ and C2-). Period-1 species use σ1s and σ*1s only. */
const MO_VE={H:1,He:2,Li:1,Be:2,B:3,C:4,N:5,O:6,F:7,Ne:8};
const MO_MIX=new Set(["Li","Be","B","C","N"]);
const LV={ s1:{tex:"\\sigma_{1s}",cap:2,deg:1,b:1}, s1x:{tex:"\\sigma^*_{1s}",cap:2,deg:1,b:-1},
  s2:{tex:"\\sigma_{2s}",cap:2,deg:1,b:1}, s2x:{tex:"\\sigma^*_{2s}",cap:2,deg:1,b:-1},
  p:{tex:"\\pi_{2p}",cap:4,deg:2,b:1}, sp:{tex:"\\sigma_{2p}",cap:2,deg:1,b:1},
  px:{tex:"\\pi^*_{2p}",cap:4,deg:2,b:-1}, spx:{tex:"\\sigma^*_{2p}",cap:2,deg:1,b:-1} };
const moOrder=el=>(el==="H"||el==="He")?["s1","s1x"]:MO_MIX.has(el)?["s2","s2x","p","sp","px","spx"]:["s2","s2x","sp","p","px","spx"];
const period1=el=>el==="H"||el==="He";
function chargeTeX(q){ return q===0?"":Math.abs(q)===1?(q>0?"+":"-"):`${Math.abs(q)}${q>0?"+":"-"}`; }
function spTeX(el,q){ return `\\mathrm{${el}_2}${q?`^{${chargeTeX(q)}}`:""}`; }
function spCe(el,q){ return `\\ce{${el}2${q?"^{"+chargeTeX(q)+"}":""}}`; }
/* fill the valence MOs. Returns {el,q,ne,occ:[[key,n]], nb, na, bo, unp, mixed} (valence counts only; 1s core cancels) */
function mo(el,q){
  const ne=2*MO_VE[el]-q; const order=moOrder(el); let left=ne; const occ=[]; let nb=0,na=0,unp=0;
  for(const k of order){ const L=LV[k]; const n=Math.max(0,Math.min(L.cap,left)); left-=n; occ.push([k,n]); if(L.b>0) nb+=n; else na+=n; unp+= L.deg===1? n%2 : (n<=2?n:4-n); }
  return {el,q,ne,occ,nb,na,bo:(nb-na)/2,unp,mixed:MO_MIX.has(el),p1:period1(el),over:left>0};
}
/* configuration in the notes' style: KK then each MO, π pairs written separately: (π2p)^2(π2p)^1. axis:"z" writes π2px, π2py, σ2pz */
function moConfig(r,{core=true,axis=false,full=false}={}){
  const parts=[]; if(!r.p1){ if(full) parts.push("(\\sigma_{1s})^2","(\\sigma^*_{1s})^2"); else if(core) parts.push("\\mathrm{KK}"); }
  for(const [k,n] of r.occ){ if(!n) continue; const L=LV[k];
    if(L.deg===2){ const a=n<=2?Math.min(1,n):2, b=n<=2?n-a:n-2; const nm=s=>axis?L.tex.replace("2p}",`2p_${s}}`):L.tex; parts.push(`(${nm("x")})^{${a}}`); if(b>0) parts.push(`(${nm("y")})^{${b}}`); }
    else { const t=axis&&(k==="sp"||k==="spx")?L.tex.replace("2p}","2p_z}"):L.tex; parts.push(`(${t})^{${n}}`); } }
  return parts.join("\\allowbreak ");
}
const boStr=b=>Number.isInteger(b)?String(b):b.toFixed(1);
/* highest occupied MO */
function homo(r){ let h=null; for(const [k,n] of r.occ) if(n>0) h=k; return h; }
/* species pool: neutral X2 and ions ±1, ±2 with at least 1 electron in a valence MO, period 2 (plus H2, He2 for easy level) */
const MO_EL2=["Li","Be","B","C","N","O","F","Ne"];
/*MO-END*/

const ELS=["H","He","Li","Be","B","C","N","O","F","Ne"];
/* species pools by difficulty: [element, charge] */
const POOL1=[["H",0],["He",0],["Li",0],["Be",0],["B",0],["C",0],["N",0],["O",0],["F",0],["Ne",0]];
const POOL2=POOL1.concat([["H",1],["He",1],["B",1],["C",1],["C",-1],["N",1],["N",-1],["O",1],["O",-1],["F",1],["F",-1],["Li",1],["Be",1]]);
const POOL3=POOL2.concat([["O",-2],["O",2],["C",2],["C",-2],["N",2],["B",-1],["B",2],["Ne",1],["H",-1],["N",-2],["B",-2]]);
const pool=d=>d===1?POOL1:d===2?POOL2:POOL3;
const ord=r=>r.p1?"$\\sigma_{1s},\\ \\sigma^*_{1s}$":r.mixed?"the first diagram on p. 14 ($\\ce{Li2}$ to $\\ce{N2}$: $\\pi_{2p}$ below $\\sigma_{2p}$)":"the second diagram on p. 14 ($\\ce{O2}$, $\\ce{F2}$: $\\sigma_{2p}$ below $\\pi_{2p}$)";
const boWork=r=>`$\\tfrac12(${r.nb}-${r.na}) = ${boStr(r.bo)}$`;
/* wrong configurations for a species */
function wrongConfigs(r){
  const W=[];
  const other=mo(r.mixed?"O":"N",0); /* swap the order */
  if(!r.p1){ const sw={...r,occ:[]}; const ordr=r.mixed?["s2","s2x","sp","p","px","spx"]:["s2","s2x","p","sp","px","spx"]; let left=r.ne; ordr.forEach(k=>{ const n=Math.max(0,Math.min(LV[k].cap,left)); left-=n; sw.occ.push([k,n]); });
    W.push([`$${moConfig(sw)}$`,r.mixed?`That uses the $\\ce{O2}$/$\\ce{F2}$ order. ${r.el} uses the first diagram: $\\pi_{2p}$ fills before $\\sigma_{2p}$.`:`That uses the $\\ce{Li2}$ to $\\ce{N2}$ order. For ${r.el}, $\\sigma_{2p}$ is below $\\pi_{2p}$ (p. 14).`]); }
  if(!r.p1){ const late={...r,occ:[]}; const ordr=(r.mixed?["s2","p","sp","s2x","px","spx"]:["s2","sp","p","s2x","px","spx"]); let left=r.ne; ordr.forEach(k=>{ const n=Math.max(0,Math.min(LV[k].cap,left)); left-=n; late.occ.push([k,n]); }); W.push([`$${moConfig(late)}$`,"$\\sigma^*_{2s}$ comes from 2s, so it is below every MO made from 2p and fills first (p. 14)."]); }
  for(const dn of [-1,1,2]){ const ne=r.ne+dn; if(ne<1) continue; const rr=mo(r.el,r.q-dn); if(rr.over) continue; W.push([`$${moConfig(rr)}$`,`That has ${ne} ${r.p1?"":"valence "}electrons; $${spTeX(r.el,r.q)}$ has ${r.ne}.`]); }
  if(!r.p1){ const rr=mo(r.el,r.q-4); if(!rr.over) W.push([`$${moConfig(rr)}$`,"That counts the four 1s electrons again. KK already holds them; fill only the valence electrons above it."]); }
  return W;
}

M.chapter({
  id:"M5C5", module:"m5", n:5, num:"5.5", date:"2026-11-23", added:"2026-12-08", quiz:"PC7",
  title:"MO energy diagrams, bond order and magnetism", pages:"14-16", sections:["5.7"],
  summary:"Fill the MO diagram from the bottom with the molecule's electrons, using Pauli and Hund. For $\\ce{Li2}$ to $\\ce{N2}$ the $\\pi_{2p}$ pair is below $\\sigma_{2p}$; for $\\ce{O2}$ and $\\ce{F2}$ the order switches. Bond order $= \\tfrac12(n_b - n_a)$ must be above zero for a stable molecule, and any unpaired electron makes the species paramagnetic.",
  flags:[
    {ref:"p. 16", text:"In the handwritten solution to Example 5-4, the first $\\ce{O2}$ diagram draws $\\sigma_{2p}$ above $\\pi_{2p}$, and the configuration is written $\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^2(\\pi_{2p})^2(\\sigma_{2p})^2(\\pi^*_{2p})^1(\\pi^*_{2p})^1$. That is the $\\ce{Li2}$ to $\\ce{N2}$ order. For $\\ce{O2}$ the notes themselves (p. 14, and the reminder at the top of p. 16) put $\\sigma_{2p}$ below $\\pi_{2p}$, as the second (\"OR\") diagram on p. 16 shows. Correct: $\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p})^2(\\pi_{2p})^2(\\pi_{2p})^2(\\pi^*_{2p})^1(\\pi^*_{2p})^1$. The bond order (2) and the magnetism (paramagnetic) are the same either way."}
  ],
  formulas:[
    {id:"M5C5.f.order-mixed", name:"MO order for Li₂, Be₂, B₂, C₂, N₂", tex:"\\sigma_{2s}<\\sigma^*_{2s}<\\pi_{2p}<\\sigma_{2p}<\\pi^*_{2p}<\\sigma^*_{2p}", kind:"rule", ref:"p. 14",
      note:"Below these: $\\sigma_{1s}<\\sigma^*_{1s}$ (core, KK). Each $\\pi$ level is a pair of orbitals with the same energy.",
      blank:{tex:"\\sigma_{2s}<\\sigma^*_{2s}<\\boxed{\\,?\\,}<\\sigma_{2p}<\\pi^*_{2p}<\\sigma^*_{2p}", accept:["π2p","pi2p","π_2p","π"]}},
    {id:"M5C5.f.order-of", name:"MO order for O₂ and F₂", tex:"\\sigma_{2s}<\\sigma^*_{2s}<\\sigma_{2p}<\\pi_{2p}<\\pi^*_{2p}<\\sigma^*_{2p}", kind:"rule", ref:"p. 14",
      note:"Only $\\sigma_{2p}$ and $\\pi_{2p}$ swap. Ions use the diagram of their element.",
      blank:{tex:"\\sigma_{2s}<\\sigma^*_{2s}<\\boxed{\\,?\\,}<\\pi_{2p}<\\pi^*_{2p}<\\sigma^*_{2p}", accept:["σ2p","sigma2p","σ_2p","σ"]}},
    {id:"M5C5.f.bo", name:"Bond order", tex:"\\text{bond order}=\\tfrac12\\,(n_b-n_a)", ref:"p. 13",
      note:"$n_b$ = electrons in bonding MOs, $n_a$ = electrons in antibonding MOs. The ½ turns net bonding electrons into bonds (2 electrons per bond). Core $\\sigma_{1s}$/$\\sigma^*_{1s}$ cancel, so valence electrons alone give the same answer.",
      blank:{tex:"\\text{bond order}=\\boxed{\\,?\\,}\\,(n_b-n_a)", accept:["1/2","½","0.5"]}},
    {id:"M5C5.f.stable", name:"Stability rule", tex:"\\text{bond order} > 0 \\ \\Rightarrow\\ \\text{stable}", kind:"rule", ref:"p. 13",
      note:"A homonuclear diatomic with bond order 0 (like $\\ce{He2}$, $\\ce{Be2}$, $\\ce{Ne2}$) is not expected to be stable."},
    {id:"M5C5.f.magnet", name:"Magnetism", tex:"\\text{unpaired } e^- \\Rightarrow \\text{paramagnetic};\\quad \\text{all paired} \\Rightarrow \\text{diamagnetic}", kind:"rule", ref:"p. 15",
      blank:{tex:"\\text{all } e^- \\text{ paired} \\Rightarrow \\boxed{\\,?\\,}", accept:["diamagnetic","dia"]}},
    {id:"M5C5.f.bo-length", name:"Bond order, length and strength", tex:"\\text{higher bond order} \\Rightarrow \\text{shorter, stronger bond}", kind:"rule", ref:"p. 16",
      note:"From Module 4, p. 16. Example 5-4 uses it as \"more stable\" when the bond order goes up."}
  ],
  glossary:[
    {id:"M5C5.t.kk", term:"KK", def:"Shorthand for the filled core MOs $(\\sigma_{1s})^2(\\sigma^*_{1s})^2$ in a second-row diatomic. They cancel in the bond order.", ref:"p. 15"},
    {id:"M5C5.t.para", term:"Paramagnetic", def:"Has one or more unpaired electrons; pulled into a magnetic field. $\\ce{B2}$ and $\\ce{O2}$ are paramagnetic.", ref:"pp. 15-16"},
    {id:"M5C5.t.dia", term:"Diamagnetic", def:"All electrons paired. $\\ce{C2}$ is diamagnetic.", ref:"p. 15"},
    {id:"M5C5.t.homo", term:"HOMO", def:"Highest occupied molecular orbital: the MO the first electron is removed from on ionization. For $\\ce{O2}$ it is $\\pi^*_{2p}$.", ref:"p. 16"},
    {id:"M5C5.t.lumo", term:"LUMO", def:"Lowest unoccupied molecular orbital: the lowest MO with no electrons at all. For $\\ce{O2}$ it is $\\sigma^*_{2p}$ (handwritten, p. 16). An electron added to $\\ce{O2}$ still goes into a half-filled $\\pi^*_{2p}$, which is lower and has room.", ref:"p. 16"},
    {id:"M5C5.t.bo", term:"Bond order (MO)", def:"Half the difference between bonding and antibonding electrons. Can be a half-integer, like 2.5 for $\\ce{O2+}$.", ref:"p. 13"}
  ],
  figures:{
    diagram:{title:"MO diagram builder", cap:"Pick an element and a charge. The diagram uses the order the notes give for that element (p. 14) and fills the valence electrons by Pauli and Hund. Core $\\sigma_{1s}$ and $\\sigma^*_{1s}$ (KK) are left out for the second row.", ref:"pp. 14-16",
      build(host,{PLOT,M}){
        let el="O", q=0; const ctl=PLOT.controls(host);
        const sel=document.createElement("select"); sel.setAttribute("aria-label","Element"); ELS.forEach(e=>{ const o=document.createElement("option"); o.value=e; o.textContent=e+"₂"; if(e===el) o.selected=true; sel.append(o); }); ctl.append(sel);
        sel.onchange=()=>{ el=sel.value; draw(); };
        PLOT.seg(ctl,{label:"Charge",items:[[-2,"2−"],[-1,"−"],[0,"0"],[1,"+"],[2,"2+"]],value:q,onchange:v=>{ q=v; draw(); }});
        const svgHost=document.createElement("div"); host.append(svgHost); const out=PLOT.readout(host);
        const Yk2={s2:330,s2x:280,spx:50,px:95}, lvW=34;
        const ln=(x,y,w=lvW)=>`<line x1="${x-w/2}" y1="${y}" x2="${x+w/2}" y2="${y}" style="stroke:var(--ink);stroke-width:2.5"/>`;
        const tx=(x,y,s,a="middle",sz=13)=>`<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:${sz}px;fill:var(--ink)">${s}</text>`;
        const ar=(x,y,n)=>n?`<text x="${x}" y="${y-5}" text-anchor="middle" style="font-size:17px;fill:var(--accent)">${n===1?"↑":"↑↓"}</text>`:"";
        const NM={s1:"σ1s",s1x:"σ*1s",s2:"σ2s",s2x:"σ*2s",p:"π2p",sp:"σ2p",px:"π*2p",spx:"σ*2p"};
        function draw(){
          const r=mo(el,q); let g=`<svg viewBox="0 0 560 360" class="fig" role="img" aria-label="MO diagram">`;
          if(r.ne<1||r.over){ svgHost.innerHTML=""; out.innerHTML=M.rich(`$${spTeX(el,q)}$ has ${Math.max(0,r.ne)} electrons for these MOs: not a species to build here. Pick another charge.`); return; }
          let Y;
          if(r.p1){ Y={s1:250,s1x:130}; g+=ln(80,190)+ln(480,190)+tx(80,210,"1s")+tx(480,210,"1s"); }
          else { Y={...Yk2, ...(r.mixed?{p:195,sp:160}:{sp:205,p:170})}; g+=ln(80,305)+ln(480,305)+tx(80,325,"2s")+tx(480,325,"2s");
            [60,100,140].forEach(x=>g+=ln(x-20,135,30)); [440,480,520].forEach(x=>g+=ln(x+20,135,30)); g+=tx(80,155,"2p")+tx(500,155,"2p"); }
          r.occ.forEach(([k,n])=>{ const y=Y[k]; const L=LV[k];
            if(L.deg===2){ const a=n<=2?Math.min(1,n):2, b=n<=2?n-a:n-2; g+=ln(255,y)+ln(305,y)+ar(255,y,a)+ar(305,y,b); g+=tx(345,y+5,NM[k],"start",12); }
            else { g+=ln(280,y)+ar(280,y,n)+tx(310,y+5,NM[k],"start",12); } });
          g+=`<text x="280" y="20" text-anchor="middle" style="font-size:12px;fill:var(--ink2)">${r.p1?"":r.mixed?"order for Li₂ to N₂: π2p below σ2p":"order for O₂ and F₂: σ2p below π2p"}</text></svg>`;
          svgHost.innerHTML=g;
          out.innerHTML=M.rich(`$${spTeX(el,q)}$: ${r.ne} ${r.p1?"":"valence "}electron${r.ne===1?"":"s"}. $${moConfig(r)}$. Bond order ${boWork(r)}. ${r.unp} unpaired: <b>${r.unp?"paramagnetic":"diamagnetic"}</b>.${r.bo<=0?" Bond order 0: not expected to be stable.":""}`);
        }
        draw();
      }}
  },
  gens:[
    {id:"M5C5.g.bo", title:"Bond order from the MO diagram", skill:"Count bonding and antibonding electrons", ref:"pp. 13-16",
      gen(R,d){
        const [el,q]=R.pick(pool(d)); const r=mo(el,q);
        return {prompt:`Use MO theory to find the bond order of $${spTeX(el,q)}$.`,
          answer:{type:"num",value:r.bo,abs:0.01},
          hint:"Count the electrons (valence is enough for the second row; adjust for the charge). Fill the right diagram from the bottom. Bond order $= \\tfrac12(n_b - n_a)$.",
          steps:[`${el} brings ${MO_VE[el]} ${r.p1?"":"valence "}electron${MO_VE[el]>1?"s":""}; $2\\times${MO_VE[el]}${q>0?" - "+q:q<0?" + "+(-q):""} = ${r.ne}$.`,`Diagram: ${ord(r)}.`,`$${moConfig(r)}$`,`Bonding ${r.nb}, antibonding ${r.na}: bond order ${boWork(r)}.`],
          answerTeX:boStr(r.bo), verify:{value:(r.occ.reduce((s,[k,n])=>s+LV[k].b*n,0))/2}};
      }},
    {id:"M5C5.g.magnet", title:"Paramagnetic or diamagnetic", skill:"Find unpaired electrons with Hund's rule", ref:"pp. 15-16",
      gen(R,d){
        let el,q,r; for(let t=0;t<40;t++){ [el,q]=R.pick(pool(d)); r=mo(el,q); if(d<3||["B","C"].includes(el)||r.unp!==0) break; }
        return {prompt:`According to MO theory, how many unpaired electrons does $${spTeX(el,q)}$ have, and is it paramagnetic or diamagnetic?`,
          parts:[{label:"Unpaired electrons",answer:{type:"int",value:r.unp}},{label:"Magnetism",answer:{type:"mc",options:["paramagnetic","diamagnetic"],correct:r.unp?0:1,keep:true}}],
          hint:"Use the order for that element (π2p below σ2p for Li to N; σ2p below π2p for O and F). The two π orbitals of a level fill singly before pairing (Hund).",
          steps:[`${r.ne} ${r.p1?"":"valence "}electron${r.ne===1?"":"s"}; diagram: ${ord(r)}.`,`$${moConfig(r)}$`,`${r.unp} unpaired: ${r.unp?"paramagnetic":"diamagnetic"}.`],
          answerTeX:`${r.unp} unpaired, ${r.unp?"paramagnetic":"diamagnetic"}`};
      }},
    {id:"M5C5.g.config", title:"Pick the MO configuration", skill:"Use the right energy order", ref:"pp. 14-16",
      gen(R,d){
        const p=pool(d).filter(([e])=>e!=="H"&&e!=="He"); const [el,q]=R.pick(d===1?p:p.concat([["B",0],["C",0],["B",0],["C",0]]));
        const r=mo(el,q); const right=moConfig(r);
        const ans=mcA([`$${right}$`,`${r.ne} valence electrons in the order for ${r.mixed?"Li₂ to N₂":"O₂ and F₂"}, Hund's rule for the π pair.`],R.shuffle(wrongConfigs(r)));
        return {prompt:`Which is the ground-state MO configuration of $${spTeX(el,q)}$? (KK stands for $(\\sigma_{1s})^2(\\sigma^*_{1s})^2$.)`, answer:ans,
          hint:"Count valence electrons, choose the diagram for the element, fill from the bottom, one electron in each π orbital before pairing.",
          steps:[`${r.ne} valence electrons.`,`Order: ${ord(r)}.`,`$${right}$`],
          answerTeX:`$${right}$`};
      }},
    {id:"M5C5.g.rank", title:"Rank species by bond order, length or strength", skill:"Bond order → bond length and energy", ref:"pp. 13-16",
      gen(R,d){
        let S; for(let t=0;t<100;t++){ const el=R.pick(["B","C","N","O","F","Li","He","H"]); const qs=R.shuffle([-2,-1,0,1,2]).slice(0,3); S=qs.map(q=>[el,q,mo(el,q)]); if(S.every(x=>x[2].ne>=1&&!x[2].over&&x[2].bo>0)&&new Set(S.map(x=>x[2].bo)).size===3&&(d>1||qs.every(q=>Math.abs(q)<=1))) break; }
        if(!(S.every(x=>x[2].ne>=1&&!x[2].over&&x[2].bo>0)&&new Set(S.map(x=>x[2].bo)).size===3)) S=[1,0,-1].map(q=>["O",q,mo("O",q)]);
        const what=d===1?"bo":R.pick(["bo","len","str"]);
        const sorted=S.slice().sort((a,b)=>what==="len"?b[2].bo-a[2].bo:a[2].bo-b[2].bo);
        const lab=x=>`$${spTeX(x[0],x[1])}$`; const seq=arr=>arr.map(lab).join(" < ");
        const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].map(p=>p.map(i=>sorted[i]));
        const right=seq(sorted); const head={bo:"lowest to highest bond order",len:"shortest to longest bond",str:"weakest to strongest bond"}[what];
        const ans=mcA([right,S.map(x=>`${lab(x)}: bond order ${boStr(x[2].bo)}`).join("; ")+"."],perms.slice(1).map(p=>[seq(p),"Work out each bond order: "+S.map(x=>`${lab(x)} ${boStr(x[2].bo)}`).join(", ")+(what==="len"?". Higher bond order, shorter bond.":what==="str"?". Higher bond order, stronger bond.":".")]));
        return {prompt:`Use MO theory to rank these species from ${head}: ${R.shuffle(S).map(lab).join(", ")}.`, answer:ans,
          hint:"Find each bond order with $\\tfrac12(n_b-n_a)$. Higher bond order means a shorter and stronger bond (Module 4, p. 16).",
          steps:S.map(x=>`${lab(x)}: ${x[2].ne} electrons, bond order ${boWork(x[2])}.`).concat([`${head[0].toUpperCase()+head.slice(1)}: ${right}.`]),
          answerTeX:right};
      }},
    {id:"M5C5.g.change", title:"Add or remove an electron", skill:"Which MO changes, and what happens to the bond", ref:"p. 16",
      gen(R,d){
        const el=R.pick(d===1?["N","O","F","C"]:["B","C","N","O","F","Li","H"]); const add=R.int(0,1)===1;
        const r=mo(el,0), r2=mo(el,add?-1:1); const h=homo(r);
        let k; if(add){ k=null; for(const [kk,n] of r.occ){ if(n<LV[kk].cap){ k=kk; break; } } } else k=h;
        const NM={s1:"\\sigma_{1s}",s1x:"\\sigma^*_{1s}",s2:"\\sigma_{2s}",s2x:"\\sigma^*_{2s}",p:"\\pi_{2p}",sp:"\\sigma_{2p}",px:"\\pi^*_{2p}",spx:"\\sigma^*_{2p}"};
        const eff=r2.bo>r.bo?"increases":r2.bo<r.bo?"decreases":"stays the same";
        const ANS=[`${eff==="increases"?"stronger":eff==="decreases"?"weaker":"the same strength"}`];
        return {prompt:`$\\ce{${el}2}$ ${add?"gains":"loses"} one electron to form $${spTeX(el,add?-1:1)}$. ${add?"Which MO does the added electron enter":"Which MO is the electron removed from"}, what is the new bond order, and is the bond stronger or weaker than in $\\ce{${el}2}$?`,
          parts:[{label:"MO",answer:{type:"mc",options:["$\\sigma_{2s}$","$\\sigma^*_{2s}$","$\\pi_{2p}$","$\\sigma_{2p}$","$\\pi^*_{2p}$","$\\sigma^*_{2p}$","$\\sigma_{1s}$","$\\sigma^*_{1s}$"].filter(o=>r.p1?/1s/.test(o):!/1s/.test(o)),correct:["s2","s2x","p","sp","px","spx","s1","s1x"].filter(x=>r.p1?/1/.test(x):!/1/.test(x)).indexOf(k),keep:true}},
                 {label:"New bond order",answer:{type:"num",value:r2.bo,abs:0.01}},
                 {label:"Bond compared with the neutral molecule",answer:{type:"mc",options:["stronger","weaker","the same strength"],correct:eff==="increases"?0:eff==="decreases"?1:2,keep:true}}],
          hint:add?"An added electron goes into the lowest MO with room (a half-filled π pair counts as room).":"A removed electron comes out of the highest occupied MO (the HOMO).",
          steps:[`$\\ce{${el}2}$: $${moConfig(r)}$, bond order ${boStr(r.bo)}.`,add?`The lowest MO with room is $${NM[k]}$ (${LV[k].b>0?"bonding":"antibonding"}).`:`The HOMO is $${NM[k]}$ (${LV[k].b>0?"bonding":"antibonding"}).`,`$${spTeX(el,add?-1:1)}$: bond order ${boWork(r2)}.`,`Bond order ${eff}, so the bond is ${ANS[0]} (higher bond order, shorter and stronger).`],
          answerTeX:`$${NM[k]}$; bond order ${boStr(r2.bo)}; ${ANS[0]}`};
      }}
  ],
  exam:[
    {id:"M5C5.q1", ref:"pp. 14-15", q:"What is the ground-state MO configuration of $\\ce{N2+}$?", opts:[
      ["$\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^2(\\pi_{2p})^2(\\sigma_{2p})^1$",true,"9 valence electrons, $\\ce{Li2}$ to $\\ce{N2}$ order: the last one goes into $\\sigma_{2p}$."],
      ["$\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p})^2(\\pi_{2p})^2(\\pi_{2p})^1$",false,"That is the $\\ce{O2}$/$\\ce{F2}$ order. N uses the first diagram."],
      ["$\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^2(\\pi_{2p})^2(\\sigma_{2p})^2$",false,"That is $\\ce{N2}$ (10 valence electrons)."],
      ["$\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^1(\\pi_{2p})^2(\\pi_{2p})^2(\\sigma_{2p})^2$",false,"Electrons are removed from the highest occupied MO, $\\sigma_{2p}$, not from $\\sigma^*_{2s}$."],
      ["$\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^2(\\pi_{2p})^2(\\pi^*_{2p})^1$",false,"$\\sigma_{2p}$ is below $\\pi^*_{2p}$ and still has room."]]},
    {id:"M5C5.q2", ref:"pp. 14-15", q:"According to MO theory, which of these molecules is paramagnetic?", opts:[["$\\ce{B2}$",true,"6 valence electrons: the last two go one each into the two $\\pi_{2p}$ (Hund). 2 unpaired (Example 5-3)."],["$\\ce{C2}$",false,"8 valence electrons fill both $\\pi_{2p}$: all paired (p. 15)."],["$\\ce{N2}$",false,"10 valence electrons, all paired."],["$\\ce{F2}$",false,"14 valence electrons, $\\pi^*_{2p}$ full: all paired."],["$\\ce{Li2}$",false,"$(\\sigma_{2s})^2$: paired."]]},
    {id:"M5C5.q3", ref:"pp. 13-16", q:"Rank $\\ce{O2+}$, $\\ce{O2}$, $\\ce{O2-}$ and $\\ce{O2^2-}$ from shortest to longest O–O bond.", opts:[["$\\ce{O2+}$ < $\\ce{O2}$ < $\\ce{O2-}$ < $\\ce{O2^2-}$",true,"Bond orders 2.5, 2, 1.5, 1. Each added electron goes into $\\pi^*_{2p}$; higher bond order, shorter bond."],["$\\ce{O2^2-}$ < $\\ce{O2-}$ < $\\ce{O2}$ < $\\ce{O2+}$",false,"Reversed: more antibonding electrons, lower bond order, longer bond."],["$\\ce{O2}$ < $\\ce{O2+}$ < $\\ce{O2-}$ < $\\ce{O2^2-}$",false,"Removing an electron from $\\pi^*_{2p}$ raises the bond order to 2.5."],["All four have the same bond length.",false,"The bond orders differ: 2.5, 2, 1.5, 1."],["$\\ce{O2-}$ < $\\ce{O2^2-}$ < $\\ce{O2}$ < $\\ce{O2+}$",false,"Work out each bond order: 1.5, 1, 2, 2.5."]]},
    {id:"M5C5.q4", ref:"p. 13", q:"Which species is not expected to be stable according to MO theory?", opts:[["$\\ce{Be2}$",true,"$(\\sigma_{2s})^2(\\sigma^*_{2s})^2$: bond order 0."],["$\\ce{Li2}$",false,"Bond order 1."],["$\\ce{He2+}$",false,"$(\\sigma_{1s})^2(\\sigma^*_{1s})^1$: bond order 0.5, greater than zero."],["$\\ce{H2-}$",false,"Three electrons: bond order 0.5."],["$\\ce{B2}$",false,"Bond order 1 (Example 5-3)."]]},
    {id:"M5C5.q5", ref:"pp. 14-16", multi:true, q:"Which species are paramagnetic according to MO theory? Select all that apply.", opts:[["$\\ce{O2}$",true,"Two unpaired electrons in $\\pi^*_{2p}$ (Example 5-4)."],["$\\ce{C2^2-}$",false,"10 valence electrons, like $\\ce{N2}$: all paired."],["$\\ce{N2-}$",true,"11 valence electrons: one in $\\pi^*_{2p}$."],["$\\ce{F2}$",false,"All paired."],["$\\ce{C2+}$",true,"7 valence electrons: $(\\pi_{2p})^2(\\pi_{2p})^1$, one unpaired."]]},
    {id:"M5C5.q6", ref:"p. 14", q:"Which statement about the MO energy diagrams for second-row diatomics is correct?", opts:[["In $\\ce{O2}$ and $\\ce{F2}$, $\\sigma_{2p}$ is lower in energy than $\\pi_{2p}$; in $\\ce{B2}$, $\\ce{C2}$ and $\\ce{N2}$, $\\pi_{2p}$ is lower.",true,"The two diagrams on p. 14."],["In every second-row diatomic, $\\sigma_{2p}$ is lower than $\\pi_{2p}$.",false,"That holds only for $\\ce{O2}$ and $\\ce{F2}$."],["In $\\ce{N2}$, $\\pi^*_{2p}$ is lower than $\\sigma_{2p}$.",false,"Antibonding $\\pi^*_{2p}$ is above both bonding 2p levels in both diagrams."],["$\\sigma^*_{2s}$ is higher in energy than $\\pi_{2p}$.",false,"MOs from 2s are below those from 2p (p. 14)."],["The $\\sigma_{1s}$ and $\\sigma^*_{1s}$ electrons add 1 to the bond order.",false,"They cancel: 2 bonding and 2 antibonding."]]},
    {id:"M5C5.q7", ref:"p. 16", q:"$\\ce{N2}$ loses one electron to form $\\ce{N2+}$. Which statement is correct?", opts:[["The electron comes from the bonding $\\sigma_{2p}$, so the bond order drops from 3 to 2.5 and the bond gets longer.",true,"$\\sigma_{2p}$ is the HOMO of $\\ce{N2}$."],["The electron comes from $\\pi^*_{2p}$, so the bond order rises to 3.5.",false,"$\\ce{N2}$ has no electrons in $\\pi^*_{2p}$."],["The bond order stays at 3 because only core electrons change.",false,"Ionization removes the highest-energy (valence) electron."],["The electron comes from $\\sigma_{2p}$, so the bond gets shorter.",false,"Removing a bonding electron lowers the bond order: longer, weaker bond."],["$\\ce{N2+}$ is diamagnetic.",false,"9 valence electrons: one is unpaired."]]},
    {id:"M5C5.q8", ref:"p. 16", q:"How does the first ionization energy of $\\ce{F2}$ compare with that of an F atom, according to MO theory?", opts:[["Less: the electron removed from $\\ce{F2}$ is in $\\pi^*_{2p}$, which is higher in energy than the F 2p orbital.",true,"Same reasoning as Example 5-4(f) for $\\ce{O2}$: a higher-energy electron is easier to remove."],["Greater: the electron removed from $\\ce{F2}$ is in a bonding MO below the F 2p orbital.",false,"The HOMO of $\\ce{F2}$ is antibonding $\\pi^*_{2p}$."],["Equal: both remove a 2p electron.",false,"In $\\ce{F2}$ the electron is in an MO, not an atomic 2p."],["Greater, because $\\ce{F2}$ has more electrons.",false,"The energy of the orbital the electron leaves decides it."],["It cannot be compared with MO theory.",false,"Example 5-4(f) compares exactly this for $\\ce{O2}$."]]}
  ],
  steps:[
    {type:"read", title:"Two energy orders to memorize", ref:"p. 14", body:"<p>The notes give two MO diagrams for homonuclear diatomics up to $\\ce{F2}$. Both put MOs from 1s lowest, then 2s, then 2p, and each antibonding MO above its bonding partner. They differ in one swap:</p><div class=\"box def\"><b class=\"t\">$\\ce{Li2}$, $\\ce{Be2}$, $\\ce{B2}$, $\\ce{C2}$, $\\ce{N2}$ (p. 14)</b>$\\sigma_{1s}<\\sigma^*_{1s}<\\sigma_{2s}<\\sigma^*_{2s}<\\pi_{2p}<\\sigma_{2p}<\\pi^*_{2p}<\\sigma^*_{2p}$</div><div class=\"box def\"><b class=\"t\">$\\ce{O2}$ and $\\ce{F2}$ (p. 14)</b>$\\sigma_{1s}<\\sigma^*_{1s}<\\sigma_{2s}<\\sigma^*_{2s}<\\sigma_{2p}<\\pi_{2p}<\\pi^*_{2p}<\\sigma^*_{2p}$</div><p>The π levels are each a pair of orbitals with the same energy (the x and y pair). Ions use the diagram of their element: $\\ce{C2-}$ uses the first, $\\ce{O2+}$ the second.</p>"},
    {type:"read", title:"Five steps to fill a diagram", ref:"p. 15", body:"<ol><li>Electrons each atom brings (valence only is fine: the 1s core, KK, cancels).</li><li>Total, adjusted for charge: subtract for +, add for −.</li><li>Pick the diagram for the element.</li><li>Fill from the bottom: two per orbital with opposite spins (Pauli); in a π pair, one each before pairing (Hund).</li><li>Write the configuration and the bond order $\\tfrac12(n_b-n_a)$.</li></ol><p>Count unpaired electrons as you go: any unpaired electron means <b>paramagnetic</b>; all paired means <b>diamagnetic</b>.</p>"},
    {type:"explore", title:"Build MO diagrams", fig:"diagram", ref:"pp. 14-16", body:"<p>Start with $\\ce{B2}$ and $\\ce{C2}$ (Example 5-3), then $\\ce{O2}$ (Example 5-4). Then change the charge on $\\ce{O2}$ and watch the bond order: 2.5 for $\\ce{O2+}$, 1.5 for $\\ce{O2-}$, 1 for $\\ce{O2^2-}$. Try $\\ce{Be2}$ and $\\ce{Ne2}$ for bond order 0.</p>"},
    {type:"example", title:"Configurations of Li2, Be2 and N2", ref:"p. 15 (like Example 5-3)", ex:{q:"Write the valence MO configuration and bond order of $\\ce{Li2}$, $\\ce{Be2}$ and $\\ce{N2}$, and say which are paramagnetic.", steps:[
      {t:"All three use the first diagram: $\\sigma_{2s},\\ \\sigma^*_{2s},\\ \\pi_{2p}\\ (\\times2),\\ \\sigma_{2p},\\ \\ldots$",why:"Li to N (p. 14)."},
      {t:"$\\ce{Li2}$: 2 valence electrons. $\\mathrm{KK}(\\sigma_{2s})^2$. Bond order $\\tfrac12(2-0)=1$. Diamagnetic.",why:"Both electrons pair in $\\sigma_{2s}$."},
      {t:"$\\ce{Be2}$: 4. $\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2$. Bond order $\\tfrac12(2-2)=0$: not expected to be stable.",why:"The antibonding pair cancels the bonding pair (p. 13)."},
      {t:"$\\ce{N2}$: 10. $\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^2(\\pi_{2p})^2(\\sigma_{2p})^2$. Bond order $\\tfrac12(8-2)=3$. Diamagnetic.",why:"Matches N≡N from the Lewis structure."}],
      ans:"$\\ce{Li2}$: bond order 1. $\\ce{Be2}$: 0 (unstable). $\\ce{N2}$: 3. All three diamagnetic. (From the notes: $\\ce{B2}$ bond order 1, paramagnetic; $\\ce{C2}$ bond order 2, diamagnetic.)"}},
    {type:"mcq", title:"Why B2 is paramagnetic", q:"$\\ce{B2}$ has 6 valence electrons. Why is it paramagnetic?", opts:[["Its last two electrons go one each into the two $\\pi_{2p}$ orbitals, which have the same energy.",true,"Hund's rule; $\\pi_{2p}$ is below $\\sigma_{2p}$ for boron (Example 5-3)."],["Its last two electrons pair up in $\\sigma_{2p}$.",false,"That would make it diamagnetic, and uses the $\\ce{O2}$ order. For B, $\\pi_{2p}$ comes first."],["It has an odd number of electrons.",false,"6 valence (10 total) is even."],["Its bond order is 0.",false,"Bond order is 1."]], after:"This is why the order matters: with the $\\ce{O2}$ order, $\\ce{B2}$ would come out diamagnetic. Experiment says paramagnetic."},
    {type:"try", title:"Bond order", gen:"M5C5.g.bo"},
    {type:"try", title:"Paramagnetic or diamagnetic?", gen:"M5C5.g.magnet"},
    {type:"read", title:"Oxygen: the case VB theory gets wrong", ref:"p. 16", body:"<p>The Lewis structure of $\\ce{O2}$ has every electron paired, but liquid oxygen sticks to a magnet. MO theory explains it. With 12 valence electrons in the $\\ce{O2}$ order:</p>$$\\begin{aligned}&\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p})^2\\\\ &(\\pi_{2p})^2(\\pi_{2p})^2(\\pi^*_{2p})^1(\\pi^*_{2p})^1\\end{aligned}$$<p>The last two electrons sit alone in the two $\\pi^*_{2p}$ orbitals: paramagnetic. Bond order $\\tfrac12(8-4)=2$, the same double bond as the Lewis structure.</p><ul><li>Add an electron ($\\ce{O2-}$): it goes into $\\pi^*_{2p}$, antibonding. Bond order 1.5: less stable.</li><li>Remove one ($\\ce{O2+}$): it comes out of $\\pi^*_{2p}$. Bond order 2.5: more stable.</li><li>First ionization energy: the electron leaves $\\pi^*_{2p}$, which is higher in energy than an O atom's 2p, so it is easier to remove. IE of $\\ce{O2}$ < IE of O.</li></ul>"},
    {type:"try", title:"Choose the configuration", gen:"M5C5.g.config"},
    {type:"read", title:"Bond order, length and strength", ref:"p. 16", body:"<p>Higher bond order means a shorter, stronger bond (Module 4, p. 16). So with MO bond orders you can rank species you can't draw a simple Lewis structure for, like $\\ce{C2+}$ (1.5), $\\ce{C2}$ (2) and $\\ce{C2-}$ (2.5).</p><p>The quick rule for adding or removing an electron: if it goes into (or comes out of) a <b>bonding</b> MO, the bond order moves by +½ (or −½); for an <b>antibonding</b> MO, the other way.</p>"},
    {type:"try", title:"Rank by bond order, length or strength", gen:"M5C5.g.rank"},
    {type:"firstline", title:"Find the first mistake", q:"A student works out $\\ce{C2-}$:", lines:["C brings 4 valence electrons, so $\\ce{C2-}$ has $8 + 1 = 9$.","Carbon uses the $\\ce{O2}$ order: $\\sigma_{2s},\\ \\sigma^*_{2s},\\ \\sigma_{2p},\\ \\pi_{2p}$.","So $\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\sigma_{2p})^2(\\pi_{2p})^2(\\pi_{2p})^1$.","Bond order $\\tfrac12(7-2)=2.5$."], wrong:1, why:"C is in the $\\ce{Li2}$ to $\\ce{N2}$ group: $\\pi_{2p}$ is below $\\sigma_{2p}$. Correct: $\\mathrm{KK}(\\sigma_{2s})^2(\\sigma^*_{2s})^2(\\pi_{2p})^2(\\pi_{2p})^2(\\sigma_{2p})^1$. The bond order (2.5) comes out the same, but the unpaired electron is in $\\sigma_{2p}$."},
    {type:"try", title:"Add or remove an electron", gen:"M5C5.g.change"},
    {type:"formulas", title:"Rules to know"}
  ]
});
})();
