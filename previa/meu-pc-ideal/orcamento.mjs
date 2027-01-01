// Fase 3: busca de PC pelo orçamento. Determinística: mesma entrada, mesmos preços, mesmo resultado. Sem sorteio e sem comissão.
// Regras duras (nunca cedem): compatibilidade sem erro, montagem completa, todos os preços conhecidos e teto real.
// Preferências (só ordenam): estimativa nos jogos escolhidos, economia, metas mais altas pelo dinheiro a mais.
import { daCategoria, peca } from '../giro-hardware/catalogo.mjs?v=6';
import { avalia, pendente } from './compat.mjs?v=6';
import { OFERTAS } from '../giro-hardware/ofertas.mjs?v=6';
import { total, ofertasDe, orcValido } from './montagem.mjs?v=6';
import { estima, mapeado, temMotor, jogos, homologacao } from './desempenho.mjs?v=6';

export const PERFIS = {
  competitivos: { nome: 'Competitivos', curto: 'jogos competitivos', txt: 'Valorant, CS2, LoL e parecidos', jogos: ['valorant', 'cs2', 'lol', 'fortnite', 'r6'], meta: { res: 1080, q: 'medio', fps: 120 }, ssd: 240, nucleos: 4 },
  aaa: { nome: 'AAA, os mais pesados', curto: 'jogos AAA', txt: 'Campanhas com gráfico caprichado', jogos: ['cyberpunk', 'rdr2', 'hogwarts', 'spiderman', 'eldenring'], meta: { res: 1080, q: 'alto', fps: 60 }, ssd: 480, nucleos: 4 },
  variados: { nome: 'Um pouco de tudo', curto: 'um pouco de tudo', txt: 'Online durante a semana, campanha no fim dela', jogos: ['fortnite', 'cs2', 'gta-enhanced', 'fc26', 'rdr2'], meta: { res: 1080, q: 'medio', fps: 60 }, ssd: 240, nucleos: 4 },
  streaming: { nome: 'Jogar e transmitir', curto: 'jogar e transmitir', txt: 'Pede mais núcleos e espaço', jogos: ['fortnite', 'cs2', 'gta-enhanced'], meta: { res: 1080, q: 'medio', fps: 60 }, ssd: 480, nucleos: 6 },
  produtividade: { nome: 'Trabalho e estudo', curto: 'trabalho e estudo', txt: 'Programas pesados, jogo é bônus', jogos: [], meta: { res: 1080, q: 'medio', fps: 60 }, ssd: 480, nucleos: 6 }
};
export const RES = [1080, 1440, 2160], QUAL = { baixo: 'Baixo', medio: 'Médio', alto: 'Alto', ultra: 'Ultra' }, FPS = [30, 60, 120, 144, 240, 360], TETOS = [2500, 4000, 7000, 10000];
export const MIN_RAM = 16;
const Q = Object.keys(QUAL), W_CABO = 75;
export const podeCompetitivo = ids => ids.length > 0 && ids.every(id => (jogos().find(j => j.id === id) || {}).comp);
export const metaTxt = m => `${m.res === 2160 ? '4K' : m.res + 'p'} no ${QUAL[m.q].toLowerCase()} a ${m.fps} FPS`;

// ---------- entrada ----------
export function confere(e){
  const erros = [], bruto = String(e.orc ?? '').trim(), n = Number(bruto.replace(/\./g, m => /\.\d{3}(\D|$)/.test(bruto) ? '' : m).replace(',', '.'));
  if (!bruto) erros.push('Digite quanto você quer gastar.');
  else if (!Number.isFinite(n)) erros.push('Digite o orçamento só com números.');
  else if (n <= 0) erros.push('O orçamento precisa ser maior que zero.');
  else if (n < 500) erros.push('Com menos de R$ 500 não dá para montar um PC novo.');
  else if (n > 100000) erros.push('O limite desta ferramenta é R$ 100.000.');
  if (!PERFIS[e.perfil]) erros.push('Escolha o perfil de uso.');
  const ids = [...new Set(e.jogos || [])], conhecidos = jogos().map(j => j.id), js = temMotor() ? ids.filter(i => conhecidos.includes(i)) : ids;
  if (temMotor() && !js.length && e.perfil !== 'produtividade') erros.push('Escolha ao menos um jogo.');
  const meta = { res: +e.res, q: e.q, fps: +e.fps };
  if (!RES.includes(meta.res) || !Q.includes(meta.q) || !FPS.includes(meta.fps)) erros.push('Escolha resolução, qualidade e FPS da lista.');
  if (meta.fps >= 240 && temMotor() && !podeCompetitivo(js)) erros.push('240 e 360 FPS só valem quando todos os jogos escolhidos são competitivos.');
  return { erros, pedido: erros.length ? null : { teto: orcValido(n), perfil: e.perfil, jogos: js, meta } };
}
// ---------- candidatos ----------
const vale = o => o.disp && o.preco > 0;
const avulsa = id => { const l = ofertasDe(id).filter(vale).map(o => o.preco); return l.length ? Math.min(...l) : null; };
const temOferta = p => p.daCaixa || avulsa(p.id) !== null || OFERTAS.itens.some(o => o.cobre.length > 1 && vale(o) && o.cobre.includes(p.id));
const garantia = id => { const o = ofertasDe(id).find(vale); return parseInt(o && o.garantia || '0', 10) || 0; };
const cache = {};
// Para cada processador + placa de vídeo + memória, a montagem completa mais barata, já com placa-mãe, cooler, fonte, gabinete e SSD que servem.
// Preço manda só depois da segurança: quando a mais barata depende de atualizar a BIOS, ou de suporte que o fabricante não confirma, guardamos também a mais barata sem essa pendência.
export const feitas = { testadas: 0 };
export function candidatos(perfil0){
  const perfil = perfil0 + (temMotor() ? '' : ':sem-motor'); // sem motor não há "mapa": não misturar
  if (cache[perfil]) { feitas.testadas = cache[perfil].testadas; return cache[perfil].l; }
  const P = PERFIS[perfil0], cat = k => daCategoria(k).filter(temOferta), out = []; let testadas = 0;
  const trio = cat('psu').filter(p => avulsa(p.id)).flatMap(p => cat('case').filter(b => avulsa(b.id)).flatMap(b => cat('ssd').filter(s => s.gb >= P.ssd && avulsa(s.id)).map(s => ({ psu: p.id, case: b.id, ssd: s.id, fans: b.fans, gar: garantia(p.id), v: Math.round((avulsa(p.id) + avulsa(b.id) + avulsa(s.id)) * 100) }))))
    .sort((a, b) => a.v - b.v || (a.psu + a.case + a.ssd).localeCompare(b.psu + b.case + b.ssd));
  const ver = m => { testadas++; return avalia(m); }, V = trio.map(t => t.v / 100);
  for (const c of cat('cpu').filter(c => c.nucleos >= P.nucleos)) for (const r of cat('ram').filter(r => c.ddr.includes(r.ddr) && r.gb >= MIN_RAM && r.pentes >= 2)){
    const bases = cat('mobo').filter(b => b.soquete === c.soquete && b.ddr === r.ddr).flatMap(b => cat('cooler').map(k => ({ cpu: c.id, mobo: b.id, cooler: k.id, ram: r.id }))).map(m => { const a = ver(m); return a.geral === 'erro' ? null : { m, pend: !!pendente(a), t: total(m) }; }).filter(x => x && !x.t.falta.length).sort((a, b) => a.t.valor - b.t.valor || a.m.mobo.localeCompare(b.m.mobo));
    for (const g of [...(c.igpu ? [null] : []), ...cat('gpu')]){
      const achou = {}; // melhor sem pendência e melhor com pendência
      for (const x of bases){
        const k = x.pend ? 'pend' : 'limpa'; if (achou.limpa && x.t.valor + V[0] + (g ? avulsa(g.id) || 0 : 0) >= achou.limpa.valor) break;
        for (const t of trio){
          const tc = x.t.valor + t.v / 100 + (g ? avulsa(g.id) || 0 : 0); if (achou[k] && tc >= achou[k].valor) break;
          if (g && (!t.fans || (g.watts > W_CABO && t.gar < 5))) continue;
          const m = { ...x.m, gpu: g ? g.id : null, psu: t.psu, case: t.case, ssd: t.ssd }, a = ver(m); if (!a.pronta) continue;
          const s = total(m); if (!s.falta.length && (!achou[k] || s.valor < achou[k].valor)) achou[k] = { m, valor: s.valor, nucleos: c.nucleos, ram: r.gb, geral: a.geral, mapa: mapeado(m), pend: x.pend };
          break;
        }
      }
      if (achou.limpa) out.push(achou.limpa); if (achou.pend && (!achou.limpa || achou.pend.valor < achou.limpa.valor)) out.push(achou.pend);
    }
  }
  // sem pendência e sem dado faltando vem antes, quando o preço é o mesmo
  cache[perfil] = { testadas, l: out.sort((a, b) => a.valor - b.valor || a.pend - b.pend || (a.geral === 'info') - (b.geral === 'info') || Object.values(a.m).join().localeCompare(Object.values(b.m).join())) };
  feitas.testadas = testadas; return cache[perfil].l;
}
// ---------- escolha ----------
const atende = (c, ids, meta) => c.mapa && ids.every(id => estima(c.m, id, meta).ok);
const quantos = (c, ids, meta) => c.mapa ? ids.filter(id => estima(c.m, id, meta).ok).length : 0;
const passo = (l, v, d) => l[l.indexOf(v) + d];
// metas um degrau acima da pedida: é com elas que medimos se vale pagar a mais
export function acima(meta, ids){
  const out = [], q = passo(Q, meta.q, 1), r = passo(RES, meta.res, 1), f = passo(FPS, meta.fps, 1);
  if (q) out.push({ ...meta, q }); if (r) out.push({ ...meta, res: r }); if (f && (f < 240 || podeCompetitivo(ids))) out.push({ ...meta, fps: f });
  return out;
}
// metas mais leves, da mais parecida com o pedido para a mais distante
export function abaixo(meta, comD = false){
  const l = []; for (const res of RES.filter(r => r <= meta.res)) for (const q of Q.filter(q => Q.indexOf(q) <= Q.indexOf(meta.q))) for (const fps of FPS.filter(f => f <= meta.fps)){
    const d = (Q.indexOf(meta.q) - Q.indexOf(q)) + 1.5 * (FPS.indexOf(meta.fps) - FPS.indexOf(fps)) + 2 * (RES.indexOf(meta.res) - RES.indexOf(res)); if (d) l.push({ res, q, fps, d });
  }
  return l.sort((a, b) => a.d - b.d || b.fps - a.fps || b.res - a.res).map(({ d, ...m }) => comD ? { ...m, d } : m);
}
function ganhos(c, de, ids, meta, perfil){
  const l = acima(meta, ids).map(x => ({ txt: metaTxt(x), a: quantos(de, ids, x), b: quantos(c, ids, x) })).filter(g => g.b > g.a), extra = [];
  if (perfil === 'streaming' || perfil === 'produtividade'){ if (c.nucleos > de.nucleos) extra.push(`${c.nucleos} núcleos em vez de ${de.nucleos}`); if (c.ram > de.ram) extra.push(`${c.ram} GB de memória em vez de ${de.ram} GB`); }
  return { l, extra, n: l.reduce((s, g) => s + g.b - g.a, 0) + extra.length * Math.max(1, Math.ceil(ids.length / 2)) };
}
function melhorCusto(l, base, ids, meta, perfil){
  let best = null; const alvo = Math.max(1, Math.ceil(ids.length / 3)); // ganho pequeno demais não justifica uma segunda opção
  for (const c of l){ const extra = c.valor - base.valor; if (extra <= 0) continue;
    const g = ganhos(c, base, ids, meta, perfil); if (g.n < alvo) continue;
    const nota = g.n / extra; if (!best || nota > best.nota + 1e-9) best = { ...c, nota, ganho: g, extra: Math.round(extra * 100) / 100 };
  }
  return best;
}
// ---------- quando não dá para cumprir tudo ----------
// Até onde cada jogo chega nesta montagem: a meta pedida ou, se não der, a mais parecida que ela atende. d = tamanho da concessão (0 = nenhuma).
export const degraus = meta => [{ ...meta, d: 0 }, ...abaixo(meta, true)];
// Montagens com o mesmo processador, placa de vídeo e memória rendem igual: fica a mais barata (a lista já vem em ordem de preço).
const rende = m => { const c = peca(m.cpu), g = peca(m.gpu), r = peca(m.ram); return [c.motor || c.id, g ? g.motor || g.id : '', r.gb, r.pentes, r.ddr].join('|'); };
const unicas = l => { const v = new Set(); return l.filter(c => { const k = rende(c.m); return !v.has(k) && v.add(k); }); };
export function alcance(c, ids, niveis){
  // antes de testar um degrau pesado, confere os mais leves que ele exige: se um deles falha, o pesado também falha (teste_v31 compara com a varredura completa)
  const q0 = niveis.some(x => x.q === 'baixo') ? 'baixo' : niveis[0].q, f0 = Math.min(...niveis.map(x => x.fps));
  const da = (id, x) => { const e = (q, fps) => estima(c.m, id, { res: x.res, q, fps }).ok; return e(q0, f0) && e(x.q, f0) && e(q0, x.fps) && e(x.q, x.fps); };
  // sem nenhum ajuste que atenda por completo: até onde vai com a ressalva de um pente só (ver desempenho.mjs)
  const um = c.mapa && peca(c.m.ram).pentes === 1, res = id => { const x = um && niveis.find(x => { const e = estima(c.m, id, x); return e.ok || e.pente; }); return x ? { res: x.res, q: x.q, fps: x.fps } : null; };
  const por = ids.map(id => { const n = c.mapa ? niveis.find(x => da(id, x)) : null, p = n ? null : res(id); return { id, meta: n ? { res: n.res, q: n.q, fps: n.fps } : null, d: n ? n.d : null, ...(p ? { pente: p } : {}) }; }), ok = por.filter(x => x.meta);
  return { por, pentes: por.filter(x => x.pente).length, n: ok.length, cheios: ok.filter(x => !x.d).length, d: ok.reduce((s, x) => s + x.d, 0) };
}
// mais jogos atendidos; depois, menos concessões; depois, menor preço
const ordem = (a, b) => b.al.n - a.al.n || a.al.d - b.al.d || a.valor - b.valor;
const melhorQue = (a, b) => a.al.n > b.al.n || (a.al.n === b.al.n && a.al.d <= b.al.d - 1);
export const PERTO = .15; // "um pouco acima" = até 15% do orçamento, e só com o aceite da pessoa
const cent = v => Math.round(v * 100) / 100;
function comMeta(c){ const p = c.al.por.filter(x => x.meta).sort((a, b) => b.d - a.d)[0]; return { ...c, meta: p ? p.meta : null, atendidos: c.al.n }; }
export function busca(pedido){
  const { teto, perfil, jogos: ids, meta } = pedido, tudo = candidatos(perfil), limpos = tudo.filter(c => !c.pend);
  // não recomendamos montagem que depende de atualizar a BIOS ou de suporte não confirmado: só se não existir nenhuma outra
  const todos = limpos.length ? limpos : tudo, cabe = todos.filter(c => c.valor <= teto), min = todos[0] || null;
  const base = { pedido, examinados: feitas.testadas, cabem: cabe.length, minimoPc: min, motor: temMotor() };
  if (!todos.length) return { ...base, tipo: 'sem_oferta', opcoes: [] };
  if (!cabe.length) return { ...base, tipo: 'nao_cabe', opcoes: [], minimo: min, falta: cent(min.valor - teto) };
  // sem estimativa: só compatibilidade e preço, dito na tela
  if (!temMotor()) return { ...base, tipo: 'sem_estimativa', opcoes: [{ ...cabe[0], rotulo: 'Menor investimento' }] };
  const naMeta = unicas(cabe).filter(c => ids.length ? atende(c, ids, meta) : true);
  // a versão mais barata sem estimativa é citada à parte, nunca escondida nem vendida como garantida
  const nota = ref => { const x = cabe.find(c => !c.mapa && ref && c.valor < ref.valor && c.m.gpu === ref.m.gpu && c.nucleos >= ref.nucleos); return x ? { ...x, dif: cent(ref.valor - x.valor) } : null; };
  if (naMeta.length){
    const a = naMeta[0], b = melhorCusto(naMeta, a, ids, meta, perfil), ops = [{ ...a, rotulo: 'Menor investimento' }, ...(b ? [{ ...b, rotulo: 'Melhor custo-benefício' }] : [])];
    // o teto de desempenho que o orçamento compra, se for um salto de verdade sobre a segunda opção
    if (b && ids.length){ const alvo = Math.max(1, Math.ceil(ids.length / 3)); let t = null; for (const c of naMeta){ if (c.valor <= b.valor) continue; const g = ganhos(c, a, ids, meta, perfil); if (g.n >= b.ganho.n + alvo && (!t || g.n > t.ganho.n)) t = { ...c, ganho: g, extra: cent(c.valor - a.valor) }; } if (t) ops.push({ ...t, rotulo: 'Mais desempenho no orçamento' }); }
    return { ...base, tipo: 'ok', opcoes: ops, semEstimativa: nota(a) };
  }
  // Ninguém cumpre tudo dentro do teto: o melhor que o dinheiro compra, com cada concessão à vista.
  const nv = degraus(meta), com = l => l.map(c => ({ ...c, al: alcance(c, ids, nv) })), dentro = com(unicas(cabe)).sort(ordem), melhor = comMeta(dentro[0]);
  // mais barata que atende os mesmos jogos, se economizar de verdade
  const eco = dentro.filter(c => c.al.n === melhor.al.n && c.valor <= melhor.valor * .85).sort((a, b) => a.valor - b.valor)[0];
  const caras = unicas(todos.filter(c => c.valor > teto)), ate = com(caras.filter(c => c.valor <= teto * (1 + PERTO))).filter(c => melhorQue(c, melhor)).sort(ordem)[0];
  // mesmo PC em duas compras: primeiro um pente, depois o outro. Só quando o PC pronto é melhor que o que cabe hoje
  let etapas = null;
  const partes = caras.flatMap(c => { const r = peca(c.m.ram), v2 = c.m.gpu && r.metade && avulsa(r.metade); if (!v2) return []; const hoje = { ...c.m, ram: r.metade }, t = total(hoje); return t.falta.length || t.valor > teto || !avalia(hoje).pronta ? [] : [{ ...c, hoje, v1: t.valor, peca2: r.metade }]; });
  const e1 = com(partes).filter(c => c.al.n > melhor.al.n && (h => h.n || h.pentes)(alcance({ m: c.hoje, mapa: mapeado(c.hoje) }, ids, nv))).sort(ordem)[0];
  if (e1){ const { hoje, v1, ...c } = e1, h = { m: hoje, mapa: mapeado(hoje) }; etapas = { ...comMeta(c), hoje: { ...h, valor: v1, al: alcance(h, ids, nv) }, depois: cent(c.valor - v1) }; }
  const minimo = unicas(todos).find(c => atende(c, ids, meta)) || null, passa = c => c && { ...comMeta(c.al ? c : { ...c, al: alcance(c, ids, nv) }), falta: cent(c.valor - teto) };
  return { ...base, tipo: 'fora', opcoes: [], melhor, economica: eco ? comMeta(eco) : null, etapas, acima: passa(ate) || null, minimo: passa(minimo), falta: minimo ? cent(minimo.valor - teto) : null };
}
// Concessões agrupadas por ajuste, na ordem do pedido: [{ meta, d, jogos: [nomes] }], e por último os que não atendem nem no mínimo.
export function concessoes(al){
  const nome = id => (jogos().find(j => j.id === id) || { nome: id }).nome, g = new Map();
  for (const x of al.por){ const k = x.meta ? metaTxt(x.meta) : x.pente ? '1:' + metaTxt(x.pente) : ''; if (!g.has(k)) g.set(k, { txt: x.pente && !x.meta ? metaTxt(x.pente) : k, meta: x.meta, pente: x.pente || null, d: x.meta ? x.d : x.pente ? 1e8 : null, jogos: [] }); g.get(k).jogos.push(nome(x.id)); }
  return [...g.values()].sort((a, b) => (a.d ?? 1e9) - (b.d ?? 1e9));
}
// Limites da primeira compra (um pente), jogo a jogo, na meta que a pessoa pediu. Os motivos são os do motor, sem reescrever o resultado.
export function limites(m, ids, meta){
  const nome = id => (jogos().find(j => j.id === id) || { nome: id }).nome, g = new Map();
  for (const id of ids) for (const i of estima(m, id, meta).motivos) if (i.peca === 'ram' && i.txt){ if (!g.has(i.txt)) g.set(i.txt, []); g.get(i.txt).push(nome(id)); }
  return [...g].map(([txt, jogos]) => ({ txt, jogos }));
}
// ---------- textos ----------
export function justifica(o, pedido){
  const { jogos: ids, meta } = pedido, g = peca(o.m.gpu), out = [];
  if (o.rotulo === 'Menor investimento') out.push(ids.length ? `É a lista mais barata que encontramos com estimativa favorável ${ids.length > 1 ? `nos ${ids.length} jogos escolhidos` : 'no jogo escolhido'}, em ${metaTxt(o.meta || meta)}.` : 'É a lista mais barata que encontramos com 6 núcleos ou mais, 16 GB em dois pentes e SSD de 480 GB ou mais.');
  if (o.ganho){ for (const x of o.ganho.l) out.push(`Em ${x.txt}, atende ${x.b} ${x.b > 1 ? 'jogos' : 'jogo'}. A mais barata atende ${x.a || 'nenhum'}.`); for (const x of o.ganho.extra) out.push(`Traz ${x}.`); }
  if (!g && ids.length && !o.al && ids.every(id => estima(o.m, id, o.meta || meta).ok)) out.push('Usa o vídeo integrado do processador: para estes jogos, a placa de vídeo pode esperar.');
  return out;
}
export function ressalvas(o, pedido){
  const a = avalia(o.m), l = a.itens.filter(i => i.nivel === 'atencao' || i.nivel === 'info').map(i => `${i.tema}: ${i.texto}`), g = peca(o.m.gpu), meta = o.meta || pedido.meta;
  for (const id of pedido.jogos){ const e = estima(o.m, id, meta); if (e.limite && e.limite < meta.fps) l.unshift(`${(jogos().find(j => j.id === id) || {}).nome} vai só até ${e.limite} FPS, limite do próprio jogo.`); }
  if (g && g.vram <= 8 && meta && meta.res > 1080) l.push(`A placa tem ${g.vram} GB: acima de 1080p, alguns jogos pedem textura menor.`);
  const h = homologacao(o.m); if (h && pedido.jogos.length) l.unshift(h.aviso);
  if (pedido.perfil === 'streaming' || pedido.perfil === 'produtividade') l.push('A estimativa é só dos jogos. Não calculamos o desempenho em programas nem o peso da transmissão.');
  return l;
}
export const linkBusca = (base, p) => base + '?' + new URLSearchParams({ modo: 'orcamento', o: String(p.teto), perfil: p.perfil, res: String(p.meta.res), q: p.meta.q, fps: String(p.meta.fps), j: p.jogos.join(',') });
export function leBusca(q0){
  const q = new URLSearchParams(q0); if (q.get('modo') !== 'orcamento') return null;
  const perfil = PERFIS[q.get('perfil')] && Object.hasOwn(PERFIS, q.get('perfil')) ? q.get('perfil') : null, P = PERFIS[perfil || 'variados'];
  return { orc: (q.get('o') || '').slice(0, 12), perfil: perfil || 'variados', jogos: q.has('j') ? q.get('j').split(',').filter(x => /^[a-z0-9-]{2,40}$/.test(x)).slice(0, 41) : P.jogos, res: +q.get('res') || P.meta.res, q: q.get('q') || P.meta.q, fps: +q.get('fps') || P.meta.fps, completo: q.has('o') && !!perfil };
}
export const foraDaMeta = (o, pedido) => pedido.jogos.filter(id => !o.mapa || !estima(o.m, id, o.meta || pedido.meta).ok).map(id => (jogos().find(j => j.id === id) || { nome: id }).nome);
