// Eventos de uso, em modo de teste: ficam só na memória desta aba. Nada é enviado, gravado ou misturado com as métricas do site.
// Sem dado pessoal: apenas ids de peça, de PC recomendado e faixas. Para ligar de verdade, troque só a função "envia".
// Formato pronto para o dashboard: uma linha por evento, com app e ambiente, para nunca se misturar com os eventos do Meu PC Roda?.
// { v, app: 'meu-pc-ideal', ambiente: 'previa', nome, em: data e hora UTC, n: ordem na aba, ...dados }
export const NOMES = ['build_started', 'preset_selected', 'budget_submitted', 'build_generated', 'component_selected', 'compatibility_warning', 'build_completed', 'comparison_started', 'comparison_completed', 'build_shared', 'affiliate_click',
  'performance_tested', 'all_games_viewed', 'extra_budget', 'smart_cart_viewed', 'store_selected', 'optimized_selected', 'cart_transfer_attempt'];
const fila = [], ultimo = {}; let ordem = 0;
const envia = e => { fila.push(e); if (fila.length > 200) fila.shift(); };
// "chave" evita repetir o mesmo fato quando a tela é redesenhada
export function evento(nome, dados = {}, chave = null){
  if (!NOMES.includes(nome)) return false;
  if (chave !== null){ if (ultimo[nome] === chave) return false; ultimo[nome] = chave; }
  envia({ v: 1, app: 'meu-pc-ideal', ambiente: 'previa', nome, em: new Date().toISOString().slice(0, 16) + 'Z', ...dados, n: ++ordem }); return true;
}
export const zera = nome => { delete ultimo[nome]; };
if (typeof window !== 'undefined') window.__pcIdealEventos = fila;
