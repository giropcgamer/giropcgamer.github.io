// Seção "Onde comprar seu PC?" e a lista de compra por loja.
import { peca } from '../giro-hardware/catalogo.mjs?v=4';
import { carrinho, chaveItem, compradas, marcaCompra, nomes } from './carrinho.mjs?v=4';
import { LOJAS, linkOferta } from './lojas.mjs?v=4';
import { evento } from './eventos.mjs?v=4';
import { $, esc, R$, ATUAL, QUANDO, ic, abreCaixa, nomeSlot, fala } from './comum.mjs?v=4';
const na = k => (k === 'ml' ? 'no ' : 'na ') + LOJAS[k].nome;
const frete = c => c.freteTotal === null ? 'Valor sem frete' : `Frete: ${R$(c.freteTotal)}`;
let C = null, M = null, MODO = null;
// o cooler que vem na caixa não é comprado à parte: explica por que são 7 itens, e não 8
const daCaixa = () => (peca(M.cooler) || {}).daCaixa ? '<p class="nota">O cooler vem na caixa do processador.</p>' : '';
function cartaoLoja(k){
  const c = C.lojas[k], L = LOJAS[k];
  const meio = !c.consultada ? `<p class="preco sem">Preço não consultado</p><p class="nota">${esc(L.semPreco)}</p>`
    : !c.tem ? '<p class="preco sem">Nenhum componente</p><p class="nota">Nenhuma destas peças tinha estoque na consulta.</p>'
    : `<p class="preco">${R$(c.valor)}<small>${c.completo ? 'Total estimado' : 'Orçamento parcial'} no Pix · ${frete(c)}</small></p><p class="cont ${c.completo ? 'pos' : 'neg'}">${ic(c.completo ? 'ok' : 'atencao')}<span>${c.completo ? `${c.tem} de ${c.n} componentes disponíveis` : `${c.tem} de ${c.n} componentes disponíveis, orçamento parcial.`}</span></p>${c.falta.length ? `<p class="nota">Sem oferta: ${esc(nomes(c.falta).join(', '))}.</p>` : ''}`;
  return `<article class="loja l-${L.cls}"><h3>${L.nome}</h3>${meio}<button class="b ${L.cls}" data-a="comprar" data-id="${k}">Comprar ${na(k)}</button></article>`;
}
function cartaoOtima(){
  const o = C.otimizada;
  const meio = !o.tem ? '<p class="preco sem">Sem ofertas válidas</p>' : `<p class="preco">${R$(o.valor)}<small>${o.completo ? 'Total combinado' : 'Orçamento parcial'} no Pix · ${frete(o)}</small></p><p class="cont ${o.completo ? 'pos' : 'neg'}">${ic(o.completo ? 'ok' : 'atencao')}<span>${o.tem} de ${o.n} componentes disponíveis${o.completo ? '' : ', orçamento parcial.'}</span></p>
    <p class="nota">${o.comparadas < 2 ? 'Por enquanto só a KaBuM! tem preço consultado. Ainda não há o que comparar entre lojas: aqui já entram o kit ou a peça avulsa, o que sair mais barato.' : o.grupos.map(g => `${LOJAS[g.loja].nome}: ${R$(g.valor)}`).join(' · ')}</p>${o.comparadas > 1 && o.ref ? `<p class="eco">${o.economia > 0 ? `Economia de ${R$(o.economia)} sobre comprar tudo ${na(o.ref.loja)}.` : `Comprar tudo ${na(o.ref.loja)} já é o mais barato.`}</p>` : ''}`;
  return `<article class="loja l-otm"><h3>Compra otimizada</h3>${meio}<button class="b otm" data-a="comprar" data-id="otimizada">Comprar pelo menor preço</button></article>`;
}
export function desenhaCarrinho(m){
  M = m; C = carrinho(m);
  if (!C.pronta) return `<h2>Onde comprar seu PC?</h2><p class="nota">Os preços por loja aparecem aqui quando a montagem estiver completa e sem peça incompatível.</p>`;
  const sem = C.semLoja;
  return `<h2>Onde comprar seu PC?</h2><p class="nota">${ATUAL ? `Preços e estoque consultados em ${QUANDO}, à vista no Pix, sem frete.` : `Preços de ${QUANDO}: já podem ter mudado. Use só como referência.`} O valor final é o da loja.</p>${daCaixa()}
  ${sem.length ? `<p class="aviso2" role="status">Não conseguimos fechar o orçamento completo: ${esc(nomes(sem).join(', '))} ${sem.length > 1 ? 'estão' : 'está'} sem oferta em todas as lojas consultadas. O valor abaixo não é o PC inteiro.</p>` : ''}
  <div class="lojas4">${cartaoOtima()}${Object.keys(LOJAS).map(cartaoLoja).join('')}</div>`;
}
// só conta como "viu o carrinho" quando a seção aparece mesmo na tela
let olho = null;
export function observa(){ if (olho) olho.disconnect(); const x = $('comprar'); if (!x || !C || !C.pronta || typeof IntersectionObserver !== 'function') return; olho = new IntersectionObserver(e => { if (e.some(i => i.isIntersecting)) { evento('smart_cart_viewed', { completo: C.otimizada.completo }, JSON.stringify(M)); olho.disconnect(); } }, { threshold: .25 }); olho.observe(x); }
// ---------- lista de compra ----------
function corpo(){
  const otm = MODO === 'otimizada', c = otm ? C.otimizada : C.lojas[MODO], feitas = compradas(M), linhas = c.linhas, pagas = linhas.filter(l => feitas.has(chaveItem(l.oferta))), resta = Math.round(linhas.filter(l => !pagas.includes(l)).reduce((s, l) => s + l.oferta.preco * 100, 0)) / 100;
  const item = l => { const o = l.oferta, k = chaveItem(o), ja = feitas.has(k); return `<li class="${ja ? 'ja' : ''}"><div><b>${esc(nomes(l.ids).join(' + '))}</b><small>${l.ids.length > 1 ? `Kit com ${l.ids.length} peças. ` : ''}${o.qtd > 1 ? `<strong>Coloque ${o.qtd} unidades</strong>, ${R$(o.preco / o.qtd)} cada. ` : ''}Vendido por ${esc(o.vendedor || LOJAS[o.loja].nome)}.${o.garantia ? ` Garantia de ${esc(o.garantia)}.` : ''}</small></div><em>${R$(o.preco)}</em><a class="b mini ${LOJAS[o.loja].cls}" data-loja="${o.loja}" data-lista href="${esc(linkOferta(o))}" target="_blank" rel="sponsored noopener" aria-label="Abrir ${esc(nomes(l.ids)[0])} ${na(o.loja)}">Abrir na loja</a><label class="chk-l"><input type="checkbox" data-c="${esc(k)}" ${ja ? 'checked' : ''}> Já comprei</label></li>`; };
  const grupos = otm ? c.grupos : linhas.length ? [{ loja: MODO, linhas, valor: c.valor }] : [], k = otm ? null : MODO, L = k && LOJAS[k];
  const buscas = c.falta.map(id => peca(id)).map(p => ({ p, l: (k ? [k] : Object.keys(LOJAS)).filter(x => LOJAS[x].busca) }));
  return `${linhas.length ? `<p class="placar"><b>${pagas.length} de ${linhas.length}</b> ${linhas.length > 1 ? 'itens comprados' : 'item comprado'}. ${pagas.length < linhas.length ? `${pagas.length ? 'Faltam' : 'Total'} ${R$(resta)}, sem frete.` : 'Lista fechada!'}</p><ol class="passos"><li>Abra cada item e coloque no carrinho da loja.</li><li>Confira preço, vendedor e quantidade: vale o que estiver na loja.</li><li>Marque aqui o que já comprou. Fica salvo neste aparelho.</li></ol>` : ''}
  ${k && !c.consultada ? `<p class="aviso2">${esc(L.semPreco)} Os botões abrem uma busca pelo nome exato de cada peça. Compare o modelo antes de comprar.</p>` : ''}
  ${grupos.map(g => `<h3>${LOJAS[g.loja].nome} <span>${R$(g.valor)}</span></h3><ul class="comp">${g.linhas.map(item).join('')}</ul>`).join('')}
  ${buscas.length ? `<h3>${linhas.length ? 'Sem oferta exata agora' : 'Peças para buscar'}</h3><ul class="comp">${buscas.map(({ p, l }) => `<li><div><b>${esc(p.nome)}</b><small>${nomeSlot(p.cat)}. Preço não consultado.</small></div><span class="acoes">${l.map(x => `<a class="b mini ${LOJAS[x].cls}" data-loja="${x}" data-lista href="${esc(LOJAS[x].busca(p))}" target="_blank" rel="sponsored noopener">Buscar ${na(x)}</a>`).join('') || '<small>Sem busca nesta loja.</small>'}</span></li>`).join('')}</ul>` : ''}
  <p class="nota">Um link por peça: não encontramos, em nenhuma das lojas, um jeito oficial de enviar a lista inteira para o carrinho. Não compramos nem pagamos nada por você. Preços de ${QUANDO}, à vista no Pix${c.freteTotal === null ? ', valor sem frete' : ''}. Os links são de afiliado.</p>`;
}
export const acoes = {
  comprar({ id }){ if (!C || !C.pronta || !(id === 'otimizada' || LOJAS[id])) return; MODO = id; evento(id === 'otimizada' ? 'optimized_selected' : 'store_selected', id === 'otimizada' ? { economia: C.otimizada.economia } : { loja: id, completo: C.lojas[id].completo }); abreCaixa(id === 'otimizada' ? 'Comprar pelo menor preço' : `Comprar ${na(id)}`, `<div id="compra">${corpo()}</div>`, 'larga'); }
};
export function marcou(x){ if (!marcaCompra(M, x.dataset.c, x.checked)) fala('O navegador não deixou salvar.'); const c = x.dataset.c; $('compra').innerHTML = corpo(); const y = document.querySelector(`[data-c="${CSS.escape(c)}"]`); if (y) y.focus({ preventScroll: true }); }
export const abriu = a => evento('cart_transfer_attempt', { loja: a.dataset.loja, modo: 'links', origem: MODO }, MODO + a.dataset.loja);
