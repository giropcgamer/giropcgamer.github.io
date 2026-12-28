/* Meu PC Roda? — homologação: simula eventos sem enviar dados a terceiros. */
(() => {
  'use strict';
  const KEY = 'giro_metrics_hml_v1';
  const el = id => document.getElementById(id);
  const events = [];
  let choice = null, started = false, viewed = false;
  try { const v = localStorage.getItem(KEY); if (v === 'yes' || v === 'no') choice = v; } catch {}
  const allowed = new Set(['page_view','test_start','test_submit','test_complete','test_invalid','test_error','affiliate_click']);
  function params(p) {
    const out = {};
    if (['um','todos'].includes(p.mode)) out.test_mode = p.mode;
    if (['user','shared'].includes(p.origin)) out.test_origin = p.origin;
    if (p.mode === 'um' && /^[a-z0-9_-]{1,60}$/i.test(p.game || '') &&
        Array.from(el('jogo')?.options || []).some(o => o.value === p.game)) out.game_id = p.game;
    if (['30','60','120','144','240','360'].includes(p.fps)) out.fps_target = p.fps;
    if (['720','1080','1440','2160'].includes(p.res)) out.resolution = p.res;
    if (['nativo','up','fg'].includes(p.fpsType)) out.fps_type = p.fpsType;
    if (['amazon','mercado_livre','kabum'].includes(p.merchant)) out.merchant = p.merchant;
    return out;
  }
  function track(name, p = {}) {
    if (choice !== 'yes' || !allowed.has(name)) return;
    try {
      const entry = { name, ...params(p) };
      events.push(entry);
      if (events.length > 200) events.shift();
      console.info('[Giro métricas HML]', JSON.stringify(entry));
    } catch {}
  }
  function pageView() { if (choice === 'yes' && !viewed) { viewed = true; track('page_view'); } }
  function start() { if (choice === 'yes' && !started) { started = true; track('test_start'); } }
  function choose(v) {
    choice = v;
    try { localStorage.setItem(KEY, v); } catch {}
    if (v === 'no') { events.length = 0; started = false; viewed = false; }
    el('giro-metrics-choice').hidden = true;
    el('giro-metrics-settings').hidden = false;
    pageView();
  }
  window.GiroMetrics = Object.freeze({ track, start, events: () => events.map(e => ({...e})) });
  el('giro-metrics-yes').addEventListener('click', () => choose('yes'));
  el('giro-metrics-no').addEventListener('click', () => choose('no'));
  el('giro-metrics-settings').addEventListener('click', () => { el('giro-metrics-choice').hidden = false; el('giro-metrics-settings').hidden = true; });
  el('f').addEventListener('input', start);
  document.addEventListener('click', e => {
    const a = e.target.closest?.('.btns a.loja[rel~="sponsored"]');
    if (!a) return;
    const label = a.querySelector('b')?.textContent;
    const merchant = label === 'Amazon' ? 'amazon' : label === 'Mercado Livre' ? 'mercado_livre' : label === 'KaBuM!' ? 'kabum' : '';
    if (merchant) track('affiliate_click', {merchant});
  }, true);
  if (choice !== null) { el('giro-metrics-choice').hidden = true; el('giro-metrics-settings').hidden = false; }
  pageView();
})();
