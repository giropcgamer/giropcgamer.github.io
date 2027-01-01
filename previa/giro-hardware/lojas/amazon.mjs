// Amazon. O link de busca com a nossa etiqueta é permitido; mostrar preço exige a Creators API, que a conta ainda não tem.
// Quando houver acesso: as linhas entram em ofertas.mjs com cod = ASIN, via "api" e validoAte conforme o contrato da Amazon.
import { termo } from './contrato.mjs?v=7';
const TAG = 'giropcgamer-20';
export default {
  id: 'amazon', nome: 'Amazon', cls: 'amz', artigo: 'na', validadeDias: 1, semPreco: 'Ainda não temos acesso oficial aos preços desta loja.',
  oferta: o => `https://www.amazon.com.br/dp/${o.cod}?tag=${TAG}`, busca: p => ({ url: 'https://www.amazon.com.br/s?' + new URLSearchParams({ k: termo(p), tag: TAG }), afiliado: true })
};
