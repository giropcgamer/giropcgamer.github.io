/* Meu PC Roda? — métricas mínimas, com consentimento e homologação isolada. */
(() => {
  'use strict';
  const ID = 'G-B32JH6LHYM';
  const live = location.pathname === '/testa.html' && ['giropcgamer.com.br','www.giropcgamer.com.br'].includes(location.hostname);
  const KEY = live ? 'giro_metrics_v1' : 'giro_metrics_hml_v1';
  const allowedQuery = new Set(['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','igsh','gclid','wbraid','gbraid','msclkid','ttclid']);
  const query = new URLSearchParams(location.search);
  // Links de configuração ou parâmetros desconhecidos nunca carregam a tag.
  const safeUrl = !location.hash && [...query.keys()].every(k => allowedQuery.has(k));
  const page = new URL('https://giropcgamer.com.br/testa.html');
  const campaign = {
    utm_source: ['instagram','facebook','youtube','tiktok','meta'],
    utm_medium: ['paid_social','organic_social','social','video'],
    utm_campaign: ['meu_pc_roda_20261227','meu_pc_roda_20261228','meu_pc_roda']
  };
  for (const [k, values] of Object.entries(campaign)) {
    const v = query.get(k);
    if (values.includes(v)) page.searchParams.set(k, v);
  }
  let ref = '';
  try { const u = new URL(document.referrer); if (['http:','https:'].includes(u.protocol)) ref = u.origin + '/'; } catch {}
  const context = { page_location: page.href, page_referrer: ref, page_title: 'Meu PC Roda? | Giro PC Gamer' };
  let tag = null;
  function enableTag() {
    if (!live || !safeUrl || choice !== 'yes') return false;
    window['ga-disable-' + ID] = false;
    if (!tag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' });
      window.gtag('js', new Date());
      window.gtag('config', ID, { ...context, send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false, cookie_expires:7776000, cookie_update:false });
      tag = document.createElement('script');
      tag.async = true;
      tag.referrerPolicy = 'no-referrer';
      tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
      document.head.appendChild(tag);
    } else {
      window.gtag('consent', 'update', { analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' });
    }
    return true;
  }
  function disableTag() {
    if (!live) return;
    window['ga-disable-' + ID] = true;
    if (tag && window.gtag) window.gtag('consent', 'update', { analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' });
    try {
      const names = document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(n => n === '_ga' || n === '_ga_' + ID.slice(2));
      for (const n of names) {
        document.cookie = n + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
        document.cookie = n + '=; Max-Age=0; Path=/; Domain=giropcgamer.com.br; SameSite=Lax; Secure';
      }
    } catch {}
  }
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
      const payload = params(p);
      if (live) {
        if (safeUrl && tag && window.gtag) window.gtag('event', name, { ...context, ...payload, send_to: ID });
        return;
      }
      const entry = { name, ...payload };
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
    if (v === 'no') { disableTag(); events.length = 0; started = false; viewed = false; }
    else { try { enableTag(); } catch {} }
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
  if (choice === 'yes') { try { enableTag(); } catch {} }
  else if (live) disableTag();
  pageView();
})();
