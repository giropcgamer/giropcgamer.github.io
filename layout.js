// Menu lateral comum às páginas do site (Meu PC roda?, Quem sou eu, Produtos validados).
// Cada página inclui: <script src="dados.js"></script><script src="layout.js"></script>
(function () {
  const G = window.GIRO || {};
  const PAGINAS = [
    { href: 'testa.html', nome: 'Meu PC roda?', sub: 'Teste seu PC num jogo', ic: '<path d="M4 6h16v10H4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 20h6M12 16v4" stroke="currentColor" stroke-width="2"/><path d="M8 12l2.5-2.5L13 12l3-3" fill="none" stroke="#FAC775" stroke-width="2"/>' },
    { href: 'sobre.html', nome: 'Quem sou eu', sub: 'Quem faz o Giro e o critério', ic: '<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1-4.5 4-7 8-7s7 2.5 8 7" fill="none" stroke="currentColor" stroke-width="2"/>' },
    { href: 'index.html', nome: 'Produtos validados', sub: 'Amazon, Mercado Livre e KaBuM!', ic: '<path d="M3 4h3l2.5 11h10L21 7H7.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="10" cy="19.5" r="1.6" fill="currentColor"/><circle cx="17" cy="19.5" r="1.6" fill="currentColor"/>' }
  ];
  const REDES = {
    youtube: ['YouTube', '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4" fill="#e33"/><path d="M10 9l5 3-5 3z" fill="#fff"/></svg>'],
    instagram: ['Instagram', '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#e4a" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="#e4a" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="#e4a"/></svg>'],
    tiktok: ['TikTok', '<svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" fill="none" stroke="#5DCAA5" stroke-width="2.2"/><path d="M14 3c.5 2.5 2.5 4.5 5 4.8" fill="none" stroke="#5DCAA5" stroke-width="2.2"/></svg>']
  };
  const MARCA = '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="16" y="9" width="22" height="36" rx="4" fill="#262a40" stroke="#9184d9" stroke-width="2.5"/><circle cx="27" cy="22" r="5" fill="none" stroke="#5DCAA5" stroke-width="2.5"/><rect x="21" y="33" width="12" height="2.5" rx="1" fill="#EF9F27"/><ellipse cx="27" cy="27" rx="25" ry="9" fill="none" stroke="#9184d9" stroke-width="2" transform="rotate(-20 27 27)" opacity=".85"/></svg>';

  const css = `
  .lat{position:fixed;top:0;left:0;bottom:0;width:260px;z-index:20;background:#12141f;border-right:1px solid #33385a;display:flex;flex-direction:column;padding:22px 14px;overflow-y:auto;transition:transform .25s}
  .lat .marca{display:flex;align-items:center;gap:10px;text-decoration:none;padding:0 8px 18px}
  .lat .marca svg{width:44px;height:44px}
  .lat .marca b{display:block;font-size:26px;font-weight:900;color:#9184d9;line-height:1}
  .lat .marca small{display:block;font-size:11px;font-weight:600;color:#a9a8c2;letter-spacing:3px;text-transform:uppercase}
  .lat nav{display:flex;flex-direction:column;gap:6px}
  .lat nav a{display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;text-decoration:none;color:#ecebf5;border:1px solid transparent}
  .lat nav a svg{width:24px;height:24px;flex:none;color:#9184d9}
  .lat nav a b{display:block;font-size:16px;font-weight:800;line-height:1.2}
  .lat nav a span{display:block;font-size:12.5px;color:#a9a8c2}
  .lat nav a:hover{background:#1f2235}
  .lat nav a.on{background:linear-gradient(135deg,rgba(145,132,217,.28),rgba(91,79,168,.18));border-color:#9184d9}
  .lat .redes-lat{margin-top:auto;padding-top:18px;display:flex;gap:8px;flex-wrap:wrap}
  .lat .redes-lat a{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:#1f2235;border:1px solid #33385a}
  .lat .redes-lat a:hover{border-color:#9184d9}
  .lat .redes-lat svg{width:20px;height:20px}
  .topo-m{display:none}
  .veu{display:none}
  @media(min-width:900px){body{padding-left:260px}}
  @media(max-width:899px){
    .lat{transform:translateX(-100%)}
    body.menu-aberto .lat{transform:none;box-shadow:0 0 40px rgba(0,0,0,.6)}
    body.menu-aberto .veu{display:block;position:fixed;inset:0;z-index:15;background:rgba(0,0,0,.5)}
    .topo-m{display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:10;padding:10px 14px;background:rgba(22,24,38,.95);backdrop-filter:blur(8px);border-bottom:1px solid #33385a}
    .topo-m button{width:44px;height:44px;border-radius:12px;border:1px solid #33385a;background:#1f2235;color:#ecebf5;font-size:22px;cursor:pointer}
    .topo-m b{font-size:17px;font-weight:800}
  }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const aqui = (location.pathname.split('/').pop() || 'index.html');
  const atual = PAGINAS.find(p => p.href === aqui) || PAGINAS[2];
  const redes = G.redes || {};
  const lat = document.createElement('aside');
  lat.className = 'lat';
  lat.innerHTML =
    `<a class="marca" href="index.html">${MARCA}<span><b>Giro</b><small>PC Gamer</small></span></a>
     <nav>${PAGINAS.map(p => `<a href="${p.href}" class="${p === atual ? 'on' : ''}"><svg viewBox="0 0 24 24">${p.ic}</svg><span><b>${p.nome}</b><span>${p.sub}</span></span></a>`).join('')}</nav>
     <div class="redes-lat">${Object.keys(REDES).filter(k => redes[k]).map(k => `<a href="${redes[k]}" target="_blank" rel="noopener" aria-label="${REDES[k][0]}" title="${REDES[k][0]}">${REDES[k][1]}</a>`).join('')}</div>`;
  const topo = document.createElement('div');
  topo.className = 'topo-m';
  topo.innerHTML = `<button aria-label="Abrir menu">☰</button><b>${atual.nome}</b>`;
  const veu = document.createElement('div'); veu.className = 'veu';
  document.body.prepend(veu); document.body.prepend(lat); document.body.prepend(topo);
  topo.querySelector('button').onclick = () => document.body.classList.add('menu-aberto');
  veu.onclick = () => document.body.classList.remove('menu-aberto');
})();
