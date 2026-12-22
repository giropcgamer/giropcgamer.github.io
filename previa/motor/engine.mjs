import {version,cpus,gpus,games,storage,presets,fpsOptions,resolutions} from "./catalog.mjs";
export {version,cpus,gpus,games,storage,presets,fpsOptions,resolutions};
const byId=(list,id)=>list.find(x=>x.id===id);
const positive=n=>typeof n==="number"&&Number.isFinite(n)&&n>0;
const unique=a=>[...new Set(a)];
const qualityOrder={performance:0,baixo:0,medio:1,alto:2,ultra:3};
function target(game,input){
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
 if(fps===144&&["cyberpunk","starfield","gta-enhanced"].includes(game.id)){cpu++;gpu++;}
 if(game.id==="valorant"&&fps===144){cpu=Math.max(cpu,3);gpu=Math.max(gpu,2);}
 if(resolution===1440){gpu++; if(q>=2)vram=Math.max(vram,8);}
 if(resolution===2160){gpu+=2;vram=Math.max(vram,8);if(q>=2)vram=Math.max(vram,12);}
 if(game.id==="cyberpunk"&&resolution===1080&&q===0&&fps===30){cpu=min.cpu;gpu=min.gpu;ram=min.ram;vram=min.vram;}
 if(game.id==="cyberpunk"&&resolution===1080&&q===2&&fps===60){cpu=5;gpu=4;ram=16;vram=8;}
 if(game.id==="cyberpunk"&&resolution===2160&&q===3&&fps===60){cpu=6;gpu=6;ram=20;vram=12;st=2;}
 if(game.id==="fortnite"&&q===3){cpu=Math.max(cpu,3);gpu=Math.max(gpu,5);vram=resolution<=1080?8:Math.max(vram,8);}
 if(game.id==="gta-enhanced"&&q===2&&fps===60&&resolution===1080){cpu=3;gpu=4;vram=8;}
 if(game.id==="valorant"&&fps===30&&resolution===1080&&q===0){cpu=min.cpu;gpu=min.gpu;}
 // Avoid silent clipping when heuristic asks for a class outside supported inventory.
 if(cpu>7||gpu>8)return {error:"Meta fora da cobertura das classes cadastradas. Reduza a meta ou valide um perfil específico."};
 return {cpu,gpu,ram,vram,rt:0,storage:st,reference:"Perfil editorial por classe; não é benchmark nem previsão numérica."};
}
function componentChecks(input,game,t){
 const c=byId(cpus,input.cpu),g=byId(gpus,input.gpu),s=byId(storage,input.storage);
 const issues=[], unknown=[], advice=[];
 const add=(part,severity,gap,reason)=>issues.push({part,severity,gap,reason});
 if(!c)unknown.push("processador");
 if(!g)unknown.push("placa de vídeo/variante exata");
 if(g?.cpuId&&g.cpuId!==c?.id)unknown.push("vídeo integrado incompatível com o processador selecionado");
 // CPU/GPU ordinal gap is meaningful only as an editorial class difference.
 if(c&&c.tier<t.cpu)add("cpu",c.tier<game.min.cpu||t.cpu-c.tier>=2?"required":"near",t.cpu-c.tier,"Processador abaixo da classe estimada para a meta.");
 if(g){
  if(g.igpu&&!game.igpu)add("gpu","required",4,"Vídeo integrado sem perfil suficiente para este jogo nesta versão.");
  if(g.tier<t.gpu)add("gpu",g.tier<game.min.gpu||t.gpu-g.tier>=2?"required":"near",t.gpu-g.tier,"Placa gráfica abaixo da classe estimada para a meta.");
  if(!g.igpu&&g.vram<t.vram)add("gpu",g.vram<game.min.vram||t.vram-g.vram>=4?"required":"near",g.vram<game.min.vram?3:1,"VRAM abaixo da referência do perfil.");
  if(t.rt>g.rt)add("gpu",g.rt===0||t.rt-g.rt>=2?"required":"near",t.rt-g.rt,"Capacidade de Ray Tracing insuficiente para o perfil.");
 }
 if(!positive(input.ram))unknown.push("capacidade de RAM");
 if(positive(input.maxRam)&&positive(input.ram)&&input.ram>input.maxRam)unknown.push("RAM informada acima do máximo declarado da placa-mãe");
 else{
  if(input.ram<game.min.ram)add("ram","required",3,"RAM abaixo do requisito mínimo publicado.");
  else if(input.ram<t.ram)add("ram","near",2,"RAM abaixo da referência estimada; ampliar pode reduzir travamentos e melhorar margem.");
  if(g?.igpu&&input.ram<8)add("ram","required",3,"Memória compartilhada limitada para o vídeo integrado.");
  if(input.channel==="single" && (g?.igpu||game.dual)){
   if(input.ram>=t.ram)add("ram","near",1,"Single-channel pode limitar desempenho, especialmente com vídeo integrado.");
   advice.push("Verificar possibilidade de dual-channel com módulos compatíveis.");
  }
  if(input.channel!=="dual" && input.channel!=="single")advice.push("Confirme se a RAM está em dual-channel; a topologia não foi informada.");
 }
 if(input.ddr!=null && c?.ddr && Number(input.ddr)!==c.ddr)unknown.push("geração de RAM incompatível com a plataforma selecionada");
 // Frequency is diagnostic/advisory only; JEDEC/board limits vary.
 if(positive(input.ramSpeed)&&input.ddr&&input.ramSpeed<({3:1333,4:2400,5:4800}[input.ddr]||0))
  advice.push("Confirme a frequência efetiva e o perfil de memória suportado pela placa-mãe; não compre RAM apenas por frequência.");
 if(!s){if(t.storage>0)unknown.push("armazenamento do jogo");}
 else if(s.tier<t.storage)add("storage",s.tier<game.requiredStorage?"required":"near",s.tier<game.requiredStorage?4:1,s.tier<game.requiredStorage?"O jogo exige SSD; instalação em HD está abaixo do requisito oficial.":"O perfil oficial usa NVMe; SSD SATA pode ser uma limitação de armazenamento, não de FPS médio.");
 if(game.id==="fortnite"&&s?.tier===0)advice.push("Instale o jogo no SSD, caso disponível, para melhorar carregamentos e reduzir engasgos.");
 if(t.storage>0)advice.push("Confirme espaço livre no SSD para o jogo.");
 const groups={};
 for(const issue of issues){let old=groups[issue.part];if(!old)groups[issue.part]={...issue,reasons:[issue.reason]};else {old.reasons.push(issue.reason);old.gap=Math.max(old.gap,issue.gap);if(issue.severity==="required")old.severity="required";}}
 const priority={storage:4,ram:2,cpu:game.focus==="cpu"?3:1,gpu:game.focus==="gpu"?3:1};
 const ordered=Object.values(groups).sort((a,b)=>(b.severity==="required")-(a.severity==="required")||b.gap-a.gap||priority[b.part]-priority[a.part]);
 return {ordered,unknown:unique(unknown),advice:unique(advice),c,g,s};
}
function tips(part,game,input){
 if(part==="gpu")return ["Reduza sombras, reflexos e qualidade de texturas; teste se a VRAM é suficiente.","Desative Ray Tracing se estiver ativo; use upscaling compatível, quando disponível.","Reduza resolução ou preset e teste novamente. Frame generation não equivale a FPS nativo."];
 if(part==="cpu")return ["Feche aplicações em segundo plano.","Reduza densidade de NPCs, distância de visão e opções dependentes de CPU, quando disponíveis.","Meça FPS e 1% lows no jogo antes de comprar."];
 if(part==="ram")return ["Feche aplicações em segundo plano e teste o jogo.","Verifique dual-channel e configuração de memória suportada pela placa-mãe."];
 if(part==="storage")return ["Se já houver SSD com espaço livre, mova o jogo para ele antes de comprar um novo.","SSD melhora carregamentos e streaming; não garante aumento do FPS médio."];
 return [];
}
// Offers are supplied by the user's own catalog; no fabricated current prices.
const ramSize=n=>[8,12,16,24,32,48,64].find(v=>v>=n)||128;
function candidates(input,game,t,checks,primary,offers){
 const {c,g}=checks,part=primary.part;
 let pool=[];
 if(part==="cpu"&&c){
  const acceptable=x=>x.tier>=t.cpu&&x.tier>c.tier&&x.tier<=t.cpu+1;
  const same=cpus.filter(x=>acceptable(x)&&x.socket===c.socket&&
   (!Array.isArray(input.supportedCpuIds)||input.supportedCpuIds.includes(x.id))&&(!g?.igpu||x.id==="r5-5600g"));
  if(same.length)pool=same.map(x=>({id:x.id,name:x.name,band:x.tier,changes:{cpu:x.id},condition:Array.isArray(input.supportedCpuIds)?"Confira BIOS e suporte térmico.":"Confirme modelo da placa-mãe, BIOS e lista de CPUs suportadas."}));
  else {
   // No candidate in this limited catalog isn't proof platform has no option.
   pool=cpus.filter(x=>acceptable(x)&&["AM4","AM5"].includes(x.socket)&&x.socket!==c.socket&&!g?.igpu)
   .map(x=>({id:"kit-"+x.id,name:"Kit "+x.name+" + placa-mãe "+x.socket+" + RAM DDR"+x.ddr,band:x.tier,
   changes:{cpu:x.id,ddr:x.ddr,ram:Math.max(ramSize(t.ram),input.ram||0),channel:"dual",supportedCpuIds:null,maxRam:null},condition:"Kit a avaliar: nenhum candidato adequado da plataforma atual consta nesta base; confirme placa/BIOS, RAM e custo completo."}));
  }
 }else if(part==="gpu"&&g){
  pool=gpus.filter(x=>!x.igpu&&x.tier>=t.gpu&&x.tier<=t.gpu+1&&x.vram>=t.vram&&x.rt>=t.rt&&
   (x.tier>g.tier||x.vram>(g.vram||0)||x.rt>g.rt||g.igpu))
   .map(x=>({id:x.id,name:x.name,band:x.tier,changes:{gpu:x.id},condition:"Confirme fonte, conectores, gabinete, PCIe e, quando aplicável, ReBAR."}));
 }else if(part==="ram"){
  if(![3,4,5].includes(Number(input.ddr)))return [];
  const bottom=ramSize(Math.max(t.ram,input.ram||0));
  pool=unique([bottom,ramSize(bottom+1)]).filter(v=>v<=64&&(!positive(input.maxRam)||v<=input.maxRam)).map(v=>({id:"ram-ddr"+input.ddr+"-"+v,name:"Kit DDR"+input.ddr+" "+v+" GB ("+(v/2)+" + "+(v/2)+" GB)",band:v===bottom?1:2,changes:{ram:v,channel:"dual"},condition:"Confirme slots, capacidade suportada, tipo, frequência e compatibilidade dos módulos."}));
  if(!pool.length&&positive(input.maxRam)&&input.maxRam<bottom&&c&&!g?.igpu){
   const tier=Math.max(c.tier,t.cpu);
   pool=cpus.filter(x=>x.socket!==c.socket&&["AM4","AM5"].includes(x.socket)&&x.tier>=tier&&x.tier<=tier+1)
   .map(x=>({id:"kit-"+x.id,name:"Kit "+x.name+" + placa-mãe "+x.socket+" + "+bottom+" GB DDR"+x.ddr,band:x.tier,changes:{cpu:x.id,ddr:x.ddr,ram:bottom,channel:"dual",maxRam:null,supportedCpuIds:null},condition:"O máximo de RAM informado da placa atual não atende à meta. Confirme capacidade da nova placa, compatibilidade e custo completo; não compre antes de testar ajustes se a limitação for opcional."}));
  }
 }else if(part==="storage"){
  pool=storage.filter(x=>x.tier>=t.storage&&x.tier>checks.s.tier&&x.tier>0).map(x=>({id:x.id+"-ssd",name:x.name+" (capacidade conforme espaço necessário)",band:1,changes:{storage:x.id},condition:"Confirme interface, espaço disponível e compatibilidade; não prometa FPS adicional."}));
 }
 
 return pool.map(p=>{
  const sim=componentChecks({...input,...p.changes},game,t);
  // Must actually resolve the primary constraint; list secondary issues honestly.
  const primaryLeft=sim.ordered.find(x=>x.part===part);
  if(primaryLeft)return null;
  const matches=offers.filter(o=>o.id===p.id&&positive(o.price)&&o.currency==="BRL"&&typeof o.asOf==="string"&&Number.isFinite(Date.parse(o.asOf))&&Date.parse(o.asOf)<=Date.now()+86400000);
  const offer=matches.sort((a,b)=>a.price-b.price)[0]||null;
  return {...p,remaining:sim.ordered.filter(x=>x.part!==part).map(x=>x.part),remainingUnknown:sim.unknown,offer};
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
 if(t.error)return {...meta,status:"inconclusive",message:t.error,primary:null};
 const checks=componentChecks(input,game,t);
 // Invalid/incomplete known fields prevent definitive purchase recommendation.
 if(checks.unknown.length)return {...meta,status:"inconclusive",message:"Dados insuficientes para uma recomendação segura.",unknown:checks.unknown,issues:checks.ordered,primary:null,advice:checks.advice};
 const primary=checks.ordered[0]||null;
 if(!primary)return {...meta,status:"likely",message:"Parabéns, jogador! Sua configuração parece adequada à meta escolhida. Teste no jogo antes de gastar: nenhum upgrade necessário pela estimativa atual.",primary:null,issues:[],advice:checks.advice,reference:t.reference};
 const status=primary.severity==="required"?"below":"near";
 let pool=candidates(input,game,t,checks,primary,offers);
 const upgrade=rank(pool);
 return {...meta,status,message:status==="near"?"Seu PC parece próximo da meta. Teste os ajustes gratuitos; o upgrade é opcional se precisar de mais margem.":"Há uma limitação prioritária estimada para a sua meta. Comece por ela; outras limitações podem permanecer.",primary:primary.part,primaryReason:primary.reasons,issues:checks.ordered,advice:unique([...tips(primary.part,game,input),...checks.advice]),upgrade,optional:status==="near",reference:t.reference};
}
