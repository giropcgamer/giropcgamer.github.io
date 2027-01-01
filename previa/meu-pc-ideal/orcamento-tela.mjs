// Tela "Monte pelo orçamento" (Fase 3).
import { total } from './montagem.mjs?v=7';
import { avalia, pendente } from './compat.mjs?v=7';
import { jogos, temMotor, versaoMotor } from './desempenho.mjs?v=7';
import { PERFIS, RES, QUAL, FPS, TETOS, confere, busca, justifica, ressalvas, foraDaMeta, concessoes, limites, linkBusca, metaTxt, podeCompetitivo } from './orcamento.mjs?v=7';
import { evento } from './eventos.mjs?v=7';
import { $, esc, R$, reais, ATUAL, QUANDO, datas, BASE, ic, tag, botaoJogos, listaPecas, fala, copia } from './comum.mjs?v=7';
const B = { orc: '4000', perfil: 'variados', jogos: [...PERFIS.variados.jogos], res: 1080, q: 'medio', fps: 60 };
let R = null, LISTA = [], aberta = false;
export const pedidoAtual = () => R && R.pedido;
const nome = id => (jogos().find(j => j.id === id) || { nome: id }).nome;
const fpsOk = f => f < 240 || podeCompetitivo(B.jogos);
export function abreOrcamento(p){ if (p) Object.assign(B, p); if (temMotor()) B.jogos = B.jogos.filter(id => jogos().some(j => j.id === id)); R = null; desenhaForm(); $('resultado').innerHTML = ''; scrollTo(0, 0); $('orc-t').focus({ preventScroll: true }); if (p && p.completo) roda(false); }
export function desenhaForm(){
  if (B.fps >= 240 && temMotor() && !fpsOk(B.fps)) { B.fps = 144; fala('240 e 360 FPS só valem com jogos competitivos. Voltamos para 144.'); }
  const js = jogos(), P = PERFIS[B.perfil], sel = (id, l) => `<select id="${id}">${l.map(([v, t, off]) => `<option value="${v}" ${String(B[id.slice(2)]) === String(v) ? 'selected' : ''} ${off ? 'disabled' : ''}>${t}</option>`).join('')}</select>`;
  $('form-orc').innerHTML = `<fieldset><legend>1. Quanto você quer gastar?</legend><div class="chips">${TETOS.map(v => `<button type="button" class="chip" data-a="teto" data-id="${v}" aria-pressed="${B.orc === String(v)}">${reais(v)}</button>`).join('')}</div><label class="campo" for="o-orc">Outro valor (R$)<input id="o-orc" type="text" inputmode="decimal" autocomplete="off" value="${esc(B.orc)}" aria-describedby="e-orc"></label></fieldset>
  <fieldset><legend>2. Para que é este PC?</legend><div class="perfis">${Object.entries(PERFIS).map(([k, p]) => `<label class="perfil"><input type="radio" name="perfil" value="${k}" ${B.perfil === k ? 'checked' : ''}><span><b>${esc(p.nome)}</b><small>${esc(p.txt)}</small></span></label>`).join('')}</div></fieldset>
  <fieldset><legend>3. Quais jogos importam?</legend>${js.length ? `<p class="nota">${B.jogos.length ? `${B.jogos.length} ${B.jogos.length > 1 ? 'escolhidos' : 'escolhido'}. Já marcamos jogos comuns neste perfil: troque à vontade.` : B.perfil === 'produtividade' ? 'Nenhum. Neste perfil, os jogos são opcionais.' : 'Nenhum escolhido ainda.'}</p><div class="chips esc">${B.jogos.map(id => `<button type="button" class="chip on" data-a="jogo-x" data-id="${esc(id)}" aria-label="Tirar ${esc(nome(id))}">${esc(nome(id))}${ic('x')}</button>`).join('')}</div>
    <details class="jogos" ${aberta ? 'open' : ''}><summary>Escolher na lista de ${js.length} jogos</summary><label class="campo" for="o-bj">Buscar jogo<input id="o-bj" type="search" autocomplete="off"></label><div class="jg-l">${[...js].sort((a, b) => a.nome.localeCompare(b.nome)).map(j => `<label data-n="${esc(j.nome.toLowerCase())}"><input type="checkbox" name="jogo" value="${j.id}" ${B.jogos.includes(j.id) ? 'checked' : ''}> ${esc(j.nome)}</label>`).join('')}</div></details>` : '<p class="nota">A estimativa dos jogos não carregou. Dá para buscar só por preço e compatibilidade.</p>'}</fieldset>
  <fieldset><legend>4. Como você quer jogar?</legend><div class="tres"><label class="campo" for="o-res">Resolução${sel('o-res', RES.map(r => [r, r === 1080 ? '1080p (Full HD)' : r === 1440 ? '1440p (Quad HD)' : '2160p (4K)']))}</label><label class="campo" for="o-q">Qualidade${sel('o-q', Object.entries(QUAL))}</label><label class="campo" for="o-fps">FPS${sel('o-fps', FPS.map(f => [f, `${f} FPS${f >= 240 ? ' (competitivo)' : ''}`, f >= 240 && js.length && !fpsOk(f)]))}</label></div></fieldset>
  <div class="erros-f" id="e-orc" role="alert"></div><button class="b p grande" type="submit">Buscar meu PC</button>
  <p class="nota">Critérios fixos: 16 GB em dois pentes, SSD de ${P.ssd} GB ou mais${P.nucleos > 4 ? `, ${P.nucleos} núcleos ou mais` : ''} e, com placa de vídeo, gabinete com ventoinha e fonte adequada.</p>`;
}
function opcao(o, i, { titulo, cor, extra = '', aceitar = '' }){
  const p = R.pedido, a = avalia(o.m), sobra = Math.round((p.teto - o.valor) * 100) / 100, j = justifica({ ...o, rotulo: o.rotulo || '' }, p), r = ressalvas(o, p), c = pendente(a);
  LISTA[i] = o;
  return `<article class="card res" style="--c:${cor}" data-op="${i}"><p class="cat">${esc(titulo)}</p><p class="preco">${R$(o.valor)}<small>${sobra >= 0 ? `Sobram ${R$(sobra)} do seu orçamento` : `Passa ${R$(-sobra)} do seu orçamento`} · preços de ${datas(total(o.m))}</small></p>${extra}${j.length ? `<ul class="pts">${j.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${listaPecas(o.m)}${c ? `<div class="condicao">${ic('atencao')}<p><b>Condição para comprar</b> ${esc(c.texto)}</p></div>` : ''}<p class="est">${tag(a.geral)}</p>${r.length ? `<details><summary>Ressalvas (${r.length})</summary><ul class="pts">${r.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
    <div class="acoes"><button class="b p" data-a="usar" data-id="${i}">${aceitar || 'Personalizar'}</button>${temMotor() ? botaoJogos('usar-jogos', `data-id="${i}"`) : ''}</div></article>`;
}
// até onde cada jogo chega: o que foi pedido, a concessão necessária ou "não atende"
const conc = al => `<dl class="conc">${concessoes(al).map(g => `<div class="${g.pente ? 'c-pente' : !g.meta ? 'c-nao' : g.d ? 'c-leve' : 'c-sim'}"><dt>${g.pente ? `Com ressalva, em ${esc(g.txt)}: um pente só pode causar quedas` : !g.meta ? 'Não atende, nem no baixo a 30 FPS' : g.d ? `Baixando para ${esc(g.txt)}` : `Como você pediu, ${esc(g.txt)}`}</dt><dd>${esc(g.jogos.join(', '))}</dd></div>`).join('')}</dl>`;
const criterios = p => `${reais(p.teto)}, ${PERFIS[p.perfil].curto}, ${metaTxt(p.meta)}${p.jogos.length ? `, ${p.jogos.map(nome).join(', ')}` : ''}`;
export async function roda(grava = true){
  const { erros, pedido } = confere(B); $('e-orc').innerHTML = erros.map(e => `<p>${ic('erro')}${esc(e)}</p>`).join('');
  const inp = $('o-orc'); inp.toggleAttribute('aria-invalid', erros.some(e => /orçamento|gastar|500|100\.000/.test(e)));
  if (erros.length) { $('resultado').innerHTML = ''; return inp.hasAttribute('aria-invalid') ? inp.focus() : null; }
  $('resultado').innerHTML = '<p class="buscando" role="status">Buscando nas peças do catálogo...</p>'; $('resultado').setAttribute('aria-busy', 'true');
  if (grava) evento('budget_submitted', { faixa: pedido.teto <= 2500 ? 'ate2500' : pedido.teto <= 4000 ? 'ate4000' : pedido.teto <= 7000 ? 'ate7000' : pedido.teto <= 10000 ? 'ate10000' : 'acima', perfil: pedido.perfil, jogos: pedido.jogos.length });
  history.replaceState(history.state, '', linkBusca(BASE, pedido));
  await new Promise(r => setTimeout(r, 30)); // deixa o aviso aparecer antes da conta
  try { R = busca(pedido); } catch { $('resultado').removeAttribute('aria-busy'); return $('resultado').innerHTML = '<p class="aviso2" role="alert">Não conseguimos fazer a busca agora. Recarregue a página e tente de novo.</p>'; }
  desenhaResultado(); $('resultado').removeAttribute('aria-busy');
  if (R.opcoes.length || R.melhor) evento('build_generated', { tipo: R.tipo, opcoes: R.opcoes.length }, linkBusca('', pedido));
  const h = $('res-t'); if (h) { h.focus({ preventScroll: true }); h.scrollIntoView({ block: 'start' }); }
}
function desenhaResultado(){
  const p = R.pedido, V = '#5DCAA5', X = '#9184D9', A = '#FAC775'; let t = '', h = ''; LISTA = [];
  if (R.tipo === 'ok' || R.tipo === 'sem_estimativa'){
    t = R.opcoes.length > 2 ? 'Três opções dentro do seu orçamento' : R.opcoes.length > 1 ? 'Duas opções dentro do seu orçamento' : 'Uma opção dentro do seu orçamento';
    if (R.tipo === 'sem_estimativa') h += '<p class="aviso2">A estimativa dos jogos não carregou. Este resultado considera só preço e compatibilidade: a meta de FPS não foi avaliada.</p>';
    h += `<div class="res-g">${R.opcoes.map((o, i) => opcao(o, i, { titulo: o.rotulo, cor: [V, X, A][i], extra: o.extra ? `<p class="nota">${R$(o.extra)} a mais que a primeira.</p>` : '' })).join('')}</div>`;
    if (R.tipo === 'ok' && R.opcoes.length < 2) h += '<p class="nota">Mostramos só uma porque nenhuma outra traz ganho relevante pelo dinheiro a mais. Gastar o resto não é obrigatório.</p>';
    if (R.semEstimativa) { LISTA[9] = R.semEstimativa; h += `<div class="aviso2"><p>Há uma versão ${R$(R.semEstimativa.dif)} mais barata e compatível, mas uma das peças ainda não tem dado de desempenho. Não estimamos os jogos nela.</p><button class="b mini" data-a="usar" data-id="9">Ver esta versão</button></div>`; }
  } else if (R.tipo === 'nao_cabe'){
    const quantos = p.jogos.length - foraDaMeta({ ...R.minimo, meta: p.meta }, p).length;
    t = `Com ${reais(p.teto)} não fechamos um PC completo nas ofertas consultadas.`; h = `<p>O PC completo mais barato custa ${R$(R.minimo.valor)}: faltam ${R$(R.falta)}.</p><div class="res-g">${opcao(R.minimo, 0, { titulo: 'Menor PC completo encontrado', cor: A, extra: p.jogos.length && temMotor() ? `<p class="nota">${quantos === p.jogos.length ? `Ele atende ${quantos > 1 ? `os ${quantos} jogos escolhidos` : 'o jogo escolhido'} em ${metaTxt(p.meta)}.` : `Mesmo ele atende só ${quantos} de ${p.jogos.length} jogos escolhidos em ${metaTxt(p.meta)}.`}</p>` : '', aceitar: `Aceito passar ${R$(R.falta)}: ver este PC` })}</div>`;
  } else if (R.tipo === 'sem_oferta'){ t = 'Sem ofertas válidas agora'; h = '<p>Nenhuma peça essencial tem preço confirmado neste momento. Tente mais tarde.</p>'; }
  else {
    const b = R.melhor, n = p.jogos.length, sobra = Math.round((p.teto - b.valor) * 100) / 100, ac = R.acima, mi = R.minimo && !(ac && ac.valor === R.minimo.valor) ? R.minimo : null;
    t = `Com ${reais(p.teto)}, não dá para cumprir tudo o que você pediu.`;
    h = `<p>${b.al.n ? `O melhor que encontramos atende ${b.al.n} de ${n} ${n > 1 ? 'jogos' : 'jogo'}${b.al.d ? ', com ajustes' : ''}. Veja abaixo até onde cada um chega.` : 'Nenhum dos jogos escolhidos fica favorável neste orçamento, nem no baixo a 30 FPS. Se eles são o motivo do PC, vale esperar e juntar mais.'}</p>`;
    const l = [opcao(b, 0, { titulo: b.al.n ? 'Melhor dentro do orçamento' : 'O que cabe no orçamento', cor: V, extra: conc(b.al) + (sobra >= p.teto * .15 ? `<p class="nota">Gastar os ${R$(sobra)} que sobram não melhora estes jogos nas ofertas consultadas. Guarde.</p>` : '') })];
    if (R.economica) l.push(opcao(R.economica, 1, { titulo: 'Gasta menos, nos mesmos jogos', cor: X, extra: `<p class="nota">${R$(b.valor - R.economica.valor)} a menos, com ajustes maiores.</p>${conc(R.economica.al)}` }));
    if (R.etapas){ const e = R.etapas; LISTA[2] = { ...e.hoje, rotulo: '', meta: p.meta };
      l.push(`<article class="card res" style="--c:${A}" data-op="2"><p class="cat">O mesmo PC em duas compras</p><p class="preco">${R$(e.hoje.valor)}<small>Hoje. Depois, mais ${R$(e.depois)}. Total de ${R$(e.valor)}, ${R$(e.valor - p.teto)} acima do orçamento · preços de ${datas(total(e.hoje.m))}</small></p><p class="nota">Você começa com um pente de 8 GB e compra o segundo, igual, quando puder. O preço do segundo pode mudar.</p><div class="condicao">${ic('atencao')}<p><b>A primeira compra é provisória.</b> Com 8 GB em um pente só, ela não entrega o que você pediu${(l => l.length ? `: ${l.map(x => `${esc(x.jogos.join(', '))}: ${esc(x.txt.replace(/\.$/, '').replace(/^[A-ZÀ-Ú](?=[a-z ])/, c => c.toLowerCase()))}`).join('. ')}` : '')(limites(e.hoje.m, p.jogos, p.meta))}. Se o segundo pente for demorar, é melhor esperar e comprar tudo junto.</p></div><h3>Hoje, com 8 GB</h3>${conc(e.hoje.al)}<h3>Com o segundo pente</h3>${conc(e.al)}${listaPecas(e.hoje.m)}<div class="acoes"><button class="b p" data-a="usar" data-id="2">Ver a primeira compra</button></div></article>`); }
    h += `<div class="res-g">${l.join('')}</div>`;
    if (ac || mi){
      const x = ac || mi, c2 = [];
      if (ac) c2.push(opcao(ac, 3, { titulo: mi ? 'Um pouco acima do orçamento' : 'Cumpre tudo, acima do orçamento', cor: A, extra: conc(ac.al), aceitar: `Aceito passar ${R$(ac.falta)}: ver este PC` }));
      if (mi) c2.push(opcao(mi, 4, { titulo: 'Cumpre tudo, acima do orçamento', cor: A, extra: conc(mi.al), aceitar: `Aceito passar ${R$(mi.falta)}: ver este PC` }));
      h += `<details class="acima"><summary>Aceita gastar ${R$(x.falta)} a mais? Veja o que muda</summary><p class="nota">${x.al.cheios === n ? `${n > 1 ? `Os ${n} jogos passam` : 'O jogo passa'} a atender o que você pediu.` : x.al.n > b.al.n ? `Passa de ${b.al.n} para ${x.al.n} de ${n} jogos atendidos, com menos ajustes.` : 'Os mesmos jogos, com menos ajustes.'} Só passamos do seu orçamento se você aceitar.</p><div class="res-g">${c2.join('')}</div></details>`;
    }
    if (!R.minimo) h += '<p class="nota">Nenhuma combinação do nosso catálogo tem estimativa favorável para todos esses jogos nesta meta, em nenhum preço.</p>';
  }
  $('resultado').innerHTML = `<h2 id="res-t" tabindex="-1">${t}</h2><p class="nota">Você pediu: ${esc(criterios(p))}.</p>${ATUAL ? '' : '<p class="aviso2">Os preços têm mais de 3 dias e já podem ter mudado. Use como referência.</p>'}${h}<div class="acoes sec"><button class="b" data-a="link-busca">Copiar link desta busca</button></div><details class="como"><summary>Como chegamos a isso</summary><p class="nota">Conferimos a compatibilidade de ${R.examinados.toLocaleString('pt-BR')} combinações do nosso catálogo, com os preços da KaBuM! de ${QUANDO}, e ficamos com a mais barata de cada conjunto de processador, placa de vídeo e memória. ${R.cabem} ${R.cabem === 1 ? 'cabe' : 'cabem'} no seu orçamento.${versaoMotor() ? ` A estimativa dos jogos vem do Meu PC Roda? (motor ${esc(versaoMotor())}), sem geração de quadros nem reescala. É estimativa, não medição.` : ''} Comissão não entra na escolha. O catálogo é pequeno: pode existir opção melhor fora dele.</p></details>`;
}
export const resultado = id => LISTA[+id] ? { ...LISTA[+id], pedido: R.pedido } : null;
export const acoes = {
  teto({ id }){ B.orc = String(id); desenhaForm(); document.querySelector(`[data-a=teto][data-id="${id}"]`).focus(); },
  'jogo-x'({ id }){ B.jogos = B.jogos.filter(x => x !== id); desenhaForm(); const c = document.querySelector('.chips.esc button') || document.querySelector('.jogos summary'); if (c) c.focus(); },
  'link-busca': () => { evento('build_shared', { meio: 'busca' }); return copia(linkBusca(BASE, R.pedido), 'Link da busca copiado.'); }
};
export function muda(e){
  const x = e.target;
  if (x.name === 'perfil'){ const P = PERFIS[x.value]; Object.assign(B, { perfil: x.value, jogos: [...P.jogos], res: P.meta.res, q: P.meta.q, fps: P.meta.fps }); desenhaForm(); document.querySelector(`[name=perfil][value=${x.value}]`).focus(); }
  else if (x.name === 'jogo'){ B.jogos = x.checked ? [...B.jogos, x.value] : B.jogos.filter(i => i !== x.value); aberta = true; const y = document.querySelector('.jg-l').scrollTop, b = $('o-bj').value; desenhaForm(); $('o-bj').value = b; filtraJogos(b); document.querySelector('.jg-l').scrollTop = y; document.querySelector(`[name=jogo][value="${x.value}"]`).focus({ preventScroll: true }); }
  else if (x.id === 'o-orc') { B.orc = x.value; document.querySelectorAll('[data-a=teto]').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === x.value.trim())); }
  else if (['o-res', 'o-q', 'o-fps'].includes(x.id)) B[x.id.slice(2)] = x.id === 'o-q' ? x.value : +x.value;
}
export function filtraJogos(v){ const n = v.toLowerCase().trim(); document.querySelectorAll('.jg-l label').forEach(l => l.hidden = !l.dataset.n.includes(n)); }
