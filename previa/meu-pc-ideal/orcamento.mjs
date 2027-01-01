// Fase 3: busca de PC pelo orçamento. Determinística: mesma entrada, mesmos preços, mesmo resultado. Sem sorteio e sem comissão.
// Regras duras (nunca cedem): compatibilidade sem erro, montagem completa, todos os preços conhecidos e teto real.
// Preferências (só ordenam): estimativa nos jogos escolhidos, economia, metas mais altas pelo dinheiro a mais.
import { daCategoria, peca } from '../giro-hardware/catalogo.mjs?v=4';
import { avalia } from './compat.mjs?v=4';
import { OFERTAS } from '../giro-hardware/ofertas.mjs?v=4';
import { total, ofertasDe, orcValido } from './montagem.mjs?v=4';
import { estima, mapeado, temMotor, jogos, homologacao } from './desempenho.mjs?v=4';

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
// Uma montagem por conjunto processador + placa-mãe + cooler + memória + placa de vídeo, já com a fonte, o gabinete e o SSD mais baratos que servem.
export function candidatos(perfil){
  if (cache[perfil]) return cache[perfil];
  const P = PERFIS[perfil], cat = k => daCategoria(k).filter(temOferta), out = [];
  const trio = cat('psu').filter(p => avulsa(p.id)).flatMap(p => cat('case').filter(b => avulsa(b.id)).flatMap(b => cat('ssd').filter(s => s.gb >= P.ssd && avulsa(s.id)).map(s => ({ psu: p.id, case: b.id, ssd: s.id, fans: b.fans, gar: garantia(p.id), v: Math.round((avulsa(p.id) + avulsa(b.id) + avulsa(s.id)) * 100) }))))
    .sort((a, b) => a.v - b.v || (a.psu + a.case + a.ssd).localeCompare(b.psu + b.case + b.ssd));
  const erro = m => avalia(m).geral === 'erro';
  for (const c of cat('cpu').filter(c => c.nucleos >= P.nucleos)) for (const b of cat('mobo').filter(b => b.soquete === c.soquete)) for (const k of cat('cooler')){
    const base = { cpu: c.id, mobo: b.id, cooler: k.id }; if (erro(base)) continue;
    for (const r of cat('ram').filter(r => r.ddr === b.ddr && r.gb >= MIN_RAM && r.pentes >= 2)) for (const g of [...(c.igpu ? [null] : []), ...cat('gpu')]){
      const m = { ...base, ram: r.id, gpu: g ? g.id : null }; if (erro(m)) continue;
      for (const t of trio){
        if (g && (!t.fans || (g.watts > W_CABO && t.gar < 5))) continue;
        const x = { ...m, psu: t.psu, case: t.case, ssd: t.ssd }, a = avalia(x); if (!a.pronta) continue;
        const s = total(x); if (!s.falta.length) out.push({ m: x, valor: s.valor, nucleos: c.nucleos, ram: r.gb, geral: a.geral, mapa: mapeado(x) });
        break;
      }
    }
  }
  // sem dado técnico faltando vem antes, quando o preço é o mesmo
  return cache[perfil] = out.sort((a, b) => a.valor - b.valor || (a.geral === 'info') - (b.geral === 'info') || Object.values(a.m).join().localeCompare(Object.values(b.m).join()));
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
export function abaixo(meta){
  const l = []; for (const res of RES.filter(r => r <= meta.res)) for (const q of Q.filter(q => Q.indexOf(q) <= Q.indexOf(meta.q))) for (const fps of FPS.filter(f => f <= meta.fps)){
    const d = (Q.indexOf(meta.q) - Q.indexOf(q)) + 1.5 * (FPS.indexOf(meta.fps) - FPS.indexOf(fps)) + 2 * (RES.indexOf(meta.res) - RES.indexOf(res)); if (d) l.push({ res, q, fps, d });
  }
  return l.sort((a, b) => a.d - b.d || b.fps - a.fps || b.res - a.res).map(({ d, ...m }) => m);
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
export function busca(pedido){
  const { teto, perfil, jogos: ids, meta } = pedido, todos = candidatos(perfil), cabe = todos.filter(c => c.valor <= teto), min = todos[0] || null;
  const base = { pedido, examinados: todos.length, cabem: cabe.length, minimoPc: min, motor: temMotor() };
  if (!todos.length) return { ...base, tipo: 'sem_oferta', opcoes: [] };
  if (!cabe.length) return { ...base, tipo: 'nao_cabe', opcoes: [], minimo: min, falta: Math.round((min.valor - teto) * 100) / 100 };
  // sem estimativa: só compatibilidade e preço, dito na tela
  if (!temMotor()) return { ...base, tipo: 'sem_estimativa', opcoes: [{ ...cabe[0], rotulo: 'Menor investimento' }] };
  const naMeta = cabe.filter(c => ids.length ? atende(c, ids, meta) : true);
  // a versão mais barata sem estimativa é citada à parte, nunca escondida nem vendida como garantida
  const nota = ref => { const x = cabe.find(c => !c.mapa && ref && c.valor < ref.valor && c.m.gpu === ref.m.gpu && c.nucleos >= ref.nucleos); return x ? { ...x, dif: Math.round((ref.valor - x.valor) * 100) / 100 } : null; };
  if (naMeta.length){
    const a = naMeta[0], b = melhorCusto(naMeta, a, ids, meta, perfil);
    return { ...base, tipo: 'ok', opcoes: [{ ...a, rotulo: 'Menor investimento' }, ...(b ? [{ ...b, rotulo: 'Melhor custo-benefício' }] : [])], semEstimativa: nota(a) };
  }
  // não atende: mínimo do catálogo inteiro para a meta + alternativa dentro do teto com meta mais leve
  const minimo = todos.find(c => atende(c, ids, meta)) || null; let alt = null;
  for (const m of abaixo(meta)){ const c = cabe.find(c => atende(c, ids, m)); if (c) { alt = { ...c, meta: m, atendidos: ids.length }; break; } }
  // mesma meta, dentro do teto: a lista mais barata entre as que atendem mais jogos (diz quais ficam de fora)
  const mais = (l, m) => l.reduce((b, c) => { const n = quantos(c, ids, m); return n > (b ? b.atendidos : 0) ? { ...c, meta: m, atendidos: n } : b; }, null);
  const parcial = mais(cabe, meta);
  if (!alt) for (const m of abaixo(meta)){ const c = mais(cabe, m); if (c && c.atendidos > (parcial ? parcial.atendidos : 0) && (!alt || c.atendidos > alt.atendidos)) alt = c; }
  if (!alt && !parcial) alt = { ...cabe[0], meta: null, atendidos: 0 };
  return { ...base, tipo: 'fora', opcoes: [], minimo, falta: minimo ? Math.round((minimo.valor - teto) * 100) / 100 : null, alternativa: alt, parcial };
}
// ---------- textos ----------
export function justifica(o, pedido){
  const { jogos: ids, meta } = pedido, g = peca(o.m.gpu), out = [];
  if (o.rotulo === 'Menor investimento') out.push(ids.length ? `É a lista mais barata que encontramos com estimativa favorável ${ids.length > 1 ? `nos ${ids.length} jogos escolhidos` : 'no jogo escolhido'}, em ${metaTxt(o.meta || meta)}.` : 'É a lista mais barata que encontramos com 6 núcleos ou mais, 16 GB em dois pentes e SSD de 480 GB ou mais.');
  if (o.ganho){ for (const x of o.ganho.l) out.push(`Em ${x.txt}, atende ${x.b} ${x.b > 1 ? 'jogos' : 'jogo'}. A mais barata atende ${x.a || 'nenhum'}.`); for (const x of o.ganho.extra) out.push(`Traz ${x}.`); }
  if (!g && ids.length && ids.every(id => estima(o.m, id, o.meta || meta).ok)) out.push('Usa o vídeo integrado do processador: para estes jogos, a placa de vídeo pode esperar.');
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
