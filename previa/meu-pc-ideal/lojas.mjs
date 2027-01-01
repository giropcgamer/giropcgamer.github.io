// Lojas. Para incluir outra, acrescente aqui: a tela usa "oferta" quando há preço consultado e "busca" quando não há.
// Nenhuma destas funções decide ordem ou recomendação de peça.
import { OFERTAS } from '../giro-hardware/ofertas.mjs?v=4';
import { ofertasDe } from './montagem.mjs?v=4';
const termo = p => ((p.cat === 'mobo' ? 'Placa-mãe ' : '') + p.nome.replace(/\((?:só em kit|\d x \d+ GB)\)/g, '')).trim();
export const LOJAS = {
  kabum: { nome: 'KaBuM!', cls: 'kb', semPreco: 'Sem consulta de preços nesta loja agora.', oferta: o => 'https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=' + encodeURIComponent('https://www.kabum.com.br/produto/' + o.cod) },
  amazon: { nome: 'Amazon', cls: 'amz', semPreco: 'A Amazon só deixa mostrar preço com acesso oficial aos dados dela, que o canal ainda não tem.', busca: p => 'https://www.amazon.com.br/s?' + new URLSearchParams({ k: termo(p), tag: 'giropcgamer-20' }), oferta: o => 'https://www.amazon.com.br/dp/' + o.cod + '?tag=giropcgamer-20' },
  ml: { nome: 'Mercado Livre', cls: 'ml', semPreco: 'Ainda não temos autorização do Mercado Livre para consultar e mostrar os preços dele.', busca: p => 'https://lista.mercadolivre.com.br/' + encodeURIComponent(termo(p)).replace(/%20/g, '-'), oferta: o => o.url }
};
export const linkOferta = o => /^[\w-]+$/.test(o.cod || '') || o.url ? LOJAS[o.loja].oferta(o) : null;
export function lojasDe(p){
  const ofertas = [...ofertasDe(p.id), ...OFERTAS.itens.filter(o => o.cobre.length > 1 && o.cobre.includes(p.id))].filter(linkOferta), com = new Set(ofertas.map(o => o.loja));
  const buscas = Object.entries(LOJAS).filter(([k, l]) => l.busca && !com.has(k)).map(([k, l]) => ({ loja: k, nome: l.nome, cls: l.cls, url: l.busca(p) }));
  // faixa de preço só com duas ou mais ofertas válidas da mesma peça avulsa
  const v = ofertasDe(p.id).filter(o => o.disp && o.preco > 0).map(o => o.preco);
  return { ofertas, buscas, faixa: v.length > 1 ? [Math.min(...v), Math.max(...v)] : null };
}
