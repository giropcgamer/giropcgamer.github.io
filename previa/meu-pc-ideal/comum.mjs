// Pedaços de tela usados por todas as partes do Meu PC Ideal.
import { SLOTS, peca } from '../giro-hardware/catalogo.mjs?v=7';
import { NIVEL } from './compat.mjs?v=7';
import { OFERTAS } from '../giro-hardware/ofertas.mjs?v=7';
import { precoAtual, total } from './montagem.mjs?v=7';
export const VERSAO_APP = 'V3.3';
export const PASTA = '/previa/meu-pc-ideal/', BASE = location.origin + PASTA;
export const $ = id => document.getElementById(id);
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const R$ = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const reais = v => R$(v).replace(',00', '');
export const dia = d => d.slice(0, 10).split('-').reverse().join('/');
export const ATUAL = precoAtual(), quando = em => `${dia(em)} às ${em.slice(11, 16).replace(':', 'h')}`;
// duas datas quando as peças foram consultadas em dias diferentes
export const periodo = (de, ate) => de.slice(0, 10) === ate.slice(0, 10) ? quando(ate) : `${dia(de)} e ${dia(ate)}`;
export const QUANDO = periodo(OFERTAS.em, OFERTAS.ate || OFERTAS.em);
// data e validade dos preços de uma montagem só
export const datas = t => { const d = t.linhas.map(l => l.oferta.em).sort(); return d.length ? periodo(d[0], d.at(-1)) : QUANDO; }, emDia = t => precoAtual(Date.now(), t.linhas);
export const nomeSlot = k => SLOTS.find(s => s.k === k).nome;
export const precoTxt = t => t.falta.length ? `${R$(t.valor)} + ${t.falta.length} sem preço` : R$(t.valor);
const IC = {
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/>', gpu: '<rect x="2" y="7" width="20" height="10" rx="2"/><circle cx="8" cy="12" r="2.6"/><circle cx="16" cy="12" r="2.6"/><path d="M5 17v3"/>',
  mobo: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h5v5H7zM15 7v7M18 7v7M7 16h10"/>', ram: '<path d="M2 8h20v8H2zM6 8v5m4-5v5m4-5v5m4-5v5M4 16v2m16-2v2"/>', compra: '<path d="M3 4h3l2.400 11h9.600l2-8H7"/><circle cx="10" cy="19" r="1.600"/><circle cx="17" cy="19" r="1.600"/>', ssd: '<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 11h4v2H7zM14 11h4"/>',
  psu: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="10" cy="12" r="4"/><path d="M17 9v6"/>', case: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M9 6h6M9 9h6"/><circle cx="12" cy="16" r="2"/>', cooler: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 4-5 4-5M14 12c4 0 5 4 5 4M12 14c0 4-4 5-4 5M10 12c-4 0-5-4-5-4"/>',
  estrela: '<path d="M12 3l2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 16.800 6.600 19.700l1.100-6.100L3.200 9.400l6.100-.8z"/>', dinheiro: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
  ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', atencao: '<path d="M12 6v8M12 17.500v.5"/>', erro: '<path d="M7 7l10 10M17 7L7 17"/>', info: '<path d="M9 9.500c0-4 6-4 6-.3 0 2.300-3 2.300-3 4.800M12 17.500v.5"/>', nota: '<path d="M12 11v7M12 6.500v.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', seta: '<path d="M15 5l-7 7 7 7"/>'
};
export const ic = (k, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
export const tag = (n, txt = NIVEL[n]) => `<span class="tag n-${n}">${ic(n)}${esc(txt)}</span>`;
export function precoDe(k, m, t){
  const p = peca(m[k]); if (!p) return { v: '', nota: '' };
  if (p.daCaixa) return { v: 'Sem custo', nota: '' };
  const l = t.linhas.find(x => x.ids.includes(p.id)); if (!l) return { v: '', nota: 'sem preço confirmado' };
  if (l.ids.length < 2) return { v: R$(l.oferta.preco), nota: '' };
  const dono = SLOTS.find(s => l.ids.includes(m[s.k])).k === k;
  return dono ? { v: R$(l.oferta.preco), nota: `kit com ${l.ids.length} peças` } : { v: '', nota: 'incluso no kit' };
}
export const nomePeca = (k, m) => { const p = peca(m[k]), c = peca(m.cpu); return p ? p.nome : k === 'gpu' && c && c.igpu ? `Vídeo integrado (${c.igpu})` : ''; };
export const botaoJogos = (a, d = '') => `<button class="b" data-a="${a}" ${d}>Desempenho nos jogos</button>`;
export const listaPecas = (m, precos = true) => { const t = total(m); return `<ul class="pecas">${SLOTS.map(s => { const n = nomePeca(s.k, m), v = precoDe(s.k, m, t); return `<li><span>${s.nome}</span><b>${esc(n || 'A escolher')}</b>${precos ? `<em>${esc(v.v || v.nota)}${v.v && v.nota ? `<small>${esc(v.nota)}</small>` : ''}</em>` : ''}</li>`; }).join('')}</ul>`; };
export function fala(t){ const r = $('recado'); r.textContent = t; r.hidden = false; clearTimeout(fala.t); fala.t = setTimeout(() => r.hidden = true, 3800); }
// copia de verdade; se o navegador recusar, mostra o texto selecionado para copiar à mão
export async function copia(txt, ok){
  try { await navigator.clipboard.writeText(txt); return fala(ok); } catch { /* tenta do jeito antigo */ }
  const a = Object.assign(document.createElement('textarea'), { value: txt, readOnly: true }); a.style.cssText = 'position:fixed;opacity:0'; const foco = document.activeElement; document.body.append(a); a.select();
  let deu = false; try { deu = document.execCommand('copy'); } catch { deu = false; } a.remove(); if (foco) foco.focus();
  if (deu) return fala(ok);
  abreCaixa('Copie o texto', `<p class="nota">O navegador não deixou copiar sozinho. Selecione e copie:</p><textarea class="manual" id="manual" readonly rows="12">${esc(txt)}</textarea>`); $('manual').select();
}
// ---------- caixa lateral (dialog nativo: prende o foco, fecha no Esc e devolve o foco a quem abriu) ----------
export function abreCaixa(titulo, html, cls = ''){
  const d = $('caixa'); d.className = cls; d.innerHTML = `<div class="cx-h"><h2 id="cx-t" tabindex="-1">${esc(titulo)}</h2><button class="b mini" data-a="fecha" aria-label="Fechar">${ic('x')}</button></div><div class="cx-c">${html}</div>`;
  if (!d.open) d.showModal(); $('cx-t').focus();
}
export const fechaCaixa = () => { const d = $('caixa'); if (d.open) d.close(); };
