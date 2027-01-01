// Montagem: total, link compartilhável, cópia e montagens salvas. Sem tela aqui.
import { SLOTS, peca } from '../giro-hardware/catalogo.mjs?v=7';
import { avalia } from './compat.mjs?v=7';
import { OFERTAS } from '../giro-hardware/ofertas.mjs?v=7';
import { vale, velha } from '../giro-hardware/lojas/contrato.mjs?v=7';
export { vale };
export const CHAVE = 'giro-pc-ideal';
const DIA = 864e5;
// idade da consulta mais nova. Com as linhas de uma montagem, a resposta é só dela: todas as ofertas usadas precisam estar no prazo.
export const idadeDias = (agora = Date.now()) => (agora - Date.parse(OFERTAS.ate || OFERTAS.em)) / DIA;
export const precoAtual = (agora = Date.now(), linhas = null) => { if (linhas) return linhas.every(l => !velha(l.oferta, agora, OFERTAS.validadeDias)); const d = idadeDias(agora); return d >= -1 && d <= OFERTAS.validadeDias; };
export const limpa = m => Object.fromEntries(SLOTS.map(s => { const p = peca((m || {})[s.k]); return [s.k, p && p.cat === s.k ? p.id : null]; }));
export const ofertasDe = id => OFERTAS.itens.filter(o => o.cobre.length === 1 && o.cobre[0] === id);
// Menor conta exata para um conjunto de peças. Primeiro cobre o máximo de peças, depois busca o menor valor.
// Kit só entra se TODAS as peças dele estão na montagem e nunca cobre a mesma peça duas vezes. Nada é trocado por "parecido".
export function cobre(ids, itens = OFERTAS.itens){
  const bit = new Map(ids.map((x, i) => [x, 1 << i])), tudo = (1 << ids.length) - 1, memo = new Map();
  const L = itens.filter(o => vale(o) && o.cobre.every(x => bit.has(x))).map(o => ({ o, m: o.cobre.reduce((s, x) => s | bit.get(x), 0), c: Math.round(o.preco * 100) })).sort((a, b) => a.c - b.c || b.o.cobre.length - a.o.cobre.length || (a.o.loja + a.o.cod).localeCompare(b.o.loja + b.o.cod));
  const f = feito => {
    if (feito === tudo) return { falta: 0, c: 0, l: null };
    if (memo.has(feito)) return memo.get(feito);
    let i = 0; while (feito & (1 << i)) i++;
    const r0 = f(feito | (1 << i)); let best = { falta: r0.falta + 1, c: r0.c, l: r0.l };
    for (const x of L) if ((x.m & (1 << i)) && !(x.m & feito)){ const r = f(feito | x.m); if (r.falta < best.falta || (r.falta === best.falta && r.c + x.c < best.c)) best = { falta: r.falta, c: r.c + x.c, l: { x: x.o, prox: r.l } }; }
    memo.set(feito, best); return best;
  };
  const r = f(0), linhas = []; for (let n = r.l; n; n = n.prox) linhas.push({ ids: n.x.cobre, oferta: n.x });
  const tem = new Set(linhas.flatMap(l => l.ids)); return { linhas, falta: ids.filter(x => !tem.has(x)), valor: r.c / 100 };
}
// peças que precisam ser compradas: o cooler que vem na caixa do processador não é um produto à parte
export const aComprar = m0 => { const m = limpa(m0); return SLOTS.map(s => m[s.k]).filter(id => id && !peca(id).daCaixa); };
export const total = m => cobre(aComprar(m));
const iguais = (a, b) => SLOTS.every(s => limpa(a)[s.k] === limpa(b)[s.k]);
export const mesmasPecas = iguais;
export const orcValido = v => { const n = Number(String(v ?? '').trim().replace(',', '.')); return Number.isFinite(n) && n >= 500 && n <= 100000 ? Math.round(n * 100) / 100 : null; };
// o = orçamento, r = versão do PC recomendado, t e d = total e data da consulta quando o link foi criado
export function linkDe(m, base, t, { preset = null, revisao = null, orc = null } = {}){
  const p = new URLSearchParams({ v: '1' });
  if (preset) { p.set('pc', preset); if (revisao) p.set('r', String(revisao)); }
  for (const s of SLOTS) if (m[s.k]) p.set(s.k, m[s.k]);
  if (orc) p.set('o', String(orc));
  if (t && t.linhas.length && !t.falta.length){ p.set('t', t.valor.toFixed(2)); p.set('d', (OFERTAS.ate || OFERTAS.em).slice(0, 10)); }
  return base + '?' + p;
}
// Tudo que vem do endereço é conferido contra o catálogo; o que não existe é recusado e avisado.
// O total do link nunca é usado na conta: ele só serve para avisar que o preço mudou.
export function leLink(busca, presets){
  const q = new URLSearchParams(busca), ruins = [], m = {};
  if (![...SLOTS.map(s => s.k), 'pc'].some(k => q.has(k))) return null;
  let preset = null, revisao = null, antiga = false;
  if (q.has('pc')){ preset = presets.find(p => p.id === q.get('pc')) || null; if (!preset) ruins.push('PC recomendado'); }
  const temPecas = SLOTS.some(s => q.has(s.k)), r = q.get('r');
  for (const s of SLOTS) if (q.has(s.k)){ const p = peca(q.get(s.k)); p && p.cat === s.k ? m[s.k] = p.id : ruins.push(s.nome.toLowerCase()); }
  let final = temPecas ? m : preset ? preset.pecas : {};
  if (preset){
    // link sem peças, mas com versão antiga: abre a lista daquela versão
    if (!temPecas && r && (preset.antes || {})[r]) final = preset.antes[r];
    const v = Object.entries(preset.antes || {}).find(([, x]) => iguais(x, final));
    if (iguais(preset.pecas, final)) revisao = preset.versao; else if (v) { revisao = +v[0]; antiga = true; }
  }
  const t = q.get('t'), d = q.get('d');
  const antes = /^\d{1,6}\.\d{2}$/.test(t || '') && /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(d || '') ? { valor: +t, dia: d } : null;
  if (q.has('o') && !orcValido(q.get('o'))) ruins.push('orçamento');
  return { m: limpa(final), preset: preset ? preset.id : null, revisao, antiga, orc: orcValido(q.get('o')), ruins, antes };
}
export function salvas(ls = localStorage){
  try { const l = JSON.parse(ls.getItem(CHAVE) || '[]'); return Array.isArray(l) ? l.filter(x => x && typeof x.id === 'string' && typeof x.nome === 'string').slice(0, 20).map(x => ({ id: x.id, nome: x.nome.slice(0, 40), m: limpa(x.m), orc: orcValido(x.orc) })) : []; } catch { return []; }
}
export function grava(l, ls = localStorage){ try { ls.setItem(CHAVE, JSON.stringify(l.slice(0, 20))); return true; } catch { return false; } }
// abre o Meu PC Roda? já preenchido. null = o processador ou a placa ainda não existem lá
export function linkRoda(m, meta = {}){
  const c = peca(m.cpu), g = peca(m.gpu), r = peca(m.ram);
  if (!c || !r || !c.motor || c.origem !== 'producao' || (g && g.origem !== 'producao') || (!g && !c.igpu)) return null;
  return '/testa.html?' + new URLSearchParams({ cpu: c.motor, gpu: g ? g.motor : 'Vídeo integrado (sem placa de vídeo)', ram: String(r.gb), pentes: String(r.pentes), disco: 'ssd', ver: 'todos', ...meta });
}

// Pode testar nos jogos? Uma regra só, usada nos cartões, no editor e no resultado da busca.
export function podeTestar(m, meta){
  const a = avalia(m);
  if (a.geral === 'erro') return { url: null, motivo: 'Corrija as incompatibilidades antes de testar este PC.' };
  if (a.faltam.length) return { url: null, motivo: 'Complete a montagem para testar o desempenho.' };
  const url = linkRoda(m, meta);
  return url ? { url, motivo: '' } : { url: null, motivo: 'O Meu PC Roda? ainda não tem este processador. Aqui na montagem, a estimativa aparece com confiança baixa.' };
}
const BRL = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }), dia = d => d.slice(0, 10).split('-').reverse().join('/');
// Lista de compra em texto (copiar e WhatsApp). O que impede a compra vem sempre na primeira linha.
export function listaTexto(m0, { link, orc = null, agora = Date.now() } = {}){
  const m = limpa(m0), a = avalia(m), t = total(m), de = n => a.itens.filter(i => i.nivel === n), out = [], nome = k => SLOTS.find(s => s.k === k).nome;
  if (a.faltam.length) out.push('NÃO COMPRE AINDA: a montagem está incompleta.', `Falta escolher: ${a.faltam.map(k => nome(k).toLowerCase()).join(', ')}.`);
  if (de('erro').length) out.push('NÃO COMPRE AINDA: há peças que não combinam.', ...de('erro').map(i => '- ' + i.texto));
  const ver = [...de('info'), ...de('atencao')];
  if (!out.length && t.falta.length) out.push('NÃO COMPRE AINDA: há peça sem preço confirmado.');
  if (ver.length) out.push('Confira os avisos antes de comprar.', ...ver.map(i => `- ${i.tema}: ${i.texto}`));
  if (out.length) out.push('');
  out.push(`Meu PC Ideal, preços de ${[...new Set(t.linhas.map(l => dia(l.oferta.em)))].sort((x, y) => x.slice(6) + x.slice(3, 5) + x.slice(0, 2) < y.slice(6) + y.slice(3, 5) + y.slice(0, 2) ? -1 : 1).join(' e ') || dia(OFERTAS.em)}${precoAtual(agora, t.linhas) ? '' : ' (já podem ter mudado)'}`);
  for (const s of SLOTS){
    const p = peca(m[s.k]); if (!p) continue;
    const l = t.linhas.find(x => x.ids.includes(p.id));
    out.push(`${s.nome}: ${p.nome} - ${p.daCaixa ? 'sem custo' : !l ? 'sem preço confirmado' : l.ids.length > 1 ? (l.ids[0] === p.id ? `${BRL(l.oferta.preco)} (kit com ${l.ids.length} peças)` : 'incluso no kit') : BRL(l.oferta.preco)}`);
  }
  out.push(`Total${t.falta.length || a.faltam.length ? ' parcial' : ''}: ${BRL(t.valor)} à vista no Pix, sem frete`);
  if (orc) out.push(`Orçamento: ${BRL(orc)} (${t.valor <= orc ? 'sobram' : 'passou'} ${BRL(Math.abs(Math.round((orc - t.valor) * 100) / 100))})`);
  if (link) out.push(link);
  return out.join('\n');
}
