// KaBuM!, pela rede Awin. Preço e estoque: API oficial da Awin (precos/meu-pc-ideal/coletar_awin.py). A chave fica no computador, nunca aqui.
const awin = u => 'https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=' + encodeURIComponent(u);
export default {
  id: 'kabum', nome: 'KaBuM!', cls: 'kb', artigo: 'na', validadeDias: 3, semPreco: 'A consulta de preços desta loja falhou agora.',
  oferta: o => awin('https://www.kabum.com.br/produto/' + o.cod), busca: () => null
};
