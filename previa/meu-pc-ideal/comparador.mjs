// Comparador: duas montagens nas mesmas condições, e a pergunta "vale gastar mais?". Só conta, sem tela.
import { SLOTS, peca, daCategoria } from '../giro-hardware/catalogo.mjs?v=7';
import { avalia } from './compat.mjs?v=7';
import { total, limpa, mesmasPecas } from './montagem.mjs?v=7';
import { estima, jogos, bloqueio, homologacao } from './desempenho.mjs?v=7';
import { degraus } from './orcamento.mjs?v=7';
const cent = v => Math.round(v * 100) / 100;
export const MIN_JOGOS = 3; // ganho menor que isto, fora dos jogos escolhidos, não justifica gastar mais
const NUM = [['cpu', 'nucleos', 'núcleos'], ['gpu', 'vram', 'GB de memória de vídeo'], ['ram', 'gb', 'GB de memória'], ['ssd', 'gb', 'de armazenamento'], ['psu', 'watts', 'W de fonte'], ['case', 'fans', 'ventoinhas no gabinete']];
export const beneficios = (a, b) => [...NUM.map(([s, c, t]) => { if ([a, b].some(m => peca(m[s]) && peca(m[s])[c] === null)) return null; const x = (peca(a[s]) || {})[c] || 0, y = (peca(b[s]) || {})[c] || 0; const f = v => s === 'ssd' && v >= 1000 ? v / 1000 + ' TB' : s === 'ssd' ? v + ' GB' : v; return y > x ? `${f(y)} ${t}, em vez de ${f(x) || 'nenhum'}` : null; }), (x => x('ssd', b) === 'NVMe' && x('ssd', a) === 'SATA' ? 'SSD NVMe em vez de SATA' : null)((s, m) => (peca(m[s]) || {}).tipo)].filter(Boolean);
export function compara(a0, b0, ids, meta){
  const a = limpa(a0), b = limpa(b0), ta = total(a), tb = total(b), lado = (m, t) => { const v = avalia(m); return { m, t, pronta: v.pronta, geral: v.geral, trava: v.geral === 'erro' ? 'tem peças que não combinam' : v.faltam.length ? 'está incompleta' : t.falta.length ? 'tem peça sem preço' : '', jogos: bloqueio(m) }; };
  const A = lado(a, ta), B = lado(b, tb), mudou = SLOTS.filter(s => a[s.k] !== b[s.k]).map(s => s.k), r = { A, B, mudou, ids, meta, dif: A.trava || B.trava ? null : cent(tb.valor - ta.valor), iguais: mesmasPecas(a, b), homologacao: homologacao(a) || homologacao(b) };
  if (A.jogos || B.jogos) return { ...r, tipo: 'sem_dado' };
  const linhas = jogos().map(j => ({ ...j, a: estima(a, j.id, meta), b: estima(b, j.id, meta) })), n = k => linhas.filter(l => l[k].ok).length, sel = linhas.filter(l => ids.includes(l.id));
  Object.assign(r, { linhas, sel, na: n('a'), nb: n('b'), ganha: linhas.filter(l => l.b.ok && !l.a.ok), perde: linhas.filter(l => l.a.ok && !l.b.ok) });
  if (r.iguais) return { ...r, tipo: 'iguais' }; if (r.dif === null) return { ...r, tipo: 'sem_preco' };
  // "barata" e "cara" pelo preço; em empate, a comparação é só técnica
  const inv = r.dif < 0, bar = inv ? 'b' : 'a', car = inv ? 'a' : 'b', sobe = linhas.filter(l => l[car].ok && !l[bar].ok), desce = linhas.filter(l => l[bar].ok && !l[car].ok), selSobe = sobe.filter(l => ids.includes(l.id)), barOk = sel.length > 0 && sel.every(l => l[bar].ok), extra = Math.abs(r.dif), tec = beneficios(inv ? b : a, inv ? a : b);
  const saldo = sobe.length - desce.length, P = { vermelho: 0, amarelo: 1, verde: 2 }, anda = (l, s) => P[l[bar].cor] !== undefined && P[l[car].cor] !== undefined && (P[l[car].cor] - P[l[bar].cor]) * s > 0;
  // quatro situações que não se confundem: atender jogo novo, melhorar sem chegar à meta, não mudar nada e não dar para afirmar
  const perto = linhas.filter(l => anda(l, 1) && !l[car].ok), selPerto = perto.filter(l => ids.includes(l.id)), selPiora = sel.filter(l => anda(l, -1)), selIncerto = sel.filter(l => l[bar].cor !== l[car].cor && (l[bar].cor === 'cinza' || l[car].cor === 'cinza'));
  const tipo = extra < .01 ? 'mesmo_preco' : barOk ? 'economize' : selSobe.some(l => l[bar].cor !== 'cinza') ? 'vale' : selPerto.length ? 'melhora' : selIncerto.length ? 'duvida' : saldo >= MIN_JOGOS ? 'talvez' : 'nao_vale';
  const efeito = tipo === 'mesmo_preco' ? (selSobe.length || selPerto.length || selPiora.length ? 'muda' : selIncerto.length ? 'inconclusivo' : 'nada') : { economize: 'nada', vale: 'atende', melhora: 'melhora', duvida: 'inconclusivo', talvez: 'outros', nao_vale: 'nada' }[tipo];
  // antes de gastar: a mais barata já atende os jogos escolhidos numa meta mais leve?
  const leve = ['melhora', 'duvida', 'nao_vale', 'talvez'].includes(tipo) && sel.length ? degraus(meta).slice(1).find(x => sel.every(l => estima(inv ? b : a, l.id, x).ok)) || null : null;
  return { ...r, tipo, efeito, barata: bar, cara: car, extra, sobe, desce, selSobe, selPerto, selPiora, selIncerto, perto, leve, tec };
}
// Melhor uso de um dinheiro a mais NESTE PC: só trocas que funcionam, sem perder núcleo, memória, espaço nem jogo que já atende.
export function gastarMais(m0, extra, ids, meta){
  const m = limpa(m0), a = avalia(m), t = total(m); if (!a.pronta || t.falta.length) return { erro: 'Para responder, este PC precisa estar completo, compatível e com todos os preços.' };
  const b = bloqueio(m); if (b) return { erro: b };
  const teto = t.valor + extra, c0 = peca(m.cpu), g0 = peca(m.gpu), todos = jogos().map(j => j.id), ok0 = new Set(todos.filter(i => estima(m, i, meta).ok)), barato = k => daCategoria(k).filter(p => p.id !== m[k]);
  const fontes = [m.psu, ...barato('psu').map(p => p.id)], caixas = [m.case, ...barato('case').filter(p => p.fans > 0).map(p => p.id)]; let best = null, vistos = 0; const nota = new Map();
  for (const g of g0 ? daCategoria('gpu') : [null, ...daCategoria('gpu')]) for (const c of daCategoria('cpu').filter(c => c.nucleos >= c0.nucleos && (g || c.igpu))) for (const mb of daCategoria('mobo').filter(x => x.soquete === c.soquete && x.ddr === peca(m.ram).ddr)) for (const k of daCategoria('cooler')){
    const x0 = { ...m, gpu: g && g.id, cpu: c.id, mobo: mb.id, cooler: k.id }; if (mesmasPecas(x0, m)) continue;
    const kc = [c.id, g && g.id].join(); if (!nota.has(kc)){ const s = new Set(bloqueio({ ...m, cpu: c.id, gpu: g && g.id, mobo: null, cooler: null, psu: null, case: null }) ? [] : todos.filter(i => estima(x0, i, meta).ok)); nota.set(kc, { s, sel: ids.filter(i => s.has(i) && !ok0.has(i) && estima(m, i, meta).cor !== 'cinza').length, // inconclusivo pode já rodar: não conta como ganho
       n: s.size - ok0.size, perde: [...ok0].some(i => !s.has(i)) }); }
    const v = nota.get(kc); if (v.perde || (!v.sel && v.n < MIN_JOGOS)) continue;
    let fim = null; for (const p of fontes) for (const q of caixas){ if ((p !== m.psu || q !== m.case) && fim && fim.zero) break; const x = { ...x0, psu: p, case: q }, tx = total(x); vistos++; if (tx.falta.length || tx.valor > teto + .001 || (fim && tx.valor >= fim.valor)) continue; if (!avalia(x).pronta) continue; fim = { m: x, valor: tx.valor, zero: p === m.psu && q === m.case }; }
    if (!fim) continue; const e = cent(fim.valor - t.valor), y = { m: fim.m, valor: fim.valor, extra: e, sel: v.sel, n: v.n };
    if (!best || y.sel > best.sel || (y.sel === best.sel && (y.n > best.n || (y.n === best.n && y.valor < best.valor)))) best = y;
  }
  return { melhor: best, vistos, base: t.valor, jaAtende: ids.length > 0 && ids.every(i => ok0.has(i)) };
}
export const codifica = m => SLOTS.map(s => limpa(m)[s.k]).filter(Boolean).join(',');
export function decodifica(v, configs){ const c = configs.find(x => x.id === v); if (c) return c.pecas; const m = {}; for (const id of String(v || '').split(',').slice(0, 8)){ const p = peca(id); if (p) m[p.cat] = p.id; } return Object.keys(m).length ? limpa(m) : null; }
