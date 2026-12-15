// Ícones das peças (COR é trocado pela cor da seção).
window.GIRO_ICONES = {
  perif:'<svg viewBox="0 0 40 40"><rect x="2" y="20" width="24" height="12" rx="2" fill="#262a40" stroke="COR" stroke-width="2"/><g fill="COR"><rect x="6" y="24" width="3" height="2"/><rect x="11" y="24" width="3" height="2"/><rect x="16" y="24" width="3" height="2"/><rect x="8" y="28" width="12" height="2"/></g><rect x="28" y="12" width="10" height="17" rx="5" fill="#262a40" stroke="COR" stroke-width="2"/><path d="M33 12v6" stroke="COR" stroke-width="2"/><path d="M33 12c0-4-4-6-9-6" fill="none" stroke="COR" stroke-width="2"/></svg>',

  gpu:'<svg viewBox="0 0 40 40"><rect x="3" y="11" width="34" height="17" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><circle cx="13" cy="19.5" r="5" fill="none" stroke="COR" stroke-width="2"/><circle cx="27" cy="19.5" r="5" fill="none" stroke="COR" stroke-width="2"/><rect x="8" y="29" width="20" height="3" fill="#FAC775"/></svg>',
  fonte:'<svg viewBox="0 0 40 40"><rect x="4" y="8" width="32" height="24" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><circle cx="16" cy="20" r="7" fill="none" stroke="COR" stroke-width="2"/><path d="M16 13v14M9 20h14" stroke="COR" stroke-width="1.5"/><path d="M29 15l-3 6h4l-3 6" fill="none" stroke="#FAC775" stroke-width="2"/></svg>',
  ram:'<svg viewBox="0 0 40 40"><rect x="3" y="13" width="34" height="12" rx="2" fill="#262a40" stroke="COR" stroke-width="2"/><g fill="COR"><rect x="7" y="16" width="5" height="6"/><rect x="14" y="16" width="5" height="6"/><rect x="21" y="16" width="5" height="6"/><rect x="28" y="16" width="5" height="6"/></g><path d="M5 28h30" stroke="#FAC775" stroke-width="3" stroke-dasharray="2 1.5"/></svg>',
  cpu:'<svg viewBox="0 0 40 40"><rect x="9" y="9" width="22" height="22" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><rect x="15" y="15" width="10" height="10" rx="1" fill="COR"/><g stroke="#FAC775" stroke-width="2"><path d="M14 4v4M20 4v4M26 4v4M14 32v4M20 32v4M26 32v4M4 14h4M4 20h4M4 26h4M32 14h4M32 20h4M32 26h4"/></g></svg>',
  ssd:'<svg viewBox="0 0 40 40"><rect x="3" y="14" width="34" height="11" rx="2" fill="#262a40" stroke="COR" stroke-width="2"/><rect x="8" y="17" width="8" height="5" fill="COR"/><rect x="19" y="17" width="8" height="5" fill="COR"/><path d="M31 16v7" stroke="#FAC775" stroke-width="3"/></svg>',
  pasta:'<svg viewBox="0 0 40 40"><rect x="8" y="14" width="22" height="12" rx="3" fill="#262a40" stroke="COR" stroke-width="2"/><path d="M30 17h4v6h-4" fill="none" stroke="COR" stroke-width="2"/><path d="M8 16L4 18v4l4 2" fill="none" stroke="#FAC775" stroke-width="2"/></svg>',
};

// Desenho de cada nível de PC pronto (gabinete com volume, mesma paleta)
window.GIRO_PC = (function () {
  function pc(o) {
    const { W, H, d, glass, fans, cor, gpu, aio, glow, id } = o;
    const x = (170 - W - d) / 2, y = 112 - H, dy = d * 0.5;
    let s = `<ellipse cx="${x + (W + d) / 2}" cy="114" rx="${(W + d) / 2 + 6}" ry="5" fill="#1b1d2b" opacity=".18"/>`;
    if (glow) s += `<ellipse cx="${x + W / 2}" cy="${y + H / 2}" rx="${W * .75}" ry="${H * .62}" fill="${cor}" opacity=".28" filter="url(#bl${id})"/>`;
    s += `<polygon points="${x},${y} ${x + d},${y - dy} ${x + W + d},${y - dy} ${x + W},${y}" fill="#4a4d6b"/>`;
    s += `<polygon points="${x + W},${y} ${x + W + d},${y - dy} ${x + W + d},${y + H - dy} ${x + W},${y + H}" fill="#1f2133"/>`;
    for (let i = 0; i < fans; i++) {
      const fy = y + 10 + i * ((H - 18) / Math.max(fans, 1)) + (H - 18) / fans / 2 - dy / 2;
      s += `<ellipse cx="${x + W + d / 2}" cy="${fy}" rx="${d * .32}" ry="${Math.min((H - 18) / fans / 2 - 1.5, d * .55)}" fill="none" stroke="${glass ? cor : '#6b6e8c'}" stroke-width="2"/>`;
    }
    s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="3" fill="#2d2f45"/>`;
    if (!glass) {
      for (let i = 0; i < 5; i++) s += `<rect x="${x + 8}" y="${y + 12 + i * 6}" width="${W - 16}" height="2.5" rx="1.2" fill="#3e4160"/>`;
      s += `<rect x="${x + 6}" y="${y + H - 12}" width="${W - 12}" height="5" rx="2" fill="${cor}" opacity=".9"/>`;
    } else {
      const ix = x + 4, iy = y + 4, iw = W - 8, ih = H - 8;
      s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="2" fill="#191b2a"/>`;
      s += `<rect x="${ix + 4}" y="${iy + 4}" width="${iw * .62}" height="${ih * .6}" rx="2" fill="#262940"/>`;
      if (aio) {
        s += `<rect x="${ix + 3}" y="${iy + 2}" width="${iw - 6}" height="7" rx="2" fill="#3a3d57"/>`;
        s += `<circle cx="${ix + iw * .32}" cy="${iy + ih * .28}" r="${iw * .1}" fill="#20223a" stroke="${cor}" stroke-width="2"/>`;
      } else {
        s += `<rect x="${ix + iw * .2}" y="${iy + ih * .14}" width="${iw * .24}" height="${ih * .24}" rx="2" fill="#8a8ca3"/>`;
      }
      const gy = iy + ih * .5, gw = iw * (gpu === 'grande' ? .88 : .7), gh = gpu === 'grande' ? 13 : 10;
      s += `<rect x="${ix + 3}" y="${gy}" width="${gw}" height="${gh}" rx="2" fill="#3a3d57"/>`;
      const nf = gpu === 'grande' ? 3 : 2;
      for (let i = 0; i < nf; i++) s += `<circle cx="${ix + 3 + gw * (i + .5) / nf}" cy="${gy + gh / 2}" r="${gh * .34}" fill="#20223a" stroke="#6b6e8c" stroke-width="1.2"/>`;
      s += `<rect x="${ix + 3}" y="${gy + gh}" width="${gw}" height="2" fill="${cor}"/>`;
      s += `<rect x="${ix + 3}" y="${iy + ih - 13}" width="${iw - 6}" height="10" rx="2" fill="#2a2c42"/>`;
      s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="2" fill="none" stroke="${cor}" stroke-width="1.5" opacity=".8"/>`;
      s += `<polygon points="${ix + iw * .55},${iy} ${ix + iw * .75},${iy} ${ix + iw * .3},${iy + ih} ${ix + iw * .1},${iy + ih}" fill="#fff" opacity=".06"/>`;
    }
    return `<svg viewBox="0 0 170 118" class="pcimg"><defs><filter id="bl${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter></defs>${s}</svg>`;
  }
  return {
    'Entrada': pc({ id: 'e', W: 50, H: 62, d: 14, glass: false, fans: 1, cor: '#5DCAA5' }),
    'Intermediário': pc({ id: 'i', W: 60, H: 80, d: 16, glass: true, fans: 2, cor: '#9184d9', gpu: 'media', glow: true }),
    'Avançado': pc({ id: 'a', W: 72, H: 98, d: 18, glass: true, fans: 3, cor: '#EF9F27', gpu: 'grande', aio: true, glow: true })
  };
})();

// PC completo (monitor com a resolução, teclado, mouse e gabinete) por nível
window.GIRO_SETUP = function (nivel, res) {
  const L = { 'Entrada': { mw: 96, mh: 58, cor: '#5DCAA5', cw: 30, ch: 50, vidro: false, rgb: false },
              'Intermediário': { mw: 106, mh: 62, cor: '#9184d9', cw: 34, ch: 58, vidro: true, rgb: false },
              'Avançado': { mw: 118, mh: 68, cor: '#EF9F27', cw: 38, ch: 66, vidro: true, rgb: true } }[nivel];
  const id = (nivel + res).replace(/\W/g, '');
  const { mw, mh, cor, cw, ch, vidro, rgb } = L;
  const mx = 8, my = 92 - mh - 14, base = 104;
  let s = `<defs><linearGradient id="tela${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${rgb ? '#3a2a5e' : '#2b2d48'}"/><stop offset="1" stop-color="${cor}"/></linearGradient>
    <linearGradient id="rgb${id}" x1="0" x2="1"><stop offset="0" stop-color="#ff6fa5"/><stop offset=".5" stop-color="#9184d9"/><stop offset="1" stop-color="#5DCAA5"/></linearGradient>
    <filter id="bl${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter></defs>`;
  s += `<ellipse cx="100" cy="122" rx="92" ry="5" fill="#1b1d2b" opacity=".14"/>`;
  if (vidro) s += `<ellipse cx="${mx + mw / 2}" cy="${my + mh / 2}" rx="${mw * .6}" ry="${mh * .6}" fill="${cor}" opacity="${rgb ? .35 : .2}" filter="url(#bl${id})"/>`;
  // monitor
  s += `<rect x="${mx + mw / 2 - 5}" y="${my + mh}" width="10" height="${base - my - mh - 4}" fill="#3a3d57"/>`;
  s += `<path d="M${mx + mw / 2 - 20} ${base} L${mx + mw / 2 + 20} ${base} L${mx + mw / 2 + 14} ${base - 5} L${mx + mw / 2 - 14} ${base - 5} Z" fill="#2d2f45"/>`;
  s += `<rect x="${mx}" y="${my}" width="${mw}" height="${mh}" rx="4" fill="#1f2133"/>`;
  s += `<rect x="${mx + 3}" y="${my + 3}" width="${mw - 6}" height="${mh - 6}" rx="2" fill="url(#tela${id})"/>`;
  s += `<polygon points="${mx + mw * .55},${my + 3} ${mx + mw * .72},${my + 3} ${mx + mw * .42},${my + mh - 3} ${mx + mw * .25},${my + mh - 3}" fill="#fff" opacity=".07"/>`;
  const fs = res.length > 3 ? (mw > 100 ? 15 : 14) : 24;
  s += `<text x="${mx + mw / 2}" y="${my + mh / 2 + fs * .36}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="${fs}" fill="#fff" letter-spacing=".5">${res}</text>`;
  // gabinete
  const cx = 196 - cw - 8, cy = base + 8 - ch, d = 8;
  if (rgb) s += `<ellipse cx="${cx + cw / 2}" cy="${cy + ch / 2}" rx="${cw * .8}" ry="${ch * .55}" fill="${cor}" opacity=".35" filter="url(#bl${id})"/>`;
  s += `<polygon points="${cx},${cy} ${cx + d},${cy - 5} ${cx + cw + d},${cy - 5} ${cx + cw},${cy}" fill="#4a4d6b"/>`;
  s += `<polygon points="${cx + cw},${cy} ${cx + cw + d},${cy - 5} ${cx + cw + d},${cy + ch - 5} ${cx + cw},${cy + ch}" fill="#1f2133"/>`;
  s += `<rect x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="2" fill="#2d2f45"/>`;
  if (!vidro) {
    for (let i = 0; i < 4; i++) s += `<rect x="${cx + 6}" y="${cy + 9 + i * 6}" width="${cw - 12}" height="2.5" rx="1" fill="#3e4160"/>`;
    s += `<rect x="${cx + 5}" y="${cy + ch - 9}" width="${cw - 10}" height="3.5" rx="1.5" fill="${cor}"/>`;
  } else {
    s += `<rect x="${cx + 3}" y="${cy + 3}" width="${cw - 6}" height="${ch - 6}" rx="1.5" fill="#191b2a" stroke="${cor}" stroke-width="1.2"/>`;
    s += `<rect x="${cx + 6}" y="${cy + ch * .5}" width="${cw - 12}" height="6" rx="1" fill="#3a3d57"/><rect x="${cx + 6}" y="${cy + ch * .5 + 6}" width="${cw - 12}" height="1.5" fill="${cor}"/>`;
    const nf = rgb ? 3 : 2;
    for (let i = 0; i < nf; i++) s += `<circle cx="${cx + cw / 2}" cy="${cy + 10 + i * 9}" r="3.4" fill="none" stroke="${rgb ? `url(#rgb${id})` : cor}" stroke-width="1.6"/>`;
  }
  // teclado e mouse
  const kx = 30, ky = 110, kw = rgb ? 110 : 96;
  s += `<polygon points="${kx + 6},${ky} ${kx + kw + 6},${ky} ${kx + kw},${ky + 10} ${kx},${ky + 10}" fill="#2d2f45"/>`;
  for (let r = 0; r < 3; r++) for (let k = 0; k < Math.floor(kw / 8); k++)
    s += `<rect x="${kx + 4 + k * 8 + (2 - r) * 1.6}" y="${ky + 1.6 + r * 2.8}" width="6" height="2" rx=".6" fill="${rgb ? `url(#rgb${id})` : '#4a4d6b'}" opacity="${rgb ? .9 : 1}"/>`;
  s += `<ellipse cx="${kx + kw + 22}" cy="${ky + 6}" rx="5" ry="7" fill="#2d2f45"/><rect x="${kx + kw + 21.4}" y="${ky + 1}" width="1.2" height="4" fill="${cor}"/>`;
  return `<svg viewBox="0 0 200 128" class="pcimg" role="img" aria-label="PC ${nivel} com monitor ${res}">${s}</svg>`;
};
