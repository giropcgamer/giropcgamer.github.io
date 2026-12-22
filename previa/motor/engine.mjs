// v0.2 (homologação, 22/12/2026). Parte da v0.1 do Júlio; cada mudança está marcada com [v0.2] e listada em precos/ghi/MUDANCAS_V02.md.
import {version,cpus,gpus,games,storage,presets,fpsOptions,resolutions} from "./catalog.mjs";
export {version,cpus,gpus,games,storage,presets,fpsOptions,resolutions};
const byId=(list,id)=>list.find(x=>x.id===id);
const positive=n=>typeof n==="number"&&Number.isFinite(n)&&n>0;
const unique=a=>[...new Set(a)];
const qualityOrder={performance:0,baixo:0,medio:1,alto:2,ultra:3};
// [v0.2] A régua da v0.1 (rawTarget) continua a mesma. target() garante duas coisas sobre ela:
//  1. exigência nunca cai quando FPS, resolução ou qualidade sobem (vale o maior valor entre as metas iguais ou menores);
//  2. em condição igual ou menor que a de um nível do estúdio, a exigência não passa das peças que ele cita; acima dela, não fica abaixo.
const LV=x=>({resolution:x.resolution,q:qualityOrder[x.preset],fps:x.fps});
const le=(a,b)=>a.resolution<=b.resolution&&a.q<=b.q&&a.fps<=b.fps;
const MAXC=7,MAXG=8,KEYS=["cpu","gpu","ram","vram","rt","storage"];
const minTier=(ids,list)=>{const v=(ids||[]).map(i=>byId(list,i)?.tier).filter(x=>x!=null);return v.length?Math.min(...v):null;};
const levelsOf=game=>game.levels||[];
const memo=new Map();
export const limpaMemo=()=>memo.clear(); // só para testes que mudam classes em memória
function target(game,input){
 const k=[game.id,input.resolution,input.preset,input.fps,input.rt].join("|"); if(!memo.has(k))memo.set(k,computeTarget(game,input));
 const t=memo.get(k); return {...t};
}
function computeTarget(game,input){
 const own=rawTarget(game,input); if(own.error&&!own.over)return own;
 const goal=LV(input),t={...own,cpu:own.cpu??0,gpu:own.gpu??0,ram:own.ram??0,vram:own.vram??0,rt:own.rt??0,storage:own.storage??0};
 if(!input.rt)for(const resolution of resolutions)for(const preset of ["baixo","medio","alto","ultra"])for(const fps of fpsOptions){
  if(!le(LV({resolution,preset,fps}),goal))continue;
  const r=rawTarget(game,{...input,resolution,preset,fps});
  for(const k of KEYS)if(r[k]!=null)t[k]=Math.max(t[k],r[k]);
 }
 const L=levelsOf(game).filter(l=>!!l.rt===!!input.rt);
 for(const l of L)if(le(LV(l),goal)){ // piso oficial
  t.cpu=Math.max(t.cpu,minTier(l.cpu,cpus)??0);t.gpu=Math.max(t.gpu,minTier(l.gpu,gpus)??0);
  t.ram=Math.max(t.ram,l.ram||0);t.vram=Math.max(t.vram,l.vram||0);t.storage=Math.max(t.storage,l.storage||0);
 }
 delete t.error; t.official=null;
 for(const l of L)if(!l.noCap&&le(goal,LV(l))){ // teto oficial
  const c=minTier(l.cpu,cpus),g=minTier(l.gpu,gpus);
  if(c!=null)t.cpu=Math.min(t.cpu,c);
  if(g!=null){t.gpu=Math.min(t.gpu,g);if(input.rt)t.rt=Math.min(t.rt,Math.min(...l.gpu.map(i=>byId(gpus,i)?.rt??9)));}
  if(l.ram)t.ram=Math.min(t.ram,l.ram); {const v=l.vram??(l.gpu?.length?Math.min(...l.gpu.map(i=>byId(gpus,i)?.vram??99)):null); if(v!=null)t.vram=Math.min(t.vram,v);} if(l.storage!=null)t.storage=Math.min(t.storage,Math.max(l.storage,0));
  if(!t.official||le(LV(l),LV(t.official)))t.official=l;
 }
 t.over=t.cpu>MAXC||t.gpu>MAXG; t.doubt=doubtOf(L,goal);
 return t;
}
// [v0.2] distância entre a meta e a condição oficial mais próxima: quanto mais longe, mais margem a estimativa precisa ter
const FSTEP={30:0,60:1,120:2,144:2,240:3},RSTEP={720:0,1080:0,1440:1,2160:2},QSTEP=[0,0,1,2];
function doubtOf(L,goal){
 let best={steps:3,assumed:1};
 for(const l of L){const a=LV(l),up=(x,y)=>Math.max(0,x-y);
  const steps=Math.min(3,up(FSTEP[goal.fps],FSTEP[a.fps])+up(RSTEP[goal.resolution],RSTEP[a.resolution])+up(QSTEP[goal.q],QSTEP[a.q])),assumed=l.published?0:1;
  if(steps+assumed<best.steps+best.assumed)best={steps,assumed};}
 return best;
}
function rawTarget(game,input){
 const {fps,resolution,preset,rt}=input;
 const q=qualityOrder[preset];
 if(!fpsOptions.includes(fps)||!resolutions.includes(resolution)||!presets.includes(preset)||
 typeof rt!=="boolean") return {error:"Informe uma meta, resolução, qualidade e Ray Tracing válidos."};
 if(preset==="performance" && !["fortnite","valorant"].includes(game.id))return {error:"Modo Performance não cadastrado para este jogo."};
 if(rt){
  if(!game.rt)return {error:"Ray Tracing não possui perfil validado para este jogo nesta versão."};
  if(resolution!==1080 || ![30,60].includes(fps))return {error:"Ray Tracing fora dos perfis iniciais de 1080p/30 e 1080p/60. Não extrapolamos."};
  if((fps===30&&q!==0)||(fps===60&&q!==3))return {error:"Perfis RT iniciais: 1080p / baixo / 30 FPS ou 1080p / ultra / 60 FPS."};
  return fps===30?{cpu:3,gpu:4,ram:16,vram:8,rt:2,storage:1,reference:"CDPR: RT baixo, 1080p, 30 FPS (aproximação por classes)"}:
   {cpu:6,gpu:6,ram:20,vram:12,rt:4,storage:2,reference:"CDPR: RT ultra, 1080p, 60 FPS (aproximação por classes)"};
 }
 const min=game.min,b=game.base;
 let cpu=fps===30?Math.max(min.cpu,b.cpu-1):b.cpu;
 let gpu=fps===30?Math.max(min.gpu,b.gpu-1):b.gpu;
 let ram=fps===30?min.ram:b.ram, vram=fps===30?min.vram:b.vram, st=game.requiredStorage;
 if(q===1)gpu+=game.highGpu>=2?1:0;
 if(q>=2){gpu+=q===2?game.highGpu:game.ultraGpu;cpu+=game.highCpu;
  if(["cyberpunk","fortnite","gta-enhanced","starfield"].includes(game.id))vram=Math.max(vram,q===2?8:12);
  ram=Math.max(ram,b.ram);
 }
 if(fps>=120){cpu+=game.fastCpu;gpu+=game.fastGpu;}
 if(fps>=144&&(game.fast144||["cyberpunk","starfield","gta-enhanced"].includes(game.id))){cpu++;gpu++;}
 if(game.id==="valorant"&&fps>=144){cpu=Math.max(cpu,3);gpu=Math.max(gpu,2);}
 if(fps>144){cpu++;gpu++;} // [v0.2] 240 FPS: um degrau acima de 144
 if(resolution===1440){gpu++; if(q>=2)vram=Math.max(vram,8);}
 if(resolution===2160){gpu+=2;vram=Math.max(vram,8);if(q>=2)vram=Math.max(vram,12);}
 if(game.id==="cyberpunk"&&resolution===1080&&q===0&&fps===30){cpu=min.cpu;gpu=min.gpu;ram=min.ram;vram=min.vram;}
 if(game.id==="cyberpunk"&&resolution===1080&&q===2&&fps===60){cpu=5;gpu=4;ram=16;vram=8;}
 if(game.id==="cyberpunk"&&resolution===2160&&q===3&&fps===60){cpu=6;gpu=6;ram=20;vram=12;st=2;}
 if(game.id==="fortnite"&&q===3){cpu=Math.max(cpu,3);gpu=Math.max(gpu,5);vram=resolution<=1080?8:Math.max(vram,8);}
 if(game.id==="gta-enhanced"&&q===2&&fps===60&&resolution===1080){cpu=3;gpu=4;vram=8;}
 if(game.id==="valorant"&&fps===30&&resolution===1080&&q===0){cpu=min.cpu;gpu=min.gpu;}
 // Avoid silent clipping when heuristic asks for a class outside supported inventory.
 if(cpu>7||gpu>8)return {over:true,cpu,gpu,ram,vram,rt:0,storage:st,reference:"Perfil editorial por classe; não é benchmark nem previsão numérica.",error:"Meta fora da cobertura das classes cadastradas. Reduza a meta ou valide um perfil específico."};
 return {cpu,gpu,ram,vram,rt:0,storage:st,reference:"Perfil editorial por classe; não é benchmark nem previsão numérica."};
}
// [v0.2] margem x dúvida. dúvida = peça de grau C (1) + condição oficial presumida (1) + degraus acima dela (0 a 3)
const certainty=(margin,d)=>margin>=d?"media":margin>=d-1?"baixa":null;
function componentChecks(input,game,t){
 const c=byId(cpus,input.cpu),g=byId(gpus,input.gpu),s=byId(storage,input.storage);
 const issues=[], unknown=[], partial=[], advice=[], parts={};
 const add=(part,severity,gap,reason,fact=false,conf=null)=>issues.push({part,severity,gap,reason,fact,conf});
 const goal=LV(input),d0=t.doubt.steps+t.doubt.assumed;
 // [v0.2] modelo exato citado pelo estúdio em condição igual ou acima da meta: atende, mesmo sem classe na base
 const cited=(k,id,name)=>levelsOf(game).filter(l=>!l.noCap&&!!l.rt===!!input.rt&&le(goal,LV(l))&&((l[k+"Exact"]||l[k]||[]).includes(id)||(l[k+"Names"]||[]).includes(name))).sort((x,y)=>!!y.published-!!x.published)[0];
 const cc=cited("cpu",input.cpu,input.cpuName),cg=cited("gpu",input.gpu,input.gpuName);
 if(!c&&!cc)partial.push("processador");
 if(!g&&!cg)partial.push(input.igpu?"vídeo integrado":"placa de vídeo/variante exata");
 if(g?.cpuId&&g.cpuId!==c?.id)unknown.push("vídeo integrado incompatível com o processador selecionado");
 // [v0.2] se a peça já fica abaixo numa meta menor, não pode virar "sem conclusão" numa meta maior
 const failsLower=(part,x)=>!input.rt&&resolutions.some(resolution=>["baixo","medio","alto","ultra"].some(preset=>fpsOptions.some(fps=>{
  const lo=LV({resolution,preset,fps});if(!le(lo,goal)||le(goal,lo))return false;
  const u=target(game,{...input,resolution,preset,fps}),d=Math.min(4,u.doubt.steps+u.doubt.assumed+(x.grade==="C"?1:0)),nd=Math.min(u[part],part==="cpu"?MAXC:MAXG);
  return x.tier<nd&&certainty(nd-x.tier,d)!==null;})));
 // maior valor que o estúdio publica para uma condição igual ou menor que a meta
 const pub=k=>levelsOf(game).filter(l=>!!l.rt===!!input.rt&&le(LV(l),goal)&&l[k]).sort((a,b)=>b[k]-a[k]||(!!b.published-!!a.published))[0];
 const byClass=(part,x,need,max,floor,why)=>{
  const d=Math.min(4,d0+(x.grade==="C"?1:0)),margin=Math.min(x.tier,max)-Math.min(need,max);
  if(need>max&&x.tier>=max){parts[part]={ok:null,margin:0};return;}      // meta acima da maior classe da base: não extrapola
  if(margin>=0){parts[part]={ok:certainty(margin,d)?true:null,conf:certainty(margin,d),margin};return;}
  let gap=need-x.tier;const conf=x.tier<floor?(certainty(gap,d-1)||"baixa"):certainty(gap,d);
  if(!conf&&!failsLower(part,x)){parts[part]={ok:null,margin};return;}
  {const cf=conf||"baixa";parts[part]={ok:false,conf:cf,margin};add(part,x.tier<floor||gap>=2?"required":"near",gap,why,false,cf);}
 };
 if(cc)parts.cpu={ok:true,conf:cc.published?"alta":"media",cited:cc.name};
 else if(c)byClass("cpu",c,t.cpu,MAXC,t.official?Math.min(game.min.cpu,t.cpu):game.min.cpu,"Processador abaixo da classe estimada para a meta.");
 if(cg)parts.gpu={ok:true,conf:cg.published?"alta":"media",cited:cg.name};
 else if(g){
  // [v0.2] vídeo integrado em jogo sem perfil: só é "abaixo" se a classe dele ficar sob o mínimo; senão, inconclusivo
  if(g.igpu&&!game.igpu&&g.tier>=game.min.gpu)parts.gpu={ok:null,margin:0};
  else if(g.igpu&&!game.igpu){parts.gpu={ok:false,conf:"baixa"};add("gpu","required",4,"Vídeo integrado abaixo da classe mínima estimada para este jogo.",false,"baixa");}
  else byClass("gpu",g,t.gpu,MAXG,t.official?Math.min(game.min.gpu,t.gpu):game.min.gpu,"Placa gráfica abaixo da classe estimada para a meta.");
  if(!g.igpu&&t.rt>g.rt){add("gpu",g.rt===0||t.rt-g.rt>=2?"required":"near",t.rt-g.rt,"Capacidade de Ray Tracing insuficiente para o perfil.",false,g.rt===0?"media":"baixa");parts.gpu={ok:false,conf:g.rt===0?"media":"baixa"};}
 }
 // VRAM é dado de ficha: vale também para placa sem classe (gpuVram) e para placa citada
 const vram=g&&!g.igpu?g.vram:input.igpu?null:input.gpuVram??null;
 if(vram!=null&&vram<t.vram){const o=pub("vram"),fact=!!o&&vram<o.vram||vram<Math.min(game.min.vram,t.vram),num=o&&vram<o.vram?o.vram:game.min.vram;
  if(cg){if(fact)advice.push(`O estúdio cita a sua placa, mas também pede ${num} GB de VRAM: se faltar memória, reduza as texturas.`);}
  else{ // placa citada pelo estúdio não é reprovada pela VRAM
   const cf=fact?(o&&vram<o.vram&&!o.published&&vram>=game.min.vram?"media":"alta"):"baixa";
   add("gpu",vram<Math.min(game.min.vram,t.vram)||t.vram-vram>=4?"required":"near",vram<game.min.vram?3:1,fact?`VRAM de ${vram} GB, abaixo dos ${num} GB que o estúdio pede.`:"VRAM abaixo da referência do perfil.",fact,cf);
   parts.gpu={...parts.gpu,ok:false,conf:cf};}}
 if(!positive(input.ram))unknown.push("capacidade de RAM");
 if(positive(input.maxRam)&&positive(input.ram)&&input.ram>input.maxRam)unknown.push("RAM informada acima do máximo declarado da placa-mãe");
 else{
  if(input.ram<game.min.ram)add("ram","required",3,"RAM abaixo do requisito mínimo publicado.",true,"alta");
  else if(input.ram<t.ram){const o=pub("ram"),f=!!o&&input.ram<o.ram;add("ram","near",2,f?`RAM de ${input.ram} GB, abaixo dos ${o.ram} GB que o estúdio pede.`:"RAM abaixo da referência estimada; ampliar pode reduzir travamentos e melhorar margem.",f,f?(o.published?"alta":"media"):"baixa");}
  if(g?.igpu&&input.ram<8)add("ram","required",3,"Memória compartilhada limitada para o vídeo integrado.");
  if(input.channel==="single" && (g?.igpu||game.dual)){
   if(input.ram>=t.ram)add("ram","near",1,"Single-channel pode limitar desempenho, especialmente com vídeo integrado.");
   advice.push("Verificar possibilidade de dual-channel com módulos compatíveis.");
  }
  if(input.channel!=="dual" && input.channel!=="single")advice.push("Confirme se a RAM está em dual-channel; a topologia não foi informada.");
 }
 if(!issues.some(i=>i.part==="ram")&&positive(input.ram))parts.ram={ok:true,conf:"alta"};else if(positive(input.ram))parts.ram={ok:false};
 if(input.ddr!=null && c?.ddr && Number(input.ddr)!==c.ddr)unknown.push("geração de RAM incompatível com a plataforma selecionada");
 // Frequency is diagnostic/advisory only; JEDEC/board limits vary.
 if(positive(input.ramSpeed)&&input.ddr&&input.ramSpeed<({3:1333,4:2400,5:4800}[input.ddr]||0))
  advice.push("Confirme a frequência efetiva e o perfil de memória suportado pela placa-mãe; não compre RAM apenas por frequência.");
 if(!s){if(t.storage>0){parts.storage={ok:null};advice.push("Confirme se o jogo está no SSD: você não informou, e este jogo pede SSD nesta meta.");}} // [v0.2] não trava o resto da avaliação
 else if(s.id==="ssd"&&t.storage===2){parts.storage={ok:true,conf:"media"};advice.push("O estúdio pede SSD NVMe nesta meta: confirme se o seu é NVMe.");}
 else if(s.tier<t.storage)add("storage",s.tier<game.requiredStorage?"required":"near",s.tier<game.requiredStorage?4:1,s.tier<game.requiredStorage?"O jogo exige SSD; instalação em HD está abaixo do requisito oficial.":t.storage===2?"O perfil oficial usa NVMe; SSD SATA pode ser uma limitação de armazenamento, não de FPS médio.":"O estúdio recomenda SSD; no HD, carregamentos e engasgos podem piorar.",true,"alta");
 else parts.storage={ok:true,conf:"alta"};
 if(issues.some(i=>i.part==="storage"))parts.storage={ok:false,conf:"alta"};
 if(game.id==="fortnite"&&s?.tier===0)advice.push("Instale o jogo no SSD, caso disponível, para melhorar carregamentos e reduzir engasgos.");
 if(t.storage>0)advice.push("Confirme espaço livre no SSD para o jogo.");
 const groups={};
 for(const issue of issues){let old=groups[issue.part];if(!old)groups[issue.part]={...issue,reasons:[issue.reason]};else {if(issue.fact){old.fact=true;old.conf=[old.conf,issue.conf].includes("alta")?"alta":issue.conf;}old.reasons.push(issue.reason);old.gap=Math.max(old.gap,issue.gap);if(issue.severity==="required")old.severity="required";}}
 const priority={storage:4,ram:2,cpu:game.focus==="cpu"?3:1,gpu:game.focus==="gpu"?3:1};
 const ordered=Object.values(groups).sort((a,b)=>(b.severity==="required")-(a.severity==="required")||b.gap-a.gap||priority[b.part]-priority[a.part]);
 return {ordered,unknown:unique(unknown),partial:unique(partial),advice:unique(advice),parts,c,g,s};
}
function tips(part,game,input){
 if(part==="gpu")return ["Reduza sombras, reflexos e qualidade de texturas; teste se a VRAM é suficiente.","Desative Ray Tracing se estiver ativo; use upscaling compatível, quando disponível.","Reduza resolução ou preset e teste novamente. Frame generation não equivale a FPS nativo."];
 if(part==="cpu")return ["Feche aplicações em segundo plano.","Reduza densidade de NPCs, distância de visão e opções dependentes de CPU, quando disponíveis.","Meça FPS e 1% lows no jogo antes de comprar."];
 if(part==="ram")return ["Feche aplicações em segundo plano e teste o jogo.","Verifique dual-channel e configuração de memória suportada pela placa-mãe."];
 if(part==="storage")return ["Se já houver SSD com espaço livre, mova o jogo para ele antes de comprar um novo.","SSD melhora carregamentos e streaming; não garante aumento do FPS médio."];
 return [];
}
// Offers are supplied by the user's own catalog; no fabricated current prices.
// [v0.2] só capacidades que existem em kits de dois módulos iguais
const KITS={3:[8,16],4:[8,16,32,64],5:[16,32,48,64]};
const ramSize=(n,ddr=4)=>(KITS[ddr]||KITS[4]).find(v=>v>=n)||128;
const validOffer=(o,id)=>o.id===id&&positive(o.price)&&o.currency==="BRL"&&typeof o.asOf==="string"&&Number.isFinite(Date.parse(o.asOf))&&Date.parse(o.asOf)<=Date.now()+86400000;
// [v0.2] Intel atual também entra em kit, como já acontecia na Etapa 3 do site
const KIT_SOCKETS=["AM4","AM5","LGA1700","LGA1851"];
function candidates(input,game,t,checks,primary,offers){
 const {c,g}=checks,part=primary.part;
 let pool=[];
 if(part==="cpu"&&c){
  const acceptable=x=>x.tier>=t.cpu&&x.tier>c.tier&&x.tier<=t.cpu+1;
  const same=cpus.filter(x=>acceptable(x)&&x.socket===c.socket&&
   (!Array.isArray(input.supportedCpuIds)||input.supportedCpuIds.includes(x.id))&&(!g?.igpu||x.id==="r5-5600g"));
  // [v0.2] plataforma atual primeiro; se nada dela está à venda no catálogo com preço válido, avalia o kit
  const onSale=same.some(x=>offers.some(o=>validOffer(o,x.id))),noPrices=!offers.length;
  if(same.length&&(onSale||noPrices))pool=same.map(x=>({id:x.id,name:x.name,band:x.tier,changes:{cpu:x.id},condition:Array.isArray(input.supportedCpuIds)?"Confira BIOS e suporte térmico.":"Confirme modelo da placa-mãe, BIOS e lista de CPUs suportadas."}));
  else {
   checks.unavailable=same.map(x=>x.name);
   pool=cpus.filter(x=>acceptable(x)&&KIT_SOCKETS.includes(x.socket)&&(x.socket!==c.socket||Array.isArray(input.supportedCpuIds))&&!same.includes(x)&&!g?.igpu)
   .map(x=>({id:"kit-"+x.id,name:"Kit "+x.name+" + placa-mãe "+x.socket+(x.ddr?" + RAM DDR"+x.ddr:" + RAM"),band:x.tier,
   changes:{cpu:x.id,ddr:x.ddr,ram:Math.max(ramSize(t.ram,x.ddr||4),input.ram||0),channel:"dual",supportedCpuIds:null,maxRam:null},condition:same.length?"Há processador compatível com a sua plataforma, mas nenhum à venda no nosso catálogo. Kit a avaliar: confirme placa/BIOS, RAM e custo completo.":"Kit a avaliar: nenhum candidato adequado da plataforma atual consta nesta base; confirme placa/BIOS, RAM e custo completo."}));
  }
 }else if(part==="gpu"&&g){
  pool=gpus.filter(x=>!x.igpu&&(g.igpu||x.tier>=g.tier)&&x.tier>=t.gpu&&x.tier<=t.gpu+1&&x.vram>=t.vram&&x.rt>=t.rt&&
   (x.tier>g.tier||x.vram>(g.vram||0)||x.rt>g.rt||g.igpu))
   .map(x=>({id:x.id,name:x.name,band:x.tier,changes:{gpu:x.id},condition:"Confirme fonte, conectores, gabinete, PCIe e, quando aplicável, ReBAR."}));
 }else if(part==="ram"){
  if(![3,4,5].includes(Number(input.ddr)))return [];
  const D=Number(input.ddr),bottom=ramSize(Math.max(t.ram,input.ram||0),D);
  pool=unique([bottom,ramSize(bottom+1,D)]).filter(v=>v<=64&&(!positive(input.maxRam)||v<=input.maxRam)).map(v=>({id:"ram-ddr"+input.ddr+"-"+v,name:"Kit DDR"+input.ddr+" "+v+" GB ("+(v/2)+" + "+(v/2)+" GB)",band:v===bottom?1:2,changes:{ram:v,channel:"dual"},condition:"Confirme slots, capacidade suportada, tipo, frequência e compatibilidade dos módulos."}));
  if(!pool.length&&positive(input.maxRam)&&input.maxRam<bottom&&c&&!g?.igpu){
   const tier=Math.max(c.tier,t.cpu);
   pool=cpus.filter(x=>x.socket!==c.socket&&KIT_SOCKETS.includes(x.socket)&&x.tier>=tier&&x.tier<=tier+1)
   .map(x=>({id:"kit-"+x.id,name:"Kit "+x.name+" + placa-mãe "+x.socket+" + "+bottom+" GB DDR"+x.ddr,band:x.tier,changes:{cpu:x.id,ddr:x.ddr,ram:bottom,channel:"dual",maxRam:null,supportedCpuIds:null},condition:"O máximo de RAM informado da placa atual não atende à meta. Confirme capacidade da nova placa, compatibilidade e custo completo; não compre antes de testar ajustes se a limitação for opcional."}));
  }
 }else if(part==="storage"){
  pool=storage.filter(x=>x.id!=="ssd"&&x.tier>=t.storage&&x.tier>checks.s.tier&&x.tier>0).map(x=>({id:x.id+"-ssd",name:x.name+" (capacidade conforme espaço necessário)",band:1,changes:{storage:x.id},condition:"Confirme interface, espaço disponível e compatibilidade; não prometa FPS adicional."}));
 }
 
 return pool.map(p=>{
  const sim=componentChecks({...input,...p.changes},game,t);
  // Must actually resolve the primary constraint; list secondary issues honestly.
  const primaryLeft=sim.ordered.find(x=>x.part===part);
  if(primaryLeft)return null;
  // [v0.2] peça que chega à classe sem folga vai marcada (edge); em meta muito além do publicado (3+ de dúvida), só com folga
  const alvo=part==="cpu"||p.changes.cpu?"cpu":part;let edge=false;if(alvo==="cpu"||alvo==="gpu"){const k=sim.parts[alvo]?.ok;if(k===false||k===undefined||(k===null&&(t.over||t.doubt.steps+t.doubt.assumed>=3)))return null;edge=k===null;}
  const matches=offers.filter(o=>validOffer(o,p.id));
  const offer=matches.sort((a,b)=>a.price-b.price)[0]||null;
  return {...p,edge,remaining:sim.ordered.filter(x=>x.part!==part).map(x=>x.part),remainingUnknown:sim.unknown,offer};
 }).filter(Boolean);
}
function rank(pool){
 let priced=pool.filter(p=>p.offer).sort((a,b)=>a.offer.price-b.offer.price||a.band-b.band);
 let economic=priced[0]||null, benefit=null;
 if(economic){
  // Within one class/size step and <=25% more money. Not measured FPS/R$.
  benefit=priced.filter(p=>p.band>economic.band&&p.offer.price<=economic.offer.price*1.25&&p.remaining.length<=economic.remaining.length)
   .sort((a,b)=>b.band-a.band||a.offer.price-b.offer.price)[0]||null;
 }
 return {economic,benefit,pricedCount:priced.length,candidateCount:pool.length,
  alternativesUnpriced:pool.filter(x=>!x.offer).sort((a,b)=>a.band-b.band).slice(0,6),
  pricingNote:!priced.length?"Sem preços válidos: candidatos técnicos, sem classificar menor preço ou custo-benefício.":priced.length<pool.length?"Ranking limitado aos candidatos com preço informado; não é o menor preço de todo o mercado.":"Ranking dentro do catálogo informado; custo-benefício usa margem ordinal, não FPS/R$."};
}
export function evaluate(input,offers=[]){
 if(!input||typeof input!=="object")return {status:"inconclusive",message:"Configuração não informada."};
 if(!Array.isArray(offers))offers=[];
 const game=byId(games,input.game);
 if(!game)return {status:"inconclusive",message:"Jogo ou edição não cadastrado."};
 const t=target(game,input);
 const meta={version,game:game.name,source:game.source,official:game.official,confidence:"estimativa editorial não calibrada",requested:{fps:input.fps,resolution:input.resolution,preset:input.preset,rt:input.rt}};
 if(t.error)return {...meta,status:"inconclusive",message:t.error,primary:null,confidence:null,answers:{attend:"nao_da_para_afirmar",limiter:null,change:[],keep:[],unsure:["cpu","gpu"]}};
 const checks=componentChecks(input,game,t),P=checks.parts,missing=unique([...checks.unknown,...checks.partial]);
 const issues=checks.ordered,facts=issues.filter(i=>i.fact),blocked=missing.length>0,doubtful=["cpu","gpu"].filter(k=>P[k]?.ok===null);
 const official=t.official?{name:t.official.name,published:!!t.official.published}:null;
 const keep=Object.keys(P).filter(k=>P[k].ok===true),unsure=unique([...["cpu","gpu"].filter(k=>!P[k]||P[k].ok===null),...(P.storage?.ok===null?["storage"]:[])]);
 // [v0.2] com peça desconhecida, só o que é dado de ficha (RAM, SSD, VRAM oficial) sustenta recomendação
 const pool0=blocked?facts:issues,primary=pool0[0]||null;
 const base={...meta,requirement:Object.fromEntries(KEYS.map(k=>[k,t[k]])),official,doubt:t.doubt,parts:P,reference:t.reference,advice:checks.advice};
 const lvl={alta:3,media:2,baixa:1},low=a=>a.length?a.reduce((x,y)=>lvl[y]<lvl[x]?y:x):null;
 if(!primary){
  if(blocked||doubtful.length||checks.unknown.length)return {...base,status:"inconclusive",primary:null,confidence:null,
   message:blocked?"Dados insuficientes para uma recomendação segura.":t.over?"A meta passa da maior classe da nossa base. Não extrapolamos.":"Não há sustentação técnica suficiente para dizer se o seu PC chega nesta meta.",
   unknown:missing,issues,closest:doubtful.sort((x,y)=>(P[x].margin??0)-(P[y].margin??0))[0]||null,answers:{attend:"nao_da_para_afirmar",limiter:null,change:[],keep,unsure}};
  const confidence=low(["cpu","gpu"].map(k=>P[k].conf).concat(P.storage?.ok===null?["baixa"]:[]));
  return {...base,status:"likely",primary:null,issues:[],confidence,message:confidence==="alta"?"Parabéns, jogador! O estúdio cita as suas peças para esta condição. Nenhum upgrade necessário.":"Parabéns, jogador! Sua configuração parece adequada à meta escolhida. Teste no jogo antes de gastar: nenhum upgrade necessário pela estimativa atual.",answers:{attend:confidence==="alta"?"sim":"provavelmente",limiter:null,change:[],keep,unsure}};
 }
 const sev=pool0.some(i=>i.severity==="required")?"below":"near",status=sev==="near"&&(blocked||doubtful.length)?"inconclusive":sev;
 const upgrade=rank(candidates(input,game,t,checks,primary,offers));
 if(checks.unavailable?.length)upgrade.unavailable=checks.unavailable;
 return {...base,status,primary:primary.part,primaryReason:primary.reasons,issues:pool0,confidence:status==="inconclusive"?null:primary.conf||"baixa",unknown:missing,upgrade,optional:sev==="near",
  message:status==="inconclusive"?"Há um item abaixo do que o estúdio pede, mas faltam dados sobre as outras peças para concluir.":status==="near"?"Seu PC parece próximo da meta. Teste os ajustes gratuitos; o upgrade é opcional se precisar de mais margem.":"Há uma limitação prioritária estimada para a sua meta. Comece por ela; outras limitações podem permanecer.",
  advice:unique([...tips(primary.part,game,input),...checks.advice]),
  answers:{attend:status==="inconclusive"?"nao_da_para_afirmar":status==="near"?"quase":"provavelmente_nao",limiter:primary.part,change:pool0.map(i=>i.part),keep,unsure}};
}
