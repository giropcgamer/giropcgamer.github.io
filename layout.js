// Topo comum às páginas do site: banner de ponta a ponta + 3 cartões de navegação
// (Meu PC roda?, Quem sou eu, Produtos validados). Cada página inclui:
// <script src="dados.js"></script><script src="layout.js"></script>
(function () {
  const G = window.GIRO || {};
  // Ilustrações desenhadas (sem marcas), na paleta do canal.
  const IL = {
    testa: `<svg viewBox="0 0 120 100"><rect x="10" y="10" width="92" height="60" rx="6" fill="#262a40" stroke="#9184d9" stroke-width="3"/><rect x="16" y="16" width="80" height="48" rx="3" fill="#161826"/><path d="M22 54l14-12 12 8 14-18 12 10 16-16" fill="none" stroke="#5DCAA5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="48" y="70" width="16" height="10" fill="#33385a"/><rect x="34" y="80" width="44" height="6" rx="3" fill="#9184d9"/><circle cx="96" cy="70" r="18" fill="#EF9F27"/><path d="M88 70l6 6 11-12" fill="none" stroke="#161826" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    sobre: `<svg viewBox="0 0 120 100"><circle cx="56" cy="50" r="42" fill="#262a40" stroke="#9184d9" stroke-width="3"/><path d="M26 86c4-15 15-23 30-23s26 8 30 23" fill="#7a6cc9"/><circle cx="56" cy="42" r="15" fill="#f1d3b3"/><path d="M41 41c0-11 7-17 15-17s15 6 15 17c-3-6-8-8-15-8s-12 2-15 8z" fill="#2b2233"/><path d="M38 44a18 18 0 0 1 36 0" fill="none" stroke="#5DCAA5" stroke-width="4"/><rect x="34" y="40" width="8" height="12" rx="3" fill="#5DCAA5"/><rect x="70" y="40" width="8" height="12" rx="3" fill="#5DCAA5"/><circle cx="51" cy="43" r="1.8" fill="#2b2233"/><circle cx="61" cy="43" r="1.8" fill="#2b2233"/><path d="M51 49q5 4 10 0" fill="none" stroke="#2b2233" stroke-width="2" stroke-linecap="round"/><rect x="84" y="10" width="30" height="20" rx="6" fill="#EF9F27"/><path d="M92 30l-4 7 10-7" fill="#EF9F27"/><text x="99" y="25" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#161826" text-anchor="middle">oi!</text></svg>`,
    produtos: `<svg viewBox="0 0 120 100"><rect x="18" y="20" width="62" height="34" rx="4" fill="#262a40" stroke="#9184d9" stroke-width="3"/><circle cx="36" cy="37" r="10" fill="none" stroke="#9184d9" stroke-width="3"/><circle cx="62" cy="37" r="10" fill="none" stroke="#9184d9" stroke-width="3"/><rect x="26" y="54" width="34" height="5" fill="#FAC775"/><path d="M6 46h10l9 38h52l9-28H30" fill="none" stroke="#ecebf5" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="36" cy="92" r="5" fill="#ecebf5"/><circle cx="72" cy="92" r="5" fill="#ecebf5"/><circle cx="98" cy="26" r="17" fill="#5DCAA5"/><path d="M90 26l6 6 10-11" fill="none" stroke="#161826" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };
  // Logo do banner (redesenho do banner do canal) com gorro de Papai Noel (dezembro).
  const LOGO = `<svg class="logo-banner" viewBox="660 -70 1100 410" role="img" aria-label="Giro PC Gamer">
    <defs><linearGradient id="orb" x1="0" x2="1"><stop offset="0" stop-color="#7f72d0"/><stop offset="1" stop-color="#a99cf0"/></linearGradient>
    <filter id="brilho" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <g transform="rotate(-15 855 180)"><ellipse cx="855" cy="180" rx="160" ry="48" fill="none" stroke="url(#orb)" stroke-width="13" opacity=".9" filter="url(#brilho)"/></g>
    <rect x="788" y="38" width="124" height="274" rx="30" fill="#191a29" stroke="#ecebf3" stroke-width="16"/>
    <rect x="818" y="76" width="64" height="12" rx="6" fill="#b8b7cc"/>
    <circle cx="850" cy="245" r="27" fill="none" stroke="#b8b7cc" stroke-width="10"/>
    <g transform="rotate(-15 855 180)"><path d="M695 180A160 48 0 0 0 1015 180" fill="none" stroke="url(#orb)" stroke-width="13" filter="url(#brilho)"/><circle cx="1000" cy="160" r="17" fill="#f3f1ff" filter="url(#brilho)"/></g>
    <g transform="translate(1700 0) scale(-1 1) translate(-8 2)"><g class="gorro">
      <path d="M782 30Q800-48 878-46Q948-42 985 6L945 26Z" fill="#d6303c"/>
      <path d="M800 20Q830-30 880-36" fill="none" stroke="#ff5a63" stroke-width="7" stroke-linecap="round" opacity=".7"/>
      <rect x="770" y="16" width="176" height="36" rx="18" fill="#f5f5f8"/>
      <circle cx="986" cy="10" r="20" fill="#f5f5f8"/>
    </g></g>
    <text x="1080" y="245" font-family="Inter,system-ui,sans-serif" font-size="205" font-weight="600" fill="#e9e8f0" letter-spacing="-4">Giro</text>
    <line x1="1482" y1="105" x2="1482" y2="250" stroke="#6b6a85" stroke-width="3"/>
    <text x="1522" y="165" font-family="Inter,system-ui,sans-serif" font-size="46" fill="#cfcde3">PC</text>
    <text x="1522" y="230" font-family="Inter,system-ui,sans-serif" font-size="46" fill="#cfcde3">Gamer</text>
  </svg>`;
  const PAGINAS = [
    { href: 'testa.html', pre: 'Teste grátis em segundos', nome: 'Meu PC roda?', il: IL.testa },
    { href: 'produtos.html', pre: 'Amazon, Mercado Livre e KaBuM!', nome: 'Produtos validados', il: IL.produtos }
  ];
  const MENU = [
    { href: 'index.html', nome: 'Início', ic: '🏠' },
    { href: 'montar.html', nome: 'Monte seu PC', ic: '🖥️' },
    { href: 'dicas.html', nome: 'Dicas e dúvidas', ic: '💡' },
    { href: 'gta6.html', nome: 'PC para GTA 6', ic: '🎮' },
    { href: 'sobre.html', nome: 'Quem sou eu', ic: '👋' }
  ];
  const REDES = {
    youtube: ['YouTube', '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4" fill="#e33"/><path d="M10 9l5 3-5 3z" fill="#fff"/></svg>'],
    instagram: ['Instagram', '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#e4a" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#e4a" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#e4a"/></svg>'],
    tiktok: ['TikTok', '<svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" fill="none" stroke="#5DCAA5" stroke-width="2.2"/><path d="M14 3c.5 2.5 2.5 4.5 5 4.8" fill="none" stroke="#5DCAA5" stroke-width="2.2"/></svg>']
  };

  // ---------- Botões das lojas (desenho próprio, sem logo oficial) ----------
  const LOJAS = {
    amz: { nome: 'Amazon', cor: '#232f3e', tx: '#fff', ac: '#FF9900',
      ic: '<svg viewBox="0 0 24 24"><path d="M3 8l9-4 9 4v8l-9 4-9-4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 8l9 4 9-4M12 12v8" fill="none" stroke="currentColor" stroke-width="2"/></svg>' },
    ml: { nome: 'Mercado Livre', cor: '#FFE600', tx: '#2d3277', ac: '#2d3277',
      ic: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 8a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>' },
    kb: { nome: 'KaBuM!', cor: '#0060b1', tx: '#fff', ac: '#FF6500',
      ic: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor"/></svg>' }
  };
  window.giroLoja = (url, loja, curto) => {
    const L = LOJAS[loja];
    if (!url) return `<span class="loja off" title="Link em breve"><i>${L.ic}</i><span><small>em breve</small><b>${L.nome}</b></span><em>Link em breve</em></span>`;
    return `<a class="loja${curto ? ' curto' : ''}" href="${url}" target="_blank" rel="sponsored noopener" style="--lc:${L.cor};--lt:${L.tx};--la:${L.ac}"><i>${L.ic}</i><span><small>Comprar na</small><b>${L.nome}</b></span><em>Ver oferta ↗</em></a>`;
  };
  const cssLoja = `
  .btns{flex-direction:column!important;gap:7px!important}
  .btns .loja{flex:none;width:100%}
  .loja{display:flex;align-items:center;gap:9px;padding:9px 12px;border-radius:12px;background:var(--lc);color:var(--lt)!important;text-decoration:none;box-shadow:0 3px 0 rgba(0,0,0,.18),0 6px 14px rgba(27,29,43,.12);transition:transform .12s,box-shadow .12s;min-width:0;flex:1 1 30%;text-align:left!important}
  .loja:hover{transform:translateY(-2px);box-shadow:0 5px 0 rgba(0,0,0,.18),0 10px 18px rgba(27,29,43,.16)}
  .loja:active{transform:translateY(2px);box-shadow:0 1px 0 rgba(0,0,0,.18)}
  .loja i{width:30px;height:30px;flex:none;border-radius:9px;display:grid;place-items:center;background:rgba(255,255,255,.16);color:var(--la)}
  .loja i svg{width:19px;height:19px}
  .loja span{display:flex;flex-direction:column;line-height:1.1;min-width:0}
  .loja small{font-size:10.5px;font-weight:600;opacity:.8;text-transform:uppercase;letter-spacing:.6px}
  .loja b{font-size:14.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .loja em{margin-left:auto;font-style:normal;font-weight:600;font-size:12.5px;opacity:.85;white-space:nowrap;padding:4px 9px;border-radius:999px;background:rgba(255,255,255,.14)}
  .loja.off em{background:#eef0f6}
  .loja.off{background:transparent;border:1px dashed #cfd1de;color:#8a8ca3!important;box-shadow:none}
  .loja.off i{background:#eef0f6;color:#9a9cb3}
  .loja.curto{flex:none;padding:5px 9px;gap:6px;border-radius:9px}
  .loja.curto i{width:22px;height:22px;border-radius:6px}.loja.curto i svg{width:14px;height:14px}
  .loja.curto small{display:none}.loja.curto b{font-size:12px}.loja.curto em{display:none}
  p.lojas-seg{display:flex!important;align-items:center;gap:6px;margin-top:6px;font-size:12px!important;color:#5f6278!important;flex:none!important;-webkit-line-clamp:unset!important}
  p.lojas-seg:before{content:"🔒"}`;
  const css = `
  .topo-site{position:relative}
  .banner{display:grid;place-items:center;width:100%;height:clamp(96px,17vw,250px);background:radial-gradient(ellipse at 50% 45%,#2d2a46,#1b1c2c 70%);overflow:hidden}
  .logo-banner{height:84%;max-width:94%}
  .gorro{animation:gorro 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:37% 90%}
  @keyframes gorro{0%,100%{rotate:0deg}50%{rotate:9deg}}@media (prefers-reduced-motion:reduce){.gorro{animation:none}}
  .banner span{position:absolute;width:1px;height:1px;overflow:hidden}
  .redes-top{position:absolute;top:12px;right:14px;display:flex;gap:8px}
  .redes-top a{display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:rgba(18,20,31,.75);border:1px solid #33385a;backdrop-filter:blur(4px)}
  .redes-top a:hover{border-color:#9184d9}
  .redes-top svg{width:19px;height:19px}
  .cards-nav{max-width:1100px;margin:0 auto;padding:34px 18px 6px;display:grid;grid-template-columns:repeat(2,1fr);gap:22px}
  .cards-nav a{min-height:122px}
  .cards-nav svg{width:150px;height:124px}
  .cards-nav b{font-size:28px}
  .menu2{max-width:1100px;margin:14px auto 0;padding:0 18px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
  .menu2 a{display:flex;align-items:center;gap:7px;padding:10px 16px;border-radius:999px;background:#fff;border:1px solid #e3e4ee;box-shadow:0 3px 10px rgba(27,29,43,.06);color:#1b1d2b;font-weight:600;font-size:15px;text-decoration:none;transition:transform .15s,border-color .15s}
  .menu2 a:hover{transform:translateY(-2px);border-color:#9184d9}
  .menu2 a.on{background:#7d6fd6;border-color:#7d6fd6;color:#fff}
  .cards-nav a{position:relative;display:flex;align-items:center;gap:6px;min-height:104px;margin-top:14px;padding:10px 16px 10px 0;border-radius:16px;background:#1f2235;border:2px solid #EF9F27;text-decoration:none;color:#ecebf5;transition:transform .15s,box-shadow .15s}
  .cards-nav a:hover{transform:translateY(-3px);box-shadow:0 10px 26px rgba(239,159,39,.18)}
  .cards-nav a.on{background:linear-gradient(135deg,rgba(145,132,217,.30),rgba(31,34,53,1) 70%);border-color:#9184d9}
  .cards-nav svg{width:132px;height:110px;flex:none;margin:-30px 0 -6px -10px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.45))}
  .cards-nav small{display:block;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#a9a8c2}
  .cards-nav b{display:block;font-size:22px;line-height:1.1;font-weight:700;text-transform:uppercase;color:#EF9F27}
  .cards-nav a.on b{color:#FAC775}
  @media(max-width:860px){
    .cards-nav{grid-template-columns:1fr 1fr;padding:22px 12px 4px;gap:10px}
    .cards-nav a{flex-direction:column;align-items:flex-start;min-height:0;padding:0 12px 12px;text-align:left}
    .cards-nav a svg{width:96px!important;height:80px!important;margin:-18px 0 0 -6px!important}
    .cards-nav small{font-size:10px;letter-spacing:1px}
    .menu2{flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;scrollbar-width:none;padding:0 12px}
    .menu2 a{flex:none;font-size:14px;padding:9px 14px}
    .cards-nav a{scroll-snap-align:start;min-height:88px}
    .cards-nav svg{width:104px;height:88px;margin-top:-24px}
    .cards-nav b{font-size:18px}
    .redes-top{display:none}
  }
  /* tema claro e vivo (Júlio, 14/12/2026) */
  :root{--bg:#f2f3f8;--card:#ffffff;--card2:#f7f7fb;--linha:#e3e4ee;--txt:#1b1d2b;--sub:#5f6278;--amarelo:#e08a00;--roxo:#7d6fd6}
  body{background:var(--bg)!important;background-image:radial-gradient(circle at 10% 0,rgba(125,111,214,.10),transparent 40%),radial-gradient(circle at 95% 20%,rgba(239,159,39,.10),transparent 40%)!important;color:var(--txt)}
  .aviso{background:#fff7e6!important;border:1px solid #f5d08a!important;color:#6b4e12!important}
  h1 em{background:linear-gradient(90deg,#EF9F27,#7d6fd6);-webkit-background-clip:text;background-clip:text;color:transparent!important}
  .banner-faixa{height:6px;background:linear-gradient(90deg,#7d6fd6,#5DCAA5,#EF9F27,#7d6fd6);background-size:200% 100%;animation:faixa 6s linear infinite}
  @keyframes faixa{to{background-position:200% 0}}
  .cards-nav a{background:#fff;color:var(--txt);box-shadow:0 6px 18px rgba(27,29,43,.08)}
  .cards-nav a.on{background:linear-gradient(135deg,#efeaff,#fff 70%)}
  .cards-nav small{color:#6b6e85}
  .cards-nav a.on b{color:#7d6fd6}
  .cards-nav svg{animation:flutua 4s ease-in-out infinite}
  .cards-nav a:nth-child(2) svg{animation-delay:-1.3s}.cards-nav a:nth-child(3) svg{animation-delay:-2.6s}
  @keyframes flutua{50%{transform:translateY(-6px)}}
  .surge{opacity:0;transform:translateY(24px);transition:opacity .6s,transform .6s}
  .surge.visto{opacity:1;transform:none}
  @media(prefers-reduced-motion:reduce){.cards-nav svg,.banner-faixa{animation:none}.surge{opacity:1;transform:none}}`;
  const st = document.createElement('style'); st.textContent = css + cssLoja; document.head.appendChild(st);

  const aqui = (location.pathname.split('/').pop() || 'index.html');
  const redes = G.redes || {};
  const topo = document.createElement('div');
  topo.className = 'topo-site';
  topo.innerHTML =
    `<a class="banner" href="index.html" aria-label="Giro PC Gamer: início">${LOGO}</a><div class="banner-faixa"></div>
     <div class="redes-top">${Object.keys(REDES).filter(k => redes[k]).map(k => `<a href="${redes[k]}" target="_blank" rel="noopener" aria-label="${REDES[k][0]}" title="${REDES[k][0]}">${REDES[k][1]}</a>`).join('')}</div>
     <nav class="menu2">${MENU.map(m => `<a href="${m.href}" class="${m.href === aqui ? 'on' : ''}"><span>${m.ic}</span>${m.nome}</a>`).join('')}</nav>
     <nav class="cards-nav">${PAGINAS.map(p => `<a href="${p.href}" class="${p.href === aqui ? 'on' : ''}">${p.il}<span><small>${p.pre}</small><b>${p.nome}</b></span></a>`).join('')}</nav>`;
  document.body.prepend(topo);
  const on = topo.querySelector('.menu2 a.on');
  // animação de entrada ao rolar
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); io.unobserve(e.target); } }), { threshold: .12 }) : null;
  window.girosurge = el => { el.classList.add('surge'); io ? io.observe(el) : el.classList.add('visto'); };
  setTimeout(() => document.querySelectorAll('main section, main .perfil, main .crit, main form').forEach(window.girosurge), 0);
  if (on && window.innerWidth <= 860) on.scrollIntoView({ inline: 'center', block: 'nearest' });
})();
