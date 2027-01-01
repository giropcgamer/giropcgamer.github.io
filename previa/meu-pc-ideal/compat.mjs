// Motor de compatibilidade (Fase 2). Separado do desempenho e do preço: aqui não há FPS nem R$.
// Níveis: ok | atencao | erro | info (falta dado) | nota (bom saber; não muda o resultado). Sem dado, nunca sai "ok".
// Cada regra devolve itens { nivel, grupo, tema, texto, url, pecas }. "pecas" são os encaixes envolvidos: é neles que procuramos alternativas.
import { SUPORTE, SLOTS, peca } from '../giro-hardware/catalogo.mjs?v=6';
const ORDEM = { erro: 4, info: 3, atencao: 2, ok: 1, nota: 0 };
export const NIVEL = { ok: 'Compatível', atencao: 'Atenção', erro: 'Incompatível', info: 'Ainda não comprovada', nota: 'Bom saber' };
export const FOLGA = 1.25, RESTO_W = 60, RAD_MM = 55; // folga da fonte; placa-mãe, memória, SSD e ventoinhas; radiador + ventoinha
// pior caso de referência: limite do processador + consumo da placa de vídeo + resto. É estimativa, não medição.
export function consumo(m){ const c = peca(m.cpu), g = peca(m.gpu); return c && c.pico != null && (!g || g.watts != null) ? c.pico + (g ? g.watts : 0) + RESTO_W : null; }
export const obrigatorios = m => SLOTS.map(s => s.k).filter(k => k !== 'gpu' || !(peca(m.cpu) || {}).igpu);
const n = v => Number(v), cond = (i, tipo) => ({ ...i, cond: tipo }), it = (nivel, grupo, tema, texto, pecas, url) => ({ nivel, grupo, tema, texto, pecas, url });

function processador({ cpu, mobo, gpu }){
  const G = 'Processador', T = 'Processador e placa-mãe', r = [];
  if (cpu && mobo){
    const s = (SUPORTE[mobo.id] || {})[cpu.id], P = ['mobo', 'cpu'];
    if (cpu.soquete !== mobo.soquete) r.push(it('erro', G, T, `O ${cpu.nome} usa soquete ${cpu.soquete} e a placa é ${mobo.soquete}: um não encaixa no outro.`, P));
    else if (s && s.ok === false) r.push(it('erro', G, T, s.nota, P, s.url));
    else if (mobo.cpu_w && cpu.tdp > mobo.cpu_w) r.push(it('erro', G, T, `A placa alimenta processadores de até ${mobo.cpu_w} W e este é de ${cpu.tdp} W.`, P));
    else if (!s || s.ok !== true) r.push(it('info', G, T, `O encaixe é o mesmo (${cpu.soquete}, chipset ${mobo.chipset}), mas não achamos este processador numa lista oficial desta placa. Só o encaixe não garante.`, P));
    else if (s.bios === null && cpu.tdp > 65) r.push(it('info', G, T, `${s.nota} Também não diz até quantos watts a placa alimenta, e este processador é de ${cpu.tdp} W: falta confirmar.`, P, s.url));
    else if (s.bios === 'all') r.push(it('ok', G, T, 'Está na lista oficial da placa, em qualquer versão de BIOS.', P, s.url));
    else if (s.atualiza) r.push(cond(it('atencao', G, 'BIOS da placa-mãe', `${s.nota} Sem ela, o PC não liga, e para atualizar pode ser preciso outro processador. Só compre se a loja confirmar, por escrito, que a placa sai com a BIOS atualizada.`, P, s.url), 'atualiza'));
    else r.push(cond(it('atencao', G, 'BIOS da placa-mãe', s.bios ? `O processador está na lista oficial, a partir da BIOS ${s.bios}. Com versão anterior, o PC pode não ligar: peça à loja que confirme antes do envio.${mobo.flashback ? ' Esta placa também atualiza a BIOS por um botão, sem processador.' : ''}` : `${s.nota} Peça à loja que confirme.`, P, s.url), 'versao'));
  }
  if (cpu && mobo && cpu.soquete === mobo.soquete && !mobo.cpu_w && cpu.pico >= 150) r.push(it('atencao', G, 'Energia do processador', `O processador vai até ${cpu.pico} W e o fabricante não informa quantos watts esta placa ${mobo.chipset} sustenta em carga longa. Confirme antes de comprar.`, ['mobo', 'cpu']));
  if (cpu && !gpu) r.push(cpu.igpu ? it('ok', G, 'Vídeo', `A imagem sai pelo vídeo integrado (${cpu.igpu}).`, ['cpu']) : it('info', G, 'Vídeo', `O ${cpu.nome} não tem vídeo integrado: falta escolher a placa de vídeo, senão o PC não dá imagem.`, ['gpu', 'cpu']));
  return r;
}
function memoria({ cpu, mobo, ram }){
  const G = 'Memória', r = []; if (!ram) return r;
  if (mobo){
    const P = ['ram', 'mobo'];
    if (ram.ddr !== mobo.ddr) return [it('erro', G, G, `A memória é ${ram.ddr} e a placa-mãe usa ${mobo.ddr}: o pente nem entra no slot.`, P)];
    if (ram.pentes > mobo.slots) return [it('erro', G, G, `São ${ram.pentes} pentes para ${mobo.slots} slots.`, P)];
    if (mobo.ram_max && ram.gb > mobo.ram_max) return [it('erro', G, G, `São ${ram.gb} GB e a placa-mãe aceita até ${mobo.ram_max} GB.`, P)];
    r.push(mobo.ram_max ? it('ok', G, 'Tipo e capacidade', `${ram.ddr} nos dois, ${ram.pentes} de ${mobo.slots} slots e ${ram.gb} GB de até ${mobo.ram_max} GB.`, P) : it('info', G, 'Tipo e capacidade', `${ram.ddr} nos dois e há slots para os pentes, mas a ficha da placa não diz a capacidade máxima.`, P));
  }
  if (cpu){
    if (!cpu.ddr) return [...r, it('info', G, G, `A ficha do ${cpu.nome} não diz que memória ele usa.`, ['ram', 'cpu'])];
    if (!cpu.ddr.includes(ram.ddr)) return [...r, it('erro', G, G, `O ${cpu.nome} não usa memória ${ram.ddr}.`, ['ram', 'cpu'])];
    if (cpu.ram_max && ram.gb > cpu.ram_max) return [...r, it('erro', G, G, `São ${ram.gb} GB e o processador aceita até ${cpu.ram_max} GB.`, ['ram', 'cpu'])];
    const lim = cpu.ram_mhz && typeof cpu.ram_mhz === 'object' ? cpu.ram_mhz[ram.ddr] : cpu.ram_mhz;
    if (!lim) r.push(it('info', G, 'Velocidade', 'O tipo de memória é o certo, mas não confirmamos a velocidade máxima oficial deste processador.', ['ram', 'cpu']));
    else if (ram.mhz > lim) r.push(it('atencao', G, 'Velocidade', `Funciona, mas o limite oficial do processador é ${lim} MT/s. Chegar aos ${ram.mhz} do pente ${ram.perfil ? `depende de ligar o perfil ${ram.perfil} na BIOS e ` : ''}não é garantido.`, ['ram']));
    else if (ram.base && ram.base < ram.mhz) r.push(it('atencao', G, 'Velocidade', `De fábrica o pente roda a ${ram.base}. Para usar os ${ram.mhz} MT/s, ligue o perfil ${ram.perfil} na BIOS.`, ['ram']));
    else r.push(it('ok', G, 'Velocidade', `Os ${ram.mhz} MT/s estão no limite oficial do processador.`, ['ram']));
  }
  if (ram.pentes === 1) r.push(it('atencao', G, 'Um pente só', 'Encaixa, mas trabalha em um canal. Dois pentes rendem mais, principalmente no vídeo integrado.', ['ram']));
  return r;
}
function video({ mobo, gpu, gab, psu, cooler }){
  const G = 'Placa de vídeo', r = []; if (!gpu) return r;
  if (mobo) r.push(it('ok', G, 'Slot', `A placa-mãe tem slot PCIe ${mobo.pcie} x16.${n(gpu.pcie) > n(mobo.pcie) ? ` A placa de vídeo é PCIe ${gpu.pcie}: funciona, na velocidade do slot.` : ''}`, ['gpu', 'mobo']));
  if (gab){
    const T = 'Espaço no gabinete', P = ['case', 'gpu'], sobra = gab.gpu - gpu.comp;
    if (gpu.comp == null) r.push(it('info', G, T, `O tamanho muda de marca para marca. O gabinete aceita placa de até ${gab.gpu} mm: confira a medida da sua.`, P));
    else if (sobra < 0) r.push(it('erro', G, T, `A placa tem ${gpu.comp} mm e o gabinete aceita até ${gab.gpu} mm.`, P));
    else r.push(it(sobra < 15 ? 'atencao' : 'ok', G, T, `A placa tem ${gpu.comp} mm e o gabinete aceita até ${gab.gpu} mm.${sobra < 15 ? ' Vai entrar justo.' : ''}`, P));
    if (sobra >= 0 && cooler && cooler.radiador && (gab.rad_frente || []).includes(cooler.radiador) && gab.gpu - RAD_MM < gpu.comp) r.push((gab.rad_topo || []).includes(cooler.radiador) ? it('atencao', G, 'Radiador e placa de vídeo', 'Monte o radiador no topo: na frente, ele tira o espaço da placa de vídeo.', ['case', 'cooler', 'gpu']) : it('erro', G, 'Radiador e placa de vídeo', 'O radiador só cabe na frente, e ali ele tira o espaço da placa de vídeo.', ['case', 'cooler', 'gpu']));
  }
  if (psu){
    const T = 'Cabo de energia', P = ['psu', 'gpu'], q = gpu.conector === '16' || gpu.conector === '8+8' ? 2 : gpu.conector === 'nenhum' ? 0 : 1;
    if (gpu.conector == null) r.push(it('info', G, T, `O conector muda de marca para marca. ${psu.pcie === null ? 'A ficha da fonte também não diz quantos ela traz.' : `A fonte tem ${psu.pcie || 'nenhum'} de 6+2 pinos.`} Confira o que a sua placa pede.`, P));
    else if (!q) r.push(it('ok', G, T, 'A placa não precisa de cabo: a energia vem do slot.', ['gpu']));
    else if (psu.pcie === null) r.push(it('info', G, T, 'A ficha da fonte não diz quantos conectores de vídeo ela traz.', P));
    else if (psu.pcie < q && !(gpu.conector === '16' && psu.p16)) r.push(it('erro', G, T, `A placa pede ${gpu.conector === '8+8' ? 'dois conectores de 8 pinos' : q === 2 ? 'um conector de 16 pinos, ou dois de 8 com adaptador' : 'um conector de 8 pinos'}, e a fonte tem ${psu.pcie || 'nenhum'}.`, P));
    else if (gpu.conector === '16' && psu.p16) r.push(it('ok', G, T, 'A placa usa conector de 16 pinos e a fonte tem esse cabo. Empurre até o fim.', P));
    else r.push(q === 2 && gpu.conector !== '8+8' ? it('atencao', G, T, 'A placa usa conector de 16 pinos. Nesta fonte, só com adaptador para dois de 8: confirme se ele vem na caixa e empurre o conector até o fim.', P) : it('ok', G, T, `A fonte tem ${psu.pcie} conector${psu.pcie > 1 ? 'es' : ''} de 6+2 pinos e a placa usa ${q === 2 ? 'dois' : 'um'}.`, P));
  }
  return r;
}
function fonte(p, m){
  const { cpu, gpu, mobo, psu, gab } = p, G = 'Fonte', r = []; if (!psu) return r;
  if (cpu){
    const w = consumo(m), rec = gpu ? gpu.fonteW : null, P = ['psu', 'gpu'], precisa = Math.ceil(w * FOLGA), carga = Math.round(w / psu.watts * 100);
    if (w === null){ r.push(rec && psu.watts < rec ? it('erro', G, 'Potência', `A fonte tem ${psu.watts} W. O fabricante da placa de vídeo pede ${rec} W.`, P) : it('info', G, 'Potência', `Não temos o consumo máximo ${cpu.pico == null ? 'deste processador' : 'desta placa de vídeo'}, então não fechamos a conta da fonte.${rec ? ` O fabricante da placa de vídeo pede ${rec} W, e a fonte tem ${psu.watts} W.` : ''}`, P)); }
    else if (psu.watts < precisa || (rec && psu.watts < rec)) r.push(it('erro', G, 'Potência', `A fonte tem ${psu.watts} W. ${rec && psu.watts < rec ? `O fabricante da placa de vídeo pede ${rec} W.` : `O conjunto chega a cerca de ${w} W e, com folga, pede ${precisa} W.`}`, P));
    else if (psu.w12 && psu.w12 < precisa) r.push(it('erro', G, 'Potência', `Em +12 V, que alimenta processador e placa de vídeo, a fonte entrega ${psu.w12} W. O conjunto pede ${precisa} W com folga.`, P));
    else if (gpu && !rec) r.push(it('info', G, 'Potência', `Pela nossa conta sobra (cerca de ${w} W de ${psu.watts} W), mas o fabricante da placa de vídeo não informa a fonte recomendada.`, P));
    else r.push(it('ok', G, 'Potência', `No pior caso, cerca de ${w} W: ${carga}% da fonte de ${psu.watts} W.${rec ? ` O fabricante da placa de vídeo pede ${rec} W.` : ''}`, P));
  }
  if (mobo) r.push(psu.eps ? it('ok', G, 'Cabo do processador', `A fonte tem o cabo da CPU${mobo.eps ? ` e a placa-mãe usa ${mobo.eps} pinos` : ''}.`, ['psu', 'mobo']) : it('info', G, 'Cabo do processador', 'A ficha da fonte não cita o cabo da CPU.', ['psu', 'mobo']));
  if (gab) r.push(!gab.fonte_mm || !psu.comp ? it('info', G, 'Espaço para a fonte', `A fonte tem ${psu.comp || '?'} mm, mas a ficha ${psu.comp ? 'do gabinete não traz o limite' : 'não traz a medida'}.`, ['case', 'psu']) : psu.comp > gab.fonte_mm ? it('erro', G, 'Espaço para a fonte', `A fonte tem ${psu.comp} mm e o gabinete aceita até ${gab.fonte_mm} mm.`, ['case', 'psu']) : it('ok', G, 'Espaço para a fonte', `A fonte tem ${psu.comp} mm e o gabinete aceita até ${gab.fonte_mm} mm${psu.comp === gab.fonte_mm ? ', medida exata' : ''}.`, ['case', 'psu']));
  r.push(it('nota', G, 'Qualidade da fonte', `${psu.teste ? psu.teste.txt : 'Não achamos teste independente deste modelo.'} ${psu.faltaProt && psu.faltaProt.length ? `A ficha não cita as proteções ${psu.faltaProt.join(' e ')}. ` : ''}O selo 80 Plus mede eficiência, não qualidade.`, ['psu'], psu.teste ? psu.teste.url : undefined));
  return r;
}
function gabinete({ mobo, gab, gpu }){
  const G = 'Gabinete', r = []; if (!gab) return r;
  if (mobo) r.push(gab.formatos.includes(mobo.formato) ? it('ok', G, 'Formato da placa-mãe', `O gabinete aceita placa ${mobo.formato}.`, ['case', 'mobo']) : it('erro', G, 'Formato da placa-mãe', `O gabinete não aceita placa ${mobo.formato}.`, ['case', 'mobo']));
  if (!gab.fans) r.push(it(gpu ? 'atencao' : 'nota', G, 'Ventilação', 'Vem sem ventoinhas. Some ao menos uma de 120 mm atrás: ela não está no total.', ['case']));
  else r.push(it('ok', G, 'Ventilação', `Já vem com ${gab.fans} ventoinhas.`, ['case']));
  return r;
}
function armazenamento({ mobo, ssd }){
  const G = 'Armazenamento'; if (!ssd || !mobo) return [];
  const P = ['ssd', 'mobo'];
  if (ssd.tipo !== 'NVMe') return [mobo.sata ? it('ok', G, 'Conexão', `O SSD é SATA e a placa-mãe tem ${mobo.sata} portas.`, P) : it('erro', G, 'Conexão', 'A placa-mãe não tem porta SATA.', P)];
  if (!mobo.m2) return [it('erro', G, 'Conexão', 'O SSD é M.2 e a placa-mãe não tem esse slot.', P)];
  const r = [mobo.m2_pcie || mobo.id === 'mobo-husky-nexus-a520' ? it('ok', G, 'Conexão', `A placa-mãe tem slot M.2 para SSD NVMe.${mobo.m2_pcie && n(ssd.pcie) > n(mobo.m2_pcie) ? ` O slot é PCIe ${mobo.m2_pcie} e o SSD é ${ssd.pcie}: funciona, só que mais devagar que no anúncio.` : ''}`, P) : it('info', G, 'Conexão', 'A placa tem slot M.2, mas a ficha não confirma que ele aceita SSD NVMe.', P)];
  if (!mobo.sata_livre) r.push(it('nota', G, 'Portas SATA', 'Não confirmamos se usar o M.2 desliga alguma porta SATA. Só importa se você for ligar outros discos.', ['mobo']));
  return r;
}
function refrigeracao({ cpu, cooler, gab, ram }){
  const G = 'Cooler', r = []; if (!cooler || !cpu) return r;
  if (cooler.daCaixa) return [cpu.cooler == null ? it('info', G, 'Cooler', `Não confirmamos se o ${cpu.nome} vem com cooler na caixa.`, ['cooler', 'cpu']) : cpu.cooler ? it('ok', G, 'Cooler', `O processador vem com o cooler ${cpu.cooler} na caixa.`, ['cooler', 'cpu']) : it('erro', G, 'Cooler', `O ${cpu.nome} não vem com cooler garantido na caixa.`, ['cooler'])];
  if (!cooler.soquetes.includes(cpu.soquete)) return [it('erro', G, 'Encaixe', `A ficha do cooler não cita o soquete ${cpu.soquete}.`, ['cooler'])];
  r.push(cpu.tdp == null ? it('info', G, 'Capacidade', `Encaixa, mas não temos o consumo do ${cpu.nome} para conferir se o cooler aguenta.`, ['cooler', 'cpu']) : cooler.tdp && cooler.tdp >= cpu.tdp && cpu.pico == null ? it('info', G, 'Capacidade', `Encaixa e atende os ${cpu.tdp} W de base, mas não temos o consumo máximo do processador.`, ['cooler', 'cpu']) : !cooler.tdp ? it('info', G, 'Capacidade', 'Encaixa, mas a ficha não diz quantos watts ele aguenta.', ['cooler']) : cooler.tdp < cpu.tdp ? it('erro', G, 'Capacidade', `O cooler aguenta ${cooler.tdp} W e o processador é de ${cpu.tdp} W.`, ['cooler'])
    : cooler.tdp < cpu.pico ? it('atencao', G, 'Capacidade', `Encaixa e atende os ${cpu.tdp} W de base, mas o processador pode passar disso (até ${cpu.pico} W). Pode esquentar e fazer mais barulho.`, ['cooler']) : it('ok', G, 'Capacidade', `Encaixa e aguenta ${cooler.tdp} W. O processador vai até ${cpu.pico} W.`, ['cooler', 'cpu']));
  if (gab){
    const P = ['case', 'cooler'], T = 'Espaço no gabinete';
    if (cooler.radiador){
      const topo = gab.rad_topo && gab.rad_topo.includes(cooler.radiador), fr = gab.rad_frente && gab.rad_frente.includes(cooler.radiador);
      r.push(!gab.rad_topo ? it('info', G, T, `A ficha do gabinete não diz se aceita radiador de ${cooler.radiador} mm.`, P) : topo || fr ? it('ok', G, T, `O radiador de ${cooler.radiador} mm cabe ${topo && fr ? 'no topo ou na frente' : topo ? 'no topo' : 'na frente'}.`, P) : it('erro', G, T, `O gabinete não aceita radiador de ${cooler.radiador} mm.`, P));
      if (topo) r.push(it('nota', G, 'Radiador e memória', 'No topo, o radiador fica perto dos pentes. As fichas não dão essa folga: confira antes de fechar o gabinete.', ['cooler', 'ram']));
    } else if (!gab.cooler) r.push(cooler.altura && cooler.altura <= 60 ? it('ok', G, T, `Com ${cooler.altura} mm, é mais baixo que um cooler comum.`, P) : it('info', G, T, `O cooler tem ${cooler.altura || '?'} mm, mas a ficha do gabinete não traz o limite.`, P));
    else r.push(!cooler.altura ? it('info', G, T, 'A ficha não traz a altura do cooler.', P) : cooler.altura > gab.cooler ? it('erro', G, T, `O cooler tem ${cooler.altura} mm e o gabinete aceita até ${gab.cooler} mm.`, P) : it('ok', G, T, `O cooler tem ${cooler.altura} mm e o gabinete aceita até ${gab.cooler} mm.`, P));
  }
  if (cooler.torre && ram) r.push(it('atencao', G, 'Cooler e memória', `A torre pode ficar sobre os pentes, e o fabricante não informa a folga.${ram.altura ? ` A sua memória é baixa (${ram.altura} mm), o que ajuda.` : ''} Confirme com a loja.`, ['cooler', 'ram']));
  return r;
}
export const REGRAS = [processador, memoria, video, fonte, gabinete, armazenamento, refrigeracao];
export function avalia(m){
  const P = Object.fromEntries(SLOTS.map(s => [s.k === 'case' ? 'gab' : s.k, peca(m[s.k])]));
  const itens = REGRAS.flatMap(f => f(P, m)).sort((a, b) => ORDEM[b.nivel] - ORDEM[a.nivel]);
  const faltam = obrigatorios(m).filter(k => !peca(m[k])), vale = itens.filter(i => i.nivel !== 'nota');
  const geral = vale.length ? vale[0].nivel : 'info';
  return { itens, geral, faltam, pronta: !faltam.length && geral !== 'erro' };
}
// O que ainda falta confirmar para a compra ser segura: BIOS que precisa ser atualizada, ou processador que o fabricante da placa não confirma.
export const pendente = a => a.itens.find(i => i.cond === 'atualiza') || a.itens.find(i => i.nivel === 'info' && i.tema === 'Processador e placa-mãe') || null;
