// PCs recomendados. Para criar outro, acrescente um objeto: a tela se monta sozinha.
// "id" é permanente (vai em vídeos). Mudou a lista de peças? Aumente "versao" e a data de "revisao".
// "resolucao" vem do motor do Meu PC Roda? 0.3.0, 39 jogos, meta de 60 FPS, em 31/12/2026. É estimativa.
export const CONFIGS = [
  { id: 'entrada-2500', cat: 'Entrada', teto: 2500, cor: '#3fb38f', versao: 1, revisao: '2026-12-31',
    pecas: { cpu: 'cpu-ryzen-3-3200g', mobo: 'mobo-asus-prime-a520m-e', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', ssd: 'ssd-rise-240-sata', psu: 'psu-husky-flow-550', case: 'case-squad-qg200' },
    pra: 'Jogos leves e estudo, sem placa de vídeo por enquanto.',
    resolucao: { txt: '1080p no baixo, em jogos leves', base: 'Favorável em 4 dos 39 jogos: Valorant, LoL, Dota 2 e Minecraft Bedrock.' },
    pontos: ['Dois pentes de memória, que o vídeo integrado aproveita', 'Fonte de 550 W já pensando na placa de vídeo'],
    evolui: 'Primeiro a placa de vídeo. Junto dela, um Ryzen 5 5500, que usa a mesma placa-mãe.',
    video: null },
  { id: 'intermediario-4000', cat: 'Intermediário', teto: 4000, cor: '#7d6fd6', versao: 1, revisao: '2026-12-31',
    pecas: { cpu: 'cpu-ryzen-5-5500', mobo: 'mobo-msi-a520m-a-pro', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-3050-6gb-zotac', ssd: 'ssd-rise-240-sata', psu: 'psu-husky-flow-550', case: 'case-squad-qg200' },
    pra: 'Competitivos em Full HD e jogos mais pesados com ajuste.',
    resolucao: { txt: '1080p no médio', base: 'Favorável em 11 dos 39 jogos e perto da meta em outros 9.' },
    pontos: ['Processador na lista oficial da placa-mãe', 'Placa de vídeo que não precisa de cabo de energia'],
    evolui: 'SSD NVMe de 500 GB ou 1 TB (o slot M.2 está livre) e depois a placa de vídeo.',
    // o que o orçamento da categoria exige: usado para calcular o menor total possível quando o teto estoura
    minimo: { gpu: true, ramGb: 16, pentes: 2 },
    video: null },
  { id: 'avancado-7000', cat: 'Avançado', teto: 7000, cor: '#EF9F27', versao: 2, revisao: '2026-12-31',
    pecas: { cpu: 'cpu-ryzen-5-5500', mobo: 'mobo-msi-a520m-a-pro', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-5060-8gb-msi', ssd: 'ssd-adata-su650-256-sata', psu: 'psu-corsair-cx650', case: 'case-montech-x3-mesh' },
    pra: 'Jogos atuais em Full HD no alto.',
    resolucao: { txt: '1080p no alto', base: 'Favorável em 29 dos 39 jogos. Em 1440p no médio, 25.' },
    pontos: ['O dinheiro foi para a placa de vídeo, a peça mais cara de trocar depois', 'Gabinete com frente em tela e 6 ventoinhas', 'SSD de 256 GB cabe em poucos jogos grandes'],
    evolui: 'Um SSD NVMe de 1 TB no slot M.2, que está livre. Depois, um Ryzen 7 5700X.',
    video: null },
  { id: 'extreme-10000', cat: 'Extreme', teto: 10000, cor: '#c2453f', versao: 1, revisao: '2026-12-31',
    pecas: { cpu: 'cpu-ryzen-7-5700x', mobo: 'mobo-msi-b550m-a-pro', cooler: 'cooler-mach1-logic-240', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-5060-ti-8gb-gainward', ssd: 'ssd-kingston-nv3-1tb', psu: 'psu-corsair-cx650', case: 'case-montech-air-100' },
    pra: 'Quad HD na maioria dos jogos, com 8 núcleos para jogar e gravar.',
    resolucao: { txt: '1440p no alto', base: 'Favorável em 28 dos 39 jogos.' },
    pontos: ['SSD de 1 TB e gabinete com 4 ventoinhas', 'A placa tem 8 GB: em 1440p, alguns jogos pedem textura menor'],
    evolui: '32 GB de memória cabem no orçamento. A troca seguinte é uma placa com 12 GB ou mais.',
    video: null }
];
