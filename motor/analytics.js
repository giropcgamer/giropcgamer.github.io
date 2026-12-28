/* Meu PC Roda? — métricas agregadas de produção.
   Envia somente campos enumerados; sem cookies de medição ou identificadores. */
(() => {
  'use strict';
  const endpoint = "https://script.google.com/macros/s/AKfycbxhL7Q9gaCbDPh3zW5gqD9uGysdr6ujfjil0Js-47lM4DpUZY4V3vxEQcGqaJaL54yD/exec";
  if (location.pathname !== '/testa.html' || !['giropcgamer.com.br','www.giropcgamer.com.br'].includes(location.hostname)) return;
  const el = id => document.getElementById(id);
  const privacySignal = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.doNotTrack === 'yes';
  const preferenceKey = 'giro_metrics_v1';
  let refused = false;
  try { refused = localStorage.getItem(preferenceKey) === 'no'; } catch {}
  // A configuração anterior do GA4 não é mais usada. Expira somente os cookies antigos desta ferramenta.
  try { for (const n of ['_ga','_ga_B32JH6LHYM']) {
    document.cookie = n + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
    document.cookie = n + '=; Max-Age=0; Path=/; Domain=giropcgamer.com.br; SameSite=Lax; Secure';
  } } catch {}
  const sources = ['instagram','facebook','youtube','tiktok','meta'];
  const allowedParams = new Set(['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','igsh','gclid','wbraid','gbraid','msclkid','ttclid']);
  const query = new URLSearchParams(location.search);
  const safe = !location.hash && [...query.keys()].every(k => allowedParams.has(k));
  const src = sources.includes(query.get('utm_source')) ? query.get('utm_source') : 'outros';
  const games = new Set(["fortnite","valorant","lol","cod","warzone","bf6","apex","r6","pubg","rivals","fc26","gta5","rdr2","cyberpunk","eldenring","wukong","hogwarts","witcher3","fh5","mhwilds","bg3","palworld","ghost","spiderman","cs2","dota2","minecraft-bedrock","rocketleague","overwatch2","diablo4","re4-remake","helldivers2","f125","thefinals","alanwake2","tlou2","stalker2","spacemarine2","kcd2"]);
  const fps = new Set(['30','60','120','144','240','360']);
  const allowed = new Set(['page_view','test_start','test_submit','test_complete','test_invalid','test_error','affiliate_click']);
  let started = false;
  function track(name, p = {}) {
    if (privacySignal || refused || !safe || !allowed.has(name)) return;
    try {
      const entry = {event:name, source:src};
      if (['test_submit','test_complete','test_invalid','test_error'].includes(name)) {
        if (['um','todos'].includes(p.mode)) entry.mode = p.mode;
        if (p.mode === 'um' && games.has(p.game)) entry.game = p.game;
        if (fps.has(p.fps)) entry.fps = p.fps;
        if (['720','1080','1440','2160'].includes(p.res)) entry.resolution = p.res;
      }
      if (name === 'affiliate_click' && ['amazon','mercado_livre','kabum'].includes(p.merchant)) entry.merchant = p.merchant;
      if (name === 'affiliate_click' && !entry.merchant) return;
      try {
        fetch(endpoint, {method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',redirect:'follow',keepalive:true,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({env:'PROD',...entry})}).catch(()=>{});
      } catch {}
    } catch {}
  }
  function start(){ if (!started) {started=true;track('test_start');} }
  window.GiroMetrics=Object.freeze({track,start});
  el('f').addEventListener('input',start);
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('.btns a.loja[rel~="sponsored"]');
    if(!a)return;
    const label=a.querySelector('b')?.textContent;
    const merchant=label==='Amazon'?'amazon':label==='Mercado Livre'?'mercado_livre':label==='KaBuM!'?'kabum':'';
    if(merchant)track('affiliate_click',{merchant});
  },true);
  const pref = el('giro-metrics-settings');
  function updatePreference() {
    if (!pref) return;
    pref.hidden = false;
    pref.disabled = privacySignal;
    pref.textContent = privacySignal ? 'Métricas desativadas pelo navegador' : refused ? 'Ativar métricas' : 'Desativar métricas';
  }
  pref?.addEventListener('click', () => {
    refused = !refused;
    try { localStorage.setItem(preferenceKey, refused ? 'no' : 'yes'); } catch {}
    updatePreference();
  });
  updatePreference();
  track('page_view');
})();