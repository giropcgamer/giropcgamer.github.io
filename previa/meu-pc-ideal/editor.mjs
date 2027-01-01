// Editor: lista de peças, imagem ilustrativa e resumo.
import { SLOTS, peca, daCategoria, soNaBase } from '../giro-hardware/catalogo.mjs?v=7';
import { FONTES } from '../giro-hardware/base-fontes.mjs?v=7';
import { avalia, consumo, obrigatorios, pendente, NIVEL } from './compat.mjs?v=7';
import { corrige } from './alternativas.mjs?v=7';
import { limpa, total, ofertasDe, linkDe, salvas, grava, listaTexto, mesmasPecas, orcValido } from './montagem.mjs?v=7';
import { OFERTAS } from '../giro-hardware/ofertas.mjs?v=7';
import { lojasDe, linkOferta, LOJAS } from './lojas.mjs?v=7';
import { evento, zera } from './eventos.mjs?v=7';
import { config } from './inicio.mjs?v=7';
import { $, esc, R$, dia, datas, emDia, quando, BASE, nomeSlot, VERSAO_APP, precoTxt, ic, tag, precoDe, nomePeca, fala, copia, abreCaixa, fechaCaixa } from './comum.mjs?v=7';
import { velha } from '../giro-hardware/lojas/contrato.mjs?v=7';
import { desenha } from './visual.mjs?v=7';
import { desenhaPainel, redesenhaTodos, abreTodos, leMeta, J } from './painel.mjs?v=7';
import { desenhaCarrinho, observa } from './carrinho-tela.mjs?v=7';
const E = { m: limpa({}), preset: null, revisao: null, nome: 'Minha montagem', id: null, orc: null, aviso: '', novaVersao: null, novo: null, saidas: [], visual: null, detalhes: {} };
const F = { k: null, busca: '', marca: '', max: '', so: false, base: false, ordem: 'preco', extra: '' };
export const estado = E;
const largo = () => innerWidth >= 1000, foco = q => { const x = document.querySelector(q); if (x) x.focus({ preventScroll: true }); };
export function abre(m, o = {}){
  Object.assign(E, { m: limpa(m), preset: null, revisao: null, nome: 'Minha montagem', id: null, orc: null, aviso: '', novaVersao: null, novo: null, detalhes: {} }, o); J.meta = { res: 1080, q: 'medio', fps: 60, ...((config(o.preset) || {}).meta || {}), ...(o.meta || {}) }; if (E.visual === null) E.visual = innerWidth >= 700;
  for (const n of ['build_completed', 'compatibility_warning']) zera(n);
  evento('build_started', { origem: o.preset || o.origem || 'zero' }); if (Object.values(E.m).some(Boolean)) evento('config_viewed', { preset: o.preset || null, tipo: o.preset ? 'pronta' : 'personalizada' }); desenhaEditor(); scrollTo(0, 0); const h = $('editor').querySelector('h1'); if (h) h.focus({ preventScroll: true });
}
const presetExato = () => { const c = config(E.preset); if (!c) return null; if (mesmasPecas(c.pecas, E.m)) return { preset: c.id, revisao: c.versao, c }; const v = Object.entries(c.antes || {}).find(([, p]) => mesmasPecas(p, E.m)); return v ? { preset: c.id, revisao: +v[0], c } : null; };
export const linkAtual = () => { const p = presetExato(); return linkDe(E.m, BASE, total(E.m), { preset: p && p.preset, revisao: p && p.revisao, orc: E.orc }); };
const texto = () => listaTexto(E.m, { link: linkAtual(), orc: E.orc });

// ---------- compatibilidade ----------
const nomeTema = i => i.tema === i.grupo ? i.grupo : `${i.grupo}: ${i.tema.toLowerCase().replace('bios', 'BIOS').replace('sata', 'SATA')}`;
const item = i => `<li class="i-${i.nivel}">${ic(i.nivel)}<div><b>${esc(nomeTema(i))}</b><span class="so-leitor"> (${NIVEL[i.nivel]})</span> ${esc(i.texto)}${i.url ? ` <a href="${esc(i.url)}" target="_blank" rel="noopener">Fonte</a>` : ''}</div></li>`;
const ESTADO = { resolvida: ['Incompatibilidade resolvida', 'ok'], a_confirmar: ['Encaixa, mas a compatibilidade ainda não está confirmada', 'info'], parcial: ['Resolve só uma parte', 'atencao'] };
// cada botão aplica uma troca já conferida pelo motor de compatibilidade
function saidas(){
  E.saidas = corrige(E.m);
  if (!E.saidas.length) return '<p class="nota">Não achamos uma troca que resolva com as peças do catálogo.</p>';
  return `<div class="saidas"><h3>Como resolver</h3>${E.saidas.map((x, i) => `<button class="b larga" data-a="corrige" data-id="${i}"><span>${x.trocas.map(([k, id]) => `Trocar ${nomeSlot(k).toLowerCase()} por <b>${esc(peca(id).nome)}</b>`).join('<br>')}<small>${Math.abs(x.dif) < .01 ? 'Mesmo total' : `${x.dif > 0 ? '+' : '-'} ${R$(Math.abs(x.dif))} no total`}. ${x.resta.length ? `Ainda sobra: ${esc(x.resta.join(', ').toLowerCase())}.` : ''}${x.confira.length ? ` Depois, confira: ${esc(x.confira.join(', '))}.` : ''}</small><span class="estado e-${x.estado}">${ic(ESTADO[x.estado][1])}${ESTADO[x.estado][0]}</span>${x.semConfirmar.map(c => `<small>${esc(c.tema)}: ${esc(c.texto)}</small>`).join('')}</span></button>`).join('')}</div>`;
}
function compatibilidade(a){
  if (!a.itens.length) return '';
  const q = f => a.itens.filter(f), ruins = q(i => i.nivel === 'erro'), ver = q(i => i.nivel === 'info' || i.nivel === 'atencao'), ok = q(i => i.nivel === 'ok'), nota = q(i => i.nivel === 'nota');
  const bloco = (id, t, l, aberto) => l.length ? `<details class="chk-d" data-d="${id}" ${(E.detalhes[id] ?? aberto) ? 'open' : ''}><summary>${t} <span>${l.length}</span></summary><ul class="chk">${l.map(item).join('')}</ul></details>` : '';
  return (ruins.length ? `<div class="ruins" id="erros"><h3>Não combinam</h3><ul class="chk">${ruins.map(item).join('')}</ul>${saidas()}</div>` : '') + bloco('ver', 'Confira antes de comprar', ver, !ruins.length && largo()) + bloco('ok', 'Já conferido', ok, false) + bloco('nota', 'Bom saber', nota, false);
}
// saldo do orçamento: atualizado enquanto a pessoa digita, sem redesenhar a tela (redesenhar faria o próximo clique se perder)
function sobra(){
  if (!E.orc) return ''; const t = total(E.m), v = Math.round((E.orc - t.valor) * 100) / 100;
  return `<span>${v >= 0 ? 'Sobra' : 'Passou'}</span><b class="${v < 0 ? 'neg' : 'pos'}">${R$(Math.abs(v))}${t.falta.length || avalia(E.m).faltam.length ? ' até aqui' : ''}</b>`;
}
// ---------- tela ----------
export function desenhaEditor(){
  const M = E.m, t = total(M), a = avalia(M), n = SLOTS.filter(s => M[s.k]).length, obr = obrigatorios(M), total_ = obr.length + (M.gpu && !obr.includes('gpu') ? 1 : 0), w = consumo(M), pre = presetExato(), erro = a.geral === 'erro', falta = a.faltam.length > 0;
  const ruim = new Set(a.itens.filter(i => i.nivel === 'erro').flatMap(i => i.pecas)), st = erro ? 'erro' : falta || !n ? 'info' : a.geral, rot = !n ? 'Escolha as peças' : erro ? 'Incompatível' : falta ? 'Montagem incompleta' : NIVEL[a.geral];
  const pronta = a.pronta && !t.falta.length;
  if (n) history.replaceState(history.state, '', linkAtual()); else history.replaceState(history.state, '', BASE + '?modo=pecas');
  if (erro) evento('compatibility_warning', { temas: a.itens.filter(i => i.nivel === 'erro').map(i => i.tema).join() }, SLOTS.map(s => M[s.k]).join());
  if (pronta) evento('build_completed', { preset: pre ? pre.preset : null }, SLOTS.map(s => M[s.k]).join());
  const y = scrollY, sum = document.querySelector('.resumo'), ys = sum ? sum.scrollTop : 0;
  $('editor').innerHTML = `<div class="ed-h"><button class="b mini" data-a="volta">${ic('seta')}Início</button><div><h1 tabindex="-1">${esc(pre ? pre.c.nome : E.nome)}</h1>${pre ? `<p class="nota">${VERSAO_APP} · Lista ${pre.revisao === pre.c.versao ? `revisada em ${dia(pre.c.revisao)}` : `anterior (nº ${pre.revisao})`}</p>` : ''}</div></div>
  ${E.novaVersao ? `<div class="aviso2"><p>Você abriu uma lista anterior (nº ${E.revisao}) deste PC. Mantivemos as peças dela. ${esc(config(E.preset).mudou || '')}</p><button class="b mini" data-a="nova-versao">Ver a versão atual</button></div>` : ''}${E.aviso ? `<p class="aviso2">${esc(E.aviso)}</p>` : ''}
  <div class="ed"><section class="slots" aria-label="Peças">${SLOTS.map(s => {
    const p = peca(M[s.k]), v = precoDe(s.k, M, t), nome = nomePeca(s.k, M), x = p && ruim.has(s.k), igpu = !p && nome;
    return `<div class="card slot${x ? ' ruim' : ''}${E.novo === s.k ? ' novo' : ''}${!p && !igpu ? ' vago' : ''}" id="s-${s.k}"><i>${ic(s.k)}</i><div class="s-n"><small>${s.nome}</small><b>${esc(nome || 'Nada escolhido')}</b>${x ? '<span class="nao">Não combina com outra peça</span>' : ''}</div>
      <div class="s-p">${v.v ? `<b>${esc(v.v)}</b>` : ''}${v.nota ? `<small>${esc(v.nota)}</small>` : ''}</div>
      <div class="s-b"><button class="b mini" data-a="troca" data-k="${s.k}" aria-label="${p ? 'Trocar' : 'Escolher'} ${s.nome.toLowerCase()}">${p ? 'Trocar' : 'Escolher'}</button>${p && !p.daCaixa ? `<button class="b mini" data-a="lojas" data-k="${s.k}" aria-label="Ofertas e ficha: ${s.nome.toLowerCase()}">Ofertas</button>` : ''}${p ? `<button class="b mini so" data-a="tira" data-k="${s.k}" aria-label="Remover ${s.nome.toLowerCase()}">${ic('x')}</button>` : ''}</div></div>`; }).join('')}</section>
  <section class="visual"><details class="card" data-d="visual" ${E.visual ? 'open' : ''}><summary>Como vai ficando <span>ilustração</span></summary>${desenha(M, E.novo)}<p class="nota">Imagem ilustrativa: mostra o tipo de peça escolhida, não o produto exato.</p></details></section>
  <section class="card painel" id="painel" aria-label="Desempenho nos jogos">${desenhaPainel(M)}</section>
  <aside class="card resumo" id="resumo" aria-label="Resumo da montagem"><h2 tabindex="-1">Resumo</h2>
    <p class="preco">${n ? precoTxt(t) : R$(0)}<small>${emDia(t) ? 'À vista no Pix' : 'Referência, já pode ter mudado'} · ${datas(t)}</small></p>
    <div class="prog" role="progressbar" aria-label="Peças escolhidas" aria-valuemin="0" aria-valuemax="${total_}" aria-valuenow="${Math.min(n, total_)}"><i style="width:${Math.min(100, n / total_ * 100)}%"></i></div>
    <div class="kv"><div><span>Peças</span><b>${n} de ${total_}</b></div><div><label for="orc">Orçamento (R$)</label><input id="orc" type="text" inputmode="decimal" autocomplete="off" value="${E.orc || ''}" placeholder="opcional"></div><div id="sobra">${sobra()}</div><div><span>Consumo no pior caso</span><b>${w ? 'cerca de ' + w + ' W' : M.cpu ? 'não comprovado' : 'falta o processador'}</b></div></div>
    <div class="est" aria-live="polite">${tag(st, rot)}</div>
    ${falta ? `<p class="nota">Falta escolher: ${a.faltam.map(k => nomeSlot(k).toLowerCase().replace('ssd', 'SSD')).join(', ')}.</p>` : ''}${t.falta.length ? `<p class="nota">Sem preço confirmado: ${t.falta.map(i => esc(peca(i).nome)).join(', ')}. O total está incompleto.</p>` : ''}
    <p class="veredito ${pronta && !pendente(a) ? '' : 'nao'}">${pronta ? (pendente(a) ? 'Lista completa, mas não compre antes de cumprir a condição abaixo.' : a.geral === 'ok' ? 'Lista completa.' : 'Lista completa. Confira os avisos antes de comprar.') : 'Ainda não compre esta lista.'}</p>
    ${!erro && pendente(a) ? `<div class="condicao">${ic('atencao')}<p><b>Condição para comprar</b> ${esc(pendente(a).texto)}${pendente(a).url ? ` <a href="${esc(pendente(a).url)}" target="_blank" rel="noopener">Fonte</a>` : ''}</p></div>` : ''}
    ${a.pronta ? '<button class="b p grande" data-a="onde">Ver onde comprar</button>' : ''}
    ${compatibilidade(a)}
    <div class="acoes sec"><button class="b" data-a="salva">${E.id ? 'Salvar mudanças' : 'Salvar'}</button><button class="b" data-a="link">Copiar link</button><button class="b" data-a="lista">Copiar lista</button><button class="b" data-a="zap">WhatsApp</button><button class="b" data-a="cmp-esta">Comparar este PC</button></div>
    <p class="nota">Não inclui frete, cupom nem parcelamento. Consumo: limite do processador, mais a placa de vídeo, mais 60 W do resto. É conta, não medição.</p></aside></div>
  <section class="card comprar" id="comprar" aria-label="Onde comprar seu PC">${desenhaCarrinho(M)}</section>
  <div class="barra"><button class="b-t" data-a="resumo" aria-label="Ver resumo: ${esc(rot)}"><b>${n ? precoTxt(t) : R$(0)}</b><small class="t-${st}">${ic(st)}${rot} · ${n}/${total_}</small></button>${erro ? '<button class="b p" data-a="erros">Resolver</button>' : falta || !n ? `<button class="b p" data-a="troca" data-k="${a.faltam[0] || 'cpu'}">Escolher ${nomeSlot(a.faltam[0] || 'cpu').toLowerCase().replace('ssd', 'SSD')}</button>` : '<button class="b p" data-a="onde">Onde comprar</button>'}</div>`;
  const s2 = document.querySelector('.resumo'); if (s2) s2.scrollTop = ys; scrollTo(0, y); observa();
}
// ---------- escolha de peça ----------
const FILTROS = {
  cpu: ['Soquete', p => p.soquete], gpu: ['Memória de vídeo', p => p.vram + ' GB'], mobo: ['Soquete e memória', p => `${p.soquete}, ${p.ddr}`], ram: ['Capacidade', p => `${p.gb} GB ${p.ddr}`],
  ssd: ['Tipo', p => p.tipo], psu: ['Potência', p => p.watts + ' W'], case: ['Ventoinhas', p => p.fans ? `${p.fans} incluídas` : 'Sem ventoinhas'], cooler: ['Tipo', p => p.daCaixa ? 'Da caixa' : p.radiador ? 'Água' : p.torre ? 'Torre' : 'Compacto']
};
const comBase = () => (F.k === 'cpu' || F.k === 'gpu') && (F.base || F.busca.trim().length > 1);
function linhas(k){
  const er = m => avalia(m).itens.filter(i => i.nivel === 'erro'), M = E.m, antes = new Set(er({ ...M, [k]: null }).map(i => i.texto));
  return [...daCategoria(k), ...(comBase() ? soNaBase(k) : [])].map(p => { const m = { ...M, [k]: p.id }, novos = er(m).filter(i => !antes.has(i.texto)), o = ofertasDe(p.id).filter(o => o.disp && o.preco > 0).sort((a, b) => a.preco - b.preco)[0], kit = total(m).linhas.some(x => x.ids.length > 1 && x.ids.includes(p.id)), so = OFERTAS.itens.some(o => o.disp && o.cobre.length > 1 && o.cobre.includes(p.id));
    return { p, erro: novos[0], preco: p.daCaixa ? 0 : o ? o.preco : null, txt: p.daCaixa ? 'Sem custo' : kit && !o ? 'Incluso no kit' : o ? R$(o.preco) : so ? 'Só em kit' : p.soBase ? 'Sem oferta' : 'Sem oferta agora' }; });
}
function listaOpcoes(){
  const k = F.k, b = F.busca.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(), max = parseFloat(String(F.max).replace(',', '.')), todas = linhas(k), filtra = x => { const s = `${x.p.nome} ${x.p.resumo}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); return b.split(/\s+/).every(w => s.includes(w)) && (!F.marca || x.p.marca === F.marca) && (!(max > 0) || (x.preco !== null && x.preco <= max)) && (!F.so || !x.erro) && (!F.extra || FILTROS[k][1](x.p) === F.extra); };
  const l = todas.filter(filtra).sort((x, y) => !!x.erro - !!y.erro || (!!x.p.soBase - !!y.p.soBase) || (F.ordem === 'nome' ? x.p.nome.localeCompare(y.p.nome) : F.ordem === 'maior' ? (y.preco ?? -1) - (x.preco ?? -1) : (x.preco ?? 1e9) - (y.preco ?? 1e9)) || x.p.id.localeCompare(y.p.id)), nc = l.filter(x => x.erro).length;
  $('op-n').textContent = `${l.length} de ${todas.length} opções${nc ? `, ${nc} não ${nc > 1 ? 'combinam' : 'combina'} com a montagem` : ''}`;
  $('op-b').innerHTML = avisoBase(k);
  $('op-l').innerHTML = l.length ? l.map(({ p, erro, txt }) => `<li><button class="op${erro ? ' x' : ''}" data-a="poe" data-k="${k}" data-id="${p.id}" ${E.m[k] === p.id ? 'aria-current="true"' : ''}><b>${esc(p.nome)}</b><em>${txt}</em><small>${erro ? `${ic('erro')}Não combina: ${esc(erro.texto)}` : esc(p.resumo) + (p.soBase ? '. Serve para conferir: o total fica incompleto.' : '')}</small>${E.m[k] === p.id ? '<span class="atual">Escolhida</span>' : ''}</button></li>`).join('') : '<li class="vazio">Nenhuma peça com esses filtros. <button class="lk" data-a="limpa-f">Limpar filtros</button></li>';
}
// placa-mãe: diz quando o catálogo não tem nenhuma para o soquete escolhido. Processador e placa de vídeo: explica as peças da base técnica
function avisoBase(k){
  const c = peca(E.m.cpu), n = soNaBase(k).length;
  if (k === 'mobo' && c && !daCategoria('mobo').some(b => b.soquete === c.soquete)) return `<p class="aviso2">Ainda não temos placa-mãe ${esc(c.soquete || 'para este processador')} no catálogo. Dá para ver o desempenho do ${esc(c.nome)}, mas não para fechar a lista de compra com ele.</p>`;
  return n ? `<p class="nota">${comBase() ? `Incluindo ${n} modelos da nossa base técnica sem oferta consultada, no fim da lista.` : `A busca pelo nome também acha os outros ${n} modelos da nossa base técnica, mesmo sem oferta.`}</p>` : '';
}
export function abreOpcoes(k){
  Object.assign(F, { k, busca: '', marca: '', max: '', so: false, base: false, ordem: 'preco', extra: '' }); const l = daCategoria(k), un = f => [...new Set(l.map(f))].filter(Boolean).sort((a, b) => a.localeCompare(b, 'pt', { numeric: true })), op = v => v.map(x => `<option>${esc(x)}</option>`).join('');
  abreCaixa(`${E.m[k] ? 'Trocar' : 'Escolher'} ${nomeSlot(k).toLowerCase()}`, `<div class="filtros"><label class="largo">Buscar pelo nome<input id="f-busca" type="search" autocomplete="off"></label><label>Marca<select id="f-marca"><option value="">Todas</option>${op(un(p => p.marca))}</select></label><label>${FILTROS[k][0]}<select id="f-extra"><option value="">Todos</option>${op(un(FILTROS[k][1]))}</select></label><label>Preço até (R$)<input id="f-max" type="text" inputmode="decimal" autocomplete="off"></label><label>Ordenar por<select id="f-ordem"><option value="preco">Menor preço</option><option value="maior">Maior preço</option><option value="nome">Nome</option></select></label><label class="largo chk-l"><input id="f-so" type="checkbox"> Somente compatíveis</label>${soNaBase(k).length ? '<label class="largo chk-l"><input id="f-base" type="checkbox"> Mostrar também modelos sem oferta</label>' : ''}</div><div id="op-b"></div><p class="nota" id="op-n" role="status"></p><ul class="opcoes" id="op-l"></ul>`);
  listaOpcoes();
}
export function filtro(alvo){ const id = alvo.id.slice(2); F[id] = id === 'so' || id === 'base' ? alvo.checked : alvo.value; listaOpcoes(); }
// ---------- ofertas ----------
function abreLojas(k){
  const p = peca(E.m[k]), { ofertas, buscas, faixa } = lojasDe(p), trava = avalia(E.m).geral === 'erro';
  const of = o => `<div class="lj"><p>${o.disp ? `<b class="v">${R$(o.preco)}</b> à vista no Pix${o.qtd > 1 ? `, ${o.qtd} unidades` : ''}` : '<b class="v">Sem estoque</b>'}</p><p class="nota">${o.cobre.length > 1 ? `Kit: ${esc(o.cobre.map(i => peca(i).nome).join(' + '))}. ` : ''}Produto ${o.condicao}, vendido por ${esc(o.vendedor)}. ${o.garantia ? `Garantia de ${esc(o.garantia)}.` : 'O anúncio não informa a garantia: vale a legal, de 90 dias.'} Consulta em ${quando(o.em)}${velha(o) ? ', preço desatualizado' : ''}.${o.promoAte ? ` Promoção até ${dia(o.promoAte)}, segundo a loja.` : ''}</p>${trava ? '' : `<a class="b ${LOJAS[o.loja].cls}" data-loja="${o.loja}" data-p="${o.cobre.join('+')}" data-t="oferta" href="${esc(linkOferta(o))}" target="_blank" rel="sponsored noopener">Ver oferta ${LOJAS[o.loja].artigo} ${LOJAS[o.loja].nome}</a>`}</div>`;
  abreCaixa(p.nome, `<div class="lojas">${trava ? `<div class="pare" role="alert">${ic('erro')}<div><b>NÃO COMPRE AINDA</b><p>Há peças que não combinam nesta montagem. Os links voltam quando você resolver.</p></div></div>` : ''}${faixa ? `<p>De ${R$(faixa[0])} a ${R$(faixa[1])} nas lojas consultadas.</p>` : ''}${ofertas.map(of).join('') || `<p>Sem preço confirmado desta peça.${p.soBase ? ' Ela está na nossa base técnica, mas não achamos oferta exata. O total da montagem fica incompleto.' : ''}</p>`}
    ${trava ? '' : `<div class="lj"><p><b>Pesquisar em outras lojas</b></p><p class="nota">Não consultamos o preço nestas lojas. Os botões abrem uma pesquisa pelo nome da peça e podem mostrar modelos parecidos.</p><div class="acoes">${buscas.map(b => `<a class="b ${b.cls}" data-loja="${b.loja}" data-p="${p.id}" data-t="${b.afiliado ? 'busca' : 'busca_comum'}" href="${esc(b.url)}" target="_blank" rel="${b.afiliado ? 'sponsored ' : ''}noopener">Pesquisar ${LOJAS[b.loja].artigo} ${b.nome}</a>`).join('')}</div></div>`}
    <p class="nota">Frete, cupom e parcelamento não entram. ${p.fonte ? `Ficha técnica: ${(u => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${p.fonte.tipo === 'oficial' ? 'fabricante' : 'loja'}</a>` : 'cadastro do Meu PC Roda?, sem ficha do fabricante')(p.fonte.url || (p.fonte.tipo === 'oficial' ? (FONTES[p.fonte.origem] || [])[1] : null))}, revisada em ${dia(p.fonte.rev)}.` : ''}</p></div>`);
}
const novoId = () => 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function mudou(k){ E.novo = k; E.aviso = ''; E.novaVersao = null; desenhaEditor(); clearTimeout(mudou.t); mudou.t = setTimeout(() => { E.novo = null; document.querySelectorAll('#editor .novo').forEach(x => x.classList.remove('novo')); }, 1800); }
export const acoes = {
  troca: ({ k }) => abreOpcoes(k), lojas: ({ k }) => abreLojas(k), 'limpa-f': () => abreOpcoes(F.k),
  poe({ k, id }){ E.m[k] = id; if (k === 'cpu' && !E.m.cooler && peca(id).cooler) E.m.cooler = 'cooler-da-caixa'; evento('component_selected', { slot: k, peca: id }); fechaCaixa(); mudou(k); foco(`#s-${k} [data-a=troca]`); fala(`${nomeSlot(k)}: ${peca(id).nome}. Total: ${precoTxt(total(E.m))}.`); },
  tira({ k }){ E.m[k] = null; mudou(null); foco(`#s-${k} [data-a=troca]`); fala(`${nomeSlot(k)} removido da lista.`); },
  corrige({ id }){ const x = E.saidas[+id]; if (!x) return; E.m = limpa(x.m); mudou(x.trocas[0][0]); fala('Troca feita. Confira o novo resumo.'); foco('#resumo h2'); },
  onde(){ $('comprar').scrollIntoView(); const h = $('comprar').querySelector('h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); }, todos(){ abreTodos(E.m); },
  resumo(){ $('resumo').scrollIntoView(); foco('#resumo h2'); }, erros(){ $('erros').scrollIntoView(); foco('#erros .saidas button'); },
  salva(){ const l = salvas(), i = l.findIndex(x => x.id === E.id), p = presetExato(); if (i < 0){ if (l.length >= 20) return fala('Você já tem 20 montagens. Apague uma para salvar outra.'); const id = novoId(); l.unshift({ id, nome: p ? p.c.nome : E.nome, m: E.m, orc: E.orc }); if (!grava(l)) return fala('O navegador não deixou salvar.'); E.id = id; } else { l[i].m = E.m; l[i].orc = E.orc; if (!grava(l)) return fala('O navegador não deixou salvar.'); } fala('Salvo neste aparelho.'); desenhaEditor(); foco('[data-a=salva]'); },
  link(){ evento('build_shared', { meio: 'link' }); return copia(linkAtual(), 'Link copiado.'); }, lista(){ evento('build_shared', { meio: 'lista' }); return copia(texto(), 'Lista copiada.'); },
  zap(){ evento('build_shared', { meio: 'whatsapp' }); open('https://wa.me/?text=' + encodeURIComponent(texto()), '_blank', 'noopener'); },
  'nova-versao'(){ const c = config(E.preset); abre(c.pecas, { preset: c.id, nome: `Minha versão do ${c.nome}`, orc: E.orc }); }
};
// troca de jogo ou de meta: redesenha só o painel (e a lista, se aberta) e devolve o foco
export function mudaPainel(x){ const onde = x.dataset.onde, q = x.dataset.j ? `[data-j=${x.dataset.j}]` : `[data-onde=${onde}][data-m=${x.dataset.m}]`; if (x.dataset.j) J.ids[x.dataset.j] = x.value; else J.meta = leMeta(J.meta, x); $('painel').innerHTML = desenhaPainel(E.m); if (onde === 'todos') redesenhaTodos(E.m); foco(q); }
export function orcamento(v, fim){ const n = orcValido(v); if (fim && String(v).trim() && !n) fala('Use um valor entre 500 e 100.000.'); E.orc = n; $('sobra').innerHTML = sobra(); if (Object.values(E.m).some(Boolean)) history.replaceState(history.state, '', linkAtual()); }
export const copiaSalva = (id, l = salvas()) => { const s = l.find(x => x.id === id); if (!s) return; if (l.length >= 20) return fala('Você já tem 20 montagens.'); l.unshift({ ...s, id: novoId(), nome: ('Cópia de ' + s.nome).slice(0, 40) }); grava(l); };
