// Compatibilidade básica da Fase 1 (o motor completo é a Fase 2). Não fala de FPS nem de preço.
// Níveis: ok | atencao | erro | info (falta dado). Sem dado, nunca sai "ok".
import { SUPORTE, SLOTS, peca } from './catalogo.mjs?v=1';
const ORDEM = { erro: 3, info: 2, atencao: 1, ok: 0 };
export const NIVEL = { ok: 'Compatível', atencao: 'Compatível com atenção', erro: 'Incompatível', info: 'Informação insuficiente' };
// consumo de referência: TDP do processador + consumo da placa + 60 W para o resto. É estimativa, não medição.
export function consumo(m){ const c = peca(m.cpu), g = peca(m.gpu); return c ? c.tdp + (g ? g.watts : 0) + 60 : null; }
export const obrigatorios = m => SLOTS.map(s => s.k).filter(k => k !== 'gpu' || !(peca(m.cpu) || {}).igpu);
export function avalia(m){
  const P = Object.fromEntries(SLOTS.map(s => [s.k, peca(m[s.k])])), r = [], { cpu, mobo, ram, gpu, ssd, psu, cooler } = P, gab = P.case;
  const add = (nivel, tema, texto, url) => r.push({ nivel, tema, texto, url });
  if (cpu && mobo){
    const s = (SUPORTE[mobo.id] || {})[cpu.id];
    if (cpu.soquete !== mobo.soquete) add('erro', 'Processador e placa-mãe', `O ${cpu.nome} usa soquete ${cpu.soquete} e a placa é ${mobo.soquete}. Escolha uma placa-mãe ${cpu.soquete}.`);
    else if (!s || s.ok === null) add('info', 'Processador e placa-mãe', `O encaixe é o mesmo (${cpu.soquete}), mas não achamos este processador numa lista oficial desta placa. Só o encaixe não garante.`);
    else if (!s.ok) add('erro', 'Processador e placa-mãe', s.nota, s.url);
    else if (s.bios === 'all') add('ok', 'Processador e placa-mãe', 'Está na lista oficial da placa, em qualquer versão de BIOS.', s.url);
    else add('atencao', 'Processador e placa-mãe', s.bios ? `Está na lista oficial da placa, a partir da BIOS ${s.bios}. Peça à loja que confirme a versão antes do envio.` : `${s.nota} Peça à loja que confirme.`, s.url);
  }
  if (ram && mobo){
    if (ram.ddr !== mobo.ddr) add('erro', 'Memória', `A memória é ${ram.ddr} e a placa-mãe usa ${mobo.ddr}. Troque uma das duas.`);
    else if (ram.pentes > mobo.slots) add('erro', 'Memória', `São ${ram.pentes} pentes para ${mobo.slots} slots.`);
    else if (ram.pentes === 1) add('atencao', 'Memória', 'Encaixa, mas com um pente só a memória trabalha em um canal. Dois pentes rendem mais, principalmente no vídeo integrado.');
    else add('ok', 'Memória', `${ram.ddr} nos dois, ${ram.pentes} pentes em ${mobo.slots} slots.`);
  }
  if (cpu && !gpu) add(cpu.igpu ? 'ok' : 'info', 'Vídeo', cpu.igpu ? `A imagem sai pelo vídeo integrado (${cpu.igpu}).` : `O ${cpu.nome} não tem vídeo integrado: falta escolher a placa de vídeo, senão o PC não dá imagem.`);
  if (gpu && gab) gpu.comp > gab.gpu ? add('erro', 'Placa de vídeo no gabinete', `A placa tem ${gpu.comp} mm e o gabinete aceita até ${gab.gpu} mm. Escolha um gabinete maior ou uma placa menor.`)
    : add(gab.gpu - gpu.comp < 15 ? 'atencao' : 'ok', 'Placa de vídeo no gabinete', `A placa tem ${gpu.comp} mm e o gabinete aceita até ${gab.gpu} mm.`);
  if (psu && cpu){
    const w = consumo(m), rec = gpu ? gpu.fonteW : null;
    if (psu.watts < w * 1.2 || (rec && psu.watts < rec)) add('erro', 'Potência da fonte', `A fonte tem ${psu.watts} W. ${rec ? `O fabricante da placa de vídeo pede ${rec} W.` : `O conjunto pede cerca de ${w} W, mais folga.`}`);
    else if (gpu && !rec) add('info', 'Potência da fonte', `Sobra potência pela nossa conta (cerca de ${w} W de ${psu.watts} W), mas o fabricante da placa não informa a fonte recomendada.`);
    else add('ok', 'Potência da fonte', `Consumo estimado de ${w} W para uma fonte de ${psu.watts} W${rec ? ` (o fabricante da placa pede ${rec} W)` : ''}.`);
    if (gpu && gpu.conector !== 'nenhum'){
      const n = gpu.conector === '16' ? 2 : 1;
      if (psu.pcie === null) add('info', 'Cabo da placa de vídeo', gpu.conector === '16' ? 'A placa usa conector de 16 pinos (ou adaptador para dois de 8). A ficha da fonte não diz quantos conectores ela traz.' : `A placa usa um conector de ${gpu.conector} pinos. A fonte tem cabo PCIe, mas a ficha não diz quantos pinos: confira antes de comprar.`);
      else if (psu.pcie < n) add('erro', 'Cabo da placa de vídeo', 'A fonte não tem conectores suficientes para esta placa.');
      else add(n === 2 ? 'atencao' : 'ok', 'Cabo da placa de vídeo', n === 2 ? 'A placa usa conector de 16 pinos: nesta fonte, só com o adaptador para dois de 8 pinos. Confira se ele vem na caixa.' : 'A fonte tem o conector que a placa pede.');
    }
  }
  if (mobo && gab) add(gab.formatos.includes(mobo.formato) ? 'ok' : 'erro', 'Placa-mãe no gabinete', gab.formatos.includes(mobo.formato) ? `O gabinete aceita placa ${mobo.formato}.` : `O gabinete não aceita placa ${mobo.formato}.`);
  if (psu && gab && gab.fonte_mm && psu.comp && psu.comp > gab.fonte_mm) add('erro', 'Fonte no gabinete', `A fonte tem ${psu.comp} mm e o gabinete aceita até ${gab.fonte_mm} mm.`);
  if (psu && gab && (!gab.fonte_mm || !psu.comp)) add('info', 'Fonte no gabinete', 'A ficha não traz a medida da fonte ou o limite do gabinete.');
  if (ssd && mobo) add(ssd.tipo === 'NVMe' ? (mobo.m2 ? 'ok' : 'erro') : (mobo.sata ? 'ok' : 'erro'), 'Armazenamento', ssd.tipo === 'NVMe' ? 'A placa-mãe tem slot M.2 para este SSD.' : 'A placa-mãe tem porta SATA para este SSD.');
  if (cooler && cpu){
    if (cooler.daCaixa) add(cpu.cooler ? 'ok' : 'erro', 'Cooler', cpu.cooler ? `O processador vem com o cooler ${cpu.cooler} na caixa.` : `O ${cpu.nome} não vem com cooler garantido na caixa. Escolha um cooler.`);
    else if (!cooler.soquetes.includes(cpu.soquete)) add('erro', 'Cooler', `Este cooler não encaixa em ${cpu.soquete} pela ficha que temos.`);
    else if (cooler.tdp && cooler.tdp < cpu.tdp) add('erro', 'Cooler', `O cooler aguenta ${cooler.tdp} W e o processador é de ${cpu.tdp} W.`);
    else if (gab && cooler.radiador) add(!gab.rad ? 'info' : gab.rad.includes(cooler.radiador) ? 'ok' : 'erro', 'Cooler', !gab.rad ? 'A ficha do gabinete não diz se aceita este radiador.' : gab.rad.includes(cooler.radiador) ? `O gabinete aceita radiador de ${cooler.radiador} mm.` : `O gabinete não aceita radiador de ${cooler.radiador} mm.`);
    else if (gab && (!cooler.altura || !gab.cooler) && !(cooler.altura && cooler.altura <= 60)) add('info', 'Cooler', 'O encaixe serve, mas falta a altura do cooler ou o limite do gabinete.');
    else if (gab && gab.cooler && cooler.altura > gab.cooler) add('erro', 'Cooler', `O cooler tem ${cooler.altura} mm e o gabinete aceita até ${gab.cooler} mm.`);
    else add(cooler.tdp === cpu.tdp ? 'atencao' : 'ok', 'Cooler', cooler.tdp === cpu.tdp ? `Encaixa, mas trabalha no limite: ${cooler.tdp} W para um processador de ${cpu.tdp} W.` : 'Encaixa no soquete e no gabinete.');
  }
  const faltam = obrigatorios(m).filter(k => !P[k]);
  const geral = r.length ? r.reduce((a, b) => ORDEM[b.nivel] > ORDEM[a] ? b.nivel : a, 'ok') : 'info';
  return { itens: r.sort((a, b) => ORDEM[b.nivel] - ORDEM[a.nivel]), geral, faltam, pronta: !faltam.length && geral !== 'erro' };
}
