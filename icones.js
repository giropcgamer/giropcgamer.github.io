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
