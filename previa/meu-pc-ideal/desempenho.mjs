// Ponte só de leitura com o motor do Meu PC Roda?. Os arquivos dele não são copiados nem alterados: se mudarem de lugar, esta página segue sem estimativa.
// Peças em homologação entram só na memória desta aba (ver /previa/giro-hardware/desempenho.mjs). A página do Meu PC Roda? não carrega nada daqui.
// O motor não prevê FPS: ele compara a posição das peças com a exigência do objetivo. Por isso a tela não mostra número de FPS.
import { peca } from '../giro-hardware/catalogo.mjs?v=6';
import { HOMOLOGACAO } from '../giro-hardware/desempenho.mjs?v=6';
import { avalia } from './compat.mjs?v=6';
const BASE = '/motor/', MOTOR = 'engine-alternativas-20261230.mjs?v=1', FORA = ['starfield', 'gta-legacy']; // estes dois não aparecem no Meu PC Roda?
let E = null; const memo = new Map();
export async function carrega(base = BASE){
  if (E) return true;
  try {
    const [m, i] = await Promise.all([import(base + MOTOR), import(base + 'mapa.mjs')]);
    if (typeof m.evaluate !== 'function' || !Array.isArray(m.games) || !i.CPU_ID || !i.GPU_ID || !i.IGPU_ID) return false;
    const CPU = { ...i.CPU_ID }, alto = {}; // cópia: o mapa original fica intacto
    for (const [nome, h] of Object.entries(HOMOLOGACAO)){
      if (CPU[nome]) continue; // se um dia o motor oficial passar a ter a peça, vale a dele
      m.cpus.push({ ...h.entrada }, { ...h.entrada, id: h.entrada.id + '-teto', lo: h.sensivel, hi: h.sensivel }); CPU[nome] = h.entrada.id; alto[nome] = h.entrada.id + '-teto';
    }
    E = { CPU, GPU: i.GPU_ID, IGPU: i.IGPU_ID, alto, evaluate: m.evaluate, versao: m.version, jogos: m.games.filter(j => !FORA.includes(j.id)).map(j => ({ id: j.id, nome: j.name, peso: j.peso, comp: !!(j.perfil && j.perfil.comp) })) }; return true;
  } catch { return false; }
}
export const temMotor = () => !!E, versaoMotor = () => E ? E.versao : null, jogos = () => E ? E.jogos : [];
export const jogo = id => jogos().find(j => j.id === id) || null;
export const mapeado = m => { const c = peca(m.cpu), g = peca(m.gpu); return !!(E && c && c.motor && E.CPU[c.motor] && (g ? g.motor && E.GPU[g.motor] : c.igpuMotor && E.IGPU[c.igpuMotor])); };
export const homologacao = m => { const c = peca((m || {}).cpu); return c && E && E.alto[c.motor] ? HOMOLOGACAO[c.motor] : null; };
export const FAVORAVEL = ['sim', 'provavelmente'];
export const CONF = { alta: 'alta', media: 'média', baixa: 'baixa' };
const roda = (m, id, meta, cpu, dois) => { const c = peca(m.cpu), g = peca(m.gpu), r = peca(m.ram); return E.evaluate({ game: id, cpu, gpu: g ? E.GPU[g.motor] : E.IGPU[c.igpuMotor], igpu: !g, ram: r.gb, channel: dois || r.pentes > 1 ? 'dual' : 'single', ddr: +r.ddr.slice(3), storage: 'ssd', resolution: meta.res, preset: meta.q, fps: meta.fps, modo: 'nativo', comp: meta.fps >= 240 && !!(jogo(id) || {}).comp }); };
function le(v){
  const a = v.answers || {}, L = v.limitado, ok = L ? L.tipo === 'confirmado' && FAVORAVEL.includes(a.naMeta) : FAVORAVEL.includes(a.attend);
  return { r: a.attend || 'nao_da_para_afirmar', ok, cor: ok ? 'verde' : v.status === 'near' ? 'amarelo' : v.status === 'below' || a.attend === 'falta_ssd' ? 'vermelho' : 'cinza', ...(L ? { limite: L.avaliado || L.cap } : {}) };
}
// { ok, cor: verde | amarelo | vermelho | cinza, r: resposta do motor, conf, limite: FPS máximo do próprio jogo, motivos: [{ peca, txt }] }
export function estima(m, id, meta){
  const c = peca(m.cpu), g = peca(m.gpu), r = peca(m.ram); if (!mapeado(m) || !r) return { r: 'sem_dado', ok: false, cor: 'cinza', motivos: [] };
  const k = [c.id, g && g.id, r.gb, r.pentes, r.ddr, id, meta.res, meta.q, meta.fps].join('|');
  if (memo.has(k)) return memo.get(k);
  if (meta.fps >= 240 && !(jogo(id) || {}).comp) return { r: 'fora_da_meta', ok: false, cor: 'cinza', motivos: [{ txt: `Só avaliamos ${meta.fps} FPS em jogos competitivos.` }] };
  let x;
  try {
    const v = roda(m, id, meta, E.CPU[c.motor]), teto = E.alto[c.motor]; if (v.erro) throw 0;
    x = { ...le(v), conf: v.confidence || null, motivos: (v.issues || []).map(i => ({ peca: i.part, txt: (i.reasons || [])[0] || '' })) };
    // Um pente só: em alguns jogos o motor responde "quase" por um motivo fixo, o canal único, mesmo com processador e placa de vídeo sobrando.
    // Só marcamos "pente" quando (1) esse é o ÚNICO motivo e (2) a mesma memória em dois pentes atende, conferido no próprio motor. Não vira "atende".
    if (!x.ok && r.pentes === 1 && v.status === 'near' && x.motivos.length && x.motivos.every(i => i.peca === 'ram' && /^Um pente só/.test(i.txt)) && le(roda(m, id, meta, E.CPU[c.motor], true)).ok) x.pente = true;
    if (teto){ x.conf = x.conf && 'baixa'; if (le(roda(m, id, meta, teto)).cor !== x.cor) x.sensivel = true; } // peça em homologação nunca passa de confiança baixa
  } catch { x = { r: 'sem_dado', ok: false, cor: 'cinza', motivos: [] }; }
  memo.set(k, x); return x;
}
export const conta = (m, ids, meta) => ids.filter(id => estima(m, id, meta).ok).length;
// Por que não dá para avaliar esta montagem agora? '' = dá.
export function bloqueio(m){
  const a = avalia(m), c = peca(m.cpu), g = peca(m.gpu); if (!E) return 'A estimativa dos jogos não carregou. As outras partes da página funcionam.';
  if (a.geral === 'erro') return 'Há peças que não combinam. Corrija primeiro: não avaliamos um PC que não pode ser montado.';
  const falta = [!c && 'o processador', !g && !(c && c.igpu) && 'a placa de vídeo', !peca(m.ram) && 'a memória'].filter(Boolean);
  if (falta.length) return `Falta escolher ${falta.join(', ').replace(/, ([^,]*)$/, ' e $1')}. Com isso já dá para avaliar os jogos.`;
  return mapeado(m) ? '' : 'Ainda não temos dados de desempenho de uma destas peças. Não vamos chutar com uma parecida.';
}
