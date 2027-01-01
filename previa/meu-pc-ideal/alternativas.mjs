// Alternativas para corrigir a montagem: primeiro as que resolvem TODOS os erros, com a menor troca possível e, entre elas, a que menos muda o preço.
// Comissão e loja não entram na escolha. Só sugere peça com preço válido e montagem sem nenhuma incompatibilidade nova.
import { SLOTS, daCategoria } from '../giro-hardware/catalogo.mjs?v=7';
import { avalia, pendente } from './compat.mjs?v=7';
import { total, limpa } from './montagem.mjs?v=7';
const chave = i => i.grupo + '|' + i.tema;
export const errosDe = m => avalia(m).itens.filter(i => i.nivel === 'erro');
export function corrige(m0, max = 3){
  const m = limpa(m0), itens = errosDe(m); if (!itens.length) return [];
  const antes = new Set(itens.map(chave)), t0 = total(m), SL = SLOTS.map(s => s.k), envolvidas = [...new Set(itens.flatMap(i => i.pecas))];
  const testa = trocas => {
    const x = { ...m }; for (const [k, id] of trocas) x[k] = id;
    const a = avalia(x), e = a.itens.filter(i => i.nivel === 'erro'); if (e.length >= itens.length || e.some(i => !antes.has(chave(i)))) return null;
    const t = total(x); if (t.falta.length > t0.falta.length) return null;
    return { trocas, m: x, valor: t.valor, dif: Math.round((t.valor - t0.valor) * 100) / 100, resta: e.map(i => i.tema), confira: a.itens.filter(i => i.nivel === 'atencao' && i.cond !== 'atualiza').map(i => i.tema), semConfirmar: a.itens.filter(i => i.nivel === 'info' || i.cond === 'atualiza').map(i => ({ tema: i.tema, texto: i.texto })), pendente: !!pendente(a), estado: e.length ? 'parcial' : a.itens.some(i => i.nivel === 'info' || i.cond === 'atualiza') ? 'a_confirmar' : 'resolvida' };
  };
  const de = k => daCategoria(k).filter(p => p.id !== m[k]).map(p => [k, p.id]);
  let l = envolvidas.flatMap(de).map(t => testa([t])).filter(Boolean);
  if (!l.some(x => !x.resta.length)) l = [...l, ...envolvidas.flatMap((k, i) => de(k).flatMap(a => SL.filter(z => z !== k && m[z] && !(envolvidas.indexOf(z) >= 0 && envolvidas.indexOf(z) < i)).flatMap(de).map(b => testa([a, b])))).filter(Boolean)];
  // resolvida vem antes de "ainda não confirmada": preço menor não compensa a dúvida
  l.sort((a, b) => a.resta.length - b.resta.length || a.trocas.length - b.trocas.length || a.pendente - b.pendente || (a.estado === 'a_confirmar') - (b.estado === 'a_confirmar') || Math.abs(a.dif) - Math.abs(b.dif) || String(a.trocas).localeCompare(String(b.trocas)));
  if (l.length && !l[0].resta.length) l = l.filter(x => !x.resta.length); // havendo solução completa, não mostra meia solução
  const vistos = new Set(), out = []; // uma sugestão por conjunto de peças trocadas, para mostrar caminhos diferentes
  for (const x of l){ const k = x.trocas.map(t => t[0]).sort().join(); if (!vistos.has(k)){ vistos.add(k); out.push(x); } if (out.length === max) break; }
  return out;
}
