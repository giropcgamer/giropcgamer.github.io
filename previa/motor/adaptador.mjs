// Liga a página ao motor. Só traduz nomes, metas e ofertas; nenhuma regra de diagnóstico mora aqui.
import { evaluate, games, cpus, gpus, version } from './engine.mjs';
import { CPU_ID, GPU_ID, IGPU_ID, JOGO_ID } from './mapa.mjs';
import { OFERTAS } from './ofertas.mjs';
export { version, OFERTAS };
const inv = o => Object.fromEntries(Object.entries(o).map(([n, i]) => [i, n]));
const NOME = { ...inv(CPU_ID), ...inv(GPU_ID) };
export const nomeDe = id => NOME[id.replace(/^kit-/, '')] || null;
export const jogoId = id => JOGO_ID[id] || id;
export const jogoDe = id => games.find(g => g.id === jogoId(id));
export const niveisDe = id => (jogoDe(id) || { levels: [] }).levels;
export const temPerfil = id => !!jogoDe(id);
export function entrada(pc, jogo, meta, placas = {}, plataformaRam){
  const nb = pc.eq === 'n', pm = !nb && pc.opc && pc.opc.placa && placas[pc.opc.placa], cid = nb ? null : CPU_ID[pc.cpu] || null, c = cid && cpus.find(x => x.id === cid);
  const e = { game: jogoId(jogo), cpu: cid, cpuName: pc.cpu, igpu: !!pc.integ,
    gpu: nb ? null : pc.integ ? IGPU_ID[pc.cpu] || null : GPU_ID[pc.gpu] || null,
    gpuName: pc.integ ? (pc.igpu && pc.igpu !== '?' ? pc.igpu.nome : null) : pc.gpu,
    gpuVram: pc.integ ? null : pc.vram ?? null,          // VRAM de ficha: vale para notebook e placa sem classe
    ram: +pc.ram, ddr: c ? c.ddr || (pm && pm.ram ? +pm.ram.replace(/\D/g, '') : null) : null,
    channel: { 1: 'single', 2: 'dual' }[pc.pentes] || 'unknown',
    storage: pc.disco === 'hd' ? 'hdd' : pc.disco === 'ssd' ? ({ nvme: 'nvme', sata: 'sata' }[pc.ssdTipo] || 'ssd') : null,
    resolution: +meta.res, preset: meta.q, fps: +meta.fps, rt: !!meta.rt };
  if (pm && pm.cpus && Object.keys(pm.cpus).length) e.supportedCpuIds = Object.keys(pm.cpus).filter(n => pm.cpus[n].suporta === true && CPU_ID[n]).map(n => CPU_ID[n]);
  return e;
}
export const valido = (hoje = new Date().toISOString().slice(0, 10)) => hoje <= OFERTAS.validade;
const SOQ = e => (cpus.find(c => c.id === e.cpu) || {}).socket || '';
// chave do custo total: memória reaproveitada, capacidade pedida e cooler que não serve no soquete novo (regras da Etapa 3)
export function chaveKit(e, precisa, opc = {}){
  const s = SOQ(e), am = /^AM/.test(s), lga = /LGA1(70|85)/.test(s), cx = opc.cooler === 'caixa';
  const cool = !cx ? 'n' : am ? 'l' : lga ? 'a' : 'x', reusa = e.ram >= precisa && [4, 5].includes(e.ddr) ? e.ddr : 0;
  return `${reusa}-${precisa > 16 ? 32 : 16}-${cool}`;
}
const chaveGpu = opc => String(OFERTAS.fontes[+(opc && opc.fonte) || 0] ?? 0);
export function ofertas(e, opc = {}, hoje){
  if (!valido(hoje)) return { lista: [], kit: null };
  const r = evaluate(e, []).requirement, need = r ? r.ram : 0, kit = need > 32 && e.ram < need ? null : chaveKit(e, need, opc);
  const g = [OFERTAS.gpu[chaveGpu(opc)], OFERTAS.cpu, OFERTAS.ram, kit && OFERTAS.kit[kit]].filter(Boolean);
  return { kit, lista: g.flatMap(o => Object.entries(o)).map(([id, price]) => ({ id, price, currency: 'BRL', asOf: OFERTAS.consultado })) };
}
export function avalia(pc, jogo, meta, placas, plat, hoje){
  const e = entrada(pc, jogo, meta, placas), o = ofertas(e, pc.opc, hoje), r = evaluate(e, o.lista);
  if (r.upgrade) for (const k of ['economic', 'benefit']) if (r.upgrade[k]){
    const x = r.upgrade[k]; r.upgrade[k] = { ...x, offer: undefined, nome: nomeDe(x.id), kit: x.id.startsWith('kit-') ? OFERTAS.montagem[o.kit][x.id] : null };
  }
  return { entrada: e, ...r };
}
// peças do PC cuja classe ainda é de grau C (a revisar)
export const grausDe = e => [cpus.find(x => x.id === e.cpu), gpus.find(x => x.id === e.gpu)].filter(x => x && x.grade === 'C').map(x => x.name);
