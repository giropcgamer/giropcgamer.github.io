/* Meu PC Roda? — métricas agregadas de homologação.
   Envia somente campos enumerados; sem cookies, armazenamento ou identificadores. */
(() => {
  'use strict';
  const endpoint = "https://script.google.com/macros/s/AKfycbxhL7Q9gaCbDPh3zW5gqD9uGysdr6ujfjil0Js-47lM4DpUZY4V3vxEQcGqaJaL54yD/exec";
  const events = [], counts = Object.create(null);
  const el = id => document.getElementById(id);
  const optedOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';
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
    if (optedOut || !safe || !allowed.has(name)) return;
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
      events.push(entry);
      try {
        fetch(endpoint, {method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',redirect:'follow',keepalive:true,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({env:'HML',...entry})}).catch(()=>{});
      } catch {}
      if (events.length > 100) events.shift();
      counts[name]=(counts[name]||0)+1;
      if (name === 'test_complete') {
        for (const k of ['game','fps','resolution','mode']) if (entry[k]) counts[k+':'+entry[k]]=(counts[k+':'+entry[k]]||0)+1;
      }
      if (entry.merchant) counts['merchant:'+entry.merchant]=(counts['merchant:'+entry.merchant]||0)+1;
      console.info('[Giro métricas agregadas HML]',JSON.stringify(entry));
      const status=el('giro-aggregate-status');
      if (status) status.textContent='Acessos: '+(counts.page_view||0)+' · Testes iniciados: '+(counts.test_start||0)+' · concluídos: '+(counts.test_complete||0)+' · cliques em ofertas: '+(counts.affiliate_click||0);
    } catch {}
  }
  function start(){ if (!started) {started=true;track('test_start');} }
  window.GiroMetrics=Object.freeze({track,start,events:()=>events.map(e=>({...e})),summary:()=>({...counts})});
  el('f').addEventListener('input',start);
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('.btns a.loja[rel~="sponsored"]');
    if(!a)return;
    const label=a.querySelector('b')?.textContent;
    const merchant=label==='Amazon'?'amazon':label==='Mercado Livre'?'mercado_livre':label==='KaBuM!'?'kabum':'';
    if(merchant)track('affiliate_click',{merchant});
  },true);
  if(optedOut||!safe){const status=el('giro-aggregate-status');if(status)status.textContent='Métricas desativadas por preferência de privacidade ou link de configuração.';}
  track('page_view');
})();