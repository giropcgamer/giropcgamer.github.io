// Liga a página ao motor. Só traduz nomes, metas e ofertas; nenhuma regra de diagnóstico mora aqui.
import { evaluate, games, cpus, gpus, version, modoReal } from './engine.mjs?v=20261225a';
import { CPU_ID, GPU_ID, IGPU_ID, JOGO_ID } from './mapa.mjs';
import { OFERTAS } from './ofertas.mjs';
export { version, OFERTAS };
const inv = o => Object.fromEntries(Object.entries(o).map(([n, i]) => [i, n]));
const NOME = { ...inv(CPU_ID), ...inv(GPU_ID) };
export const nomeDe = id => NOME[id.replace(/^kit-/, '')] || null;
export const jogoId = id => JOGO_ID[id] || id;
export const jogoDe = id => games.find(g => g.id === jogoId(id));
export const niveisDe = id => (jogoDe(id) || { levels: [] }).levels;
export const temRT = id => niveisDe(id).some(l => l.rt);
export const temPerf = id => jogoDe(id)?.perfil.perf != null;
export function entrada(pc, jogo, meta, placas = {}){
  const nb = pc.eq === 'n', pm = !nb && pc.opc && pc.opc.placa && placas[pc.opc.placa], cid = CPU_ID[pc.cpu] || null, c = cid && cpus.find(x => x.id === cid), ig = pc.integ && pc.igpu && pc.igpu !== '?' ? pc.igpu.nome : null;
  const e = { game: jogoId(jogo), cpu: cid, cpuName: pc.cpu, igpu: !!pc.integ, nb,
    gpu: pc.integ ? IGPU_ID[ig] || (pc.cpu === 'Ryzen 5 5600G' ? 'vega7' : null) : GPU_ID[pc.gpu] || null, gpuName: pc.integ ? ig : pc.gpu,
    gpuVram: pc.integ ? null : pc.vram ?? null, tgp: nb ? +(pc.tgp ?? (pc.opc && pc.opc.tgp)) || null : null,
    ram: +pc.ram, ddr: c ? c.ddr || (pm && pm.ram ? +pm.ram.replace(/\D/g, '') : null) : null,
    channel: { 1: 'single', 2: 'dual' }[pc.pentes] || 'unknown',
    storage: pc.disco === 'hd' ? 'hdd' : pc.disco === 'ssd' ? ({ nvme: 'nvme', sata: 'sata' }[pc.ssdTipo] || 'ssd') : null,
    resolution: +meta.res, preset: meta.q, fps: +meta.fps, rt: !!meta.rt, modo: meta.modo || 'nativo', comp: !!meta.comp, atual: +meta.atual || null };
  if (pm && pm.cpus && Object.keys(pm.cpus).length) e.supportedCpuIds = Object.keys(pm.cpus).filter(n => pm.cpus[n].suporta === true && CPU_ID[n]).map(n => CPU_ID[n]);
  return e;
}
// catálogo (testa-recomenda.js) e ofertas saem sempre em par; se o navegador tiver um novo e outro velho, não há compra até os dois baterem
export const assinatura = R => [R.consultado,...['gpu','cpu'].map(k=>R.pecas[k].map(p=>p.chave).join()),R.pecas.mobo.map(p=>p.nome).join(),Object.keys(R.pecas.ram).filter(k=>R.pecas.ram[k]).join(),R.pecas.cooler?.nome,R.pecas.psu.map(p=>p.w).join()].join('|');
let PAR = true;
export const pareia = R => PAR = !!R && assinatura(R) === OFERTAS.par;
export const emPar = () => PAR;
export const valido = (hoje = new Date().toISOString().slice(0, 10)) => PAR && hoje <= OFERTAS.validade;
const SOQ = e => (cpus.find(c => c.id === e.cpu) || {}).socket || '';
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
export function avalia(pc, jogo, meta, placas, hoje){
  const e = entrada(pc, jogo, meta, placas), o = ofertas(e, pc.opc, hoje), r = evaluate(e, o.lista);
  if (r.upgrade) r.upgrade.opcoes = r.upgrade.opcoes.map(x => ({ ...x, itens: x.itens.map(i => ({ ...i, nome: nomeDe(i.id), kit: i.kit ? OFERTAS.montagem[o.kit][i.id] : null })) }));
  return { entrada: e, ...r };
}
// a placa informada aceita reescala / geração de quadros neste jogo?
export const modosDe = (pc, jogo) => { const g = gpus.find(x => x.id === entrada(pc, jogo, { res: 1080, q: 'baixo', fps: 60 }).gpu), J = jogoDe(jogo); return { up: modoReal(J, g, 'up', false) === 'up', fg: modoReal(J, g, 'fg', false) === 'fg' }; };
