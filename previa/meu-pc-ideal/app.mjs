// Telas do Meu PC Ideal. Regras ficam em catalogo, compat, alternativas e montagem.
import { SLOTS, peca, daCategoria } from './catalogo.mjs?v=2';
import { avalia, consumo, obrigatorios, NIVEL } from './compat.mjs?v=2';
import { corrige } from './alternativas.mjs?v=2';
import { CONFIGS } from './configs.mjs?v=2';
import { OFERTAS, MINIMOS } from './ofertas.mjs?v=2';
import { limpa, total, ofertasDe, linkDe, leLink, salvas, grava, linkRoda, precoAtual } from './montagem.mjs?v=2';

const $ = id => document.getElementById(id), BASE = location.origin + '/previa/meu-pc-ideal/';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const R$ = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const dia = d => d.slice(0, 10).split('-').reverse().join('/');
const QUANDO = `${dia(OFERTAS.em)} às ${OFERTAS.em.slice(11, 16).replace(':', 'h')}`, ATUAL = precoAtual();
const IC = {
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/>', gpu: '<rect x="2" y="7" width="20" height="10" rx="2"/><circle cx="8" cy="12" r="2.6"/><circle cx="16" cy="12" r="2.6"/><path d="M5 17v3"/>',
  mobo: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h5v5H7zM15 7v7M18 7v7M7 16h10"/>', ram: '<path d="M2 8h20v8H2zM6 8v5m4-5v5m4-5v5m4-5v5M4 16v2m16-2v2"/>', ssd: '<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 11h4v2H7zM14 11h4"/>',
  psu: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="10" cy="12" r="4"/><path d="M17 9v6"/>', case: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M9 6h6M9 9h6"/><circle cx="12" cy="16" r="2"/>', cooler: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 4-5 4-5M14 12c4 0 5 4 5 4M12 14c0 4-4 5-4 5M10 12c-4 0-5-4-5-4"/>',
  estrela: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.600 19.700l1.100-6.100L3.200 9.400l6.100-.8z"/>', dinheiro: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>'
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
// gabinete ilustrativo próprio: mostra só o que a configuração tem
const desenho = c => { const g = !!c.pecas.gpu, w = c.pecas.cooler === 'cooler-mach1-logic-240', f = (peca(c.pecas.case) || {}).fans || 0;
  return `<svg viewBox="0 0 104 124" role="img" aria-label="Ilustração do PC ${esc(c.cat)}"><path d="M14 14L30 4h64v104l-16 12H14z" fill="#1b1d2b"/><path d="M78 14L94 4v104l-16 12z" fill="#2b2e45"/><rect x="14" y="14" width="64" height="106" rx="3" fill="#23263a" stroke="#3b3f5c"/><rect x="20" y="20" width="52" height="74" rx="2" fill="#12141f"/><rect x="26" y="24" width="32" height="42" rx="2" fill="#2f3350"/>
  ${w ? `<rect x="24" y="21" width="44" height="6" rx="1" fill="${c.cor}"/><circle cx="42" cy="42" r="7" fill="${c.cor}"/><path d="M38 36V27m8 9v-9" stroke="#777b99" stroke-width="2.500"/>` : `<circle cx="42" cy="42" r="9" fill="#4a4f72"/><circle cx="42" cy="42" r="3" fill="${c.cor}"/>`}
  <path d="M54 30v22M58 30v22" stroke="${c.cor}" stroke-width="2.500"/>${g ? `<rect x="24" y="68" width="44" height="13" rx="2" fill="#4a4f72"/><circle cx="35" cy="74.500" r="4.500" fill="#12141f" stroke="${c.cor}"/><circle cx="55" cy="74.500" r="4.500" fill="#12141f" stroke="${c.cor}"/>` : ''}
  <rect x="20" y="98" width="52" height="17" rx="2" fill="#343852"/>${Array.from({ length: Math.min(f, 3) }, (_, i) => `<circle cx="86" cy="${30 + i * 26}" r="6" fill="none" stroke="${c.cor}" stroke-width="2"/>`).join('')}</svg>`; };

let M = limpa({}), PRESET = null, ORC = null, NOME = 'Minha montagem', ID = null, ABERTO = null, LOJAS = null, AVISO = '', CMP = new Set(), SAIDAS = [];
const fala = t => { const r = $('recado'); r.textContent = t; r.hidden = false; clearTimeout(fala.t); fala.t = setTimeout(() => r.hidden = true, 3500); };
const nomeSlot = k => SLOTS.find(s => s.k === k).nome;
const item = i => `<li><span class="tag n-${i.nivel}">${NIVEL[i.nivel]}</span><b>${i.grupo}${i.tema !== i.grupo ? ': ' + i.tema.toLowerCase().replace('bios', 'BIOS').replace('sata', 'SATA') : ''}</b>${esc(i.texto)}${i.url ? ` <a href="${esc(i.url)}" target="_blank" rel="noopener">Fonte</a>` : ''}${i.nivel === 'erro' ? saidas(i) : ''}</li>`;
// cada botão aplica uma troca já conferida pelo motor
function saidas(i){
  const l = corrige(M, i); if (!l.length) return '<p class="nota">Não achamos uma troca que resolva com as peças do catálogo.</p>';
  return `<div class="saidas"><small>Como resolver:</small>${l.map(x => { SAIDAS.push(x.m); return `<button class="b mini" data-a="corrige" data-id="${SAIDAS.length - 1}"><span>${x.trocas.map(([k, id]) => `${peca(id).nome.startsWith(nomeSlot(k)) ? '' : nomeSlot(k) + ': '}${esc(peca(id).nome)}`).join('<br>')}<small>${Math.abs(x.dif) < .01 ? 'mesmo total' : `${x.dif > 0 ? '+' : '-'} ${R$(Math.abs(x.dif))} no total`}${x.resta ? ', ainda sobra outro problema' : ''}</small></span></button>`; }).join('')}</div>`;
}
function compatibilidade(a){
  if (!a.itens.length) return '';
  const q = f => a.itens.filter(f), ruins = q(i => i.nivel === 'erro'), ver = q(i => i.nivel === 'info' || i.nivel === 'atencao'), ok = q(i => i.nivel === 'ok'), nota = q(i => i.nivel === 'nota');
  const bloco = (t, l, aberto) => l.length ? `<details ${aberto ? 'open' : ''}><summary>${t} (${l.length})</summary><ul class="chk">${l.map(item).join('')}</ul></details>` : '';
  return (ruins.length ? `<ul class="chk ruins">${ruins.map(item).join('')}</ul>` : '') + bloco('Confira antes de comprar', ver, innerWidth > 900) + bloco('Já conferido', ok) + bloco('Bom saber', nota);
}
const precoTxt = t => t.falta.length ? `${R$(t.valor)} + ${t.falta.length} sem preço` : R$(t.valor);

// ---------- início ----------
function telaInicio(){
  $('modos').innerHTML = `<button class="modo" data-a="rec"><i>${ic('estrela')}</i><span><b>PCs recomendados</b><small>Quatro prontos, por faixa de preço</small></span></button>
    <button class="modo" disabled><i>${ic('dinheiro')}</i><span><b>Monte pelo orçamento</b><small>Em construção</small></span></button>
    <button class="modo" data-a="zero"><i>${ic('mobo')}</i><span><b>Monte peça por peça</b><small>Você escolhe tudo</small></span></button>`;
  $('data-precos').textContent = `Preços à vista na KaBuM!, consultados em ${QUANDO}.${ATUAL ? '' : ' Já podem ter mudado: use como referência.'}`;
  $('presets').innerHTML = CONFIGS.map(cartao).join('');
  const s = salvas();
  $('salvos').innerHTML = s.length ? `<h2>Suas montagens</h2>${s.map(x => `<div class="card salvo"><span><b>${esc(x.nome)}</b><br><small class="nota">${precoTxt(total(x.m))}</small></span><span class="acoes"><button class="b mini" data-a="abre" data-id="${esc(x.id)}">Abrir</button><button class="b mini" data-a="dup" data-id="${esc(x.id)}">Duplicar</button><button class="b mini" data-a="apaga" data-id="${esc(x.id)}">Apagar</button></span></div>`).join('')}` : '';
  comparacao();
}
function cartao(c){
  const t = total(c.pecas), a = avalia(c.pecas), min = MINIMOS[c.id], passou = !t.falta.length && t.valor > c.teto;
  return `<article class="card pre" style="--c:${c.cor}" id="pc-${c.id}">
    <div class="pre-t">${desenho(c)}<div><h3>${esc(c.cat)}</h3><p class="pre-teto">Meta: até ${R$(c.teto).replace(',00', '')}</p><p class="preco">${precoTxt(t)}<small>${ATUAL ? 'Total em' : 'Referência de'} ${dia(OFERTAS.em)}, sem frete</small></p></div></div>
    ${passou ? `<p class="fora"><b>${R$(c.teto).replace(',00', '')} não fecha hoje.</b> ${min ? `Com placa de vídeo e 16 GB em dois pentes, o menor total que achamos é ${R$(min.valor)}. ` : ''}Esta versão custa ${R$(t.valor - c.teto)} acima da meta${min && min.valor < t.valor ? ' e usa um processador que o Meu PC Roda? já sabe testar' : ''}.</p>` : ''}
    <p>${esc(c.pra)}</p>
    <ul class="pecas">${SLOTS.map(s => { const p = peca(c.pecas[s.k]); return `<li><span>${s.nome}</span><b>${p ? esc(p.nome) : s.k === 'gpu' ? `Vídeo integrado (${esc(peca(c.pecas.cpu).igpu)})` : 'A escolher'}</b></li>`; }).join('')}</ul>
    <dl><div><dt>Resolução indicada: ${esc(c.resolucao.txt)}</dt><dd><small>${esc(c.resolucao.base)} Meta de 60 FPS, estimativa do Meu PC Roda?, não é medição.</small></dd></div><div><dt>Próximo upgrade</dt><dd>${esc(c.evolui)}</dd></div></dl>
    <ul class="pts">${c.pontos.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    <p><span class="tag n-${a.geral}">${NIVEL[a.geral]}</span> <span class="nota">Versão ${c.versao}, revisada em ${dia(c.revisao)}</span></p>
    <div class="acoes"><button class="b p" data-a="ver" data-id="${c.id}">Ver configuração completa</button><button class="b" data-a="pers" data-id="${c.id}">Personalizar</button>
      <a class="b" href="${esc(linkRoda(c.pecas))}" target="_blank" rel="noopener">Testar nos jogos</a><button class="b" data-a="cmp" data-id="${c.id}" aria-pressed="${CMP.has(c.id)}">Comparar</button></div></article>`;
}
function comparacao(){
  const l = CONFIGS.filter(c => CMP.has(c.id));
  if (!l.length) return $('comparar').innerHTML = '';
  if (l.length < 2) return $('comparar').innerHTML = '<p class="aviso2" style="margin-top:18px">Marque mais um PC em "Comparar" para ver os dois lado a lado.</p>';
  const lin = (n, f) => `<tr><th scope="row">${n}</th>${l.map(c => `<td>${f(c)}</td>`).join('')}</tr>`;
  $('comparar').innerHTML = `<div class="cmp"><h2>Comparação</h2><table><thead><tr><td></td>${l.map(c => `<th scope="col">${esc(c.cat)}</th>`).join('')}</tr></thead><tbody>${lin('Total', c => `<b>${precoTxt(total(c.pecas))}</b>`)}${lin('Resolução indicada', c => esc(c.resolucao.txt))}${SLOTS.map(s => lin(s.nome, c => esc((peca(c.pecas[s.k]) || { nome: s.k === 'gpu' ? 'Vídeo integrado' : '-' }).nome))).join('')}${lin('Compatibilidade', c => NIVEL[avalia(c.pecas).geral])}${lin('Consumo no pior caso', c => consumo(c.pecas) + ' W')}</tbody></table></div>`;
}

// ---------- editor ----------
function abre(m, { preset = null, nome = 'Minha montagem', id = null, orc = null, aviso = '' } = {}){
  M = limpa(m); PRESET = preset; NOME = nome; ID = id; ORC = orc; AVISO = aviso; ABERTO = LOJAS = null;
  $('inicio').hidden = true; $('editor').hidden = false; document.body.classList.add('editando'); desenhaEditor(); $('app').scrollIntoView();
}
function volta(){ $('editor').hidden = true; $('inicio').hidden = false; document.body.classList.remove('editando'); history.replaceState(null, '', BASE); telaInicio(); $('app').scrollIntoView(); }
const ehPreset = () => { const c = CONFIGS.find(c => c.id === PRESET); return c && SLOTS.every(s => (limpa(c.pecas)[s.k]) === M[s.k]) ? PRESET : null; };
const linkAtual = t => linkDe(M, BASE, t, ehPreset());
function linhaLojas(p){
  const q = encodeURIComponent((p.cat === 'mobo' ? 'Placa-mãe ' : '') + p.nome.replace(/\((?:só em kit|\d x \d+ GB)\)/g, '').trim()), solo = ofertasDe(p.id), kits = OFERTAS.itens.filter(o => o.cobre.length > 1 && o.cobre.includes(p.id));
  const url = o => 'https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=' + encodeURIComponent('https://www.kabum.com.br/produto/' + o.cod);
  const of = o => `<div class="lj"><p>${o.disp ? `<b>${R$(o.preco)}</b>${o.qtd > 1 ? ` (${o.qtd} unidades)` : ''}` : '<b>Sem estoque</b>'} no Pix, ${o.condicao}, vendido por ${esc(o.vendedor)}. ${o.garantia ? `Garantia de ${esc(o.garantia)}.` : 'O anúncio não informa a garantia: vale a legal, de 90 dias.'}${o.cobre.length > 1 ? `<br>Kit: ${esc(o.cobre.map(i => peca(i).nome).join(' + '))}` : ''}<br>Consulta: ${QUANDO}${ATUAL ? '' : ' (já pode ter mudado)'}</p><a class="kb" href="${esc(url(o))}" target="_blank" rel="sponsored noopener">Ver na KaBuM!</a></div>`;
  return `<div class="lojas">${[...solo, ...kits].map(of).join('')}<div class="lj"><p>Ainda não consultamos o preço nestas lojas. Os botões abrem uma busca.</p><a class="amz" href="https://www.amazon.com.br/s?k=${q}&amp;tag=giropcgamer-20" target="_blank" rel="sponsored noopener">Buscar na Amazon</a><a class="ml" href="https://lista.mercadolivre.com.br/${q.replace(/%20/g, '-')}" target="_blank" rel="noopener">Buscar no Mercado Livre</a></div>
    ${p.fonte ? `<p class="nota">Ficha técnica: <a href="${esc(p.fonte.url)}" target="_blank" rel="noopener">${p.fonte.tipo === 'oficial' ? 'fabricante' : 'loja'}</a>, revisada em ${dia(p.fonte.rev)}.</p>` : ''}</div>`;
}
function opcoes(k){
  const erros = m => avalia(m).itens.filter(i => i.nivel === 'erro'), antes = new Set(erros(M).map(i => i.texto));
  const l = daCategoria(k).map(p => { const m = { ...M, [k]: p.id }, novos = erros(m).filter(i => !antes.has(i.texto) || M[k] === p.id), t = total(m), o = ofertasDe(p.id).find(o => o.disp), kit = t.linhas.find(x => x.ids.length > 1 && x.ids.includes(p.id));
    return { p, erro: novos[0], preco: o ? o.preco : null, kit }; }).sort((a, b) => !!a.erro - !!b.erro || (a.preco ?? 1e9) - (b.preco ?? 1e9));
  return `<div class="opcoes">${l.map(({ p, erro, preco, kit }) => `<button class="op" data-a="poe" data-k="${k}" data-id="${p.id}" aria-current="${M[k] === p.id}"><b>${esc(p.nome)}</b><em>${p.daCaixa ? 'Sem custo' : preco ? R$(preco) : kit ? 'No kit' : 'Só em kit'}</em><small class="${erro ? 'x' : ''}">${erro ? 'Não combina: ' + esc(erro.texto) : esc(p.resumo)}</small></button>`).join('')}</div>`;
}
function desenhaEditor(){
  const t = total(M), a = avalia(M), n = SLOTS.filter(s => M[s.k]).length, obr = obrigatorios(M), w = consumo(M), roda = linkRoda(M), pre = ehPreset(), c = CONFIGS.find(c => c.id === PRESET);
  SAIDAS = [];
  const falta = a.faltam.length > 0 && a.geral !== 'erro', rot = !n ? 'Escolha as peças' : falta ? 'Montagem incompleta' : NIVEL[a.geral], ruim = new Set(a.itens.filter(i => i.nivel === 'erro').flatMap(i => i.pecas));
  const vazio = !n, status = vazio || falta ? 'info' : a.geral, sobra = ORC ? Math.round((ORC - t.valor) * 100) / 100 : null, nomeS = k => nomeSlot(k).toLowerCase();
  history.replaceState(null, '', linkAtual(t));
  $('editor').innerHTML = `<div class="ed-h"><h1>${esc(pre ? 'PC ' + c.cat : NOME)}</h1><button class="b" data-a="volta">Voltar ao início</button></div>
  ${AVISO ? `<p class="aviso2">${esc(AVISO)}</p>` : ''}
  <div class="ed"><div class="slots">${SLOTS.map(s => {
    const p = peca(M[s.k]), l = p && t.linhas.find(x => x.ids.includes(p.id)), kit = l && l.ids.length > 1, dono = kit && SLOTS.find(z => l.ids.includes(M[z.k])).k;
    const val = !p ? '' : p.daCaixa ? '<small>Sem custo</small>' : kit ? (dono === s.k ? `${R$(l.oferta.preco)}<small>kit com ${l.ids.length} peças</small>` : '<small>incluso no kit</small>') : l ? R$(l.oferta.preco) : '<small>sem preço</small>';
    const semGpu = s.k === 'gpu' && !p && M.cpu;
    return `<div class="card slot${p && ruim.has(s.k) ? ' ruim' : ''}" id="s-${s.k}"><div class="s-l"><i>${ic(s.k)}</i><div><small>${s.nome}</small><b>${p ? esc(p.nome) : semGpu && peca(M.cpu).igpu ? `Vídeo integrado (${esc(peca(M.cpu).igpu)})` : 'Nada escolhido'}</b></div><div class="s-p">${val}</div></div>
      <div class="s-b"><button class="b mini" data-a="troca" data-k="${s.k}" aria-expanded="${ABERTO === s.k}">${p ? 'Trocar' : 'Escolher'}</button>${p && !p.daCaixa ? `<button class="b mini" data-a="lojas" data-k="${s.k}" aria-expanded="${LOJAS === s.k}">Lojas e ficha</button>` : ''}${p ? `<button class="b mini" data-a="tira" data-k="${s.k}">Remover</button>` : ''}</div>
      ${p && ruim.has(s.k) ? '<p class="nao">Não combina com outra peça. Veja o resumo.</p>' : ''}${LOJAS === s.k && p ? linhaLojas(p) : ''}${ABERTO === s.k ? opcoes(s.k) : ''}</div>`; }).join('')}</div>
  <aside class="card resumo" id="resumo"><h2 tabindex="-1">Resumo</h2>
    <p class="preco">${vazio ? R$(0) : precoTxt(t)}<small>${ATUAL ? 'À vista no Pix' : 'Referência, já pode ter mudado'}. Consulta: ${QUANDO}</small></p>
    <label class="orc">Orçamento R$ <input id="orc" type="number" inputmode="numeric" min="500" max="100000" step="100" value="${ORC || ''}" placeholder="opcional"></label>
    <div class="kv">${sobra !== null ? `<div><span>${sobra >= 0 ? 'Sobra' : 'Passou'}</span><b>${R$(Math.abs(sobra))}${t.falta.length ? ' (incompleto)' : ''}</b></div>` : ''}<div><span>Peças</span><b>${n} escolhidas${a.faltam.length ? `, faltam ${a.faltam.length}` : ''}</b></div><div><span>Consumo no pior caso</span><b>${w ? 'cerca de ' + w + ' W' : 'falta o processador'}</b></div></div>
    <p><span class="tag n-${status}">${rot}</span></p>
    ${a.faltam.length ? `<p class="nota">Falta escolher: ${a.faltam.map(nomeS).join(', ')}.</p>` : ''}${t.falta.length ? `<p class="nota">Sem preço válido: ${t.falta.map(i => esc(peca(i).nome)).join(', ')}. O total está incompleto.</p>` : ''}
    <p class="nota"><b>${a.pronta && !t.falta.length ? 'Lista completa.' : 'Ainda não compre esta lista.'}</b> ${a.pronta && !t.falta.length ? (a.geral === 'ok' ? '' : 'Confira os avisos antes de comprar.') : a.geral === 'erro' ? 'Há peças que não combinam.' : 'Ela não está completa.'}</p>
    ${compatibilidade(a)}
    ${roda ? `<a class="b p" href="${esc(roda)}" target="_blank" rel="noopener">Testar este PC nos jogos</a>` : `<p class="nota">${!M.cpu || !M.ram ? 'Escolha processador e memória para testar nos jogos.' : 'O Meu PC Roda? ainda não tem este processador ou esta placa, então não dá para testar esta combinação.'}</p>`}
    <div class="acoes"><button class="b" data-a="salva">${ID ? 'Salvar mudanças' : 'Salvar'}</button><button class="b" data-a="link">Copiar link</button><button class="b" data-a="lista">Copiar lista</button><button class="b" data-a="zap">WhatsApp</button></div>
    <p class="nota">Não inclui frete, cupom nem parcelamento. Preço de uma loja só.</p></aside></div>
  <div class="barra"><span><b>${vazio ? R$(0) : precoTxt(t)}</b><small>${n} de ${obr.length + (M.gpu && !obr.includes('gpu') ? 1 : 0)} peças · ${rot.toLowerCase()}</small></span><button class="b p" data-a="resumo">Ver resumo</button></div>`;
}
const texto = t => [`Meu PC Ideal (${dia(OFERTAS.em)})`, ...(avalia(M).geral === 'erro' ? ['NÃO COMPRE AINDA: há peças que não combinam.', ...avalia(M).itens.filter(i => i.nivel === 'erro').map(i => '- ' + i.texto)] : avalia(M).faltam.length ? ['Lista incompleta.'] : []), ...SLOTS.filter(s => M[s.k]).map(s => `${s.nome}: ${peca(M[s.k]).nome}`), `Total: ${precoTxt(t)} no Pix, sem frete`, linkAtual(t)].join('\n');
async function copia(txt, ok){ try { await navigator.clipboard.writeText(txt); fala(ok); } catch { prompt('Copie o texto abaixo:', txt); } }
const novoId = () => 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

$('app').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const { a, id, k } = b.dataset, c = CONFIGS.find(c => c.id === id), foco = q => { const x = document.querySelector(q); if (x) x.focus(); };
  if (a === 'rec') $('recomendados').scrollIntoView({ behavior: 'smooth' });
  if (a === 'zero') abre({});
  if (a === 'ver' || a === 'pers') { abre(c.pecas, { preset: id, nome: `Minha versão do ${c.cat}`, orc: c.teto }); if (a === 'pers') { ABERTO = 'cpu'; desenhaEditor(); } }
  if (a === 'cmp') { CMP.has(id) ? CMP.delete(id) : CMP.add(id); b.setAttribute('aria-pressed', CMP.has(id)); comparacao(); if (CMP.size > 1 && CMP.has(id)) $('comparar').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  if (a === 'volta') volta();
  if (a === 'troca') { ABERTO = ABERTO === k ? null : k; LOJAS = null; desenhaEditor(); foco(`#s-${k} [data-a=troca]`); }
  if (a === 'lojas') { LOJAS = LOJAS === k ? null : k; ABERTO = null; desenhaEditor(); foco(`#s-${k} [data-a=lojas]`); }
  if (a === 'poe') { M[k] = id; if (k === 'cpu' && !M.cooler && peca(id).cooler) M.cooler = 'cooler-da-caixa'; ABERTO = null; AVISO = ''; desenhaEditor(); foco(`#s-${k} [data-a=troca]`); }
  if (a === 'tira') { M[k] = null; AVISO = ''; desenhaEditor(); foco(`#s-${k} [data-a=troca]`); }
  if (a === 'corrige') { M = limpa(SAIDAS[+id]); ABERTO = LOJAS = null; AVISO = ''; desenhaEditor(); fala('Troca feita. Confira o novo resumo.'); foco('#resumo h2'); }
  if (a === 'resumo') $('resumo').scrollIntoView({ behavior: 'smooth' });
  if (a === 'salva') { const l = salvas(), i = l.findIndex(x => x.id === ID); if (i < 0) { if (l.length >= 20) return fala('Você já tem 20 montagens. Apague uma para salvar outra.'); ID = novoId(); l.unshift({ id: ID, nome: ehPreset() ? 'PC ' + CONFIGS.find(c => c.id === PRESET).cat : NOME, m: M }); } else l[i].m = M; fala(grava(l) ? 'Salvo neste aparelho.' : 'O navegador não deixou salvar.'); desenhaEditor(); }
  if (a === 'link') copia(linkAtual(total(M)), 'Link copiado.');
  if (a === 'lista') copia(texto(total(M)), 'Lista copiada.');
  if (a === 'zap') open('https://wa.me/?text=' + encodeURIComponent(texto(total(M))), '_blank', 'noopener');
  if (a === 'abre') { const s = salvas().find(x => x.id === id); if (s) abre(s.m, { nome: s.nome, id }); }
  if (a === 'dup') { const l = salvas(), s = l.find(x => x.id === id); if (l.length >= 20) return fala('Você já tem 20 montagens.'); if (s) { l.unshift({ ...s, id: novoId(), nome: ('Cópia de ' + s.nome).slice(0, 40) }); grava(l); telaInicio(); } }
  if (a === 'apaga') { const s = salvas().find(x => x.id === id); if (s && confirm(`Apagar "${s.nome}"?`)) { grava(salvas().filter(x => x.id !== id)); telaInicio(); } }
});
$('app').addEventListener('change', e => { if (e.target.id === 'orc') { const v = +e.target.value; ORC = v >= 500 && v <= 100000 ? v : null; desenhaEditor(); } });

const veio = leLink(location.search, CONFIGS);
document.querySelectorAll('.topo-site a.on').forEach(x => x.classList.remove('on'));
telaInicio();
if (veio && (Object.values(veio.m).some(Boolean) || veio.ruins.length)) {
  const t = total(veio.m), av = [], c = CONFIGS.find(c => c.id === veio.preset);
  if (veio.ruins.length) av.push(`Este link tem dados que não reconhecemos (${veio.ruins.join(', ')}). Escolha essas peças de novo.`);
  if (veio.antes && !t.falta.length && Math.abs(t.valor - veio.antes.valor) >= .01) av.push(`Quando o link foi criado (${dia(veio.antes.dia)}), o total era ${R$(veio.antes.valor)}. Agora é ${R$(t.valor)}.`);
  abre(veio.m, { preset: veio.preset, orc: c ? c.teto : null, aviso: av.join(' ') });
}
