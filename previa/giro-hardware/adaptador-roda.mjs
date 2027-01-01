// Ponte PREPARADA para o Meu PC Roda?, sem uso hoje: nenhuma página publicada carrega este arquivo.
// Ela devolve, a partir da base única, o mesmo formato que a tela do Meu PC Roda? lê hoje (TESTA_SPECS.cpus e TESTA_SPECS.gpus: n, t, ig, vram, tgp) e os mesmos ids do motor.
// A migração troca a origem da lista, não o motor: as classes, as regras e os links continuam os mesmos. O teste_ghd.mjs compara item por item com o arquivo de produção.
import { CPUS } from './base-cpus.mjs?v=6';
import { CHIPS } from './base-gpus.mjs?v=6';
import { NOTEBOOK } from './base-notebook.mjs?v=6';
import { IGPUS } from './base-igpus.mjs?v=6';
const t = r => r.uso === 'notebook' ? 'n' : 'd', vale = r => r.motor && r.papel !== 'referencia_do_motor';
export const cpus = () => [...CPUS, ...NOTEBOOK.filter(r => r.id.startsWith('cpu-'))].filter(vale).map(r => ({ n: r.nome, t: t(r), id: r.motor, ig: r.igpu || null }));
export const gpus = () => [...CHIPS, ...NOTEBOOK.filter(r => r.id.startsWith('chip-'))].filter(vale).map(r => ({ n: r.nome, t: t(r), id: r.motor, vram: r.vram || null, tgp: r.tgp || null }));
export const igpus = () => IGPUS.filter(r => r.motor).map(r => ({ n: r.nome, id: r.motor }));
// nome ou id antigo do Meu PC Roda? -> id permanente da base, para abrir PCs salvos e links antigos
const IDX = new Map([...CPUS, ...CHIPS, ...NOTEBOOK, ...IGPUS].flatMap(r => [[r.nome, r.id], ...(r.motor ? [[r.motor, r.id]] : [])]));
IDX.set('vega7', IDX.get('ig-amd-radeon-graphics-7-nucleos-graficos')); IDX.set('hd4000', IDX.get('ig-intel-hd-graphics-4000')); // ids repetidos no cadastro antigo
export const idPermanente = x => IDX.get(x) || null;
