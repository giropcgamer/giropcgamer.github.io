// Ponte só de leitura com o motor do Meu PC Roda?. Ele não é copiado nem alterado: se mudar de lugar, esta página segue sem estimativa.
import { peca } from './catalogo.mjs?v=3';
const BASE = '/motor/', MOTOR = 'engine-alternativas-20261230.mjs?v=1', FORA = ['starfield', 'gta-legacy']; // estes dois não aparecem no Meu PC Roda?
let E = null, memo = new Map();
export async function carrega(base = BASE){
  if (E) return true;
  try {
    const [m, i] = await Promise.all([import(base + MOTOR), import(base + 'mapa.mjs')]);
    if (typeof m.evaluate !== 'function' || !Array.isArray(m.games) || !i.CPU_ID || !i.GPU_ID || !i.IGPU_ID) return false;
    E = { ...i, evaluate: m.evaluate, versao: m.version, jogos: m.games.filter(j => !FORA.includes(j.id)) }; return true;
  } catch { return false; }
}
export const temMotor = () => !!E, versaoMotor = () => E ? E.versao : null;
export const jogos = () => E ? E.jogos.map(j => ({ id: j.id, nome: j.name, peso: j.peso, comp: !!(j.perfil && j.perfil.comp) })) : [];
export const jogo = id => jogos().find(j => j.id === id) || null;
export const mapeado = m => { const c = peca(m.cpu), g = peca(m.gpu); return !!(E && c && c.motor && E.CPU_ID[c.motor] && (g ? g.motor && E.GPU_ID[g.motor] : c.igpuMotor && E.IGPU_ID[c.igpuMotor])); };
export const FAVORAVEL = ['sim', 'provavelmente'];
// { r: resposta do motor, ok: estimativa favorável, limite: FPS máximo do próprio jogo, falta: motivo quando não é possível estimar }
export function estima(m, id, meta){
  const c = peca(m.cpu), g = peca(m.gpu), r = peca(m.ram); if (!mapeado(m) || !r) return { r: 'sem_dado', ok: false };
  const comp = meta.fps >= 240 && !!(jogo(id) || {}).comp, k = [c.id, g && g.id, r.gb, r.pentes, r.ddr, id, meta.res, meta.q, meta.fps].join('|');
  if (memo.has(k)) return memo.get(k);
  let x;
  try {
    const v = E.evaluate({ game: id, cpu: E.CPU_ID[c.motor], gpu: g ? E.GPU_ID[g.motor] : E.IGPU_ID[c.igpuMotor], igpu: !g, ram: r.gb, channel: r.pentes > 1 ? 'dual' : 'single', ddr: +r.ddr.slice(3), storage: 'ssd', resolution: meta.res, preset: meta.q, fps: meta.fps, modo: 'nativo', comp });
    const a = v.answers || {}, L = v.limitado;
    // o jogo trava num FPS menor que a meta: conta como atendido se chega ao limite dele, e isso é dito na tela
    x = L ? { r: a.attend, ok: L.tipo === 'confirmado' && FAVORAVEL.includes(a.naMeta), limite: L.avaliado || L.cap } : { r: a.attend || 'nao_da_para_afirmar', ok: FAVORAVEL.includes(a.attend) };
  } catch { x = { r: 'sem_dado', ok: false }; }
  memo.set(k, x); return x;
}
export const conta = (m, ids, meta) => ids.filter(id => estima(m, id, meta).ok).length;
