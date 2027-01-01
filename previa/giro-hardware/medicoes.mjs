// Giro Hardware Database: medições próprias do Giro Benchmark. VAZIO de propósito: nenhum teste foi homologado ainda.
// Formato combinado, para o Benchmark só precisar acrescentar linhas quando for aprovado:
// { id, pecas: { cpu, chip, ram: { gb, pentes, ddr, mhz } }, jogo, versaoJogo, cenario, meta: { res, q }, reescala: null, quadrosGerados: false,
//   fps: { media, p1, p01 }, rodadas, driver, so, data, metodo, responsavel }
// cpu e chip usam o mesmo id das fichas técnicas. Medição nunca sobrescreve a estimativa: as duas convivem, cada uma com o seu rótulo.
export const MEDICOES = [];
