// Giro Hardware: catálogo único de peças, para o Meu PC Ideal hoje e outras ferramentas do site depois.
// Base técnica (base-*.mjs, a mesma do Meu PC Roda?) separada da camada comercial (ofertas.mjs).
// Camadas separadas, ligadas só pelo id: especificacoes, compatibilidade, desempenho e ofertas. Peça nova = uma linha em cada camada que se aplica.
import { ESPEC } from './especificacoes.mjs?v=7';
import { COMPAT, SUPORTE } from './compatibilidade.mjs?v=7';
import { DESEMPENHO, ORIGEM } from './desempenho.mjs?v=7';
import { OFERTAS } from './ofertas.mjs?v=7';
import { CPUS } from './base-cpus.mjs?v=7';
import { CHIPS } from './base-gpus.mjs?v=7';
export { SUPORTE };
export const VERSAO = '2027-01-01.7';
export const SLOTS = [
  { k: 'cpu', nome: 'Processador' }, { k: 'mobo', nome: 'Placa-mãe' }, { k: 'cooler', nome: 'Cooler' }, { k: 'ram', nome: 'Memória' },
  { k: 'gpu', nome: 'Placa de vídeo' }, { k: 'ssd', nome: 'SSD' }, { k: 'psu', nome: 'Fonte' }, { k: 'case', nome: 'Gabinete' }
];
const perf = id => { const d = DESEMPENHO[id]; return d ? { motor: d.motor, igpuMotor: d.video, origem: d.origem } : {}; };
export const PECAS = ESPEC.map(e => ({ ...e, ...COMPAT[e.id], ...(e.cat === 'cpu' || e.cat === 'gpu' ? { motor: null, ...perf(e.id) } : {}) }));
const POR = new Map(PECAS.map(p => [p.id, p]));
// Peças da base técnica que não têm oferta consultada. Servem para identificar o que a pessoa já tem e conferir; as buscas por orçamento não usam estas.
// Campo que a ficha não traz fica null, e a compatibilidade responde "ainda não comprovada". Peça de notebook nem é carregada aqui.
const SOQ = { 'LGA1151-v1': 'LGA1151 (6ª e 7ª geração)', 'LGA1151-v2': 'LGA1151 (8ª e 9ª geração)' }, soDDR = m => { const l = Object.keys(m || {}).filter(x => /^DDR\d$/.test(x)); return l.length ? l : null; };
const fonteDe = r => r.fontes.length > 1 || r.fontes[0] !== 'roda' ? { tipo: 'oficial', url: r.url || null, origem: r.fontes[0], rev: r.revisao } : { tipo: 'giro', url: null, origem: 'roda', rev: r.revisao };
const junta = l => l.filter(Boolean).join(', ');
const cpuBase = r => ({ id: r.id, cat: 'cpu', soBase: true, marca: r.marca, nome: r.nome, nucleos: r.nucleos ?? null, igpu: r.igpu ? r.igpu.replace(/^(AMD|Intel) | Graphics$/g, '') : false, resumo: junta([r.nucleos && `${r.nucleos} núcleos`, r.threads && `${r.threads} threads`, SOQ[r.soquete] || r.soquete, r.igpu && 'vídeo integrado']),
  soquete: SOQ[r.soquete] || r.soquete || null, ddr: soDDR(r.mem), tdp: r.tdp ?? null, pico: r.pico ?? null, cooler: r.cooler ?? null, ram_mhz: r.mem && Object.values(r.mem).some(Boolean) ? Object.fromEntries(Object.entries(r.mem).map(([k, v]) => [k, v || null])) : null, ram_max: r.memMax ?? null, motor: r.motor ? r.nome : null, igpuMotor: r.igpu || null, origem: r.motor ? 'producao' : undefined, fonte: fonteDe(r) });
const gpuBase = r => ({ id: r.id, cat: 'gpu', soBase: true, marca: r.marca, nome: r.nome, vram: r.vram ?? null, resumo: junta([r.vram ? `${r.vram} GB${r.memoria ? ' ' + r.memoria : ''}` : 'memória varia por modelo', r.watts && `cerca de ${r.watts} W`, 'qualquer marca']), watts: r.watts ?? null, fonteW: r.fonteW ?? null, conector: null, comp: null, pcie: r.pcie ?? null, motor: r.motor ? r.nome : null, origem: r.motor ? 'producao' : undefined, fonte: fonteDe(r) });
const BASE = new Map([...CPUS.filter(r => r.papel !== 'referencia_do_motor').map(cpuBase), ...CHIPS.map(gpuBase)].filter(p => !POR.has(p.id)).map(p => [p.id, p]));
export const peca = id => POR.get(id) || BASE.get(id) || null;
export const soNaBase = k => [...BASE.values()].filter(p => p.cat === k);
// placa de marca -> chip da base técnica: uma ficha por chip, muitas placas e ofertas
const CHIP = new Map(CHIPS.map(c => [c.nome, c.id]));
export const chipDe = id => { const p = peca(id); return p && p.cat === 'gpu' ? p.soBase ? p.id : CHIP.get(p.motor) || null : null; };
// só o catálogo comercial: é dele que saem as recomendações, as trocas sugeridas e a busca por orçamento
export const daCategoria = k => PECAS.filter(p => p.cat === k);
// Três situações diferentes, que não se confundem: estar cadastrada, ter compatibilidade conferida e ter desempenho validado.
// compatibilidade: nenhum campo decisivo em branco. desempenho: só processador e placa de vídeo entram na estimativa.
const DECISIVO = { cpu: ['soquete', 'ddr', 'tdp', 'pico', 'ram_mhz'], mobo: ['soquete', 'ddr', 'formato', 'slots', 'm2', 'sata', 'pcie', 'eps', 'ram_max'], ram: ['ddr', 'pentes', 'mhz'], gpu: ['watts', 'fonteW', 'conector', 'comp', 'pcie'], ssd: ['tipo'], psu: ['watts', 'pcie', 'eps', 'comp'], case: ['formatos', 'gpu', 'cooler', 'fonte_mm'], cooler: ['soquetes', 'tdp', 'altura'] };
export function situacao(id){
  const p = peca(id); if (!p) return null;
  const falta = p.daCaixa ? [] : DECISIVO[p.cat].map(c => c === 'altura' && p.radiador ? 'radiador' : c).filter(c => p[c] === null || p[c] === undefined || p[c] === ''), o = p.origem;
  return { cadastrada: true, compatibilidade: falta.length ? 'parcial' : 'validada', falta, desempenho: p.cat !== 'cpu' && p.cat !== 'gpu' ? 'não se aplica' : o === 'producao' ? 'validado' : o === 'homologacao' ? 'em homologação' : 'sem dado', dado: o ? ORIGEM[o] : null, comOferta: OFERTAS.itens.some(x => x.disp && x.cobre.includes(id)) };
}
// Conferência de integridade, usada nos testes: devolve a lista de problemas (vazia = tudo certo).
export function confereCatalogo(){
  const ruins = [], dif = (id, c, a, b) => { if (a != null && b != null && String(a) !== String(b)) ruins.push(`${id}: ${c} ${a} no catálogo e ${b} na base`); };
  for (const r of CPUS){ const p = POR.get(r.id); if (p){ dif(r.id, 'soquete', p.soquete, r.soquete); dif(r.id, 'núcleos', p.nucleos, r.nucleos); dif(r.id, 'TDP', p.tdp, r.tdp); } }
  for (const p of PECAS.filter(p => p.cat === 'gpu')){ const c = CHIPS.find(c => c.id === chipDe(p.id)); if (!c) ruins.push('placa sem chip na base: ' + p.id); else { dif(p.id, 'memória', p.vram, c.vram); dif(p.id, 'consumo', p.watts, c.watts); } }
  const ids = ESPEC.map(e => e.id), tem = new Set(ids);
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach(x => ruins.push('id repetido: ' + x));
  for (const e of ESPEC){ if (!/^[a-z]+-[a-z0-9-]+$/.test(e.id)) ruins.push('id fora do padrão: ' + e.id); if (!SLOTS.some(s => s.k === e.cat)) ruins.push('categoria: ' + e.id); if (!COMPAT[e.id]) ruins.push('sem compatibilidade: ' + e.id); if (!(COMPAT[e.id] || {}).daCaixa && !(e.fonte && e.fonte.url && e.fonte.rev)) ruins.push('sem fonte: ' + e.id); }
  const nomes = ESPEC.map(e => e.cat + e.nome); nomes.filter((x, i) => nomes.indexOf(x) !== i).forEach(x => ruins.push('nome repetido: ' + x));
  for (const [n, l] of [['compatibilidade', Object.keys(COMPAT)], ['desempenho', Object.keys(DESEMPENHO)], ['suporte', Object.entries(SUPORTE).flatMap(([m, c]) => [m, ...Object.keys(c)])], ['ofertas', OFERTAS.itens.flatMap(o => o.cobre)]]) l.filter(x => !tem.has(x)).forEach(x => ruins.push(`${n} de peça que não existe: ${x}`));
  const chave = OFERTAS.itens.map(o => [o.loja, o.cod, o.qtd, o.cobre].join('|')); chave.filter((x, i) => chave.indexOf(x) !== i).forEach(x => ruins.push('oferta repetida: ' + x));
  return ruins;
}
