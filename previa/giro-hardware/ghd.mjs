// Giro Hardware Database: a porta única de consulta. Quem precisa de uma peça pergunta aqui; nenhuma ferramenta guarda ficha própria.
//   técnico:   base-cpus, base-gpus, base-notebook, base-igpus (processadores e vídeo), especificacoes + compatibilidade (as outras categorias)
//   comercial: ofertas (loja, código, vendedor, preço, estoque, garantia, quantidade, kit, data e hora), ligado só pelo id
//   desempenho: só a referência. A classe mora no motor do Meu PC Roda?; medições próprias entrarão em medicoes.mjs
// Uma peça técnica pode ter muitas ofertas e muitas placas de marca. Preço nunca entra na ficha.
import { CPUS } from './base-cpus.mjs?v=7';
import { CHIPS } from './base-gpus.mjs?v=7';
import { NOTEBOOK } from './base-notebook.mjs?v=7';
import { IGPUS } from './base-igpus.mjs?v=7';
import { FONTES } from './base-fontes.mjs?v=7';
import { PECAS, peca, situacao, chipDe } from './catalogo.mjs?v=7';
import { OFERTAS } from './ofertas.mjs?v=7';
import { PRODUTOS } from './produtos.mjs?v=7';
import { MEDICOES } from './medicoes.mjs?v=7';
export const CATEGORIAS = { cpu: 'Processadores', gpu: 'Placas de vídeo (chips)', igpu: 'Vídeos integrados', mobo: 'Placas-mãe', ram: 'Memórias', ssd: 'SSDs e HDs', psu: 'Fontes', cooler: 'Coolers', case: 'Gabinetes', periferico: 'Periféricos', pasta: 'Pastas térmicas' };
// Governança: todo dado de desempenho tem exatamente um destes rótulos, e a tela mostra qual.
export const TIPOS = {
  oficial: 'Especificação oficial do fabricante', estimativa_giro: 'Estimativa do Giro (classe do motor do Meu PC Roda?)', terceiro_autorizado: 'Benchmark de terceiro, com autorização de uso',
  medido: 'Medido pelo Giro Benchmark', homologacao: 'Em homologação, confiança baixa', nao_validado: 'Ainda não validado'
};
const CAT = { mobo: 1, ram: 1, ssd: 1, psu: 1, cooler: 1, case: 1 }, ofertasPor = new Map();
for (const o of OFERTAS.itens) if (o.disp) for (const id of o.cobre) for (const x of new Set([id, chipDe(id)].filter(Boolean))) (ofertasPor.get(x) || ofertasPor.set(x, []).get(x)).push(o);
const REG = new Map();
for (const r of [...CPUS, ...NOTEBOOK.filter(x => x.id.startsWith('cpu-'))]) REG.set(r.id, { ...r, cat: 'cpu' });
for (const r of [...CHIPS, ...NOTEBOOK.filter(x => x.id.startsWith('chip-'))]) REG.set(r.id, { ...r, cat: 'gpu', placas: PECAS.filter(p => p.cat === 'gpu' && chipDe(p.id) === r.id).map(p => p.id) });
for (const r of IGPUS) REG.set(r.id, { ...r, cat: 'igpu', uso: 'integrado' });
for (const p of PECAS) if (CAT[p.cat] && !p.daCaixa){ const s = situacao(p.id); REG.set(p.id, { ...p, uso: 'desktop', fontes: [p.fonte.tipo === 'oficial' ? 'fabricante' : 'loja'], url: p.fonte.url, revisao: p.fonte.rev, situacao: s.compatibilidade !== 'validada' ? 'ficha_parcial' : p.fonte.tipo === 'oficial' ? 'ficha_oficial' : 'ficha_loja', falta: s.falta, confianca: p.fonte.tipo === 'oficial' ? 'alta' : 'media' }); }
const DE = { perifericos: 'periferico', pasta: 'pasta', fonte: 'psu', ram: 'ram', ssd: 'ssd', cooler: 'cooler' };
for (const p of PRODUTOS) if (p.id && !REG.has(p.id)) REG.set(p.id, { id: p.id, nome: p.nome, cat: DE[p.secao], uso: 'desktop', fontes: ['produtos'], situacao: 'so_identificado', confianca: 'baixa' });
export const componente = id => REG.get(id) || null;
export const todos = () => [...REG.values()];
export const daMesa = k => todos().filter(r => r.cat === k && r.uso === 'desktop' && r.papel !== 'referencia_do_motor');
export const ofertas = id => ofertasPor.get(id) || [];
export const validado = id => PRODUTOS.find(p => (p.tecnico || p.id) === id) || null;
export const desempenho = id => { const r = REG.get(id), m = MEDICOES.filter(x => x.pecas.cpu === id || x.pecas.chip === id); return !r || !['cpu', 'gpu', 'igpu'].includes(r.cat) ? null : { tipo: m.length ? 'medido' : r.desempenho || 'nao_validado', motor: r.motor || null, medicoes: m.length }; };
// apto = dá para usar na ferramenta: processador e vídeo precisam de classe no motor; as outras categorias, de ficha de compatibilidade completa
export const apto = r => ['cpu', 'gpu', 'igpu'].includes(r.cat) ? !!r.desempenho && r.papel !== 'referencia_do_motor' : r.situacao === 'ficha_oficial' || r.situacao === 'ficha_loja';
export const SITUACAO = { ficha_oficial: 'Ficha oficial do fabricante', ficha_loja: 'Ficha da loja', ficha_parcial: 'Ficha incompleta', so_identificado: 'Só identificada, sem ficha' };
// outros nomes pelos quais a peça é conhecida, para a busca e para reconhecer anúncio
export const apelidos = r => [...new Set([r.nome, r.nome.replace(/^(GeForce|Radeon|Core|Intel|AMD) /, ''), `${r.marca} ${r.nome}`, r.nome.replace(/(\d) GB$/, '$1GB')])].filter(x => x !== r.nome);
const sem = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function procura(txt, k = ''){ const w = sem(txt).split(/\s+/).filter(Boolean); return todos().filter(r => (!k || r.cat === k) && (s => w.every(x => s.includes(x)))(sem([r.nome, ...apelidos(r), r.soquete, r.id].join(' ')))); }
export function totais(){
  const g = Object.fromEntries(Object.keys(CATEGORIAS).map(k => [k, { cadastrados: 0, mesa: 0, notebook: 0, ficha: 0, aptos: 0, oferta: 0 }]));
  for (const r of REG.values()){ const x = g[r.cat]; x.cadastrados++; if (r.uso === 'notebook') x.notebook++; else x.mesa++; if (r.situacao === 'ficha_oficial') x.ficha++; if (apto(r)) x.aptos++; if (ofertas(r.id).length) x.oferta++; }
  return { categorias: g, soma: Object.values(g).reduce((s, x) => ({ cadastrados: s.cadastrados + x.cadastrados, ficha: s.ficha + x.ficha, aptos: s.aptos + x.aptos, oferta: s.oferta + x.oferta }), { cadastrados: 0, ficha: 0, aptos: 0, oferta: 0 }), placasDeMarca: PECAS.filter(p => p.cat === 'gpu').length, ofertas: OFERTAS.itens.length, kits: OFERTAS.itens.filter(o => o.cobre.length > 1).length, validados: PRODUTOS.length };
}
export { FONTES, peca };
