// Seção "Onde comprar seu PC?" e a lista de compra por loja.
import { peca } from '../giro-hardware/catalogo.mjs?v=7';
import { velha, unitario } from '../giro-hardware/lojas/contrato.mjs?v=7';
import { carrinho, chaveItem, chaveBusca, compradas, marcaCompra, abertos, marcaAberto, nomes, pentes, paraComprar } from './carrinho.mjs?v=7';
import { LOJAS, linkOferta } from './lojas.mjs?v=7';
import { avalia, pendente } from './compat.mjs?v=7';
import { evento } from './eventos.mjs?v=7';
import { $, esc, R$, ic, abreCaixa, nomeSlot, fala, copia, quando, periodo, BASE } from './comum.mjs?v=7';
import { linkDe, total } from './montagem.mjs?v=7';
const na = k => `${LOJAS[k].artigo} ${LOJAS[k].nome}`, PAGA = { pix: 'À vista no Pix', misto: 'Varia por item' }, plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const pagamento = c => PAGA[c.pagamento] || 'Não informado', frete = c => c.frete === null ? 'Não incluído' : `${R$(c.frete)}, à parte`;
let C = null, M = null, LOJA = null, PEND = null, ACEITO = false, DE = '';
// o cooler que vem na caixa não é comprado à parte: explica por que são 7 componentes, e não 8
const daCaixa = () => (peca(M.cooler) || {}).daCaixa ? '<p class="nota">O cooler vem na caixa do processador, por isso não entra na conta.</p>' : '';
const TRAVA = () => PEND && !ACEITO ? 'disabled aria-describedby="trava"' : '';
const situacao = c => c.completo ? `Montagem completa: ${c.tem} de ${c.n} componentes` : `Montagem parcial: ${c.tem} de ${c.n} componentes encontrados`;
function cartao(k){
  const c = C.lojas[k], L = LOJAS[k], botao = `<button class="b ${L.cls}" data-a="comprar" data-id="${k}" ${TRAVA()}>Ver lista de compra</button>`;
  if (!c.consultada) return `<article class="loja l-${L.cls}"><h3>${L.nome}</h3><p class="preco sem">Cotação indisponível no momento</p><p class="nota">${esc(L.semPreco)} A lista abre ${k === 'kabum' ? 'sem preços' : 'uma busca para cada peça'}.</p>${botao}</article>`;
  const topo = C.menor === k ? `<p class="menor">${ic('estrela')}Menor valor total</p>` : '';
  return `<article class="loja l-${L.cls}${C.menor === k ? ' melhor' : ''}">${topo}<h3>${L.nome}</h3>
    ${c.tem ? `<p class="preco">${R$(c.valor)}<small>${c.completo ? 'Total dos componentes' : 'Subtotal só do que foi encontrado'}</small></p>` : '<p class="preco sem">Nenhum componente em estoque</p>'}
    <p class="selo ${c.completo ? 'pos' : 'neg'}">${ic(c.completo ? 'ok' : 'atencao')}<span>${situacao(c)}</span></p>
    ${c.falta.length ? `<p class="nota"><b>Faltam:</b> ${esc(nomes(c.falta).join(', '))}. Este valor não é o PC inteiro.</p>` : ''}
    ${c.tem ? `<dl class="cond-l"><div><dt>Pagamento</dt><dd>${pagamento(c)}</dd></div><div><dt>Frete</dt><dd>${frete(c)}</dd></div><div><dt>Atualizado em</dt><dd>${periodo(c.de, c.ate)}</dd></div></dl>` : ''}
    ${c.velhas.length ? `<p class="velho">${ic('atencao')}<span>${c.velhas.length === c.tem ? 'Preços desatualizados' : `${plural(c.velhas.length, 'componente está', 'componentes estão')} com preço desatualizado`}. Confira na loja.</span></p>` : ''}${botao}</article>`;
}
function comparacao(){
  const on = Object.values(C.lojas).filter(c => c.consultada), x = C.comparaveis;
  if (C.menor) return `${LOJAS[C.menor].nome} tem o menor total: ${R$(C.diferenca)} a menos que a segunda colocada, nas mesmas condições.`;
  if (x.length > 1) return 'As lojas empataram no menor total.';
  if (on.length === 1) return `Por enquanto só temos cotação ${na(on[0].loja)}, então ainda não dá para dizer qual loja é mais barata.`;
  return on.length ? 'Não destacamos a mais barata: é preciso ter duas montagens completas, com preço em dia e as mesmas condições.' : 'Nenhuma loja respondeu com preços agora.';
}
export function desenhaCarrinho(m){
  const chave = JSON.stringify(m); if (chave !== DE) { DE = chave; ACEITO = false; }
  M = m; C = carrinho(m); const a = avalia(m); PEND = pendente(a);
  if (C.incompativel) return `<h2>Onde comprar seu PC?</h2><div class="pare" role="alert">${ic('erro')}<div><b>NÃO COMPRE AINDA</b><p>Há peças que não combinam. As lojas aparecem aqui depois que você resolver.</p></div></div>`;
  if (!C.pronta) return `<h2>Onde comprar seu PC?</h2><p class="nota"><b>Não compre ainda.</b> O valor por loja aparece aqui quando a montagem estiver completa.</p>`;
  return `<h2>Onde comprar seu PC?</h2><p class="nota">A mesma lista de peças em cada loja. A compra é feita no site da loja, e vale o preço que estiver lá.</p>${daCaixa()}
  ${PEND ? `<div class="condicao" id="trava">${ic('atencao')}<div><p><b>Antes de comprar</b> ${esc(PEND.texto)}</p><label class="chk-l"><input type="checkbox" id="aceite" ${ACEITO ? 'checked' : ''}> Entendi e vou confirmar com a loja antes de pagar</label></div></div>` : ''}
  <div class="lojas3">${Object.keys(LOJAS).map(cartao).join('')}</div><p class="nota" id="comparacao" role="status">${comparacao()}</p>
  <p class="nota">Os links são de afiliado: o Giro PC Gamer pode receber comissão, sem custo extra para você. Isso não muda as peças indicadas nem a ordem das lojas.</p>`;
}
export function aceite(sim){ ACEITO = sim; document.querySelectorAll('#comprar [data-a=comprar]').forEach(b => { b.disabled = !!PEND && !ACEITO; }); }
// só conta como consulta de preços quando a seção aparece mesmo na tela
let olho = null;
export function observa(){ if (olho) olho.disconnect(); const x = $('comprar'); if (!x || !C || !C.pronta || typeof IntersectionObserver !== 'function') return; olho = new IntersectionObserver(e => { if (e.some(i => i.isIntersecting)) { evento('prices_viewed', { lojas: Object.values(C.lojas).filter(l => l.consultada).length, completas: Object.values(C.lojas).filter(l => l.completo).length, menor: C.menor }, JSON.stringify(M)); olho.disconnect(); } }, { threshold: .25 }); olho.observe(x); }
// ---------- lista de compra ----------
const oQue = l => l.ids.length === 1 && l.oferta.qtd === pentes(peca(l.ids[0])) ? paraComprar(peca(l.ids[0])) : nomes(l.ids).join(' + ');
const chaves = c => [...c.linhas.map(l => chaveItem(l.oferta)), ...c.falta.filter(id => LOJAS[LOJA].busca(peca(id))).map(id => chaveBusca(LOJA, id))];
function placar(){
  const c = C.lojas[LOJA], k = chaves(c), ab = abertos(M), co = compradas(M), a = k.filter(x => ab.has(x)).length, f = k.filter(x => co.has(x)).length;
  return `<p><b>${a} de ${k.length}</b> ${k.length === 1 ? 'item aberto' : 'itens abertos'} · <b>${f} de ${k.length}</b> ${k.length === 1 ? 'marcado' : 'marcados'} como comprados</p><div class="prog" role="progressbar" aria-label="Itens marcados como comprados" aria-valuemin="0" aria-valuemax="${k.length}" aria-valuenow="${f}"><i style="width:${k.length ? f / k.length * 100 : 0}%"></i></div>`;
}
const caixa = (k, ja) => `<label class="chk-l"><input type="checkbox" data-c="${esc(k)}" ${ja ? 'checked' : ''}> Já comprei</label>`;
function corpo(){
  const c = C.lojas[LOJA], L = LOJAS[LOJA], ab = abertos(M), co = compradas(M), visto = k => ab.has(k) ? '<span class="visto">Aberto</span>' : '';
  const item = l => { const o = l.oferta, k = chaveItem(o), p = peca(l.ids[0]);
    return `<li class="${co.has(k) ? 'ja' : ''}"><div class="it"><small>${l.ids.length > 1 ? `Kit com ${l.ids.length} componentes: ${l.ids.map(i => nomeSlot(peca(i).cat).toLowerCase()).join(', ')}` : nomeSlot(p.cat)}</small><b>${esc(oQue(l))}</b><small class="an">${esc(o.anuncio)}</small>
      <small>Vendido por ${esc(o.vendedor)}, produto ${esc(o.condicao)}. ${o.garantia ? `Garantia de ${esc(o.garantia)}.` : 'Garantia não informada na consulta.'} Preço de ${quando(o.em)}${velha(o, Date.now(), L.validadeDias) ? ', <b class="at">desatualizado</b>' : ''}.</small></div>
      <div class="vl"><small>${o.qtd} x ${R$(unitario(o))}</small><em>${R$(o.preco)}</em></div>
      <div class="ab"><a class="b mini ${L.cls}" data-loja="${LOJA}" data-p="${l.ids.join('+')}" data-t="oferta" data-k="${esc(k)}" data-lista href="${esc(linkOferta(o))}" target="_blank" rel="sponsored noopener" aria-label="Abrir ${esc(nomes(l.ids)[0])} ${na(LOJA)}">Abrir oferta</a>${visto(k)}${caixa(k, co.has(k))}</div></li>`; };
  const busca = id => { const p = peca(id), b = L.busca(p), k = chaveBusca(LOJA, id);
    return `<li class="${co.has(k) ? 'ja' : ''}"><div class="it"><small>${nomeSlot(p.cat)}</small><b>${esc(paraComprar(p))}</b><small>Quantidade: ${pentes(p)}. ${c.consultada ? 'Sem oferta exata em estoque na consulta.' : 'Preço não consultado.'}${b && !b.afiliado ? ' Link comum, sem comissão.' : ''}</small></div><div class="vl"><small>Sem preço</small></div>
      <div class="ab">${b ? `<a class="b mini ${L.cls}" data-loja="${LOJA}" data-p="${id}" data-t="${b.afiliado ? 'busca' : 'busca_comum'}" data-k="${esc(k)}" data-lista href="${esc(b.url)}" target="_blank" rel="${b.afiliado ? 'sponsored ' : ''}noopener" aria-label="Pesquisar ${esc(p.nome)} ${na(LOJA)}">Pesquisar</a>${visto(k)}${caixa(k, co.has(k))}` : '<small>Indisponível nesta loja.</small>'}</div></li>`; };
  const cx = peca(M.cooler);
  return `${PEND ? `<div class="condicao">${ic('atencao')}<p><b>Confirme antes de pagar</b> ${esc(PEND.texto)}</p></div>` : ''}
  <div class="tot"><div>${c.tem ? `<small>${c.completo ? 'Valor total' : 'Subtotal do que foi encontrado'}</small><strong>${R$(c.valor)}</strong><small>${pagamento(c)} · frete ${frete(c).toLowerCase()}</small>` : `<small>Valor total</small><strong class="sem">Cotação indisponível no momento</strong>`}</div><button class="b mini" data-a="copia-loja">Copiar lista</button></div>
  ${c.consultada && !c.completo ? `<p class="aviso2">${situacao(c)}. O subtotal não é o PC inteiro.</p>` : ''}<div id="placar" aria-live="polite">${placar()}</div>
  ${c.linhas.length ? `<ul class="comp">${c.linhas.map(item).join('')}</ul>` : ''}
  ${c.falta.length ? `<h3>${c.consultada ? 'Componentes que faltam' : 'Pesquisar cada componente'}</h3><p class="nota">A pesquisa pode mostrar modelos parecidos. Confira o nome exato, o vendedor, a garantia e se o produto é novo.</p><ul class="comp">${c.falta.map(busca).join('')}</ul>` : ''}
  ${cx && cx.daCaixa ? '<p class="nota">Cooler: vem na caixa do processador, sem custo.</p>' : ''}
  <p class="nota">A compra é finalizada no site da loja, item por item: aqui nada é colocado no carrinho nem pago. Confira preço, quantidade e prazo antes de fechar. Suas marcações ficam só neste aparelho. Links de afiliado: podemos receber comissão.</p>`;
}
// o mesmo conteúdo da lista, em texto
export function textoLoja(c, m, link){
  const o = [`Lista de compra ${na(c.loja)} - Giro PC Gamer`, '']; if (PEND) o.push(`ANTES DE COMPRAR: ${PEND.texto}`, '');
  for (const l of c.linhas) o.push(`${l.oferta.qtd} x ${oQue(l)}${l.ids.length > 1 ? ' (kit)' : ''}: ${R$(l.oferta.preco)}`);
  for (const id of c.falta) o.push(`${pentes(peca(id))} x ${paraComprar(peca(id))}: sem preço consultado`);
  o.push('', c.tem ? `${c.completo ? 'Total' : `Subtotal (${c.tem} de ${c.n} componentes)`}: ${R$(c.valor)}, ${pagamento(c).replace('À', 'à')}, frete ${frete(c).toLowerCase()}. Preços de ${periodo(c.de, c.ate)}.` : 'Cotação indisponível no momento.', link); return o.join('\n');
}
export const acoes = {
  comprar({ id }){ if (!C || !C.pronta || (PEND && !ACEITO) || !LOJAS[id]) return; LOJA = id; const c = C.lojas[id]; evento('store_selected', { loja: id, completo: c.completo, cotacao: c.consultada }); evento('buy_list_opened', { loja: id, itens: c.linhas.length, faltam: c.falta.length }); abreCaixa(`Lista de compra: ${LOJAS[id].nome}`, `<div id="compra">${corpo()}</div>`, 'larga'); },
  'copia-loja'(){ evento('buy_list_copied', { loja: LOJA }); return copia(textoLoja(C.lojas[LOJA], M, linkDe(M, BASE, total(M))), 'Lista copiada.'); }
};
const refaz = q => { $('compra').innerHTML = corpo(); const y = document.querySelector(q); if (y) y.focus({ preventScroll: true }); };
export function marcou(x){ const c = x.dataset.c; if (!marcaCompra(M, c, x.checked)) fala('O navegador não deixou salvar.'); refaz(`[data-c="${CSS.escape(c)}"]`); }
// espera o clique terminar: redesenhar antes poderia impedir o navegador de abrir o link
export function abriu(a){ const k = a.dataset.k; marcaAberto(M, k); setTimeout(() => { if ($('compra')) refaz(`[data-k="${CSS.escape(k)}"]`); }, 50); }
