// Contrato comum das ofertas. Cada loja tem um adaptador ao lado deste arquivo; a tela e as contas só conhecem o que está aqui.
// Oferta: { loja, cod, cobre: [ids das peças], qtd, preco (da linha inteira), disp, pagamento, frete, vendedor, condicao, garantia, anuncio, em, via, promoAte?, validoAte? }
// via: "api" = acesso oficial da loja ou da rede de afiliados; "pagina" = consulta antiga, que não se renova sozinha.
// Adaptador: { id, nome, cls, artigo, semPreco, validadeDias, oferta(o) -> link de afiliado do produto, busca(p) -> { url, afiliado } ou null }
const DIA = 864e5, DIAS = 3;
export const idade = (o, agora = Date.now()) => (agora - Date.parse(o.em)) / DIA;
// preço desatualizado: passou do prazo da loja, ou a data não faz sentido
export const velha = (o, agora = Date.now(), dias = DIAS) => { const d = idade(o, agora); return !(d >= -1 && d <= dias); };
// Serve para comprar? Com estoque, com preço e dentro do prazo que a própria loja exige, quando exige.
export const vale = (o, agora = Date.now()) => !!o.disp && o.preco > 0 && !(o.validoAte && agora > Date.parse(o.validoAte));
export const unitario = o => Math.round(o.preco / o.qtd * 100) / 100;
// Conferência usada nos testes e antes de publicar: devolve os problemas (vazio = tudo certo). Oferta com problema não pode ir ao ar.
export function confere(o, lojas){
  const r = [], p = (c, t) => { if (!c) r.push(`${o.loja}/${o.cod}: ${t}`); };
  p(lojas[o.loja], 'loja sem adaptador'); p(/^[\w-]+$/.test(o.cod || ''), 'código'); p(Array.isArray(o.cobre) && o.cobre.length > 0 && new Set(o.cobre).size === o.cobre.length, 'peças'); p(Number.isInteger(o.qtd) && o.qtd > 0, 'quantidade');
  p(o.disp ? o.preco > 0 : o.preco === null, 'preço e estoque não batem'); p(!Number.isNaN(Date.parse(o.em)), 'data'); p(['api', 'pagina'].includes(o.via), 'origem'); p(o.condicao === 'novo', 'condição'); p(!o.disp || !!o.vendedor, 'vendedor'); p(!o.disp || !!o.pagamento, 'pagamento'); p(o.frete === null || typeof o.frete === 'number', 'frete');
  return r;
}
// texto de busca: modelo exato, sem o que atrapalha o buscador. Memória é procurada por pente, porque é assim que ela é vendida.
const ANTES = { cpu: 'Processador ', gpu: 'Placa de vídeo ', mobo: 'Placa-mãe ', ram: 'Memória RAM ' };
export const termo = p => ((ANTES[p.cat] || '') + (p.cat === 'ram' ? p.nome.replace(/^\d+ GB/, p.gb / p.pentes + ' GB') : p.nome)).replace(/\([^)]*\)/g, '').replace(/(\d) (GB|TB|W|mm)\b/g, '$1$2').replace(/GeForce |Radeon /, '').replace(/\s+/g, ' ').trim();
