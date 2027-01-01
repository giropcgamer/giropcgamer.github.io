// Início: PCs recomendados, comparação e montagens salvas.
import { SLOTS, peca } from '../giro-hardware/catalogo.mjs?v=5';
import { avalia, pendente, NIVEL } from './compat.mjs?v=5';
import { CONFIGS } from './configs.mjs?v=5';
import { MINIMOS } from '../giro-hardware/ofertas.mjs?v=5';
import { total, salvas } from './montagem.mjs?v=5';
import { VERSAO_APP, $, esc, R$, reais, dia, ATUAL, QUANDO, precoTxt, ic, tag, botaoJogos, listaPecas, nomePeca } from './comum.mjs?v=5';
import { foto } from './visual.mjs?v=5';
const CMP = new Set();
export const config = id => CONFIGS.find(c => c.id === id);
const resumo = m => { const r = peca(m.ram), s = peca(m.ssd), g = nomePeca('gpu', m).replace(/ (Zotac|MSI|Gainward|ASRock|Palit).*/, ''); return [['cpu', peca(m.cpu).nome], ['gpu', g], ['ram', `${r.gb} GB ${r.ddr}`], ['ssd', `SSD ${s.gb >= 1000 ? s.gb / 1000 + ' TB' : s.gb + ' GB'} ${s.tipo}`]]; };
export function desenhaInicio(){
  $('data-precos').textContent = `Preços à vista na KaBuM!, consultados em ${QUANDO}, sem frete. As imagens são ilustrativas.${ATUAL ? '' : ' Já podem ter mudado: use como referência.'}`;
  $('presets').innerHTML = CONFIGS.map(cartao).join('');
  const v = document.querySelector('.prod span'); if (v) v.textContent = `Prévia de teste · ${VERSAO_APP}`;
  desenhaSalvas(); comparacao();
}
export function desenhaSalvas(){
  const s = salvas();
  $('salvos').innerHTML = s.length ? `<div class="sec-h"><h2>Suas montagens</h2><p>Ficam só neste aparelho.</p></div><div class="lista-s">${s.map(x => `<div class="card salvo"><span><b>${esc(x.nome)}</b><small>${precoTxt(total(x.m))}</small></span><span class="acoes"><button class="b mini" data-a="abre" data-id="${esc(x.id)}">Abrir</button><button class="b mini" data-a="cmp" data-id="${esc(x.id)}" aria-pressed="${CMP.has(x.id)}">Comparar</button><button class="b mini" data-a="dup" data-id="${esc(x.id)}">Duplicar</button><button class="b mini" data-a="apaga" data-id="${esc(x.id)}">Apagar</button></span></div>`).join('')}</div>` : '';
}
function acimaDaMeta(c, t){
  const min = MINIMOS[c.id];
  return `<div class="fora"><p><b>Não encontramos uma configuração que atenda a esses critérios dentro de ${reais(c.teto)} nas ofertas consultadas.</b></p>
    <details><summary>Ver critérios e diferença</summary><p>Critérios: ${esc(c.minimo ? c.minimo.txt : 'as peças desta lista')}. ${min ? `Menor total encontrado: ${R$(min.valor)}.` : ''} Esta lista custa ${R$(t.valor)}, ${R$(t.valor - c.teto)} acima da meta.</p></details></div>`;
}
function cartao(c){
  const t = total(c.pecas), a = avalia(c.pecas), bios = pendente(a) || a.itens.find(i => i.cond), passou = !t.falta.length && t.valor > c.teto, ver = a.itens.filter(i => i.nivel === 'atencao' || i.nivel === 'info').length;
  return `<article class="card pre" style="--c:${c.cor}" id="pc-${c.id}">
    <div class="pre-i"><div class="faixa"><h3>${esc(c.cat)}</h3><span class="nv" role="img" aria-label="Nível ${c.nivel} de 4">${[1, 2, 3, 4].map(n => `<i class="${n <= c.nivel ? 'on' : ''}"></i>`).join('')}</span></div>${foto(c.img, `Ilustração do PC ${c.cat}`, 'width="640" height="700" loading="lazy" decoding="async"')}<span class="alvo">${esc(c.resolucao.txt)}</span></div>
    <div class="pre-c"><p class="nota">${esc(c.pra)}</p>
    <p class="preco">${precoTxt(t)}<small>${ATUAL ? 'Total em' : 'Referência de'} ${dia(QUANDO.slice(0, 10).split('/').reverse().join('-'))} · ${passou ? `passou ${R$(t.valor - c.teto)} da meta de ${reais(c.teto)}` : `meta até ${reais(c.teto)}`}</small></p>
    ${passou ? acimaDaMeta(c, t) : ''}
    <ul class="mini-l">${resumo(c.pecas).map(([k, n]) => `<li>${ic(k)}<span>${esc(n)}</span></li>`).join('')}</ul>
    <p class="est">${tag(a.geral, a.geral === 'atencao' ? `Compatível, com ${ver} ${ver > 1 ? 'avisos' : 'aviso'}` : NIVEL[a.geral])}</p>
    ${bios ? `<p class="nota bios">${ic('atencao')}<span><b>Antes de comprar:</b> ${esc(bios.texto)}</span></p>` : ''}
    <details class="mais"><summary>Ver todas as peças e detalhes</summary>${listaPecas(c.pecas)}
      <dl><dt>Resolução indicada: ${esc(c.resolucao.txt)}</dt><dd>${esc(c.resolucao.base)} Meta de 60 FPS, estimativa do Meu PC Roda?, não é medição.</dd><dt>Por que estas peças</dt><dd><ul class="pts">${c.pontos.map(p => `<li>${esc(p)}</li>`).join('')}</ul></dd><dt>Próximo upgrade</dt><dd>${esc(c.evolui)}</dd></dl>
      ${c.opcoes.length ? `<p class="sub">Outras opções que avaliamos</p>${c.opcoes.map((o, i) => `<button class="b larga" data-a="opcao" data-id="${c.id}" data-n="${i}"><span>${esc(o.txt)}<small>${precoTxt(total({ ...c.pecas, ...o.pecas }))}${total({ ...c.pecas, ...o.pecas }).valor > c.teto ? ', acima da meta' : ''}</small></span></button>`).join('')}` : ''}
      <p class="nota">Lista revisada em ${dia(c.revisao)}.${c.mudou ? ' O que mudou: ' + esc(c.mudou) : ''}</p></details>
    <div class="acoes"><button class="b p" data-a="ver" data-id="${c.id}">Ver e personalizar</button><button class="b" data-a="cmp" data-id="${c.id}" aria-pressed="${CMP.has(c.id)}">Comparar</button>${botaoJogos('pc-jogos', `data-id="${c.id}"`)}</div></div></article>`;
}
// marcar dois PCs leva direto para a tela de comparação
function comparacao(){ $('comparar').innerHTML = CMP.size === 1 ? '<p class="aviso2">Marque mais um PC em "Comparar" para abrir os dois lado a lado. <button class="lk" data-a="cmp-limpa">Desmarcar</button></p>' : ''; }
export function compara(id, b){
  CMP.has(id) ? CMP.delete(id) : CMP.add(id); if (b) b.setAttribute('aria-pressed', CMP.has(id)); comparacao(); if (CMP.size < 2) return null;
  const par = [...CMP].map(i => { const c = config(i), v = salvas().find(x => x.id === i); return c ? { m: c.pecas, nome: 'PC ' + c.cat, meta: c.meta } : v && { m: v.m, nome: v.nome }; }); CMP.clear(); return par.every(Boolean) ? par : null;
}
export const limpaComparacao = () => { CMP.clear(); document.querySelectorAll('[data-a=cmp]').forEach(b => b.setAttribute('aria-pressed', 'false')); comparacao(); };
export const esqueceComparacao = id => CMP.delete(id);
