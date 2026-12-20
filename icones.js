// Ícones das peças (COR é trocado pela cor da seção).
window.GIRO_ICONES = {
  perif:'<svg viewBox="0 0 40 40"><rect x="2" y="20" width="24" height="12" rx="2" fill="#262a40" stroke="COR" stroke-width="2"/><g fill="COR"><rect x="6" y="24" width="3" height="2"/><rect x="11" y="24" width="3" height="2"/><rect x="16" y="24" width="3" height="2"/><rect x="8" y="28" width="12" height="2"/></g><rect x="28" y="12" width="10" height="17" rx="5" fill="#262a40" stroke="COR" stroke-width="2"/><path d="M33 12v6" stroke="COR" stroke-width="2"/><path d="M33 12c0-4-4-6-9-6" fill="none" stroke="COR" stroke-width="2"/></svg>',

  gpu:'<svg viewBox="0 0 40 40"><rect x="3" y="11" width="34" height="17" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><circle cx="13" cy="19.5" r="5" fill="none" stroke="COR" stroke-width="2"/><circle cx="27" cy="19.5" r="5" fill="none" stroke="COR" stroke-width="2"/><rect x="8" y="29" width="20" height="3" fill="#FAC775"/></svg>',
  fonte:'<svg viewBox="0 0 40 40"><rect x="4" y="8" width="32" height="24" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><circle cx="16" cy="20" r="7" fill="none" stroke="COR" stroke-width="2"/><path d="M16 13v14M9 20h14" stroke="COR" stroke-width="1.5"/><path d="M29 15l-3 6h4l-3 6" fill="none" stroke="#FAC775" stroke-width="2"/></svg>',
  ram:'<svg viewBox="0 0 40 40"><rect x="3" y="13" width="34" height="12" rx="2" fill="#262a40" stroke="COR" stroke-width="2"/><g fill="COR"><rect x="7" y="16" width="5" height="6"/><rect x="14" y="16" width="5" height="6"/><rect x="21" y="16" width="5" height="6"/><rect x="28" y="16" width="5" height="6"/></g><path d="M5 28h30" stroke="#FAC775" stroke-width="3" stroke-dasharray="2 1.5"/></svg>',
  cpu:'<svg viewBox="0 0 40 40"><rect x="9" y="9" width="22" height="22" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><rect x="15" y="15" width="10" height="10" rx="1" fill="COR"/><g stroke="#FAC775" stroke-width="2"><path d="M14 4v4M20 4v4M26 4v4M14 32v4M20 32v4M26 32v4M4 14h4M4 20h4M4 26h4M32 14h4M32 20h4M32 26h4"/></g></svg>',
  ssd:'<svg viewBox="0 0 40 40"><rect x="3" y="14" width="34" height="11" rx="2" fill="#262a40" stroke="COR" stroke-width="2"/><rect x="8" y="17" width="8" height="5" fill="COR"/><rect x="19" y="17" width="8" height="5" fill="COR"/><path d="M31 16v7" stroke="#FAC775" stroke-width="3"/></svg>',
  cooler:'<svg viewBox="0 0 40 40"><rect x="5" y="5" width="30" height="24" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><circle cx="20" cy="17" r="9" fill="none" stroke="COR" stroke-width="2"/><path d="M20 17c-1-4 1-7 4-7M20 17c4-1 7 1 7 4M20 17c1 4-1 7-4 7M20 17c-4 1-7-1-7-4" fill="none" stroke="COR" stroke-width="2"/><circle cx="20" cy="17" r="2" fill="#FAC775"/><path d="M14 30v4M18 30v4M22 30v4M26 30v4M11 35h18" stroke="#FAC775" stroke-width="2"/></svg>',
  pasta:'<svg viewBox="0 0 40 40"><rect x="8" y="14" width="22" height="12" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><path d="M30 17h4v6h-4" fill="none" stroke="COR" stroke-width="2"/><path d="M8 16L4 18v4l4 2" fill="none" stroke="#FAC775" stroke-width="2"/></svg>',
};


// PC completo por nível: mesa, monitor com a resolução, teclado, mouse e gabinete (volume, mesma paleta)
window.GIRO_SETUP = function (nivel, res) {
  const T = res === '4K' ? 3 : nivel === 'Avançado' ? 2 : nivel === 'Intermediário' ? 1 : 0;
  const cor = ['#5DCAA5', '#9184d9', '#EF9F27', '#EF9F27'][T];
  const cor2 = ['#5DCAA5', '#b4a9ff', '#FAC775', '#ff7aa8'][T];
  const px = { 'FULL HD': '1920 × 1080', 'QUAD HD': '2560 × 1440', '4K': '3840 × 2160' }[res] || '';
  const id = 'g' + T + res.replace(/\W/g, '');
  const u = n => `url(#${id}${n})`;
  let s = `<defs>
    <radialGradient id="${id}fundo" cx=".42" cy=".42" r=".6"><stop offset="0" stop-color="${cor}" stop-opacity="${[.18, .26, .34, .42][T]}"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e7f4"/><stop offset="1" stop-color="#d9d6ea"/></linearGradient>
    <linearGradient id="${id}ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1d3a"/><stop offset=".62" stop-color="${T ? '#4b3c86' : '#2a4a5a'}"/><stop offset="1" stop-color="${cor}"/></linearGradient>
    <linearGradient id="${id}sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAC775"/><stop offset="1" stop-color="${T >= 2 ? '#ff7aa8' : cor}"/></linearGradient>
    <linearGradient id="${id}rgb" x1="0" x2="1"><stop offset="0" stop-color="#ff7aa8"/><stop offset=".35" stop-color="#9184d9"/><stop offset=".7" stop-color="#5DCAA5"/><stop offset="1" stop-color="#FAC775"/></linearGradient>
    <linearGradient id="${id}vidro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <filter id="${id}bl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="${id}sb" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#1b1d2b" flood-opacity=".28"/></filter>
    <clipPath id="${id}tela"><rect x="0" y="0" width="1" height="1"/></clipPath>
  </defs>`;
  // fundo e mesa
  s += `<ellipse cx="112" cy="70" rx="120" ry="70" fill="${u('fundo')}"/>`;
  s += `<polygon points="18,124 242,124 256,148 4,148" fill="${u('mesa')}"/><polygon points="4,148 256,148 256,153 4,153" fill="#c7c3dc"/>`;
  // monitor
  const mw = [112, 124, 136, 150][T], mh = Math.round(mw * 9 / 16) + 6, mx = 104 - mw / 2, my = 112 - mh - 12;
  const sx = mx + 4, sy = my + 4, sw = mw - 8, sh = mh - (T ? 8 : 12);
  s += `<polygon points="${104 - 22},126 ${104 + 22},126 ${104 + 16},121 ${104 - 16},121" fill="#2d2f45" filter="${u('sb')}"/>`;
  s += `<polygon points="${104 - 5},${my + mh - 2} ${104 + 5},${my + mh - 2} ${104 + 7},122 ${104 - 7},122" fill="#3a3d57"/>`;
  if (T >= 2) s += `<rect x="${mx + 6}" y="${my + 6}" width="${mw - 12}" height="${mh - 6}" rx="6" fill="${cor}" opacity=".55" filter="${u('bl')}"/>`;
  s += `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="${T ? 5 : 4}" fill="#15172a" filter="${u('sb')}"/>`;
  s += `<clipPath id="${id}c"><rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="2"/></clipPath><g clip-path="url(#${id}c)">`;
  s += `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="${u('ceu')}"/>`;
  const hz = sy + sh * .66, cx = sx + sw / 2;
  s += `<circle cx="${cx}" cy="${hz}" r="${sh * .3}" fill="${u('sol')}"/>`;
  for (let k = 0; k < 4; k++) s += `<rect x="${cx - sh * .3}" y="${hz - sh * .2 + k * sh * .06}" width="${sh * .6}" height="${1 + k * .5}" fill="${T ? '#2c2550' : '#23384a'}" opacity=".9"/>`;
  s += `<polygon points="${sx},${hz} ${sx + sw * .14},${hz - sh * .22} ${sx + sw * .26},${hz - sh * .08} ${sx + sw * .36},${hz - sh * .27} ${sx + sw * .48},${hz}" fill="#241f45"/>`;
  s += `<polygon points="${sx + sw * .52},${hz} ${sx + sw * .66},${hz - sh * .3} ${sx + sw * .76},${hz - sh * .12} ${sx + sw * .88},${hz - sh * .24} ${sx + sw},${hz - sh * .08} ${sx + sw},${hz}" fill="#241f45"/>`;
  s += `<rect x="${sx}" y="${hz}" width="${sw}" height="${sh - (hz - sy)}" fill="#1b1838"/>`;
  for (let k = 1; k < 5; k++) s += `<line x1="${sx}" y1="${hz + k * k * 1.3}" x2="${sx + sw}" y2="${hz + k * k * 1.3}" stroke="${cor}" stroke-width=".7" opacity=".6"/>`;
  for (let k = -5; k <= 5; k++) s += `<line x1="${cx + k * 6}" y1="${hz}" x2="${cx + k * 28}" y2="${sy + sh}" stroke="${cor}" stroke-width=".7" opacity=".6"/>`;
  const fs = res === '4K' ? 34 : [17, 18, 20, 22][T];
  s += `<text x="${cx}" y="${sy + sh * .34}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="${fs}" fill="#fff" stroke="#15172a" stroke-width="3" paint-order="stroke" letter-spacing=".5">${res}</text>`;
  s += `<text x="${cx}" y="${sy + sh * .34 + 11}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="7.5" fill="#fff" opacity=".85" stroke="#15172a" stroke-width="2" paint-order="stroke">${px}</text>`;
  s += `<polygon points="${sx + sw * .6},${sy} ${sx + sw * .78},${sy} ${sx + sw * .45},${sy + sh} ${sx + sw * .27},${sy + sh}" fill="#fff" opacity=".07"/></g>`;
  if (!T) s += `<circle cx="${104}" cy="${my + mh - 4}" r="1.3" fill="${cor}"/>`;
  // gabinete
  const cw = [36, 42, 48, 52][T], ch = [62, 74, 84, 90][T], d = 12, gx = 246 - cw - d, gy = 136 - ch;
  if (T) s += `<ellipse cx="${gx + cw / 2}" cy="${gy + ch / 2}" rx="${cw * .7}" ry="${ch * .5}" fill="${cor}" opacity="${[0, .25, .4, .5][T]}" filter="${u('bl')}"/>`;
  s += `<g filter="${u('sb')}"><polygon points="${gx},${gy} ${gx + d},${gy - 6} ${gx + cw + d},${gy - 6} ${gx + cw},${gy}" fill="#4a4d6b"/>`;
  s += `<polygon points="${gx + cw},${gy} ${gx + cw + d},${gy - 6} ${gx + cw + d},${gy + ch - 6} ${gx + cw},${gy + ch}" fill="#1f2133"/>`;
  s += `<rect x="${gx}" y="${gy}" width="${cw}" height="${ch}" rx="2.5" fill="#2d2f45"/></g>`;
  const nfan = [1, 2, 3, 3][T];
  for (let k = 0; k < nfan; k++) {
    const fy = gy + 8 + (k + .5) * (ch - 22) / nfan;
    s += `<ellipse cx="${gx + cw + d / 2}" cy="${fy - 3}" rx="${d * .3}" ry="${Math.min((ch - 22) / nfan / 2 - 1.5, 9)}" fill="#15172a" stroke="${T >= 3 ? u('rgb') : T ? cor2 : '#6b6e8c'}" stroke-width="1.8"/>`;
  }
  if (!T) {
    for (let k = 0; k < 6; k++) s += `<rect x="${gx + 7}" y="${gy + 10 + k * 5.5}" width="${cw - 14}" height="2.4" rx="1.2" fill="#3e4160"/>`;
    s += `<circle cx="${gx + cw - 6}" cy="${gy + 6}" r="1.6" fill="${cor}"/>`;
  } else {
    const ix = gx + 3, iy = gy + 3, iw = cw - 6, ih = ch - 6;
    s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="1.5" fill="#14162a"/>`;
    s += `<rect x="${ix + 3}" y="${iy + 3}" width="${iw * .7}" height="${ih * .58}" rx="1.5" fill="#23263d"/>`;
    for (let k = 0; k < 2; k++) s += `<rect x="${ix + iw * .58 + k * 3.2}" y="${iy + 6}" width="2" height="${ih * .24}" rx=".6" fill="#3a3d57"/><rect x="${ix + iw * .58 + k * 3.2}" y="${iy + 6}" width="2" height="2.5" fill="${T >= 2 ? u('rgb') : cor2}"/>`;
    if (T >= 2) {
      s += `<rect x="${ix + 2}" y="${iy + 1}" width="${iw - 4}" height="5" rx="1.5" fill="#2d2f45"/>`;
      s += `<circle cx="${ix + iw * .32}" cy="${iy + ih * .24}" r="${iw * .12}" fill="#1b1d2b" stroke="${u('rgb')}" stroke-width="1.8"/>`;
    } else {
      s += `<rect x="${ix + iw * .18}" y="${iy + ih * .12}" width="${iw * .26}" height="${ih * .22}" rx="1.5" fill="#8a8ca3"/>`;
      for (let k = 1; k < 5; k++) s += `<rect x="${ix + iw * .18}" y="${iy + ih * .12 + k * ih * .044}" width="${iw * .26}" height=".8" fill="#5d6080"/>`;
    }
    const gwid = iw * [0, .72, .86, .9][T], ghei = [0, 9, 11, 12][T], gyy = iy + ih * .56;
    s += `<rect x="${ix + 2}" y="${gyy}" width="${gwid}" height="${ghei}" rx="1.5" fill="#3a3d57"/>`;
    s += `<rect x="${ix + 2}" y="${gyy + ghei - 2}" width="${gwid}" height="2" fill="${T >= 2 ? u('rgb') : cor2}"/>`;
    s += `<rect x="${ix + 4}" y="${gyy + 2.5}" width="${gwid * .35}" height="2" rx="1" fill="#5d6080"/>`;
    s += `<rect x="${ix + 2}" y="${iy + ih - 12}" width="${iw - 4}" height="10" rx="1.5" fill="#23263d"/>`;
    s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="1.5" fill="${u('vidro')}" stroke="${cor2}" stroke-width=".8" stroke-opacity=".7"/>`;
  }
  // teclado
  const kw = [92, 100, 106, 112][T], kx = 104 - kw / 2 - 6, ky = 131, kh = 11;
  s += `<g filter="${u('sb')}"><polygon points="${kx + 5},${ky} ${kx + kw + 5},${ky} ${kx + kw},${ky + kh} ${kx},${ky + kh}" fill="#2d2f45"/><polygon points="${kx},${ky + kh} ${kx + kw},${ky + kh} ${kx + kw},${ky + kh + 2} ${kx},${ky + kh + 2}" fill="#1b1d2b"/></g>`;
  const cols = Math.floor((kw - 6) / 6.2);
  for (let r = 0; r < 4; r++) for (let c = 0; c < cols; c++) {
    const off = 5 - r * 1.25, w = (r === 3 && c > cols * .3 && c < cols * .7) ? 0 : 4.8;
    if (!w) continue;
    s += `<rect x="${kx + 3 + off + c * 6.2}" y="${ky + 1.2 + r * 2.5}" width="${w}" height="1.9" rx=".5" fill="${T >= 3 ? u('rgb') : T >= 2 ? '#575a7a' : '#4a4d6b'}"/>`;
  }
  s += `<rect x="${kx + 3 + 5 - 3 * 1.25 + Math.floor(cols * .3 + 1) * 6.2}" y="${ky + 1.2 + 3 * 2.5}" width="${Math.floor(cols * .4 - 1) * 6.2 + 4.8}" height="1.9" rx=".5" fill="${T >= 3 ? u('rgb') : '#575a7a'}"/>`;
  if (T >= 2) s += `<rect x="${kx}" y="${ky + kh + 1}" width="${kw}" height="1.6" fill="${u('rgb')}" opacity=".8"/>`;
  // mouse (com mousepad a partir do intermediário)
  const mxx = kx + kw + 20;
  if (T) s += `<polygon points="${mxx - 12},${ky - 2} ${mxx + 14},${ky - 2} ${mxx + 17},${ky + 15} ${mxx - 15},${ky + 15}" fill="#3a3d57" opacity=".9"/>`;
  s += `<path d="M${mxx} ${ky + 1} c5 0 6 4 6 7 c0 4 -3 6 -6 6 c-3 0 -6 -2 -6 -6 c0 -3 1 -7 6 -7z" fill="#2d2f45" filter="${u('sb')}"/>`;
  s += `<rect x="${mxx - .6}" y="${ky + 2.5}" width="1.2" height="3.2" rx=".6" fill="${T >= 2 ? cor2 : cor}"/>`;
  // headset no apoio (avançado)
  if (T >= 2) {
    const hx = 16, hy = 86;
    s += `<rect x="${hx + 9}" y="${hy + 6}" width="3" height="${126 - hy - 6}" fill="#3a3d57"/><ellipse cx="${hx + 10.5}" cy="126" rx="9" ry="2.2" fill="#2d2f45"/>`;
    s += `<path d="M${hx} ${hy + 20} c0 -26 21 -26 21 0" fill="none" stroke="#2d2f45" stroke-width="3.5"/>`;
    s += `<rect x="${hx - 3}" y="${hy + 14}" width="7" height="13" rx="3" fill="#2d2f45"/><rect x="${hx + 17}" y="${hy + 14}" width="7" height="13" rx="3" fill="#2d2f45"/>`;
    s += `<rect x="${hx - 3}" y="${hy + 18}" width="1.6" height="5" fill="${cor2}"/>`;
  }
  return `<svg viewBox="0 0 260 158" class="pcimg" role="img" aria-label="PC ${nivel} completo com monitor ${res}">${s}</svg>`;
};

// Fotos dos níveis de PC (ilustrações enviadas pelo Júlio, 15/12/2026): uma por nível
window.GIRO_FOTO = function (nivel) {
  const arq = { 'Entrada': 'pc-entrada', 'Intermediário': 'pc-intermediario' }[nivel] || 'pc-avancado';
  return `<img src="img/${arq}.webp" alt="Setup gamer de nível ${nivel}" width="960" height="540" loading="lazy" decoding="async">`;
};
// Agrupa os PCs por nível, mantendo o índice original (para os links #pcN)
window.GIRO_NIVEIS = function (pcs) {
  const m = new Map();
  pcs.forEach((p, i) => { if (!m.has(p.nivel)) m.set(p.nivel, { nivel: p.nivel, cor: p.cor, pcs: [] }); m.get(p.nivel).pcs.push({ ...p, i }); });
  return [...m.values()];
};
