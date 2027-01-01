// Quanto custa esta montagem em cada loja. Só conta, sem tela.
// Regras: produto exato, com estoque e preço consultado; quantidade e kit entram uma vez só; nada é estimado nem trocado. Comissão não entra na conta.
import { OFERTAS, COTACAO } from '../giro-hardware/ofertas.mjs?v=7';
import { velha } from '../giro-hardware/lojas/contrato.mjs?v=7';
import { LOJAS } from '../giro-hardware/lojas/index.mjs?v=7';
import { peca } from '../giro-hardware/catalogo.mjs?v=7';
import { avalia } from './compat.mjs?v=7';
import { cobre, aComprar } from './montagem.mjs?v=7';
const um = l => { const s = [...new Set(l)]; return s.length === 1 ? s[0] : s.length ? 'misto' : null; };
export function carrinho(m, itens = OFERTAS.itens, { cotacao = COTACAO, agora = Date.now() } = {}){
  const ids = aComprar(m), n = ids.length, a = avalia(m);
  const lojas = Object.fromEntries(Object.keys(LOJAS).map(k => {
    // consultada = temos acesso oficial e preço desta loja. Sem isso não há total: nem zero, nem palpite.
    const l = itens.filter(o => o.loja === k), consultada = l.length > 0 && (cotacao[k] || { ok: true }).ok !== false, r = cobre(ids, consultada ? l : []), of = r.linhas.map(x => x.oferta), datas = of.map(o => o.em).sort();
    const velhas = r.linhas.filter(x => velha(x.oferta, agora, LOJAS[k].validadeDias)), frete = of.length && of.every(o => typeof o.frete === 'number') ? Math.round(of.reduce((s, o) => s + o.frete * 100, 0)) / 100 : null;
    return [k, { loja: k, consultada, motivo: (cotacao[k] || {}).motivo || null, ...r, n, tem: n - r.falta.length, completo: n > 0 && !r.falta.length, velhas: velhas.flatMap(x => x.ids), atual: of.length > 0 && !velhas.length, de: datas[0] || null, ate: datas.at(-1) || null, pagamento: um(of.map(o => o.pagamento)), frete }];
  }));
  return { pronta: a.pronta, incompativel: a.geral === 'erro', n, lojas, ...melhor(lojas) };
}
// Menor valor: só entre montagens completas, com preço dentro do prazo, mesma forma de pagamento e mesma situação de frete. Com menos de duas lojas assim, não há destaque.
export function melhor(lojas){
  const g = {}; for (const l of Object.values(lojas)) if (l.consultada && l.completo && l.atual && l.pagamento !== 'misto') (g[`${l.pagamento}|${l.frete === null ? 'sem' : 'com'}`] ||= []).push(l);
  const c = Object.values(g).sort((a, b) => b.length - a.length)[0] || []; if (c.length < 2) return { comparaveis: c.map(l => l.loja), menor: null, diferenca: null };
  const t = l => Math.round((l.valor + (l.frete || 0)) * 100), o = [...c].sort((a, b) => t(a) - t(b)), d = (t(o[1]) - t(o[0])) / 100;
  return { comparaveis: c.map(l => l.loja), menor: d > 0 ? o[0].loja : null, diferenca: d };
}
export const chaveItem = o => [o.loja, o.cod, o.qtd].join(':');
export const chaveBusca = (loja, id) => `${loja}:busca:${id}`;
export const assinatura = m => aComprar(m).join(',');
// O que a pessoa abriu e o que marcou como comprado: fica só neste aparelho, por montagem
export const CHAVE_COMPRAS = 'giro-pc-ideal-compras', CHAVE_ABERTOS = 'giro-pc-ideal-abertos';
function le(onde, m, ls){ try { const x = (JSON.parse(ls.getItem(onde) || '{}') || {})[assinatura(m)]; return new Set(Array.isArray(x) ? x.filter(i => typeof i === 'string').slice(0, 40) : []); } catch { return new Set(); } }
function marca(onde, m, chave, sim, ls){ try { const t = JSON.parse(ls.getItem(onde) || '{}') || {}, s = le(onde, m, ls), k = assinatura(m); sim ? s.add(chave) : s.delete(chave); delete t[k]; if (s.size) t[k] = [...s]; ls.setItem(onde, JSON.stringify(Object.fromEntries(Object.entries(t).slice(-10)))); return true; } catch { return false; } }
export const compradas = (m, ls = localStorage) => le(CHAVE_COMPRAS, m, ls), marcaCompra = (m, c, sim, ls = localStorage) => marca(CHAVE_COMPRAS, m, c, sim, ls);
export const abertos = (m, ls = localStorage) => le(CHAVE_ABERTOS, m, ls), marcaAberto = (m, c, ls = localStorage) => marca(CHAVE_ABERTOS, m, c, true, ls);
export const nomes = ids => ids.map(i => peca(i).nome);
// memória é vendida por pente. Na compra, o nome é o do pente: "2 x 16 GB (2 x 8 GB)" faria a pessoa comprar o dobro.
export const pentes = p => p.cat === 'ram' ? p.pentes : 1;
export const paraComprar = p => p.cat === 'ram' ? 'Pente de ' + p.nome.replace(/^\d+ GB/, `${p.gb / p.pentes} GB`).replace(/ \(\d x \d+ GB\)/, '') : p.nome;
