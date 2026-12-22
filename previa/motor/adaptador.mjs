// Liga a página "Meu PC roda?" ao Giro Hardware Intelligence. Não contém regra de negócio: só traduz nomes, metas e ofertas.
import { evaluate, games, cpus, gpus, version } from './engine.mjs';
import { CPU_ID, GPU_ID, IGPU_ID, JOGO_ID } from './mapa.mjs';
import { OFERTAS } from './ofertas.mjs';
export { version, OFERTAS };
export const jogoId = id => JOGO_ID[id] || id;
export const temPerfil = id => games.some(g => g.id === jogoId(id));
// PC da página -> entrada do motor. Peça sem equivalente exato vai como null: o motor responde "inconclusivo".
export function entrada(pc, jogo, meta, placas = {}){
  const pm = pc.opc && pc.opc.placa && placas[pc.opc.placa], c = cpus.find(x => x.id === CPU_ID[pc.cpu]);
  const e = { game: jogoId(jogo), cpu: CPU_ID[pc.cpu] || null, gpu: pc.integ ? IGPU_ID[pc.cpu] || null : GPU_ID[pc.gpu] || null,
    ram: +pc.ram, ddr: c && c.ddr || (pm && pm.ram ? +pm.ram.replace(/\D/g, '') : null),
    channel: { 1: 'single', 2: 'dual' }[pc.pentes] || 'unknown',
    storage: { hd: 'hdd', ssd: 'sata' }[pc.disco] || null,   // a página não separa SATA de NVMe: conta como SATA
    resolution: +meta.res, preset: meta.q, fps: +meta.fps, rt: !!meta.rt };
  // lista oficial da placa-mãe informada: só entram os processadores confirmados nela
  if (pm && pm.cpus && Object.keys(pm.cpus).length) e.supportedCpuIds = Object.keys(pm.cpus).filter(n => pm.cpus[n].suporta === true && CPU_ID[n]).map(n => CPU_ID[n]);
  return e;
}
export const valido = (hoje = new Date().toISOString().slice(0, 10)) => hoje <= OFERTAS.validade;
// O motor compara "price": aqui vai um peso SEM valor em reais, que preserva a ordem e a faixa de +25% (ver precos/ghi/gerar_ofertas.mjs)
export function ofertas(e, hoje){
  if (!valido(hoje)) return [];
  // o preço do kit depende da memória que o próprio motor pede: pergunta a ele antes, sem ofertas
  const u = evaluate(e, []).upgrade, k = u && u.alternativesUnpriced.find(x => x.id.startsWith('kit-')), gb = k ? k.changes.ram : 0;
  return ['gpu', 'cpu', 'ram', ...(gb > 32 ? [] : [gb > 16 ? 'kit32' : 'kit16'])].flatMap(g => Object.entries(OFERTAS.peso[g])).map(([id, price]) => ({ id, price, currency: 'BRL', asOf: OFERTAS.consultado }));
}
export function avalia(pc, jogo, meta, placas, hoje){
  const e = entrada(pc, jogo, meta, placas), r = evaluate(e, ofertas(e, hoje));
  if (r.upgrade) for (const k of ['economic', 'benefit']) if (r.upgrade[k]){
    const o = r.upgrade[k], cap = o.id.startsWith('kit-') ? (o.changes.ram > 16 ? '32' : '16') : '';
    r.upgrade[k] = { ...o, offer: undefined, produto: OFERTAS.itens[o.id + (cap && '@' + cap)] || null };
  }
  return { entrada: e, ...r };
}
