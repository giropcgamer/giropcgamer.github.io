// Ofertas de uma peça. As lojas e os links moram em giro-hardware/lojas.
import { OFERTAS } from '../giro-hardware/ofertas.mjs?v=7';
import { LOJAS, linkOferta } from '../giro-hardware/lojas/index.mjs?v=7';
import { ofertasDe } from './montagem.mjs?v=7';
export { LOJAS, linkOferta };
export function lojasDe(p){
  const ofertas = [...ofertasDe(p.id), ...OFERTAS.itens.filter(o => o.cobre.length > 1 && o.cobre.includes(p.id))].filter(linkOferta), com = new Set(ofertas.map(o => o.loja));
  const buscas = Object.values(LOJAS).filter(l => !com.has(l.id)).map(l => ({ loja: l.id, nome: l.nome, cls: l.cls, ...l.busca(p) })).filter(b => b.url);
  // faixa de preço só com duas ou mais ofertas válidas da mesma peça avulsa
  const v = ofertasDe(p.id).filter(o => o.disp && o.preco > 0).map(o => o.preco);
  return { ofertas, buscas, faixa: v.length > 1 ? [Math.min(...v), Math.max(...v)] : null };
}
