// Giro Hardware: catálogo único de peças, para o Meu PC Ideal hoje e outras ferramentas do site depois.
// Camadas separadas, ligadas só pelo id: especificacoes, compatibilidade, desempenho e ofertas. Peça nova = uma linha em cada camada que se aplica.
import { ESPEC } from './especificacoes.mjs?v=4';
import { COMPAT, SUPORTE } from './compatibilidade.mjs?v=4';
import { DESEMPENHO, ORIGEM } from './desempenho.mjs?v=4';
import { OFERTAS } from './ofertas.mjs?v=4';
export { SUPORTE };
export const VERSAO = '2026-12-31.4';
export const SLOTS = [
  { k: 'cpu', nome: 'Processador' }, { k: 'mobo', nome: 'Placa-mãe' }, { k: 'cooler', nome: 'Cooler' }, { k: 'ram', nome: 'Memória' },
  { k: 'gpu', nome: 'Placa de vídeo' }, { k: 'ssd', nome: 'SSD' }, { k: 'psu', nome: 'Fonte' }, { k: 'case', nome: 'Gabinete' }
];
const perf = id => { const d = DESEMPENHO[id]; return d ? { motor: d.motor, igpuMotor: d.video, origem: d.origem } : {}; };
export const PECAS = ESPEC.map(e => ({ ...e, ...COMPAT[e.id], ...(e.cat === 'cpu' || e.cat === 'gpu' ? { motor: null, ...perf(e.id) } : {}) }));
const POR = new Map(PECAS.map(p => [p.id, p]));
export const peca = id => POR.get(id) || null;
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
  const ruins = [], ids = ESPEC.map(e => e.id), tem = new Set(ids);
  ids.filter((x, i) => ids.indexOf(x) !== i).forEach(x => ruins.push('id repetido: ' + x));
  for (const e of ESPEC){ if (!/^[a-z]+-[a-z0-9-]+$/.test(e.id)) ruins.push('id fora do padrão: ' + e.id); if (!SLOTS.some(s => s.k === e.cat)) ruins.push('categoria: ' + e.id); if (!COMPAT[e.id]) ruins.push('sem compatibilidade: ' + e.id); if (!(COMPAT[e.id] || {}).daCaixa && !(e.fonte && e.fonte.url && e.fonte.rev)) ruins.push('sem fonte: ' + e.id); }
  const nomes = ESPEC.map(e => e.cat + e.nome); nomes.filter((x, i) => nomes.indexOf(x) !== i).forEach(x => ruins.push('nome repetido: ' + x));
  for (const [n, l] of [['compatibilidade', Object.keys(COMPAT)], ['desempenho', Object.keys(DESEMPENHO)], ['suporte', Object.entries(SUPORTE).flatMap(([m, c]) => [m, ...Object.keys(c)])], ['ofertas', OFERTAS.itens.flatMap(o => o.cobre)]]) l.filter(x => !tem.has(x)).forEach(x => ruins.push(`${n} de peça que não existe: ${x}`));
  const chave = OFERTAS.itens.map(o => [o.loja, o.cod, o.qtd, o.cobre].join('|')); chave.filter((x, i) => chave.indexOf(x) !== i).forEach(x => ruins.push('oferta repetida: ' + x));
  return ruins;
}
