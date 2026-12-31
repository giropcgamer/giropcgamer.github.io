// Início: PCs recomendados, comparação e montagens salvas.
import { SLOTS, peca } from './catalogo.mjs?v=3';
import { avalia, consumo, NIVEL } from './compat.mjs?v=3';
import { CONFIGS } from './configs.mjs?v=3';
import { MINIMOS } from './ofertas.mjs?v=3';
import { total, salvas, podeTestar } from './montagem.mjs?v=3';
import { evento, zera } from './eventos.mjs?v=3';
import { $, esc, R$, reais, dia, ATUAL, QUANDO, precoTxt, ic, tag, botaoTeste, listaPecas, nomePeca } from './comum.mjs?v=3';
import { foto } from './visual.mjs?v=3';
const CMP = new Set();
export const config = id => CONFIGS.find(c => c.id === id);
const resumo = m => { const r = peca(m.ram), s = peca(m.ssd), g = nomePeca('gpu', m).replace(/ (Zotac|MSI|Gainward|ASRock).*/, ''); return [['cpu', peca(m.cpu).nome], ['gpu', g], ['ram', `${r.gb} GB ${r.ddr}`], ['ssd', `SSD ${s.gb >= 1000 ? s.gb / 1000 + ' TB' : s.gb + ' GB'} ${s.tipo}`]]; };
export function desenhaInicio(){
  $('data-precos').textContent = `Preços à vista na KaBuM!, consultados em ${QUANDO}, sem frete. As imagens são ilustrativas.${ATUAL ? '' : ' Já podem ter mudado: use como referência.'}`;
  $('presets').innerHTML = CONFIGS.map(cartao).join('');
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
  const t = total(c.pecas), a = avalia(c.pecas), passou = !t.falta.length && t.valor > c.teto, ver = a.itens.filter(i => i.nivel === 'atencao' || i.nivel === 'info').length;
  return `<article class="card pre" style="--c:${c.cor}" id="pc-${c.id}">
    <div class="pre-i">${foto(c.img, `Ilustração do PC ${c.cat}`, 'width="640" height="700" loading="lazy" decoding="async"')}<span class="cat">${esc(c.cat)}</span></div>
    <div class="pre-c"><h3>PC ${esc(c.cat)}</h3><p class="nota">${esc(c.pra)}</p>
    <p class="preco">${precoTxt(t)}<small>${ATUAL ? 'Total em' : 'Referência de'} ${dia(QUANDO.slice(0, 10).split('/').reverse().join('-'))} · meta até ${reais(c.teto)}</small></p>
    ${passou ? acimaDaMeta(c, t) : ''}
    <ul class="mini-l">${resumo(c.pecas).map(([k, n]) => `<li>${ic(k)}<span>${esc(n)}</span></li>`).join('')}</ul>
    <p class="est">${tag(a.geral, a.geral === 'atencao' ? `Compatível, com ${ver} ${ver > 1 ? 'avisos' : 'aviso'}` : NIVEL[a.geral])}</p>
    <details class="mais"><summary>Ver todas as peças e detalhes</summary>${listaPecas(c.pecas)}
      <dl><dt>Resolução indicada: ${esc(c.resolucao.txt)}</dt><dd>${esc(c.resolucao.base)} Meta de 60 FPS, estimativa do Meu PC Roda?, não é medição.</dd><dt>Por que estas peças</dt><dd><ul class="pts">${c.pontos.map(p => `<li>${esc(p)}</li>`).join('')}</ul></dd><dt>Próximo upgrade</dt><dd>${esc(c.evolui)}</dd></dl>
      ${c.opcoes.length ? `<p class="sub">Outras opções que avaliamos</p>${c.opcoes.map((o, i) => `<button class="b larga" data-a="opcao" data-id="${c.id}" data-n="${i}"><span>${esc(o.txt)}<small>${precoTxt(total({ ...c.pecas, ...o.pecas }))}</small></span></button>`).join('')}` : ''}
      <p class="nota">Versão ${c.versao}, revisada em ${dia(c.revisao)}.${c.mudou ? ' O que mudou: ' + esc(c.mudou) : ''}</p></details>
    <div class="acoes"><button class="b p" data-a="ver" data-id="${c.id}">Ver configuração</button><button class="b" data-a="pers" data-id="${c.id}">Personalizar</button><button class="b" data-a="cmp" data-id="${c.id}" aria-pressed="${CMP.has(c.id)}">Comparar</button>${botaoTeste(podeTestar(c.pecas))}</div></div></article>`;
}
function comparacao(){
  const l = [...CONFIGS.map(c => ({ id: c.id, nome: c.cat, m: c.pecas, cor: c.cor, res: c.resolucao.txt })), ...salvas()].filter(x => CMP.has(x.id)), n = l.length;
  if (!n) { zera('comparison_started'); zera('comparison_completed'); return $('comparar').innerHTML = ''; }
  evento('comparison_started', {}, 'aberta');
  if (n < 2) return $('comparar').innerHTML = '<p class="aviso2">Marque mais um PC em "Comparar" para ver os dois lado a lado.</p>';
  evento('comparison_completed', { pcs: n }, l.map(x => x.id).join());
  const lin = (nome, f) => { const v = l.map(f); return `<tr class="${new Set(v).size > 1 ? 'dif' : ''}"><th scope="row">${nome}</th>${v.map(x => `<td>${x}</td>`).join('')}</tr>`; };
  $('comparar').innerHTML = `<div class="sec-h"><h2>Comparação</h2><p>As linhas destacadas são as que mudam. <button class="lk" data-a="cmp-limpa">Limpar comparação</button></p></div><div class="cmp" tabindex="0" role="region" aria-label="Tabela de comparação"><table><thead><tr><td></td>${l.map(c => `<th scope="col" style="--c:${c.cor || '#9184D9'}">${esc(c.nome)}</th>`).join('')}</tr></thead><tbody>${lin('Total', c => `<b>${precoTxt(total(c.m))}</b>`)}${lin('Resolução indicada', c => esc(c.res || 'Teste nos jogos'))}${SLOTS.map(s => lin(s.nome, c => esc(nomePeca(s.k, c.m) || '-'))).join('')}${lin('Compatibilidade', c => { const a = avalia(c.m); return a.faltam.length ? 'Incompleta' : NIVEL[a.geral]; })}${lin('Consumo no pior caso', c => consumo(c.m) ? consumo(c.m) + ' W' : '-')}</tbody></table></div>`;
}
export function compara(id, b){
  CMP.has(id) ? CMP.delete(id) : CMP.add(id); if (b) b.setAttribute('aria-pressed', CMP.has(id)); comparacao();
  if (CMP.size > 1 && CMP.has(id)) $('comparar').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
}
export const limpaComparacao = () => { CMP.clear(); document.querySelectorAll('[data-a=cmp]').forEach(b => b.setAttribute('aria-pressed', 'false')); comparacao(); };
export const esqueceComparacao = id => CMP.delete(id);
