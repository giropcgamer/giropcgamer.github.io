// Alternativas para corrigir um problema: a menor troca possível e, entre elas, a que menos muda o preço.
// Comissão e loja não entram na escolha. Só sugere peça com preço válido e montagem sem nenhuma incompatibilidade nova.
import { SLOTS, daCategoria } from './catalogo.mjs?v=2';
import { avalia } from './compat.mjs?v=2';
import { total, limpa } from './montagem.mjs?v=2';
const chave = i => i.grupo + '|' + i.tema, erros = m => avalia(m).itens.filter(i => i.nivel === 'erro');
export function corrige(m0, item, max = 2){
  const m = limpa(m0), antes = new Set(erros(m).map(chave)), t0 = total(m).valor, alvo = chave(item), SL = SLOTS.map(s => s.k);
  const testa = trocas => {
    const x = { ...m }; for (const [k, id] of trocas) x[k] = id;
    const e = erros(x).map(chave); if (e.includes(alvo) || e.some(c => !antes.has(c))) return null;
    const t = total(x); if (t.falta.length > total(m).falta.length) return null;
    return { trocas, m: x, valor: t.valor, dif: Math.round((t.valor - t0) * 100) / 100, resta: e.length };
  };
  const de = k => daCategoria(k).filter(p => p.id !== m[k]).map(p => [k, p.id]);
  const ordena = l => l.filter(Boolean).sort((a, b) => a.resta - b.resta || Math.abs(a.dif) - Math.abs(b.dif));
  let l = ordena(item.pecas.flatMap(de).map(t => testa([t])));
  if (!l.length) l = ordena(item.pecas.flatMap(k => de(k).flatMap(a => SL.filter(z => z !== k && m[z]).flatMap(de).map(b => testa([a, b])))));
  // uma sugestão por peça trocada, para mostrar caminhos diferentes
  const vistos = new Set(), out = [];
  for (const x of l){ const k = x.trocas.map(t => t[0]).sort().join(); if (!vistos.has(k)){ vistos.add(k); out.push(x); } if (out.length === max) break; }
  return out;
}
