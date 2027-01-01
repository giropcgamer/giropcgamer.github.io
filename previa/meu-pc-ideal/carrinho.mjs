// Carrinho Inteligente: quanto custa esta montagem em cada loja e na melhor combinação entre elas. Só conta, sem tela.
// Regras: produto exato, com estoque e preço consultado; quantidade e kit entram uma vez só; nada é estimado nem trocado. Comissão não entra na conta.
import { OFERTAS } from '../giro-hardware/ofertas.mjs?v=4';
import { peca } from '../giro-hardware/catalogo.mjs?v=4';
import { avalia } from './compat.mjs?v=4';
import { cobre, aComprar } from './montagem.mjs?v=4';
import { LOJAS } from './lojas.mjs?v=4';
const soma = l => Math.round(l.reduce((s, x) => s + x.oferta.preco * 100, 0)) / 100;
export function carrinho(m, itens = OFERTAS.itens){
  const ids = aComprar(m), n = ids.length, a = avalia(m);
  const fecha = r => ({ ...r, n, tem: n - r.falta.length, completo: n > 0 && !r.falta.length, freteTotal: r.linhas.length && r.linhas.every(l => typeof l.oferta.frete === 'number') ? soma(r.linhas.map(l => ({ oferta: { preco: l.oferta.frete } }))) : null });
  // consultada = temos permissão e preço desta loja. Sem isso não há total: nem zero, nem palpite.
  const lojas = Object.fromEntries(Object.keys(LOJAS).map(k => { const l = itens.filter(o => o.loja === k); return [k, { loja: k, consultada: l.length > 0, ...fecha(cobre(ids, l)) }]; }));
  const o = fecha(cobre(ids, itens.filter(x => LOJAS[x.loja]))), cheias = Object.values(lojas).filter(l => l.completo).sort((x, y) => x.valor - y.valor), com = Object.values(lojas).filter(l => l.consultada).length;
  const grupos = Object.keys(LOJAS).map(k => ({ loja: k, linhas: o.linhas.filter(l => l.oferta.loja === k) })).filter(g => g.linhas.length).map(g => ({ ...g, valor: soma(g.linhas) }));
  // economia só existe contra um carrinho completo de uma loja só
  const ref = o.completo && cheias[0] || null;
  return { pronta: a.pronta, n, lojas, otimizada: { ...o, grupos, comparadas: com, ref: ref && { loja: ref.loja, valor: ref.valor }, economia: ref ? Math.round((ref.valor - o.valor) * 100) / 100 : null }, semLoja: o.falta };
}
export const chaveItem = o => [o.loja, o.cod, o.qtd].join(':');
export const assinatura = m => aComprar(m).join(',');
// peças já compradas: fica só neste aparelho, por montagem
export const CHAVE_COMPRAS = 'giro-pc-ideal-compras';
export function compradas(m, ls = localStorage){ try { const x = (JSON.parse(ls.getItem(CHAVE_COMPRAS) || '{}') || {})[assinatura(m)]; return new Set(Array.isArray(x) ? x.filter(i => typeof i === 'string').slice(0, 20) : []); } catch { return new Set(); } }
export function marcaCompra(m, chave, sim, ls = localStorage){ try { const t = JSON.parse(ls.getItem(CHAVE_COMPRAS) || '{}') || {}, s = compradas(m, ls), k = assinatura(m); sim ? s.add(chave) : s.delete(chave); delete t[k]; if (s.size) t[k] = [...s]; const e = Object.entries(t).slice(-10); ls.setItem(CHAVE_COMPRAS, JSON.stringify(Object.fromEntries(e))); return true; } catch { return false; } }
export const nomes = ids => ids.map(i => peca(i).nome);

