// Imagem central do editor: camadas próprias que acompanham as peças escolhidas. É ilustrativa, não é foto nem 3D do produto.
import { peca } from '../giro-hardware/catalogo.mjs?v=6';
import { PASTA, esc } from './comum.mjs?v=6';
const IMG = PASTA + 'img/';
export function camadas(m){
  const P = k => peca(m[k]), l = [], b = P('case'), g = P('gpu'), c = P('cooler'), r = P('ram'), s = P('ssd');
  l.push({ k: 'case', f: !b || !b.fans ? 'base-0' : b.fans > 3 ? 'base-6' : 'base-3', falta: !b });
  if (m.psu) l.push({ k: 'psu', f: 'psu' });
  if (m.mobo) l.push({ k: 'mobo', f: 'mobo' });
  if (m.cpu && !c) l.push({ k: 'cpu', f: 'cpu' });
  if (s && s.tipo === 'NVMe') l.push({ k: 'ssd', f: 'ssd-m2' });
  if (c) l.push({ k: 'cooler', f: c.radiador ? 'cooler-agua' : c.torre ? 'cooler-torre' : 'cooler-caixa' });
  if (r) l.push({ k: 'ram', f: r.pentes > 1 ? 'ram-2' : 'ram-1' });
  if (g) l.push({ k: 'gpu', f: g.comp == null ? 'gpu-media' : g.comp < 230 ? 'gpu-curta' : g.comp < 280 ? 'gpu-media' : 'gpu-longa' });
  if (s && s.tipo !== 'NVMe') l.push({ k: 'ssd', f: 'ssd-sata' });
  return l;
}
export const desenha = (m, novo) => { const l = camadas(m); return `<div class="cena" role="img" aria-label="Ilustração do gabinete com as peças escolhidas até agora">${l.map(x => `<img src="${IMG}${x.f}.webp" alt="" width="720" height="760" class="${x.falta ? 'falta' : ''}${x.k === novo ? ' novo' : ''}" decoding="async">`).join('')}</div>`; };
export const foto = (n, alt, extra = '') => `<img src="${IMG}${n}.webp" alt="${esc(alt)}" ${extra}>`;
