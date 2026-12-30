// Giro Hardware Intelligence v0.3. Regras em precos/ghi/MUDANCAS_V03.md. Não prevê FPS: compara posição de peças com a exigência do objetivo.
import {version,cpus,gpus,games,storage} from "../../motor/catalog.mjs";
export {version,cpus,gpus,games,storage};
export const presets=["performance","baixo","medio","alto","ultra"],resolutions=[720,1080,1440,2160],fpsOptions=[30,60,120,144,165,240,360],modos=["nativo","up","fg"];
const Q={performance:0,baixo:0,medio:1,alto:2,ultra:3},L15=Math.log(1.5),MAXC=Math.max(...cpus.map(x=>x.hi)),MAXG=Math.max(...gpus.map(x=>x.hi));
const byId=(l,i)=>l.find(x=>x.id===i),uniq=a=>[...new Set(a)],pos=n=>typeof n==="number"&&Number.isFinite(n)&&n>0,ordem=m=>modos.indexOf(m);
const LV=x=>({resolution:x.resolution,q:Q[x.preset],fps:x.fps}),le=(a,b)=>a.resolution<=b.resolution&&a.q<=b.q&&a.fps<=b.fps;
const marca=x=>/^GeForce/.test(x.name)?"nv":/^Radeon|^AMD/.test(x.name)?"amd":"intel";
const fisico=["cpu","gpu"];
// ---------- modo de imagem: só vale se o jogo e a placa aceitam ----------
export function modoReal(game,g,modo,comp){
 if(modo==="fg"&&comp)modo="up"; // quadro gerado aumenta a latência: não conta como meta competitiva
 const u=game.up||{},n=g?.name||"",v=g?marca(g):"",rtx=+(n.match(/RTX (\d)0/)||[])[1]||0,rx=+(n.match(/RX (\d)\d{3}/)||[])[1]||0;
 if(modo==="fg"){if(g&&((rtx>=4&&u.dlssFg)||(u.fsrFg&&(rtx||rx>=6||/Arc/.test(n)))||(/Arc/.test(n)&&u.xessFg)))return "fg";modo="up";}
 if(modo==="up"){if(g&&((rtx&&u.dlss)||u.fsr||(v==="intel"&&u.xess)))return "up";return "nativo";}
 return "nativo";
}
// ---------- exigência ----------
const interp=(c,f)=>{const F=fpsOptions;if(f<=F[0])return c[0];for(let i=1;i<F.length;i++)if(f<=F[i])return c[i-1]+(c[i]-c[i-1])*Math.log(f/F[i-1])/Math.log(F[i]/F[i-1]);return c.at(-1)};
const menor=r=>resolutions[Math.max(0,resolutions.indexOf(r)-1)];
const pesoDe=p=>p.g+p.q[1];
function bruto(game,o){
 const p=game.perfil,q=Q[o.preset],fps=o.modo==="fg"?Math.max(o.fps/2,30):o.fps,res=o.modo==="nativo"?o.resolution:menor(o.resolution);
 const g=p.g+(o.preset==="performance"?p.perf||0:q?p.q[q-1]:0)+({720:-.7,1080:0,1440:p.r[0],2160:p.r[1]})[res]+p.k*Math.log(fps/60)/L15+({nativo:0,up:.12,fg:.25})[o.modo];
 let vram=p.vm;const x=pesoDe(p); // memória de vídeo estimada pela resolução e qualidade
 if(o.resolution===1440&&q>=2)vram=Math.max(vram,x>3.15?8:6);if(o.resolution===2160)vram=Math.max(vram,q>=2&&x>3.15?12:8);if(q===3&&x>3.15)vram=Math.max(vram,8);
 return {gpu:Math.max(g,p.gm-(o.resolution===720?.7:0)),cpu:interp(p.c,fps)+(q>=2?p.cq:0),ram:o.fps<=30&&q===0?p.ram[0]:p.ram[1],vram,storage:p.ssd};
}
const classeCit=(ids,l,mk)=>{let v=(ids||[]).map(i=>byId(l,i)).filter(Boolean);if(mk){const m=v.filter(x=>marca(x)===mk);if(m.length)v=m;else return v.length?Math.max(...v.map(x=>x.lo)):null}const s=v.filter(x=>!/Arc/.test(x.name));if(s.length)v=s;return v.length?Math.min(...v.map(x=>x.lo)):null};
const passo=f=>f<=30?0:f<60?.5:f<=60?1:f<=165?2:f<=240?3:4,RP={720:0,1080:0,1440:1,2160:2},QP=[0,0,1,2],memo=new Map();
export const limpaMemo=()=>memo.clear();
const pisoVale=(l,o)=>{const e={...LV(o)};if(l.modo==="nativo"&&o.modo!=="nativo")e.resolution=menor(o.resolution);if(l.modo!=="fg"&&o.modo==="fg")e.fps=Math.max(o.fps/2,30);return le(LV(l),e)};
const tetoVale=(l,o)=>ordem(l.modo)<=ordem(o.modo)&&le(LV(o),LV(l));
function alvo(game,o,mk){
 const key=[game.id,o.resolution,o.preset,o.fps,o.rt,o.modo,o.comp,o.rt?mk:""].join("|");if(memo.has(key))return memo.get(key);
 const L=game.levels.filter(l=>!!l.rt===o.rt&&!/Path/.test(l.name)),mv=o.rt?mk:null;
 const t=o.rt?{...alvo(game,{...o,rt:false,comp:false})}:bruto(game,o);t.oficial=null;
 for(const l of L)if(pisoVale(l,o)){t.cpu=Math.max(t.cpu,classeCit(l.cpu,cpus)??0);t.gpu=Math.max(t.gpu,classeCit(l.gpu,gpus,mv)??0);t.ram=Math.max(t.ram,l.ram||0);t.vram=Math.max(t.vram,l.vram||0);t.storage=Math.max(t.storage,l.storage||0);}
 for(const l of L)if(tetoVale(l,o)){const c=classeCit(l.cpu,cpus),g=classeCit(l.gpu,gpus,mv);
  if(c!=null)t.cpu=Math.min(t.cpu,c);if(g!=null)t.gpu=Math.min(t.gpu,g);if(l.ram)t.ram=Math.min(t.ram,l.ram);
  const v=l.vram??(l.gpu?.length?Math.min(...l.gpu.map(i=>byId(gpus,i)?.vram??99)):null);if(v!=null)t.vram=Math.min(t.vram,v);if(l.storage!=null)t.storage=Math.min(t.storage,Math.max(l.storage,game.perfil.ssd));
  if(!t.oficial||le(LV(l),LV(t.oficial)))t.oficial=l;}
 const passos=(l,so)=>Math.min(4,Math.max(0,passo(o.fps)-passo(l.fps))+(so?0:Math.max(0,RP[o.resolution]-RP[l.resolution])+Math.max(0,QP[Q[o.preset]]-QP[Q[l.preset]])));
 let d={g:4,c:4,ass:1};for(const l of L){const e={g:passos(l),c:passos(l,true),ass:l.ass??1};if(e.g+e.ass<d.g+d.ass)d=e;}if(t.oficial)d={g:0,c:0,ass:Math.min(...L.filter(l=>tetoVale(l,o)).map(l=>l.ass??1))};
 t.duvida=d;t.tolG=.09*d.g+.1*d.ass;t.tolC=.09*d.c+.1*d.ass;if(o.comp)t.cpu+=.34; // jogo competitivo cobra folga para o FPS não cair na hora da briga
 t.rtSolto=o.rt&&!t.oficial;memo.set(key,t);return t;
}
// piso de cada peça: abaixo do mínimo citado pelo estúdio é limitação clara
const pisoJogo=(game,k)=>{const l=game.levels.find(x=>!x.rt&&(x[k]||[]).length);return l?Math.min(...l[k].map(i=>byId(k==="cpu"?cpus:gpus,i).lo)):k==="gpu"?game.perfil.gm:null};
const citado=(game,o,k,id,nome)=>game.levels.filter(l=>!!l.rt===o.rt&&!/Path/.test(l.name)&&tetoVale(l,o)&&((l[k+"Exact"]||l[k]||[]).includes(id)||(l[k+"Names"]||[]).includes(nome))).sort((a,b)=>(a.ass??1)-(b.ass??1))[0];
function compara(game,o,k,x,mk){ // sim | nao | null
 const t=alvo(game,o,mk),need=t[k],max=k==="cpu"?MAXC:MAXG,tol=t[k==="cpu"?"tolC":"tolG"]+(x.nb?.1:0)+(x.igpu?.15:0),a=x.lo-need,b=x.hi-need,base={need,margem:a};
 if(need>max+1e-9&&x.hi>=max-.34)return {...base,ok:null,topo:true};
 // mesma posição de uma peça que o estúdio cita para uma meta igual ou maior, com condição publicada (inteira ou em parte): passa, com confiança baixa
 if(k==="gpu"&&t.oficial&&t.duvida.ass<1&&x.lo>=(classeCit(t.oficial.gpu,gpus)??99)-1e-9&&a>=-1e-9&&!t.rtSolto&&!x.nb&&!x.igpu&&a<tol)return {...base,ok:true,conf:"baixa",equivale:t.oficial.name};
 if(a>=tol-1e-9&&!t.rtSolto)return {...base,ok:true,conf:a>=tol+.3+.05*t.duvida.g?"media":"baixa"};
 if(b<-tol-1e-9)return {...base,ok:false,gap:-b,conf:-b>=tol+.3?"media":"baixa"};
 return {...base,ok:null};
}
const metasAte=o=>{const r=[],g=LV(o);for(const resolution of resolutions)for(const preset of o.preset==="performance"?["performance"]:presets.slice(1))for(const fps of fpsOptions){const n={...o,resolution,preset,fps};if(le(LV(n),g)&&!le(g,LV(n)))r.push(n)}return r};
function julga(game,o,k,x,mk){const r=compara(game,o,k,x,mk);if(r.ok===null&&!r.topo&&metasAte(o).some(n=>compara(game,n,k,x,mk).ok===false))return {...r,ok:false,gap:Math.max(.1,-r.margem),conf:"baixa"};return r}
// FPS que cada peça sustentaria na régua do jogo. Uso interno, só para dizer quem limita primeiro. Nunca é mostrado.
function folego(game,o,k,x){let f=20;for(let i=20;i<=600;i*=1.03){if(bruto(game,{...o,fps:i})[k]>x.lo)break;f=i}return f}
export function placaDe(e){ // resolve vídeo integrado e notebook
 let g=byId(gpus,e.gpu);if(!g)return null;
 if(g.igpu){const d=e.channel==="single"?.67:e.channel==="dual"?0:.33;return {...g,lo:g.lo-(e.channel==="unknown"||!e.channel?.67:d),hi:g.hi-(e.channel==="single"?.67:0)}}
 if(g.nb&&g.tgp&&pos(e.tgp)){const p=Math.min(1,Math.max(0,(e.tgp-g.tgp[0])/Math.max(1,g.tgp[1]-g.tgp[0]))),n=g.lo+(g.hi-g.lo)*p;return {...g,lo:n,hi:n,tgpOk:true}}
 return g;
}
function analisa(e,game,o){
 const c=byId(cpus,e.cpu),g=placaDe(e),s=byId(storage,e.storage),mk=g?marca(g):null,t=alvo(game,o,mk),P={},I=[],semDado=[],av=[];
 const opc=[],add=(part,severity,gap,reason,fact,conf,vram)=>I.push({part,severity,gap,reason,fact,conf,vram:!!vram});
 const nivelPub=k=>game.levels.filter(l=>!!l.rt===o.rt&&!/Path/.test(l.name)&&pisoVale(l,o)&&l[k]).sort((a,b)=>b[k]-a[k]||(a.ass??1)-(b.ass??1))[0];
 for(const [k,x,id,nome] of [["cpu",c,e.cpu,e.cpuName],["gpu",g,e.gpu,e.gpuName]]){
  const ci=citado(game,o,k,id,nome),txt=k==="cpu"?"Processador":g?.igpu?"Vídeo integrado":"Placa de vídeo";
  if(k==="gpu"&&g?.cpuId&&g.cpuId!==e.cpu)semDado.push("vídeo integrado incompatível com o processador selecionado");
  if(ci&&!(k==="gpu"&&o.rt&&g&&!g.rt)&&!(e.igpu&&e.channel==="single")){P[k]={ok:true,conf:o.comp||ci.ass===1?"baixa":ci.ass?"media":"alta",citado:ci.name};continue;}
  if(!x){semDado.push(k==="cpu"?"processador":e.igpu?"vídeo integrado":"modelo exato da placa de vídeo");continue;}
  if(k==="gpu"&&o.rt&&!x.rt){P.gpu={ok:false,conf:"alta"};add("gpu","required",3,x.igpu?"Este vídeo integrado não tem Ray Tracing útil para jogo.":"Sua placa não tem Ray Tracing por hardware.",false,"alta");continue;}
  const r=julga(game,o,k,x,mk);P[k]=r;
  if(r.ok===false){const p=pisoJogo(game,k),abaixo=p!=null&&x.hi<p-.01&&!(k==="gpu"&&o.modo!=="nativo"),grave=r.gap>=.95||abaixo&&r.gap>=.3;
   add(k,grave?"required":"near",r.gap,`${txt} abaixo da faixa que estimamos para este objetivo${abaixo?" e do mínimo que o estúdio cita":""}.`,false,r.conf);}
 }
 const vram=g&&!g.igpu?g.vram??e.gpuVram:e.igpu?null:e.gpuVram??null;
 if(vram!=null&&vram<t.vram){const l=nivelPub("vram"),fato=!!l&&vram<l.vram;
  if(P.gpu?.citado){if(fato)av.push(`O estúdio cita a sua placa, mas também pede ${l.vram} GB de VRAM: se faltar memória, reduza as texturas.`);}
  else if(fato||t.vram-vram>=2){const cf=fato?(l.ass===1?"media":"alta"):"baixa",gr=fato&&vram<(game.perfil.vm||0)||t.vram-vram>=4;P.gpu={...P.gpu,ok:false,conf:cf};add("gpu",gr?"required":"near",fato?.6:.3,fato?`VRAM de ${vram} GB, abaixo dos ${l.vram} GB que o estúdio pede.`:`VRAM de ${vram} GB pode faltar nesta resolução e qualidade (estimativa: ${t.vram} GB). Reduzir as texturas costuma resolver.`,fato,cf,true);}
 }
 if(!pos(e.ram))semDado.push("capacidade de RAM");
 else if(pos(e.maxRam)&&e.ram>e.maxRam)semDado.push("RAM informada acima do máximo declarado da placa-mãe");
 else{
  if(e.ram>=16&&e.ram<t.ram&&e.ram>=(game.levels[0]?.ram||0)){const l=nivelPub("ram");P.ram={ok:true,conf:"media"};opc.push({part:"ram",cat:"fluidez",tipo:"recomendado",alvo:t.ram,texto:`O estúdio recomenda ${t.ram} GB de RAM${l?` no nível "${l.name}"`:""}. Com ${e.ram} GB você passa do mínimo. Mais memória pode reduzir engasgos, mas não prometemos FPS médio maior.`});}
  else if(e.ram<t.ram){const l=nivelPub("ram"),fato=!!l&&e.ram<l.ram,min=game.levels[0]?.ram||0;add("ram",e.ram<min?"required":"near",e.ram<min?1.5:.7,e.ram<min?`RAM de ${e.ram} GB, abaixo do mínimo de ${min} GB que o estúdio exige.`:fato?`RAM de ${e.ram} GB, abaixo dos ${l.ram} GB que o estúdio recomenda.`:`RAM de ${e.ram} GB, abaixo dos ${t.ram} GB que estimamos para este objetivo.`,fato,fato?(l.ass===1&&e.ram>=min?"media":"alta"):"baixa");P.ram={ok:false};}
  if(e.channel==="single"&&P.ram?.ok!==false&&(e.igpu||g?.igpu||game.perfil.dual)){add("ram","near",.3,"Um pente só (canal único) pode limitar, principalmente com vídeo integrado.",false,"baixa");P.ram={ok:false};}
  else P.ram??={ok:true,conf:"alta"};
  if(e.channel==="single")av.push("Coloque um segundo pente igual ao seu, se a placa-mãe aceitar: a memória passa a trabalhar em dois canais.");
  else if(e.channel!=="dual")av.push("Confirme se a memória está em dois canais (dois pentes): você não informou.");
 }
 if(e.ddr!=null&&c?.ddr&&+e.ddr!==c.ddr)semDado.push("geração de RAM incompatível com a plataforma selecionada");
 const G={};for(const i of I){const a=G[i.part];if(!a)G[i.part]={...i,reasons:[i.reason]};else{a.reasons.push(i.reason);a.gap=Math.max(a.gap,i.gap);if(i.severity==="required")a.severity="required";a.vram=a.vram&&i.vram;if(i.fact){a.fact=true;a.conf=i.conf}}}
 // quem limita primeiro: exigência de instalação, depois memória mínima, depois a peça que sustenta menos na régua do jogo
 const fo={cpu:c&&folego(game,o,"cpu",c),gpu:g&&folego(game,o,"gpu",g)},pr=i=>i.part==="ram"?(i.severity==="required"?1:7):i.severity==="required"?2:6;
 const issues=Object.values(G).sort((a,b)=>pr(a)-pr(b)||(fo[a.part]||0)-(fo[b.part]||0)||b.gap-a.gap);
 for(const i of issues)i.cat=i.part==="ram"&&!/Um pente só/.test(i.reasons.join())||i.vram?"fluidez":"desempenho";
 return {opc,t,P,issues,semDado:uniq(semDado),av:uniq(av),c,g,s,fo};
}
// ---------- upgrade ----------
const KITS={3:[8,16],4:[8,16,32,64],5:[16,32,48,64]},PLAT=["AM4","AM5","LGA1700","LGA1851"],TETO=1.34,GANHO_PLACA=.6,GANHO_PLATAFORMA=.9; // ganho mínimo, em classes: é critério de preferência, não bloqueio (exceções em filtra)
const vale=(o,id)=>o.id===id&&pos(o.price)&&o.currency==="BRL"&&Number.isFinite(Date.parse(o.asOf))&&Date.parse(o.asOf)<=Date.now()+864e5;
const cabe=(ddr,n)=>(KITS[ddr]||KITS[4]).find(v=>v>=n)||null;
function planeja(e,game,o,A,ofertas,subir,medidoAbaixo){
 const partes=A.issues.map(i=>i.part),{c,g,t}=A,preco=id=>{const v=ofertas.filter(x=>vale(x,id)).sort((a,b)=>a.price-b.price)[0];return v?v.price:null},faltam=[],pools={};const naoCompensa=[];let fora=[],kitRam=false;
 const filtra=(l0,k)=>{let l=l0.map(x=>({...x,preco:preco(x.id)}));
  // upgrade de ganho pequeno: só entra se resolve com folga, não perde VRAM e é o único ou a peça de ganho maior custa mais de 25% a mais
  const mn=Math.min(...l.filter(x=>!x.pequeno&&x.ok&&x.preco!=null&&x.nivel<=x.teto).map(x=>x.preco));
  l=l.filter(x=>!x.pequeno||x.ok&&x.preco!=null&&!x.menosVram&&mn>x.preco*1.25).map(x=>x.pequeno?{...x,excecao:mn===Infinity?"unica":"economia"}:x);
  const bons=l.filter(x=>x.ok&&x.preco!=null),dentro=bons.filter(x=>x.nivel<=x.teto);
  // nada exagerado; se tudo à venda passa do teto, fica a menor peça que resolve
  if(dentro.length||!bons.length)l=l.filter(x=>x.nivel<=x.teto);else{const m=Math.min(...bons.map(x=>x.nivel));l=l.filter(x=>x.nivel<=m+.34).map(x=>({...x,unico:true}))}
  const f=l,ok=f.filter(x=>x.ok&&x.preco!=null),lim=f.filter(x=>!x.ok&&x.preco!=null);pools[k+"Sem"]=f.filter(x=>x.preco==null&&x.ok).sort((a,b)=>a.nivel-b.nivel).slice(0,4);return ok.length?ok:lim.map(x=>({...x,edge:true}))};
 const minimo=(k,x)=>subir&&subir.part===k?x.lo+subir.classes:-9;
 if(partes.includes("gpu")){
  const l=gpus.filter(x=>!x.igpu&&!x.nb&&(!g||g.igpu||x.lo>g.hi+.01)&&(x.vram??0)>=t.vram&&(!o.rt||x.rt)).map(x=>{const n={...o,modo:modoReal(game,x,e.modo||"nativo",o.comp)},r=julga(game,n,"gpu",x,marca(x)),ci=citado(game,n,"gpu",x.id);return {x,r,ok:!!ci||r.ok===true}})
   .filter(({x,r,ok})=>(ok||r.ok===null&&!r.topo)&&x.lo>=minimo("gpu",g||x)-.05).map(({x,r,ok})=>({part:"gpu",id:x.id,name:x.name,nivel:x.lo,folga:+r.margem.toFixed(3),teto:Math.max(r.need,minimo("gpu",g||x))+TETO,vram:x.vram,pequeno:!!g&&!g.igpu&&x.lo<g.hi+GANHO_PLACA-.01,menosVram:!!g&&!g.igpu&&g.vram!=null&&x.vram<g.vram,ok,changes:{gpu:x.id,gpuName:x.name,gpuVram:x.vram,igpu:false},condicao:"Confira fonte, conectores e espaço no gabinete."}));
  pools.gpu=filtra(l,"gpu");
 }
 if(partes.includes("cpu")&&c){
  const serve=x=>{const r=julga(game,o,"cpu",x),ci=citado(game,o,"cpu",x.id);return {folga:+r.margem.toFixed(3),teto:Math.max(r.need,minimo("cpu",c))+TETO,ok:!!ci&&!o.comp||r.ok===true,passa:(ci||r.ok===true||r.ok===null&&!r.topo)&&x.lo>c.lo+.01&&x.lo>=minimo("cpu",c)-.05}};
  const temVideo=!g?.igpu||partes.includes("gpu"),M=cpus.filter(x=>!x.nb&&x.socket===c.socket&&(!Array.isArray(e.supportedCpuIds)||e.supportedCpuIds.includes(x.id))&&temVideo).map(x=>({x,...serve(x)})).filter(y=>y.passa);
  const item=(y,kit)=>({part:"cpu",id:(kit?"kit-":"")+y.x.id,name:y.x.name,nivel:y.x.lo,folga:y.folga,teto:y.teto,ok:y.ok,kit,pequeno:!!kit&&y.x.lo<c.lo+GANHO_PLATAFORMA-.01,changes:{cpu:y.x.id,cpuName:y.x.name,...(kit?{ddr:y.x.ddr,ram:Math.max(e.ram||0,cabe(y.x.ddr||4,t.ram)||t.ram),channel:"dual",maxRam:null,supportedCpuIds:null}:{})},condicao:kit?"Troca de plataforma: placa-mãe e, se preciso, memória entram na conta.":"Confirme o modelo da placa-mãe, a versão da BIOS e a lista de processadores aceitos."});
  pools.cpu=filtra(M.map(y=>item(y,false)),"cpu");
  const falta=A.issues.find(i=>i.part==="cpu");
  if(!pools.cpu.length&&falta.severity==="near"&&falta.gap<.5&&!medidoAbaixo){naoCompensa.push("cpu");fora=M.filter(y=>y.ok).map(y=>y.x.name)} // placa-mãe e memória novas por tão pouco: não vale
  else if(!pools.cpu.length){fora=M.filter(y=>y.ok).map(y=>y.x.name);kitRam=true;pools.cpu=temVideo?filtra(cpus.filter(x=>!x.nb&&PLAT.includes(x.socket)&&!M.some(y=>y.x===x)&&(x.socket!==c.socket||Array.isArray(e.supportedCpuIds))).map(x=>({x,...serve(x)})).filter(y=>y.passa&&(falta.severity==="required"&&!medidoAbaixo||y.x.lo>=c.lo+GANHO_PLATAFORMA-.01)).map(y=>item(y,true)),"cpu"):[];}
 }
 if(partes.includes("ram")&&!(kitRam&&pools.cpu?.length)){
  const D=+e.ddr,v=[3,4,5].includes(D)?cabe(D,Math.max(t.ram,e.ram||0)):null;
  pools.ram=v&&(!pos(e.maxRam)||v<=e.maxRam)?[{part:"ram",id:"ram-ddr"+D+"-"+v,name:`Kit DDR${D} de ${v} GB (2 x ${v/2} GB)`,nivel:v,ok:true,preco:preco("ram-ddr"+D+"-"+v),changes:{ram:v,channel:"dual"},condicao:"Confira os slots, o máximo da placa-mãe e o tipo de memória."}]:v||!D?[]:[];
  if(!pools.ram.length)pools.ram=[{part:"ram",id:"ram-livre",name:`Memória até ${Math.max(t.ram,e.ram||0)} GB em dois pentes iguais`,nivel:1,ok:true,preco:null,changes:{ram:Math.max(t.ram,e.ram||0),channel:"dual"},condicao:"Confira o tipo e o máximo de memória que a sua placa-mãe aceita."}];
 }
 const eco=[],ben=[];
 for(const k of partes){if(k==="ram"&&!pools.ram||naoCompensa.includes(k))continue;const p=(pools[k]||[]).slice().sort((a,b)=>(a.preco??0)-(b.preco??0)||a.nivel-b.nivel);if(!p.length){faltam.push(k);continue}
  const a=p[0];eco.push(a);
  // melhor custo-benefício: ganho útil sobre a peça atual dividido pela faixa de custo total. Folga além de 0,7 classe não conta: peça mais forte não ganha o selo só por ser mais forte.
  const de=k==="gpu"?(g?g.hi:a.nivel-1):c?.lo,util=x=>Math.min(x.folga,.7)+(x.nivel-x.folga)-de+(k==="gpu"&&(x.vram||0)>(a.vram||0)&&(o.resolution>=1440||Q[o.preset]>=2)?.2:0),faixa=x=>x.preco===a.preco?1:x.preco<=a.preco*1.25?1.25:1.5,nota=x=>util(x)/faixa(x);
    const preferida=fisico.includes(k)&&!a.edge?p.filter(x=>x!==a&&x.ok&&!x.excecao&&(a.excecao==="economia"||x.preco<=a.preco*1.25)&&util(x)>=util(a)+.3&&nota(x)>nota(a)+.01).sort((x,y)=>(a.excecao==="economia"?0:nota(y)-nota(x))||x.preco-y.preco)[0]:null;
  // Uma alternativa pode resolver a mesma meta sem ser mais rápida: respeita o mesmo filtro técnico e teto de preço.
  const equivalente = fisico.includes(k)&&a.ok&&!a.edge?p.filter(x=>x!==a&&x.ok&&!x.edge&&!x.excecao&&x.preco!=null&&x.preco<=a.preco*1.25).sort((x,y)=>x.preco-y.preco||y.nivel-x.nivel)[0]:null;
  const b=preferida || (equivalente ? {...equivalente,alternativaEquivalente:true} : null);
  ben.push(b?(b.preco>a.preco*1.25?{...b,acima:true}:b):a);}
 const lim=x=>x.map(({preco,teto,pequeno,...r})=>r),igual=eco.every((x,i)=>x===ben[i]);
 const opcoes=faltam.length||!eco.length?[]:igual?[{papel:"ambos",itens:lim(eco)}]:[{papel:"minimo",itens:lim(eco)},{papel:"beneficio",itens:lim(ben)}];
 const resta=fisico.filter(k=>A.P[k]?.ok===null&&!partes.includes(k)); // na divisa: a compra não resolve isso com certeza
 return {opcoes,faltam,fora,resta,naoCompensa,semOferta:uniq(faltam.flatMap(k=>(pools[k+"Sem"]||[]).map(x=>x.name)))};
}
function gratis(part,o,game){
 const vis=["Baixe sombras, reflexos e volumetria antes das texturas: é onde mais se ganha FPS com menos perda visual.",o.rt&&"Desligue o Ray Tracing: é o ajuste que mais alivia a placa de vídeo."];
 if(part==="gpu")return [...vis,(game.up?.dlss||game.up?.fsr||game.up?.xess)&&o.modo==="nativo"&&"Teste a reescala (DLSS, FSR ou XeSS) no modo Qualidade, se o jogo mostrar a opção para a sua placa.",o.resolution>1080&&"Teste uma resolução abaixo."];
 if(part==="cpu")return ["Feche navegador, gravação e programas em segundo plano.","Reduza densidade de personagens, distância de visão e física: baixar a resolução não ajuda o processador.","Confira no Gerenciador de Tarefas se a memória está na velocidade certa (XMP ou EXPO)."];
 if(part==="ram")return ["Feche navegador e programas em segundo plano antes de jogar."];
 if(part==="storage")return ["Se já houver SSD com espaço livre, mova o jogo para ele antes de comprar outro."];
 return vis;
}
const NF={alta:3,media:2,baixa:1},pior=a=>a.filter(Boolean).reduce((x,y)=>NF[y]<NF[x]?y:x,"alta");
function estado(A){
 const {P,issues,semDado}=A,duv=fisico.filter(k=>P[k]?.ok===null),fatos=issues.filter(i=>i.fact),lista=semDado.length?fatos:issues;
 if(!lista.length)return {status:semDado.length||duv.length?"inconclusive":"likely",lista,duv};
 const s=lista.some(i=>i.severity==="required")?"below":"near";return {status:s==="near"&&semDado.length?"inconclusive":s,lista,duv};
}
function prepara(e){
 const game=byId(games,e?.game);if(!game)return {erro:"Jogo ou edição não cadastrado."};
 if(!fpsOptions.includes(e.fps)||!resolutions.includes(e.resolution)||!presets.includes(e.preset))return {erro:"Informe FPS, resolução e qualidade válidos.",game};
 if(e.preset==="performance"&&game.perfil.perf==null)return {erro:"O Modo Performance não existe neste jogo.",game};
 if(e.rt&&!game.levels.some(l=>l.rt))return {erro:"O estúdio não publica requisitos de Ray Tracing que sirvam de base para este jogo.",game};
 const lim=game.perfil.lim,fps=lim&&e.fps>lim[0]?(fpsOptions.filter(f=>f<=lim[0]).at(-1)):e.fps,comp=!!e.comp&&!!game.perfil.comp;
 return {game,o:{resolution:e.resolution,preset:e.preset,fps,rt:!!e.rt,comp,modo:modoReal(game,byId(gpus,e.gpu),e.modo||"nativo",comp)},limitado:lim&&e.fps>lim[0]?{cap:lim[0],pedido:e.fps,avaliado:fps,texto:lim[1],tipo:lim[2]}:null};
}
function nucleo(e,ofertas=[]){
 const p=prepara(e||{});if(!Array.isArray(ofertas))ofertas=[];
 const nada={attend:"nao_da_para_afirmar",limiter:null,change:[],keep:[],unsure:["cpu","gpu"]};
 if(p.erro)return {version,status:"inconclusive",game:p.game?.name,message:p.erro,primary:null,confidence:null,issues:[],parts:{},answers:nada};
 const {game,o,limitado}=p,A=analisa(e,game,o),{P,t,semDado}=A,S=estado(A);let {status,lista}=S;
 const soVram=i=>i.vram&&i.severity==="near";let keep=Object.keys(P).filter(k=>P[k].ok===true),unsure=uniq([...fisico.filter(k=>!P[k]||P[k].ok===null)]);
 const atual=pos(e.atual)?e.atual:null,notas=[];
 if(limitado)notas.push(`${limitado.texto} Avaliamos a meta de ${o.fps} FPS. ${limitado.tipo==="confirmado"?"Nenhuma peça nova passa desse limite.":"Não indicamos compra para passar disso."}`);
 if(game.perfil.aviso&&o.fps>=game.perfil.aviso[0])notas.push(game.perfil.aviso[1]);
 if((e.modo||"nativo")!==o.modo)notas.push(e.modo==="fg"&&o.comp?"No modo competitivo não contamos geração de quadros: ela aumenta o tempo de resposta. Usamos só a reescala, se houver.":`${e.modo==="fg"?"Geração de quadros":"Reescala"} não confirmada para este jogo com esta placa. Avaliamos em ${o.modo==="up"?"reescala":"FPS nativo"}.`);
 if(o.modo==="fg")notas.push(`${o.fps} FPS na tela com geração de quadros equivalem a cerca de ${Math.round(Math.max(o.fps/2,30))} FPS reais. O comando responde no ritmo dos reais.${o.fps<=60?" Partindo de 30 reais, a resposta fica pesada: prefira 60 reais antes de ligar.":""}`);
 const base={version,game:game.name,requested:{fps:e.fps,resolution:e.resolution,preset:e.preset,rt:!!e.rt,modo:e.modo||"nativo",comp:!!e.comp},avaliado:o,limitado,opc:A.opc,notas,requirement:{cpu:+t.cpu.toFixed(2),gpu:+t.gpu.toFixed(2),ram:t.ram,vram:t.vram,storage:t.storage},official:t.oficial?{name:t.oficial.name,published:t.oficial.ass===0,parcial:t.oficial.ass===.5}:null,doubt:t.duvida,parts:P,unknown:semDado,atual};
 const alcance=()=>{const f=pr=>{let m=null;for(const fps of fpsOptions){if(game.perfil.lim&&fps>game.perfil.lim[0])break;if(estado(analisa(e,game,{...o,preset:pr,fps})).status!=="likely")break;m=fps}return m};return {mesma:f(o.preset),baixo:Q[o.preset]?f("baixo"):null}};
 const segue=()=>{const f=fisico.filter(k=>A.fo[k]);return f.length===2&&Math.abs(Math.log(A.fo.cpu/A.fo.gpu))>.18?(A.fo.cpu<A.fo.gpu?"cpu":"gpu"):null};
 // FPS que a pessoa mediu vale mais que a nossa estimativa
 if(atual&&atual>=o.fps*.97)return {...base,status:"likely",primary:null,issues:[],confidence:"informada",medido:true,message:`Você informou ${atual} FPS: o seu PC já entrega o objetivo. Nenhuma compra é necessária.`,advice:[],proximo:segue(),answers:{attend:"sim",limiter:null,change:[],keep:uniq([...fisico,"ram",...keep]),unsure:[]}};
 if(atual&&atual>=o.fps*.9)return {...base,status:"near",primary:null,issues:[],confidence:"informada",pertinho:true,opc:[...A.opc,...A.issues.filter(i=>i.part==="ram").map(i=>({part:"ram",cat:i.cat,tipo:"recomendado",alvo:t.ram,texto:i.reasons.join(" ")}))],message:`Você mediu ${atual} FPS, bem perto dos ${o.fps}. Essa diferença costuma sair com ajuste, sem trocar peça.`,
  advice:["Baixe um nível de sombras, reflexos ou volumetria: é o que mais devolve FPS.","Atualize o driver da placa de vídeo.","Olhe as temperaturas durante o jogo: calor derruba o desempenho.","Veja o uso de processador e placa: se a placa está perto de 100%, alivie a imagem; se não está, feche programas em segundo plano.","Confira se há limite de FPS ou V-Sync ligado no jogo, no driver ou no monitor.","Repare na estabilidade: quedas e engasgos incomodam mais que 2 ou 3 FPS na média."],answers:{attend:"quase",limiter:null,change:[],keep:uniq([...fisico,...keep]),unsure:[]}};
 if(atual&&status==="likely")return {...base,status:"near",primary:null,issues:[],confidence:"informada",conflito:true,message:`Pelas peças, seu PC deveria chegar ao objetivo, mas você mediu ${atual} FPS. Antes de comprar, procure a causa.`,
  advice:["Confira se o jogo usa a placa de vídeo dedicada e se o cabo do monitor está ligado nela.","Veja se há limite de FPS ou V-Sync ligado no jogo ou no driver.","Olhe a temperatura e o clock durante o jogo: poeira e fonte fraca derrubam desempenho.","Ative o XMP ou EXPO da memória e use dois pentes.","Atualize o driver da placa de vídeo e feche programas em segundo plano."],answers:{attend:"quase",limiter:null,change:[],keep,unsure}};
 if(!lista.length&&!atual||!lista.length&&semDado.length){
  if(status==="inconclusive")return {...base,status,primary:null,confidence:null,issues:[],alcance:semDado.length?null:alcance(),message:semDado.length?"Falta identificar uma peça para concluir com segurança.":fisico.some(k=>P[k]?.topo)?"O objetivo passa da peça mais forte da nossa base. Não extrapolamos.":"Seu PC fica bem na divisa deste objetivo. Não dá para afirmar sem testar no jogo.",advice:uniq([...gratis(A.fo.cpu<A.fo.gpu?"cpu":"gpu",o,game).filter(Boolean),...A.av]),closest:S.duv.sort((a,b)=>P[a].margem-P[b].margem)[0]||null,answers:{...nada,keep,unsure}};
  const conf=pior([...fisico.map(k=>P[k].conf)]);
  return {...base,status,primary:null,issues:[],confidence:conf,advice:A.av,proximo:segue(),message:conf==="alta"?"Parabéns, jogador! O estúdio cita as suas peças para esta condição. Nenhum upgrade necessário.":"Parabéns, jogador! Suas peças parecem suficientes para este objetivo. Nenhum upgrade necessário.",answers:{attend:conf==="alta"?"sim":"provavelmente",limiter:null,change:[],keep,unsure}};
 }
 // Um segundo upgrade baseado só numa extrapolação limítrofe não é obrigatório.
 // Se a GPU é o gargalo claro, preserve a CPU próxima do alvo e reavalie após a troca.
 const iCpu=lista.find(i=>i.part==="cpu"),iGpu=lista.find(i=>i.part==="gpu");
 const reavaliar=(!e.nb&&!e.igpu&&!semDado.length&&lista[0]?.part==="gpu"&&iGpu?.severity==="required"&&iCpu?.severity==="near"&&!iCpu.fact&&iCpu.gap<=.5&&!t.oficial&&A.c&&A.c.lo>=(pisoJogo(game,"cpu")??Infinity)&&A.fo.gpu>0&&A.fo.gpu<A.fo.cpu*.65)?["cpu"]:[];
 if(reavaliar.length)lista=lista.filter(i=>!reavaliar.includes(i.part));
 let primary=lista[0]||null,subir=null;
 if(atual){status=atual>=o.fps*.85?"near":"below";const k=primary?.part||segue();
  if(!primary)return {...base,status,primary:null,issues:[],confidence:"informada",message:`Você mediu ${atual} FPS, abaixo do objetivo. A nossa estimativa fica na divisa e não separa com segurança qual peça limita.`,closest:k,alcance:null,advice:["Teste rápido: baixe a resolução. Se o FPS quase não subir, quem limita é o processador; se subir bastante, é a placa de vídeo.",...gratis(k||"gpu",o,game).filter(Boolean)],answers:{attend:status==="near"?"quase":"provavelmente_nao",limiter:null,change:[],keep,unsure:uniq([...unsure,...fisico.filter(q=>!keep.includes(q))])}};
  if(k==="gpu"&&primary.part==="gpu"&&!A.g?.igpu)subir={part:"gpu",classes:Math.min(3,game.perfil.k*Math.log(o.fps/atual)/L15*.85)};
 }
 const troca=lista.filter(i=>!soVram(i)),ajuste=lista.some(soVram);if(ajuste)keep=keep.filter(k=>k!=="gpu");
 const upgrade=e.nb||!troca.length||semDado.length&&!lista.every(i=>i.part==="ram")?null:planeja(e,game,o,{...A,issues:troca,P:reavaliar.length?{...A.P,cpu:{...A.P.cpu,ok:null}}:A.P},ofertas,subir,!!atual&&atual<o.fps*.85),opcional=status==="near";
 return {...base,status,primary:primary.part,primaryReason:primary.reasons,issues:lista,reavaliar,confidence:status==="inconclusive"?null:primary.conf||"baixa",upgrade,ajuste,optional:opcional,alcance:alcance(),
  message:(atual?`Você mediu ${atual} FPS. `:"")+(status==="inconclusive"?"Há um item abaixo do que o jogo pede, mas falta certeza sobre outra peça para concluir.":!troca.length?"Sua placa tem força para o objetivo, mas a memória de vídeo pode faltar. Baixe as texturas: é de graça.":lista.every(i=>i.part==="ram"&&i.cat==="fluidez")&&fisico.every(k=>P[k]?.ok===true)?"Processador e placa de vídeo parecem suficientes. A memória está abaixo do que o jogo pede, e isso costuma causar engasgos.":opcional?"Seu PC está perto do objetivo. Faça os ajustes grátis antes; a compra é opcional.":"Há uma limitação clara para este objetivo. Comece pela peça indicada."),
  advice:uniq([...gratis(primary.part,o,game).filter(Boolean),...A.av]),answers:{attend:status==="inconclusive"?"nao_da_para_afirmar":lista.every(i=>i.part==="ram"&&i.cat==="fluidez")&&fisico.every(k=>P[k]?.ok===true)?"falta_ram":opcional?"quase":"provavelmente_nao",limiter:primary.part,change:troca.map(i=>i.part),ajustar:ajuste?["gpu"]:[],keep,unsure}};
}
// ---------- disco: exigência de instalação e fluidez. Nunca entra na conta de FPS ----------
const OD={cala:0,hd:1,recomenda:2,exige:3},SSD_FAZ="O SSD melhora o carregamento e o streaming de texturas e pode reduzir engasgos. Não prometemos FPS médio maior.";
function disco(game,o,s){
 const L=game.levels.filter(l=>!!l.rt===o.rt&&!/Path/.test(l.name)&&pisoVale(l,o)),m=game.levels.find(l=>!l.rt);if(m&&!L.includes(m))L.push(m);
 const l=L.sort((a,b)=>(OD[b.disco]||0)-(OD[a.disco]||0))[0],pede=game.perfil.ssd?"exige":l?.disco||"cala",nvme=L.some(x=>x.storage===2),onde=game.perfil.ssd?"até no requisito mínimo":l?`no nível "${l.name}"`:"",base={part:"storage",pede,nivel:l?.name||null};
 if(!s)return {...base,tipo:OD[pede]>=2?"confirmar":null,ok:null,texto:OD[pede]>=2?`O estúdio ${pede==="exige"?"exige":"recomenda"} SSD ${onde}. Você não informou se o jogo fica em SSD.`:null};
 if(s.tier>=1)return {...base,ok:true,tipo:nvme&&s.id!=="nvme"?"nvme":null,cat:"experiencia",texto:nvme&&s.id!=="nvme"?"O estúdio cita SSD NVMe neste nível. SSD SATA pode carregar mais devagar, mas isso não muda o FPS médio.":null};
 if(pede==="exige")return {...base,ok:false,tipo:"obrigatorio",cat:"fluidez",texto:`O estúdio exige SSD ${onde}, e o seu jogo está em HD. ${SSD_FAZ} Em HD, não dá para garantir que o jogo funcione bem.`};
 if(pede==="recomenda")return {...base,ok:false,tipo:"recomendado",cat:"fluidez",texto:`O estúdio recomenda SSD ${onde}, mas não exige. ${SSD_FAZ}`};
 return {...base,ok:true,tipo:"sugestao",cat:"experiencia",texto:`${pede==="hd"?"O estúdio aceita HD neste nível.":"O estúdio não exige SSD."} Sugestão do Giro: um SSD deixa o carregamento e o computador inteiro mais rápidos. É opcional e não muda o FPS médio.`};
}
export function evaluate(e,ofertas=[]){
 const r=nucleo(e,ofertas),p=prepara(e||{});if(p.erro)return r;
 const d=disco(p.game,p.o,byId(storage,e.storage)),a=r.answers,lim=r.limitado,out={...r,desempenho:{status:r.status,limiter:r.primary,message:r.message,attend:a.attend},disco:d,answers:{...a,ajustar:a.ajustar||[]},advice:[...(r.advice||[])]};
 out.parts={...r.parts,storage:{ok:d.tipo==="obrigatorio"?false:d.ok}};
 out.melhorias=[...(["recomendado","sugestao","nvme"].includes(d.tipo)?[d]:[]),...(r.opc||[])];
 const A=out.answers;A.keep=A.keep.filter(k=>k!=="storage");if(d.ok===true&&d.tipo!=="sugestao")A.keep.push("storage");
 if(d.tipo==="confirmar"){A.unsure=uniq([...A.unsure,"storage"]);out.advice.push("Confirme se o jogo está no SSD: "+(d.pede==="exige"?"o estúdio exige.":"o estúdio recomenda."));}
 if(d.tipo==="nvme"&&e.storage==="ssd")out.advice.push("Confirme se o seu SSD é NVMe: o estúdio cita esse tipo neste nível.");
 if(d.tipo==="obrigatorio"){
  Object.assign(out,{status:"below",primary:"storage",primaryReason:[d.texto],issues:[{part:"storage",severity:"required",gap:2,cat:"fluidez",fact:true,conf:"alta",reasons:[d.texto]},...r.issues]});
  A.change=["storage",...A.change];if(["sim","provavelmente"].includes(a.attend))A.attend="falta_ssd";else if(a.attend==="nao_da_para_afirmar")A.attend="falta_ssd_inc";
  out.message=r.medido&&r.status==="likely"?`Você mediu ${r.atual} FPS, e isso atende à meta. O que falta é o SSD, exigido pelo estúdio.`:r.status==="likely"?"Para FPS, não identificamos necessidade de trocar processador, placa de vídeo ou memória. O que falta é o SSD, exigido pelo estúdio.":r.message+" Além disso, o estúdio exige SSD.";
 }
 if(lim){out.suportado=lim.tipo==="confirmado"?false:null;A.naMeta=A.attend;A.attend=lim.tipo==="confirmado"?"limite":"limite_incerto";}
 return out;
}
