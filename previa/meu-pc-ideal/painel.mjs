// Desempenho nos jogos dentro da montagem: três jogos sempre à vista (leve, médio e pesado) e a lista completa.
// A classificação leve, médio e pesado é a oficial do catálogo de jogos do Meu PC Roda?.
import { peca } from '../giro-hardware/catalogo.mjs?v=7';
import { estima, jogos, jogo, temMotor, versaoMotor, bloqueio, homologacao, CONF } from './desempenho.mjs?v=7';
import { RES, QUAL, FPS, metaTxt } from './orcamento.mjs?v=7';
import { podeTestar } from './montagem.mjs?v=7';
import { evento } from './eventos.mjs?v=7';
import { $, esc, ic, abreCaixa } from './comum.mjs?v=7';
export const PESOS = [['leve', 'leve', 'Jogos leves'], ['moderado', 'médio', 'Jogos médios'], ['pesado', 'pesado', 'Jogos pesados']];
export const COR = { verde: ['Atende', 'ok'], amarelo: ['Quase lá', 'atencao'], vermelho: ['Não atende', 'erro'], cinza: ['Inconclusivo', 'info'] };
const PECA = { cpu: 'Processador', gpu: 'Placa de vídeo', ram: 'Memória', vram: 'Memória de vídeo', storage: 'Armazenamento', channel: 'Memória' };
export const J = { ids: { leve: 'valorant', moderado: 'fortnite', pesado: 'cyberpunk' }, meta: { res: 1080, q: 'medio', fps: 60 } };
export const marca = (c, pente) => `<span class="ind c-${c}">${ic(COR[c][1])}${pente ? 'Com ressalva' : COR[c][0]}</span>`;
const sigla = n => { const l = n.replace(/[^\p{L}\p{N} ]/gu, '').split(' ').filter(x => x && !/^(de|of|the|and|e)$/i.test(x)); return (l.length > 1 ? l[0][0] + l[1][0] : n.slice(0, 2)).toUpperCase(); };
export const resTxt = r => r === 2160 ? '4K' : r + 'p';
export const controles = (pre, meta) => { const s = (k, rot, l) => `<label class="campo">${rot}<select data-m="${k}" data-onde="${pre}">${l.map(([v, t]) => `<option value="${v}" ${String(meta[k]) === String(v) ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`; return `<div class="ctl">${s('res', 'Resolução', RES.map(r => [r, resTxt(r)]))}${s('q', 'Qualidade', Object.entries(QUAL))}${s('fps', 'Meta', FPS.map(f => [f, f + ' FPS']))}</div>`; };
export const leMeta = (meta, x) => ({ ...meta, [x.dataset.m]: x.dataset.m === 'q' ? x.value : +x.value });
const frase = (e, meta) => e.pente ? 'Processador e placa de vídeo bastam para esta meta, mas com um pente só pode haver quedas. Com dois pentes, atende.' : e.cor === 'cinza' ? e.motivos[0] ? e.motivos[0].txt : 'Na divisa do que o jogo pede nesta meta: sem folga para afirmar que atende. Só testando.' : e.limite && e.limite < meta.fps ? (e.ok ? `Chega a ${e.limite} FPS, limite do próprio jogo.` : `O jogo vai só até ${e.limite} FPS. ${porque(e)}`) : e.cor === 'verde' ? 'As peças parecem suficientes para esta meta.' : porque(e);
const porque = e => e.motivos.length ? `O que segura: ${[...new Set(e.motivos.map(i => (PECA[i.peca] || i.peca).toLowerCase()))].join(' e ')}.` : '';
const conf = e => e.conf ? `Confiança ${CONF[e.conf]}` : 'Sem confiança suficiente';
export function desenhaPainel(m){
  const b = bloqueio(m), h = homologacao(m), t = podeTestar(m, { mres: String(J.meta.res), mq: J.meta.q, mfps: String(J.meta.fps) }), tudo = jogos();
  if (!b) evento('performance_tested', { res: J.meta.res, q: J.meta.q, fps: J.meta.fps, jogos: Object.values(J.ids).join() }, [m.cpu, m.gpu, m.ram, JSON.stringify(J)].join());
  return `<h2>Desempenho nos jogos</h2>${controles('painel', J.meta)}${b ? `<p class="trava" data-trava>${ic('info')}<span>${esc(b)}</span></p>` : ''}
  <ul class="tri">${tudo.length ? PESOS.map(([p, nome]) => { const id = J.ids[p], j = jogo(id), e = b ? null : estima(m, id, J.meta); return `<li class="p-${p}"><i aria-hidden="true">${esc(sigla(j.nome))}</i><div><label><small>Jogo ${nome}</small><select data-j="${p}" aria-label="Trocar o jogo ${nome}">${tudo.filter(x => x.peso === p).sort((a, c) => a.nome.localeCompare(c.nome)).map(x => `<option value="${x.id}" ${x.id === id ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></label>${e ? `<p class="nota">${esc(frase(e, J.meta))} <span class="cf">${conf(e)}.</span></p>` : ''}</div>${e ? marca(e.cor, e.pente) : ''}</li>`; }).join('') : ''}</ul>
  ${tudo.length ? `<button class="b grande" data-a="todos" ${b ? 'disabled' : ''}>Ver desempenho em todos os jogos</button>` : ''}
  ${h ? `<p class="nota homo">${esc(h.aviso)} ${h.fontes.slice(0, 1).map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">Ver o teste</a>`).join('')}</p>` : ''}
  <p class="nota">Estimativa em resolução nativa, sem geração de quadros. Não mostramos número de FPS: o motor compara a força das peças com a exigência do jogo, não mede quadros.${t.url ? ` <a href="${esc(t.url)}" target="_blank" rel="noopener">Abrir no Meu PC Roda?</a>` : ''}</p>`;
}
// ---------- lista completa ----------
const abertos = new Set();
export function resumoJogos(m, meta = J.meta){ const l = jogos().map(j => ({ ...j, e: estima(m, j.id, meta) })), n = { verde: 0, amarelo: 0, vermelho: 0, cinza: 0 }; l.forEach(x => n[x.e.cor]++); return { l, n }; }
function corpo(m){
  const { l, n } = resumoJogos(m), h = homologacao(m), g = peca(m.gpu), c = peca(m.cpu), ordem = ['verde', 'amarelo', 'vermelho', 'cinza'];
  return `${controles('todos', J.meta)}<p class="placar" role="status"><b>${n.verde} de ${l.length}</b> jogos atendem à meta de ${metaTxt(J.meta)}.</p>
  <ul class="leg">${ordem.map(k => `<li>${marca(k)} <b>${n[k]}</b></li>`).join('')}</ul>
  <div class="colunas">${PESOS.map(([p, , tit]) => { const d = l.filter(x => x.peso === p).sort((a, b) => ordem.indexOf(a.e.cor) - ordem.indexOf(b.e.cor) || a.nome.localeCompare(b.nome)); return `<section><h3>${tit} <span>${d.filter(x => x.e.ok).length} de ${d.length}</span></h3>${d.map(x => `<details class="jg" data-g="${x.id}" ${abertos.has(x.id) ? 'open' : ''}><summary><span class="nm">${esc(x.nome)}</span>${marca(x.e.cor, x.e.pente)}</summary><div><p>${esc(frase(x.e, J.meta))}</p>${x.e.motivos.filter(i => i.peca).map(i => `<p>${esc(PECA[i.peca] || i.peca)}: ${esc(i.txt)}</p>`).join('')}<p>${conf(x.e)}.${x.e.sensivel ? ' A resposta pode mudar quando o processador tiver mais testes.' : ''}</p><p>Condições: ${metaTxt(J.meta)}, ${peca(m.ram).gb} GB de memória, resolução nativa, sem geração de quadros.</p></div></details>`).join('')}</section>`; }).join('')}</div>
  <p class="nota">Inconclusivo fica entre "Não atende" e "Atende": a peça está na divisa da meta, e não dá para afirmar sem testar. Por isso, baixar a qualidade pode levar um jogo de "Não atende" para "Inconclusivo": é melhora, não piora. Motor do Meu PC Roda? ${esc(versaoMotor())}, com ${esc(c.nome)} e ${esc(g ? g.nome : 'vídeo integrado')}. É estimativa, não medição.${h ? ' ' + esc(h.aviso) : ''}</p>`;
}
export function abreTodos(m){ if (bloqueio(m)) return; abertos.clear(); evento('all_games_viewed', { res: J.meta.res, q: J.meta.q, fps: J.meta.fps }); abreCaixa('Desempenho em todos os jogos', `<div id="todos">${corpo(m)}</div>`, 'larga'); }
export const redesenhaTodos = m => { const x = $('todos'); if (x) x.innerHTML = corpo(m); };
export const lembraJogo = (id, aberto) => aberto ? abertos.add(id) : abertos.delete(id);
