// Mercado Livre. Não há API de afiliados para preço. Os links de busca saem do gerador oficial do programa (etiqueta juliostos), um por peça.
// Endereço comum de busca não rende comissão: peça sem link gerado abre a busca simples, identificada como tal.
import { termo } from './contrato.mjs?v=7';
import { LINKS } from './ml-links.mjs?v=7';
const simples = p => 'https://lista.mercadolivre.com.br/' + termo(p).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
export default {
  id: 'ml', nome: 'Mercado Livre', cls: 'ml', artigo: 'no', validadeDias: 1, semPreco: 'Esta loja não oferece consulta oficial de preços para afiliados.',
  oferta: o => o.url, busca: p => LINKS[p.id] ? { url: LINKS[p.id], afiliado: true } : { url: simples(p), afiliado: false }
};
