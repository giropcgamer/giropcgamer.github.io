// Lojas ligadas ao site, na ordem da tela. Loja nova: um adaptador e uma linha aqui. Nada disto decide peça ou recomendação.
import kabum from './kabum.mjs?v=7';
import amazon from './amazon.mjs?v=7';
import ml from './ml.mjs?v=7';
export const LOJAS = { kabum, amazon, ml };
export const linkOferta = o => LOJAS[o.loja] && (/^[\w-]+$/.test(o.cod || '') || o.url) ? LOJAS[o.loja].oferta(o) : null;
