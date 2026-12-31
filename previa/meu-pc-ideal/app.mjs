// Meu PC Ideal: liga as telas e as rotas. Regras ficam em catalogo, compat, alternativas, montagem, desempenho e orcamento.
import { CONFIGS } from './configs.mjs?v=3';
import { total, leLink, salvas, grava } from './montagem.mjs?v=3';
import { carrega } from './desempenho.mjs?v=3';
import { leBusca } from './orcamento.mjs?v=3';
import { evento } from './eventos.mjs?v=3';
import { $, R$, dia, BASE, fala, fechaCaixa } from './comum.mjs?v=3';
import * as I from './inicio.mjs?v=3';
import * as Ed from './editor.mjs?v=3';
import * as O from './orcamento-tela.mjs?v=3';
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, suave = { behavior: calmo ? 'auto' : 'smooth' };
function mostra(t){ for (const x of ['inicio', 'editor', 'orcamento']) $(x).hidden = x !== t; document.body.dataset.tela = t; fechaCaixa(); document.querySelectorAll('.topo nav [data-a]').forEach(b => b.toggleAttribute('aria-current', b.dataset.a === { orcamento: 'orc', inicio: 'rec' }[t])); }
const nova = url => history.pushState({}, '', url);
const editor = (m, o) => { nova(BASE + '?modo=pecas'); mostra('editor'); Ed.abre(m, o); };
function inicio(){ mostra('inicio'); I.desenhaInicio(); }
async function rota(){
  const b = leBusca(location.search), q = new URLSearchParams(location.search), l = b ? null : leLink(location.search, CONFIGS);
  if (b) { mostra('orcamento'); await motor; return O.abreOrcamento(b.completo ? b : null); }
  if (l && (Object.values(l.m).some(Boolean) || l.ruins.length)){
    const t = total(l.m), av = [], c = I.config(l.preset);
    if (l.ruins.length) av.push(`Este link tem dados que não reconhecemos (${l.ruins.join(', ')}). Confira antes de seguir.`);
    if (l.antes && !t.falta.length && Math.abs(t.valor - l.antes.valor) >= .01) av.push(`O link foi criado em ${dia(l.antes.dia)} e dizia ${R$(l.antes.valor)}. Pelos preços atuais, o total é ${R$(t.valor)}.`);
    mostra('editor'); return Ed.abre(l.m, { preset: l.preset, revisao: l.revisao, novaVersao: l.antiga, nome: c ? `Minha versão do ${c.cat}` : 'Minha montagem', orc: l.orc || (c ? c.teto : null), aviso: av.join(' '), origem: 'link' });
  }
  if (q.get('modo') === 'pecas') { mostra('editor'); return Ed.abre({}); }
  inicio();
}
const acoes = {
  ...Ed.acoes, ...O.acoes, fecha: fechaCaixa,
  rec(){ if ($('inicio').hidden) { nova(BASE); inicio(); } $('recomendados').scrollIntoView(suave); },
  zero: () => editor({}, {}), async orc(){ nova(BASE + '?modo=orcamento'); mostra('orcamento'); await motor; O.abreOrcamento(null); },
  ver({ id }, abreCpu){ const c = I.config(id); evento('preset_selected', { preset: id, versao: c.versao }); editor(c.pecas, { preset: id, revisao: c.versao, nome: `Minha versão do ${c.cat}`, orc: c.teto }); if (abreCpu === true) Ed.abreOpcoes('cpu'); },
  pers: d => acoes.ver(d, true),
  opcao({ id, n }){ const c = I.config(id); evento('preset_selected', { preset: id, versao: c.versao, opcao: +n }); editor({ ...c.pecas, ...c.opcoes[+n].pecas }, { preset: id, nome: `Minha versão do ${c.cat}`, orc: c.teto }); },
  usar({ id }){ const r = O.resultado(id); if (r) editor(r.m, { nome: 'PC pelo meu orçamento', orc: r.pedido.teto, meta: r.meta || r.pedido.meta, origem: 'orcamento' }); },
  cmp: ({ id }, _, b) => I.compara(id, b), 'cmp-limpa': I.limpaComparacao,
  volta(){ nova(BASE); inicio(); scrollTo(0, 0); $('t-inicio').focus({ preventScroll: true }); },
  abre({ id }){ const s = salvas().find(x => x.id === id); if (s) editor(s.m, { nome: s.nome, id, orc: s.orc, origem: 'salva' }); },
  dup({ id }){ Ed.copiaSalva(id); I.desenhaSalvas(); },
  apaga({ id }){ const s = salvas().find(x => x.id === id); if (s && confirm(`Apagar "${s.nome}"?`)) { grava(salvas().filter(x => x.id !== id)); I.esqueceComparacao(id); I.desenhaInicio(); } }
};
document.addEventListener('click', e => {
  const l = e.target.closest('[data-loja]'); if (l) evento('affiliate_click', { loja: l.dataset.loja });
  if (e.target.id === 'caixa') return fechaCaixa(); // clique fora
  const b = e.target.closest('[data-a]'); if (b && Object.hasOwn(acoes, b.dataset.a)) { if (b.tagName === 'A') e.preventDefault(); acoes[b.dataset.a](b.dataset, null, b); }
});
document.addEventListener('change', e => { const x = e.target; if (x.id === 'orc') Ed.orcamento(x.value, true); else if (/^f-/.test(x.id) && x.id !== 'f-busca' && x.id !== 'f-max') Ed.filtro(x); else if (x.closest('#form-orc')) O.muda(e); });
document.addEventListener('input', e => { const x = e.target; if (x.id === 'orc') Ed.orcamento(x.value, false); else if (x.id === 'f-busca' || x.id === 'f-max') Ed.filtro(x); else if (x.id === 'o-bj') O.filtraJogos(x.value); else if (x.id === 'o-orc') O.muda(e); });
document.addEventListener('toggle', e => { const d = e.target.dataset && e.target.dataset.d; if (d === 'visual') Ed.estado.visual = e.target.open; else if (d) Ed.estado.detalhes[d] = e.target.open; }, true);
$('form-orc').addEventListener('submit', e => { e.preventDefault(); O.roda(); });
addEventListener('popstate', rota);
const motor = carrega().then(ok => { if (!ok) console.info('Meu PC Ideal: estimativa dos jogos indisponível.'); return ok; });
rota().catch(() => { inicio(); fala('Não conseguimos abrir este link. Voltamos ao início.'); });
