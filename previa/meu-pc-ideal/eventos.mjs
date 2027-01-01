// Eventos de uso, em modo de teste: ficam só na memória desta aba. Nada é enviado, gravado ou misturado com as métricas do site.
// Sem dado pessoal: apenas ids de peça, de PC recomendado, de loja e faixas. Para ligar de verdade, troque só a função "envia".
// Formato para o Giro Command Center: uma linha por evento. "ambiente" separa teste de produção; clique nunca é venda nem comissão.
// { v, app: 'meu-pc-ideal', ambiente: 'previa', nome, em: data e hora UTC, n: ordem na aba, acesso: de onde a pessoa veio, ...dados }
export const NOMES = ['build_started', 'preset_selected', 'budget_submitted', 'build_generated', 'component_selected', 'compatibility_warning', 'build_completed', 'comparison_started', 'comparison_completed', 'build_shared',
  'performance_tested', 'all_games_viewed', 'extra_budget', 'config_viewed', 'prices_viewed', 'store_selected', 'buy_list_opened', 'buy_list_copied', 'affiliate_click', 'store_search_click'];
// origem do acesso: só uma categoria, nunca o endereço de onde a pessoa veio
const SITES = { youtube: /(^|\.)(youtube\.com|youtu\.be)$/, instagram: /(^|\.)instagram\.com$/, tiktok: /(^|\.)tiktok\.com$/, busca: /(^|\.)(google|bing|duckduckgo)\./ };
export function origem(ref, busca, casa){
  const u = (new URLSearchParams(busca).get('utm_source') || '').toLowerCase(); if (Object.hasOwn(SITES, u)) return u;
  try { const r = new URL(ref), h = r.hostname; if (h === casa) return /testa/.test(r.pathname) ? 'meu_pc_roda' : /meu-pc-ideal/.test(r.pathname) ? 'meu_pc_ideal' : /montar|\/monte/.test(r.pathname) ? 'monte_seu_pc' : 'home'; const s = Object.entries(SITES).find(([, x]) => x.test(h)); return s ? s[0] : 'outro_site'; } catch { return 'direto'; }
}
const fila = [], ultimo = {}, acesso = typeof document === 'undefined' ? 'teste' : origem(document.referrer, location.search, location.hostname); let ordem = 0;
const envia = e => { fila.push(e); if (fila.length > 200) fila.shift(); };
// "chave" evita repetir o mesmo fato quando a tela é redesenhada
export function evento(nome, dados = {}, chave = null){
  if (!NOMES.includes(nome)) return false;
  if (chave !== null){ if (ultimo[nome] === chave) return false; ultimo[nome] = chave; }
  envia({ v: 2, app: 'meu-pc-ideal', ambiente: 'previa', nome, em: new Date().toISOString().slice(0, 16) + 'Z', acesso, ...dados, n: ++ordem }); return true;
}
export const zera = nome => { delete ultimo[nome]; };
// contagem por dia, evento e loja: o formato que o painel deve receber
export const resumo = (l = fila) => Object.values(l.reduce((t, e) => { const k = [e.em.slice(0, 10), e.ambiente, e.nome, e.loja || '', e.cat || '', e.acesso].join('|'); (t[k] ||= { dia: e.em.slice(0, 10), ambiente: e.ambiente, nome: e.nome, loja: e.loja || null, cat: e.cat || null, acesso: e.acesso, n: 0 }).n++; return t; }, {}));
if (typeof window !== 'undefined') window.__pcIdealEventos = fila;
