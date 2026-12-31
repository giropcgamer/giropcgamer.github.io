// Montagem: total, link compartilhável, cópia e montagens salvas. Sem tela aqui.
import { SLOTS, peca } from './catalogo.mjs?v=2';
import { OFERTAS } from './ofertas.mjs?v=2';
export const CHAVE = 'giro-pc-ideal';
const DIA = 864e5;
export const idadeDias = (agora = Date.now()) => (agora - Date.parse(OFERTAS.em)) / DIA;
export const precoAtual = (agora = Date.now()) => { const d = idadeDias(agora); return d >= -1 && d <= OFERTAS.validadeDias; };
export const limpa = m => Object.fromEntries(SLOTS.map(s => { const p = peca((m || {})[s.k]); return [s.k, p && p.cat === s.k ? p.id : null]; }));
const vale = o => o.disp && o.preco > 0;
export const ofertasDe = id => OFERTAS.itens.filter(o => o.cobre.length === 1 && o.cobre[0] === id);
const melhor = id => ofertasDe(id).filter(vale).sort((a, b) => a.preco - b.preco)[0] || null;
// soma só ofertas válidas; kit entra quando todas as peças dele estão na montagem e o total cai (ou evita peça sem preço)
export function total(m0){
  const m = limpa(m0), ids = SLOTS.map(s => m[s.k]).filter(id => id && !peca(id).daCaixa);
  const conta = kit => {
    const linhas = [], falta = [];
    if (kit) linhas.push({ ids: kit.cobre, oferta: kit });
    for (const id of ids){ if (kit && kit.cobre.includes(id)) continue; const o = melhor(id); o ? linhas.push({ ids: [id], oferta: o }) : falta.push(id); }
    return { linhas, falta, valor: Math.round(linhas.reduce((s, l) => s + l.oferta.preco * 100, 0)) / 100 };
  };
  const kits = OFERTAS.itens.filter(o => o.cobre.length > 1 && vale(o) && o.cobre.every(id => ids.includes(id)));
  return [null, ...kits].map(conta).sort((a, b) => a.falta.length - b.falta.length || a.valor - b.valor)[0];
}
export function linkDe(m, base, t, preset){
  const p = new URLSearchParams({ v: '1' });
  if (preset) p.set('pc', preset);
  for (const s of SLOTS) if (m[s.k]) p.set(s.k, m[s.k]);
  if (t && t.linhas.length && !t.falta.length){ p.set('t', t.valor.toFixed(2)); p.set('d', OFERTAS.em.slice(0, 10)); }
  return base + '?' + p;
}
// tudo que vem do endereço é conferido contra o catálogo; o que não existe é recusado e avisado
export function leLink(busca, presets){
  const q = new URLSearchParams(busca), ruins = [], m = {};
  if (![...SLOTS.map(s => s.k), 'pc'].some(k => q.has(k))) return null;
  let preset = null;
  if (q.has('pc')){ preset = presets.find(p => p.id === q.get('pc')) || null; if (!preset) ruins.push('PC recomendado'); }
  const temPecas = SLOTS.some(s => q.has(s.k));
  for (const s of SLOTS) if (q.has(s.k)){ const p = peca(q.get(s.k)); p && p.cat === s.k ? m[s.k] = p.id : ruins.push(s.nome.toLowerCase()); }
  const t = q.get('t'), d = q.get('d');
  const antes = /^\d{1,6}\.\d{2}$/.test(t || '') && /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d || '') ? { valor: +t, dia: d } : null;
  return { m: limpa(temPecas ? m : preset ? preset.pecas : {}), preset: preset ? preset.id : null, ruins, antes };
}
export function salvas(ls = localStorage){
  try { const l = JSON.parse(ls.getItem(CHAVE) || '[]'); return Array.isArray(l) ? l.filter(x => x && typeof x.id === 'string' && typeof x.nome === 'string').slice(0, 20).map(x => ({ id: x.id, nome: x.nome.slice(0, 40), m: limpa(x.m) })) : []; } catch { return []; }
}
export function grava(l, ls = localStorage){ try { ls.setItem(CHAVE, JSON.stringify(l.slice(0, 20))); return true; } catch { return false; } }
// abre o Meu PC Roda? já preenchido. null = o processador ou a placa ainda não existem lá
export function linkRoda(m){
  const c = peca(m.cpu), g = peca(m.gpu), r = peca(m.ram);
  if (!c || !r || !c.motor || (g && !g.motor) || (!g && !c.igpu)) return null;
  return '/testa.html?' + new URLSearchParams({ cpu: c.motor, gpu: g ? g.motor : 'Vídeo integrado (sem placa de vídeo)', ram: String(r.gb), pentes: String(r.pentes), disco: 'ssd', ver: 'todos' });
}
