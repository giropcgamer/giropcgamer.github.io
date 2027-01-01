// Home nova (homologação): vídeos, preço das montagens, menu e eventos. Gamer Premium V2.
// Não guarda regra nem preço: lê videos.js do site e o Meu PC Ideal, sem alterar nada neles.
const $$ = (s, d = document) => [...d.querySelectorAll(s)], $ = (s, d = document) => d.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const R$ = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const ic = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;

// Chave do Meu PC Ideal: em produção fica false até a aprovação. Na prévia, ?ideal=0 mostra como a home fica sem ele.
const IDEAL_LIBERADO = new URLSearchParams(location.search).get('ideal') !== '0';

// ---------- Eventos: nesta prévia ficam só na memória da aba, nada é enviado ----------
const fila = window.__homeEventos = []; let ordem = 0;
document.addEventListener('click', e => {
  const a = e.target.closest?.('[data-ev]'); if (!a) return;
  fila.push({ v: 1, app: 'home', ambiente: 'previa', proposta: document.body.dataset.proposta, nome: a.dataset.ev, em: new Date().toISOString().slice(0, 16) + 'Z', ...(a.dataset.v && { valor: a.dataset.v }), ...(a.dataset.l && { lugar: a.dataset.l }), n: ++ordem });
  if (fila.length > 100) fila.shift();
}, true);

// ---------- Menu do celular ----------
const ab = $('.abre'), nav = $('#menu');
const menu = v => { ab.setAttribute('aria-expanded', v); ab.setAttribute('aria-label', v ? 'Fechar o menu' : 'Abrir o menu'); nav.classList.toggle('on', v); };
ab.addEventListener('click', () => menu(ab.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('on')) { menu(false); ab.focus(); } });
document.addEventListener('click', e => { if (nav.classList.contains('on') && !e.target.closest('.topo')) menu(false); });

// ---------- Vídeos ----------
// Duração: vem da rotina diária (atualizar_videos_site.py), lida na API do YouTube. Vídeo sem duração gravada aparece sem ela, nunca com número inventado.
const DUR = window.GIRO_DURACOES || {};
const tempo = s => s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '';
export const ehMontagem = t => /\bmont(ar|agem|ando|ei|amos|e)\b|\bPC( gamer)? (de|por|at[eé]) (R\$ ?)?[\d.]+( mil)?\b/i.test(t);
const V = window.GIRO_VIDEOS || [], longos = V.filter(v => v.tipo === 'longo'), shorts = V.filter(v => v.tipo === 'short').slice(0, 6);
const mont = longos.find(v => ehMontagem(v.titulo)), dica = longos.find(v => v !== mont && !ehMontagem(v.titulo));
const min = (id, arq, res) => `<img src="https://i.ytimg.com/vi_webp/${esc(id)}/${arq}.webp" data-r="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy" decoding="async" ${res}>`;
const longo = (v, rot) => v ? `<article class="longo"><a href="https://www.youtube.com/watch?v=${esc(v.yt)}" target="_blank" rel="noopener" data-ev="video_long_click" data-v="${esc(v.yt)}"><span class="th">${min(v.yt, 'maxresdefault', 'width="1280" height="720"')}${tempo(v.dur || DUR[v.yt]) ? `<span class="du">${tempo(v.dur || DUR[v.yt])}</span>` : ''}<i>${ic('play')}</i></span><small>${rot}</small><h3>${esc(v.titulo)}</h3><span class="ass">Assistir no YouTube${ic('fora')}</span></a></article>` : '';
const reserva = d => $$('img[data-r]', d).forEach(i => { const troca = () => { if (i.dataset.r) { i.src = i.dataset.r; delete i.dataset.r; } }; i.addEventListener('error', troca); i.addEventListener('load', () => { if (i.naturalWidth <= 120) troca(); }); });
const lg = $('#longos'), ls = $('#lista-shorts');
lg.innerHTML = longo(mont, 'Montagem') + longo(dica, 'Comparativos e dicas') || '<p>Os vídeos não carregaram agora. Veja todos no canal.</p>';
ls.innerHTML = shorts.map(v => `<li><a href="https://www.youtube.com/shorts/${esc(v.yt)}" target="_blank" rel="noopener" data-ev="short_click" data-v="${esc(v.yt)}" data-l="secao"><span class="th">${min(v.yt, 'oar2', 'width="405" height="720"')}</span><b>${esc(v.titulo)}</b></a></li>`).join('') || '<li class="vazio">Os Shorts não carregaram agora. Veja todos no canal.</li>';
reserva(lg); reserva(ls);

// ---------- PCs recomendados: peças, preço, meta e jogos vêm do Meu PC Ideal, na hora ----------
const QUAL = { baixo: 'baixo', medio: 'médio', alto: 'alto', ultra: 'ultra' };
async function pcs(){
  const P = '/previa/meu-pc-ideal/', [{ CONFIGS }, M, { avalia }, { peca }] = await Promise.all([import(P + 'configs.mjs?v=7'), import(P + 'montagem.mjs?v=7'), import(P + 'compat.mjs?v=7'), import('/previa/giro-hardware/catalogo.mjs?v=7')]);
  const dm = d => d.slice(0, 10).split('-').reverse().join('/'), ds = [...new Set(CONFIGS.flatMap(c => M.total(c.pecas).linhas.map(l => l.oferta.em.slice(0, 10))))].sort(), dia = [...new Set([ds[0], ds.at(-1)])].map(dm).join(' e '), atual = CONFIGS.every(c => M.precoAtual(Date.now(), M.total(c.pecas).linhas));
  $('#pc-nota').textContent = `Total das peças na KaBuM! em ${dia}, no Pix e sem frete${atual ? '' : '. Alguns já podem ter mudado'}.`;
  for (const c of CONFIGS){
    const d = $(`[data-pc="${c.id}"]`); if (!d) continue;
    const t = M.total(c.pecas), a = avalia(c.pecas), cpu = peca(c.pecas.cpu), gpu = peca(c.pecas.gpu), poe = (k, h) => { $(`[data-f=${k}]`, d).innerHTML = h; };
    if (a.pronta && !t.falta.length) $('.preco', d).innerHTML = `<b>${R$(t.valor)}</b><small>${t.valor > c.teto ? `${R$(t.valor - c.teto)} acima da referência` : 'dentro da referência'}</small>`;
    else $('.preco', d).innerHTML = '<small>Sem total: alguma peça está sem oferta agora.</small>';
    poe('cpu', esc(cpu.nome)); poe('gpu', esc(gpu ? gpu.motor || gpu.nome : `Integrado (${cpu.igpu})`));
    poe('meta', `${c.meta.res}p, no ${QUAL[c.meta.q]}, a ${c.meta.fps} FPS`);
    poe('jogos', `<b>${c.atende.meta} de ${c.atende.de}</b> nessa meta${/homologação/.test(c.resolucao.base) ? '<small>Confiança baixa: processador em homologação</small>' : ''}`);
    poe('comum', `${c.atende.comum} de ${c.atende.de}`);
  }
}
if (!IDEAL_LIBERADO){
  $$('[data-ideal]').forEach(a => { if (a.closest('.tool')){ const s = document.createElement('span'); s.className = 'b b2 off'; s.textContent = 'Em breve'; a.replaceWith(s); } else a.remove(); });
  $$('.pc .b').forEach(a => { a.href = '/montar.html'; a.textContent = 'Ver PCs explicados'; });
  $$('.preco,.ficha,.cond').forEach(x => x.remove()); $('#pc-nota').textContent = 'Orçamento de referência de cada faixa, não é preço.';
} else {
  const sec = $('#orcamento'), falha = () => { $$('.preco').forEach(x => x.innerHTML = '<small>O total não carregou. Veja na configuração.</small>'); $$('.ficha,.cond').forEach(x => x.remove()); };
  const io = new IntersectionObserver(l => { if (l.some(x => x.isIntersecting)){ io.disconnect(); pcs().catch(falha); } }, { rootMargin: '500px' }); io.observe(sec);
}
