// Giro Hardware, camada 3: o que sabemos sobre desempenho. Aqui não há FPS: só a identidade da peça no motor e a origem do dado.
// motor = nome da peça no motor do Meu PC Roda?. origem:
//   "producao"    = a classe da peça já está no motor publicado (v0.3.0);
//   "homologacao" = a peça só existe aqui na prévia, com evidência própria (veja HOMOLOGACAO). O Meu PC Roda? publicado não a conhece.
// Peça de vídeo ou processador sem linha aqui fica "sem desempenho validado" e a tela diz isso. Nunca copie a classe de uma peça parecida.
export const ORIGEM = {
  producao: { fonte: 'Classe do motor do Meu PC Roda? (julgamento editorial do Giro)', confianca: 'a do próprio motor, em cada resposta', atualizado: '2026-12-22' },
  homologacao: { fonte: 'Teste independente publicado, ainda sem aprovação para o motor', confianca: 'baixa', atualizado: '2026-12-31' }
};
export const DESEMPENHO = {
  'cpu-ryzen-3-3200g': {motor: 'Ryzen 3 3200G', video: 'AMD Radeon Vega 8 Graphics', origem: 'producao'},
  'cpu-ryzen-5-5500': {motor: 'Ryzen 5 5500', origem: 'producao'},
  'cpu-ryzen-5-5500f': {motor: 'Ryzen 5 5500F', origem: 'homologacao'},
  'cpu-ryzen-7-5700': {motor: 'Ryzen 7 5700', origem: 'producao'},
  'cpu-ryzen-7-5700x': {motor: 'Ryzen 7 5700X', origem: 'producao'},
  'cpu-ryzen-5-5600xt': {motor: 'Ryzen 5 5600XT', origem: 'producao'},
  'cpu-ryzen-7-5800xt': {motor: 'Ryzen 7 5800XT', origem: 'producao'},
  'cpu-ryzen-5-7600': {motor: 'Ryzen 5 7600', origem: 'producao'},
  'cpu-core-i5-12400f': {motor: 'Core i5-12400F', origem: 'producao'},
  'cpu-core-i3-12100f': {motor: 'Core i3-12100F', origem: 'producao'},
  'cpu-core-i5-12400': {motor: 'Core i5-12400', video: 'Intel UHD Graphics 730', origem: 'producao'},
  'cpu-core-i5-12600kf': {motor: 'Core i5-12600KF', origem: 'producao'},
  'cpu-core-i5-14600kf': {motor: 'Core i5-14600KF', origem: 'producao'},
  'gpu-rtx-3050-6gb-zotac': {motor: 'GeForce RTX 3050 6 GB', origem: 'producao'},
  'gpu-rtx-3050-6gb-inno3d': {motor: 'GeForce RTX 3050 6 GB', origem: 'producao'},
  'gpu-rx-7600-8gb-asrock': {motor: 'Radeon RX 7600', origem: 'producao'},
  'gpu-rtx-3060-12gb-msi': {motor: 'GeForce RTX 3060 12 GB', origem: 'producao'},
  'gpu-rx-7600-8gb-asrock-pro': {motor: 'Radeon RX 7600', origem: 'producao'},
  'gpu-rtx-5060-8gb-msi': {motor: 'GeForce RTX 5060', origem: 'producao'},
  'gpu-rtx-5060-8gb-palit': {motor: 'GeForce RTX 5060', origem: 'producao'},
  'gpu-rtx-5060-ti-8gb-gainward': {motor: 'GeForce RTX 5060 Ti 8 GB', origem: 'producao'},
  'gpu-rtx-5060-ti-8gb-msi': {motor: 'GeForce RTX 5060 Ti 8 GB', origem: 'producao'},
  'gpu-rtx-5060-ti-8gb-palit': {motor: 'GeForce RTX 5060 Ti 8 GB', origem: 'producao'},
  'gpu-rtx-5060-ti-8gb-gigabyte': {motor: 'GeForce RTX 5060 Ti 8 GB', origem: 'producao'},
  'gpu-rtx-5060-ti-16gb-zotac': {motor: 'GeForce RTX 5060 Ti 16 GB', origem: 'producao'},
  'gpu-rtx-5070-12gb-gainward': {motor: 'GeForce RTX 5070', origem: 'producao'},
  'gpu-rtx-5070-12gb-gigabyte': {motor: 'GeForce RTX 5070', origem: 'producao'},
  'gpu-rx-9070-16gb-asrock': {motor: 'Radeon RX 9070', origem: 'producao'},
};
// Peças em homologação. "entrada" é o registro que o motor leria; ele é acrescentado só na memória desta página.
// Ryzen 5 5500F, por que 3,667: no teste de 16 jogos da Tom's Hardware em 1080p (RTX 5090), ele ficou 8,6% acima do Ryzen 5 5500 e 2,8% abaixo do Core i3-14100F.
// Os dois vizinhos estão em 3,667 no motor, e o Ryzen 5 5600 (4,333) foi descrito como o degrau seguinte. O valor vem dessa comparação, não do registro do 5500.
// "sensivel" = até onde a posição poderia subir. Se a resposta mudar entre os dois valores, a tela mostra confiança baixa e avisa.
export const HOMOLOGACAO = {
  'Ryzen 5 5500F': {
    tipo: 'cpu', entrada: { id: 'ryzen-5-5500f', name: 'Ryzen 5 5500F', lo: 3.667, hi: 3.667, socket: 'AM4', ddr: 4 }, sensivel: 4, confianca: 'baixa', data: '2026-12-31',
    aviso: 'O Ryzen 5 5500F está em homologação: a estimativa usa um teste publicado, com confiança baixa.',
    fontes: ['https://www.tomshardware.com/pc-components/cpus/amd-ryzen-5-5500f-review/2', 'https://www.amd.com/en/products/processors/desktops/ryzen/5000-series/amd-ryzen-5-5500f.html']
  }
};
