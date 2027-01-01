// Meu PC Ideal: liga as telas e as rotas. Regras ficam em catalogo, compat, alternativas, montagem, desempenho e orcamento.
import { CONFIGS } from './configs.mjs?v=7';
import { peca } from '../giro-hardware/catalogo.mjs?v=7';
import { total, leLink, salvas, grava } from './montagem.mjs?v=7';
import { carrega } from './desempenho.mjs?v=7';
import { leMeta, lembraJogo } from './painel.mjs?v=7';
import { leBusca } from './orcamento.mjs?v=7';
import { evento } from './eventos.mjs?v=7';
import { $, R$, dia, BASE, fala, fechaCaixa } from './comum.mjs?v=7';
import * as I from './inicio.mjs?v=7';
import * as Ed from './editor.mjs?v=7';
import * as O from './orcamento-tela.mjs?v=7';
import * as C from './comparador-tela.mjs?v=7';
import * as L from './carrinho-tela.mjs?v=7';
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, suave = { behavior: calmo ? 'auto' : 'smooth' };
function mostra(t){ for (const x of ['inicio', 'editor', 'orcamento', 'comparador']) $(x).hidden = x !== t; document.body.dataset.tela = t; fechaCaixa(); document.querySelectorAll('.topo nav [data-a]').forEach(b => b.toggleAttribute('aria-current', b.dataset.a === { orcamento: 'orc', inicio: 'rec', comparador: 'vs', editor: 'zero' }[t])); }
const nova = url => history.pushState({}, '', url);
const editor = async (m, o) => { nova(BASE + '?modo=pecas'); mostra('editor'); await motor; Ed.abre(m, o); };
const comparador = async o => { nova(BASE + '?modo=comparar'); mostra('comparador'); await motor; C.abreComparador(o); };
function inicio(){ mostra('inicio'); I.desenhaInicio(); }
async function rota(){
  const k = C.leComparacao(location.search); if (k) { mostra('comparador'); await motor; return C.abreComparador({ ...k, origem: 'link' }); }
  const b = leBusca(location.search), q = new URLSearchParams(location.search), l = b ? null : leLink(location.search, CONFIGS);
  if (b) { mostra('orcamento'); await motor; return O.abreOrcamento(b.completo ? b : null); }
  if (l && (Object.values(l.m).some(Boolean) || l.ruins.length)){
    const t = total(l.m), av = [], c = I.config(l.preset);
    if (l.ruins.length) av.push(`Este link tem dados que não reconhecemos (${l.ruins.join(', ')}). Confira antes de seguir.`);
    if (l.antes && !t.falta.length && Math.abs(t.valor - l.antes.valor) >= .01) av.push(`O link foi criado em ${dia(l.antes.dia)} e dizia ${R$(l.antes.valor)}. Pelos preços atuais, o total é ${R$(t.valor)}.`);
    mostra('editor'); await motor; return Ed.abre(l.m, { preset: l.preset, revisao: l.revisao, novaVersao: l.antiga, nome: c ? `Minha versão do ${c.nome}` : 'Minha montagem', orc: l.orc || (c ? c.teto : null), aviso: av.join(' '), origem: 'link' });
  }
  if (q.get('modo') === 'pecas') { mostra('editor'); await motor; return Ed.abre({}); }
  inicio();
}
const acoes = {
  ...Ed.acoes, ...O.acoes, ...C.acoes, ...L.acoes, fecha: fechaCaixa,
  rec(){ if ($('inicio').hidden) { nova(BASE); inicio(); } $('recomendados').scrollIntoView(suave); },
  zero: () => editor({}, {}), async orc(){ nova(BASE + '?modo=orcamento'); mostra('orcamento'); await motor; O.abreOrcamento(null); },
  ver({ id }){ const c = I.config(id); evento('preset_selected', { preset: id, versao: c.versao }); return editor(c.pecas, { preset: id, revisao: c.versao, nome: `Minha versão do ${c.nome}`, orc: c.teto }); },
  async 'pc-jogos'(d){ await acoes.ver(d); Ed.acoes.todos(); },
  vs: () => comparador({}), 'cmp-esta': () => comparador({ a: Ed.estado.m, na: Ed.estado.preset ? undefined : Ed.estado.nome, origem: 'montagem' }),
  'cmp-abre'({ id }){ const x = C.lado(id); return editor(x.m, { nome: x.nome.slice(0, 40), meta: C.metaAtual(), origem: 'comparacao' }); },
  opcao({ id, n }){ const c = I.config(id); evento('preset_selected', { preset: id, versao: c.versao, opcao: +n }); editor({ ...c.pecas, ...c.opcoes[+n].pecas }, { preset: id, nome: `Minha versão do ${c.nome}`, orc: c.teto }); },
  usar({ id }){ const r = O.resultado(id); if (r) return editor(r.m, { nome: 'PC pelo meu orçamento', orc: r.pedido.teto, meta: r.meta || r.pedido.meta, origem: 'orcamento' }); },
  async 'usar-jogos'(d){ await acoes.usar(d); Ed.acoes.todos(); },
  cmp({ id }, _, b){ const p = I.compara(id, b); if (p) return comparador({ a: p[0].m, na: p[0].nome, b: p[1].m, nb: p[1].nome, meta: p[0].meta && p[1].meta ? [p[0], p[1]].sort((x, y) => total(y.m).valor - total(x.m).valor)[1].meta : p[0].meta || p[1].meta, origem: 'cartoes' }); }, 'cmp-limpa': I.limpaComparacao,
  volta(){ nova(BASE); inicio(); scrollTo(0, 0); $('t-inicio').focus({ preventScroll: true }); },
  abre({ id }){ const s = salvas().find(x => x.id === id); if (s) editor(s.m, { nome: s.nome, id, orc: s.orc, origem: 'salva' }); },
  dup({ id }){ Ed.copiaSalva(id); I.desenhaSalvas(); },
  apaga({ id }){ const s = salvas().find(x => x.id === id); if (s && confirm(`Apagar "${s.nome}"?`)) { grava(salvas().filter(x => x.id !== id)); I.esqueceComparacao(id); I.desenhaInicio(); } }
};
document.addEventListener('click', e => {
  const l = e.target.closest('[data-loja]'); if (l) { const d = l.dataset, ids = d.p.split('+'); evento(d.t === 'busca_comum' ? 'store_search_click' : 'affiliate_click', { loja: d.loja, peca: d.p, cat: ids.length > 1 ? 'kit' : peca(ids[0]).cat, tipo: d.t, lugar: 'lista' in d ? 'lista' : 'peca', preset: Ed.estado.preset }); if ('lista' in l.dataset) L.abriu(l); }
  if (e.target.id === 'caixa') return fechaCaixa(); // clique fora
  const b = e.target.closest('[data-a]'); if (b && Object.hasOwn(acoes, b.dataset.a)) { if (b.tagName === 'A') e.preventDefault(); acoes[b.dataset.a](b.dataset, null, b); }
});
document.addEventListener('change', e => { const x = e.target, d = x.dataset; if (x.id === 'orc') Ed.orcamento(x.value, true); else if (d.onde === 'comparar') C.metaComparador(leMeta(C.metaAtual(), x), d.m); else if (d.onde || d.j) Ed.mudaPainel(x); else if (x.id === 'aceite') L.aceite(x.checked); else if (d.c) L.marcou(x); else if (x.closest('#comparador')) C.mudouComparador(x); else if (/^f-/.test(x.id) && x.id !== 'f-busca' && x.id !== 'f-max') Ed.filtro(x); else if (x.closest('#form-orc')) O.muda(e); });
document.addEventListener('input', e => { const x = e.target; if (x.id === 'orc') Ed.orcamento(x.value, false); else if (x.id === 'f-busca' || x.id === 'f-max') Ed.filtro(x); else if (x.id === 'o-bj') O.filtraJogos(x.value); else if (x.id === 'o-orc') O.muda(e); });
document.addEventListener('toggle', e => { const d = e.target.dataset && e.target.dataset.d; if (e.target.dataset && e.target.dataset.g) lembraJogo(e.target.dataset.g, e.target.open); else if (d === 'visual') Ed.estado.visual = e.target.open; else if (d) Ed.estado.detalhes[d] = e.target.open; }, true);
$('form-orc').addEventListener('submit', e => { e.preventDefault(); O.roda(); });
addEventListener('popstate', rota);
const motor = carrega().then(ok => { if (!ok) console.info('Meu PC Ideal: estimativa dos jogos indisponível.'); return ok; });
rota().catch(() => { inicio(); fala('Não conseguimos abrir este link. Voltamos ao início.'); });
