// Tela "Comparar PCs": A contra B nas mesmas condições.
import { SLOTS, peca, daCategoria } from '../giro-hardware/catalogo.mjs?v=5';
import { NIVEL } from './compat.mjs?v=5';
import { CONFIGS } from './configs.mjs?v=5';
import { limpa, salvas, mesmasPecas } from './montagem.mjs?v=5';
import { compara, gastarMais, codifica, decodifica } from './comparador.mjs?v=5';
import { jogos, jogo, temMotor } from './desempenho.mjs?v=5';
import { metaTxt } from './orcamento.mjs?v=5';
import { controles, marca, J } from './painel.mjs?v=5';
import { evento } from './eventos.mjs?v=5';
import { $, esc, R$, BASE, QUANDO, ATUAL, precoTxt, nomePeca, fala, copia, ic } from './comum.mjs?v=5';
const K = { a: null, b: null, na: '', nb: '', meta: { res: 1080, q: 'medio', fps: 60 }, ids: [], extra: '1000', aviso: '', jogosAbertos: false, trocaAberta: false };
export const lado = k => ({ m: K[k], nome: K['n' + k] });
const fontes = () => [...CONFIGS.map(c => ({ id: c.id, nome: 'PC ' + c.cat, m: c.pecas })), ...salvas().map(s => ({ id: 's:' + s.id, nome: s.nome, m: s.m }))];
const acha = m => m && fontes().find(f => mesmasPecas(f.m, m));
const nomeDe = m => (acha(m) || { nome: 'Montagem personalizada' }).nome;
export const linkComparacao = () => BASE + '?' + new URLSearchParams({ modo: 'comparar', a: codifica(K.a || {}), b: codifica(K.b || {}), res: K.meta.res, q: K.meta.q, fps: K.meta.fps, j: K.ids.join(',') });
export function leComparacao(q0){ const q = new URLSearchParams(q0); if (q.get('modo') !== 'comparar') return null; const n = v => +q.get(v), meta = { res: [1080, 1440, 2160].includes(n('res')) ? n('res') : 1080, q: ['baixo', 'medio', 'alto', 'ultra'].includes(q.get('q')) ? q.get('q') : 'medio', fps: [30, 60, 120, 144, 240, 360].includes(n('fps')) ? n('fps') : 60 }; return { a: decodifica(q.get('a'), CONFIGS), b: decodifica(q.get('b'), CONFIGS), meta, ids: (q.get('j') || '').split(',').filter(x => /^[a-z0-9-]{2,40}$/.test(x)).slice(0, 12) }; }
export function abreComparador(o = {}){
  const a = o.a || CONFIGS[2].pecas; Object.assign(K, { a: limpa(a), b: limpa(o.b || a), na: o.na || nomeDe(a), nb: o.nb || (o.b ? nomeDe(o.b) : 'Cópia para mudar'), meta: { ...(o.meta || J.meta) }, aviso: '', trocaAberta: !o.b });
  K.ids = (o.ids && o.ids.length ? o.ids : Object.values(J.ids)).filter(i => !temMotor() || jogo(i)); evento('comparison_started', { origem: o.origem || 'menu' }); desenhaComparador(); scrollTo(0, 0); $('cmp-t').focus({ preventScroll: true });
}
const escolha = (k, rot) => { const f = acha(K[k]); return `<label class="campo">${rot}<select data-lado="${k}"><optgroup label="Recomendados">${CONFIGS.map(c => `<option value="${c.id}" ${f && f.id === c.id ? 'selected' : ''}>PC ${esc(c.cat)}</option>`).join('')}</optgroup>${salvas().length ? `<optgroup label="Suas montagens">${salvas().map(s => `<option value="s:${esc(s.id)}" ${f && f.id === 's:' + s.id ? 'selected' : ''}>${esc(s.nome)}</option>`).join('')}</optgroup>` : ''}${f ? '' : `<option value="" selected>${esc(K['n' + k])}</option>`}</select></label>`; };
function frase(r){
  const op = k => `a opção ${k.toUpperCase()} (${K['n' + k]})`, nomeB = op(r.barata || 'a'), nomeC = op(r.cara || 'b'), l = (x, n = 6) => x.slice(0, n).map(j => j.nome).join(', ') + (x.length > n ? ` e mais ${x.length - n}` : ''), ex = R$(r.extra || 0), perde = r.desce && r.desce.length ? ` Em troca, deixa de atender ${l(r.desce)}.` : r.selPiora && r.selPiora.length ? ` Em troca, piora em ${l(r.selPiora)}.` : '', leve = r.leve ? ` Antes de gastar: ${nomeB} já atende ${r.sel.length > 1 ? 'todos eles' : 'esse jogo'} em ${metaTxt(r.leve)}.` : '', perto = r.selPerto && r.selPerto.length ? ` ${l(r.selPerto)} ${r.selPerto.length > 1 ? 'melhoram' : 'melhora'}, sem chegar à meta.` : '';
  switch (r.tipo){
    case 'iguais': return ['As duas listas são iguais', 'Troque uma peça da opção B para ver a diferença.', 'info'];
    case 'sem_dado': return ['Ainda não dá para comparar o desempenho', r.A.jogos ? `Opção A: ${r.A.jogos}` : `Opção B: ${r.B.jogos}`, 'info'];
    case 'sem_preco': return ['Ainda não dá para comparar o preço', `A opção ${r.A.trava ? 'A ' + r.A.trava : 'B ' + r.B.trava}. O desempenho abaixo continua valendo.`, 'info'];
    case 'mesmo_preco': return ['Mesmo preço', r.linhas.some(x => x.a.cor !== x.b.cor) ? 'Escolha pelos jogos que mudam, listados abaixo.' : 'Nenhum jogo muda de resultado nesta meta. Escolha pelas peças.', 'info'];
    case 'economize': return [`Economize ${ex}: fique com ${nomeB}`, `Ela já atende ${r.sel.length > 1 ? `os ${r.sel.length} jogos que você escolheu` : 'o jogo que você escolheu'} nesta meta.${r.sobe.length ? ` Pagar mais só muda outros jogos: ${l(r.sobe)}.` : ' A mais cara não passa a atender nenhum jogo a mais.'}`, 'ok'];
    case 'vale': return [`Vale, se estes jogos importam para você`, `Por ${ex} a mais, ${nomeC} passa a atender ${l(r.selSobe)}.${perto}${perde}`, 'ok'];
    case 'melhora': return ['Melhora, mas ainda não chega à meta', `Há melhora no desempenho estimado, mas a meta desejada ainda não é atingida em todos os jogos selecionados. ${l(r.selPerto)} ${r.selPerto.length > 1 ? 'sobem' : 'sobe'} de "Não atende" para "Quase lá", por ${ex} a mais.${perde}${leve || ' Se você não aceita jogar um pouco abaixo da meta, este gasto não resolve.'}`, 'atencao'];
    case 'duvida': return [r.selSobe.length ? `Antes de pagar ${ex} a mais, teste o mais barato` : 'Não dá para afirmar se melhora', r.selSobe.length ? `${l(r.selSobe)} ${r.selSobe.length > 1 ? 'ficam' : 'fica'} na divisa na opção mais barata: pode já rodar bem. A mais cara só tira a dúvida.${perde}` : `Resultado inconclusivo em ${l(r.selIncerto)}: uma das opções fica bem na divisa desta meta. Não recomendamos pagar ${ex} a mais por uma dúvida.${perde}${leve}`, 'info'];
    case 'talvez': return ['Seus jogos não mudam de resultado', `Por ${ex} a mais, ${nomeC} atende ${r.sobe.length} jogos a mais da lista completa: ${l(r.sobe)}.${perde} Só vale se algum deles for o seu.${leve}`, 'atencao'];
    default: return [`Pelo desempenho, não vale os ${ex} a mais`, `${r.sobe.length || r.perto.length ? `Seus jogos não mudam. Fora deles, só muda ${l([...r.sobe, ...r.perto])}.` : `Nenhum dos ${r.linhas.length} jogos melhora o bastante para mudar de resultado nesta meta.`}${perde} Guarde o dinheiro ou espere uma promoção.${leve}`, 'atencao'];
  }
}
const EFEITO = { atende: 'Atende novos jogos', melhora: 'Melhora estimada, meta não atingida', nada: 'Sem ganho relevante', outros: 'Ganho só em outros jogos', inconclusivo: 'Inconclusivo' };
function resultado(r){
  const [tit, txt, n] = frase(r), t = (m, x) => x.trava === 'está incompleta' ? 'Incompleta' : NIVEL[x.geral];
  const dif = r.dif === null ? '-' : Math.abs(r.dif) < .01 ? 'Mesmo preço' : `${r.dif > 0 ? 'B custa' : 'A custa'} ${R$(Math.abs(r.dif))} a mais`;
  const quase = k => r.linhas.filter(l => l[k].cor === 'amarelo').length, seus = r.linhas ? r.linhas.filter(l => r.ids.includes(l.id)) : [], outros = r.linhas ? r.linhas.filter(l => !r.ids.includes(l.id) && l.a.cor !== l.b.cor) : [], duelo = x => `<ul class="duelo">${x.map(l => `<li><b>${esc(l.nome)}</b><span>A ${marca(l.a.cor)}</span><span>B ${marca(l.b.cor)}</span></li>`).join('')}</ul>`;
  if (r.linhas && !r.iguais) evento('comparison_completed', { tipo: r.tipo }, codifica(K.a) + codifica(K.b) + JSON.stringify(K.meta));
  return `<div class="card vered v-${n}">${ic(n)}<div>${EFEITO[r.efeito] ? `<span class="efeito">${EFEITO[r.efeito]}</span>` : ''}<h2>${esc(tit)}</h2><p>${esc(txt)}</p>${r.homologacao ? `<p class="nota">${esc(r.homologacao.aviso)}</p>` : ''}</div></div>
  <div class="cmp" tabindex="0" role="region" aria-label="Tabela de comparação"><table><thead><tr><td></td><th scope="col">A: ${esc(K.na)}</th><th scope="col">B: ${esc(K.nb)}</th></tr></thead><tbody>
  <tr><th scope="row">Total</th><td><b>${precoTxt(r.A.t)}</b></td><td><b>${precoTxt(r.B.t)}</b><small class="bl">${dif}</small></td></tr>
  ${r.linhas ? `<tr class="${r.na !== r.nb ? 'dif' : ''}"><th scope="row">Jogos que atendem</th><td><b>${r.na}</b> de ${r.linhas.length}</td><td><b>${r.nb}</b> de ${r.linhas.length}</td></tr>
  <tr class="${quase('a') !== quase('b') ? 'dif' : ''}"><th scope="row">Quase lá</th><td>${quase('a')}</td><td>${quase('b')}</td></tr>` : ''}
  <tr><th scope="row">Compatibilidade</th><td>${t(r.A.m, r.A)}</td><td>${t(r.B.m, r.B)}</td></tr>
  ${SLOTS.map(s => `<tr class="${r.mudou.includes(s.k) ? 'dif' : ''}"><th scope="row">${s.nome}</th><td>${esc(nomePeca(s.k, r.A.m) || '-')}</td><td>${esc(nomePeca(s.k, r.B.m) || '-')}</td></tr>`).join('')}</tbody></table></div>
  ${r.tec && r.tec.length ? `<div class="card bloco"><h3>O que a opção mais cara traz a mais</h3><ul class="pts">${r.tec.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
  ${seus.length ? `<h3 class="tit">Seus jogos, em ${metaTxt(r.meta)}</h3>${duelo(seus)}` : ''}${outros.length ? `<details class="como"><summary>Outros jogos que mudam de resultado <span>${outros.length}</span></summary>${duelo(outros)}</details>` : ''}
  <p class="nota">As duas opções foram avaliadas nas mesmas condições. Estimativa do motor do Meu PC Roda?, não é medição. Preços de ${QUANDO}${ATUAL ? '' : ', já podem ter mudado'}, sem frete.</p>`;
}
export function desenhaComparador(){
  const r = compara(K.a, K.b, K.ids, K.meta), js = [...jogos()].sort((a, b) => a.nome.localeCompare(b.nome)); history.replaceState(history.state, '', linkComparacao());
  $('comparador').innerHTML = `<div class="ed-h"><button class="b mini" data-a="volta">${ic('seta')}Início</button><div><h1 id="cmp-t" tabindex="-1">Comparar PCs</h1><p class="nota">Mesmos jogos, mesma meta. A resposta pode ser "economize".</p></div></div>
  <div class="orc-g"><div class="card lados">
    ${escolha('a', 'Opção A')}${escolha('b', 'Opção B')}<button class="b" data-a="cmp-copia">Copiar a A para a B</button>
    ${controles('comparar', K.meta)}
    <details class="jogos" data-d="cmpj" ${K.jogosAbertos ? 'open' : ''}><summary>Seus jogos <span>${K.ids.length}</span></summary><div class="jg-l">${js.map(j => `<label><input type="checkbox" data-cj="${j.id}" ${K.ids.includes(j.id) ? 'checked' : ''}> ${esc(j.nome)}</label>`).join('')}</div></details>
    <div class="mais1"><h2>Vale a pena gastar</h2><label class="campo" for="c-extra">R$ a mais na opção A?<input id="c-extra" type="text" inputmode="decimal" autocomplete="off" value="${esc(K.extra)}"></label><button class="b p" data-a="cmp-extra">Ver a melhor troca</button><div id="extra-r" role="status">${K.aviso ? `<p class="nota">${esc(K.aviso)}</p>` : ''}</div></div>
    <details class="troca-b" data-d="trocab" ${K.trocaAberta ? 'open' : ''}><summary>Trocar peças da opção B</summary><div class="tb">${SLOTS.map(s => `<label class="campo">${s.nome}<select data-tb="${s.k}">${s.k === 'gpu' || !K.b[s.k] ? `<option value="">${s.k === 'gpu' ? 'Sem placa de vídeo' : 'Nada escolhido'}</option>` : ''}${daCategoria(s.k).map(p => `<option value="${p.id}" ${K.b[s.k] === p.id ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select></label>`).join('')}</div></details>
  </div><section id="cmp-r" aria-live="polite">${resultado(r)}<div class="acoes sec"><button class="b" data-a="cmp-abre" data-id="a">Abrir a opção A</button><button class="b" data-a="cmp-abre" data-id="b">Abrir a opção B</button><button class="b" data-a="cmp-link">Copiar link da comparação</button></div></section></div>`;
}
const refaz = (q, f) => { const l = document.querySelector('.jg-l'), y = l ? l.scrollTop : 0, sy = scrollY; desenhaComparador(); const n = document.querySelector('.jg-l'); if (n) n.scrollTop = y; scrollTo(0, sy); const x = document.querySelector(q); if (x) x.focus({ preventScroll: true }); if (f) fala(f); };
export function mudouComparador(x){
  const d = x.dataset; K.aviso = '';
  if (d.lado){ const f = fontes().find(y => y.id === x.value); if (f) { K[d.lado] = limpa(f.m); K['n' + d.lado] = f.nome; } return refaz(`[data-lado=${d.lado}]`); }
  if (d.tb){ K.b = limpa({ ...K.b, [d.tb]: x.value || null }); K.nb = acha(K.b) ? nomeDe(K.b) : 'Com as suas trocas'; K.trocaAberta = true; return refaz(`[data-tb=${d.tb}]`); }
  if (d.cj){ K.ids = x.checked ? [...K.ids, d.cj] : K.ids.filter(i => i !== d.cj); K.jogosAbertos = true; return refaz(`[data-cj="${d.cj}"]`); }
  if (x.id === 'c-extra') K.extra = x.value;
}
export function metaComparador(meta, campo){ K.meta = meta; K.aviso = ''; refaz(`[data-onde=comparar][data-m=${campo}]`); }
export const metaAtual = () => K.meta;
export const acoes = {
  'cmp-copia'(){ K.b = { ...K.a }; K.nb = 'Cópia para mudar'; K.aviso = ''; K.trocaAberta = true; refaz('[data-tb=cpu]', 'Opção B agora é uma cópia da A.'); },
  'cmp-extra'(){
    const v = $('c-extra').value, n = Number(String(v).trim().replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); K.extra = v;
    if (!(n > 0) || n > 50000) { K.aviso = 'Digite um valor entre 1 e 50.000.'; return refaz('#c-extra'); }
    const r = gastarMais(K.a, n, K.ids, K.meta); evento('extra_budget', { faixa: n <= 500 ? 'ate500' : n <= 1000 ? 'ate1000' : n <= 2000 ? 'ate2000' : 'acima' });
    if (r.erro) K.aviso = r.erro;
    else if (!r.melhor) K.aviso = `${r.jaAtende ? 'Seus jogos já atendem esta meta. ' : ''}Com até ${R$(n)} a mais, nenhuma troca do catálogo traz ganho relevante nesta meta. Guarde o dinheiro.`;
    else { K.b = r.melhor.m; K.nb = 'Melhor troca'; K.aviso = `${r.jaAtende ? 'Seus jogos já atendem esta meta. ' : ''}A melhor troca usa ${R$(r.melhor.extra)} e está na opção B.`; }
    refaz('[data-a=cmp-extra]');
  },
  'cmp-link': () => { evento('build_shared', { meio: 'comparacao' }); return copia(linkComparacao(), 'Link da comparação copiado.'); }
};
