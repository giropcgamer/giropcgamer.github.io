// PCs recomendados. Para criar outro, acrescente um objeto: a tela se monta sozinha.
// Categorias do site inteiro: PC de entrada (verde), PC intermediário (azul), PC avançado (roxo), PC entusiasta (laranja). O id "extreme-10000" continua por causa dos links.
// "id" é permanente (vai em vídeos). Mudou a lista de peças? Guarde a anterior em "antes", aumente "versao" e a data de "revisao".
// "resolucao" vem do motor do Meu PC Roda? 0.3.0, 39 jogos, meta de 60 FPS, em 31/12/2026. É estimativa.
// "atende": jogos em que a estimativa é favorável. "meta" = na meta da categoria; "comum" = a mesma régua para todas, 1080p no médio a 60 FPS. A home lê daqui. O teste_v32.mjs confere com o motor.
// "opcoes": trocas que avaliamos e deixamos à escolha da pessoa. O total de cada uma é calculado na hora.
export const CONFIGS = [
  { id: 'entrada-2500', nivel: 1, meta: { res: 1080, q: 'baixo', fps: 60 }, cat: 'Entrada', nome: 'PC de entrada', teto: 2500, cor: '#5DCAA5', img: 'pc-entrada', versao: 2, revisao: '2026-12-31', mudou: 'O gabinete agora vem com 3 ventoinhas.',
    pecas: { cpu: 'cpu-ryzen-3-3200g', mobo: 'mobo-asus-prime-a520m-e', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', ssd: 'ssd-rise-240-sata', psu: 'psu-husky-flow-550', case: 'case-liketec-quest' },
    antes: { 1: { cpu: 'cpu-ryzen-3-3200g', mobo: 'mobo-asus-prime-a520m-e', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', ssd: 'ssd-rise-240-sata', psu: 'psu-husky-flow-550', case: 'case-squad-qg200' } },
    pra: 'Jogos leves e estudo, sem placa de vídeo por enquanto.',
    atende: { meta: 4, comum: 2, de: 39 }, resolucao: { txt: '1080p no baixo, em jogos leves', base: 'Favorável em 4 dos 39 jogos: Valorant, LoL, Dota 2 e Minecraft Bedrock.' },
    pontos: ['Dois pentes de memória, que o vídeo integrado aproveita', 'Fonte de 550 W já pensando na placa de vídeo'],
    evolui: 'Primeiro a placa de vídeo. Junto dela, um Ryzen 5 5500, que usa a mesma placa-mãe.', opcoes: [], video: null },
  { id: 'intermediario-4000', nivel: 2, meta: { res: 1080, q: 'medio', fps: 60 }, cat: 'Intermediário', nome: 'PC intermediário', teto: 4000, cor: '#5AA2F0', img: 'pc-intermediario', versao: 2, revisao: '2026-12-31', mudou: 'Kit de placa-mãe com Ryzen 5 5500F, que baixa o total, e gabinete com 3 ventoinhas.',
    pecas: { cpu: 'cpu-ryzen-5-5500f', mobo: 'mobo-husky-nexus-a520', cooler: 'cooler-brazil-pc-cl-823', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-3050-6gb-zotac', ssd: 'ssd-rise-240-sata', psu: 'psu-husky-flow-550', case: 'case-liketec-quest' },
    antes: { 1: { cpu: 'cpu-ryzen-5-5500', mobo: 'mobo-msi-a520m-a-pro', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-3050-6gb-zotac', ssd: 'ssd-rise-240-sata', psu: 'psu-husky-flow-550', case: 'case-squad-qg200' } },
    pra: 'Competitivos em Full HD e jogos mais pesados com ajuste.',
    atende: { meta: 11, comum: 11, de: 39 }, resolucao: { txt: 'Full HD (1080p)', base: 'Favorável em 11 dos 39 jogos, em 1080p no médio. O Ryzen 5 5500F está em homologação: confiança baixa.' },
    pontos: ['Placa de vídeo que não precisa de cabo de energia', 'O slot M.2 fica livre para um SSD maior'],
    evolui: 'SSD NVMe de 500 GB ou 1 TB e depois a placa de vídeo.',
    opcoes: [{ txt: 'Com Ryzen 5 5500, que já está no Meu PC Roda?, e placa-mãe que o aceita em qualquer BIOS', pecas: { cpu: 'cpu-ryzen-5-5500', mobo: 'mobo-gigabyte-a520m-k-v2', cooler: 'cooler-da-caixa' } }, { txt: 'Com SSD de 480 GB, o dobro do espaço', pecas: { ssd: 'ssd-husky-480-sata' } }, { txt: 'Com SSD NVMe de 500 GB', pecas: { ssd: 'ssd-kingston-nv3-500' } }],
    // o que o orçamento da categoria exige: usado para calcular o menor total possível quando o teto estoura
    minimo: { gpu: true, ramGb: 16, pentes: 2, fans: 1, txt: 'placa de vídeo, 16 GB em dois pentes, SSD e gabinete com ventoinha' }, video: null },
  { id: 'avancado-7000', nivel: 3, meta: { res: 1080, q: 'alto', fps: 60 }, cat: 'Avançado', nome: 'PC avançado', teto: 7000, cor: '#9184D9', img: 'pc-avancado', versao: 3, revisao: '2026-12-31', mudou: 'SSD de 480 GB no lugar do de 256 GB, fonte MSI de 650 W e gabinete mais em conta.',
    pecas: { cpu: 'cpu-ryzen-5-5500', mobo: 'mobo-msi-a520m-a-pro', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-5060-8gb-msi', ssd: 'ssd-husky-480-sata', psu: 'psu-msi-bn65a-650', case: 'case-liketec-quest' },
    antes: { 1: { cpu: 'cpu-ryzen-5-5500', mobo: 'mobo-msi-a520m-a-pro', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-5060-8gb-msi', ssd: 'ssd-adata-su650-256-sata', psu: 'psu-corsair-cx650', case: 'case-husky-dome-20' }, 2: { cpu: 'cpu-ryzen-5-5500', mobo: 'mobo-msi-a520m-a-pro', cooler: 'cooler-da-caixa', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-5060-8gb-msi', ssd: 'ssd-adata-su650-256-sata', psu: 'psu-corsair-cx650', case: 'case-montech-x3-mesh' } },
    pra: 'Jogos atuais em Full HD no alto.',
    atende: { meta: 29, comum: 31, de: 39 }, resolucao: { txt: '1080p no alto', base: 'Favorável em 29 dos 39 jogos. Em 1440p no médio, 25.' },
    pontos: ['O dinheiro foi para a placa de vídeo, a peça mais cara de trocar depois', 'Fonte com as proteções citadas pelo fabricante e garantia de 5 anos'],
    evolui: 'Um SSD NVMe de 1 TB no slot M.2, que está livre. Depois, um Ryzen 7 5700X.',
    opcoes: [{ txt: 'Com SSD NVMe de 500 GB e o kit do Ryzen 5 5500F', pecas: { cpu: 'cpu-ryzen-5-5500f', mobo: 'mobo-husky-nexus-a520', cooler: 'cooler-brazil-pc-cl-823', ssd: 'ssd-kingston-nv3-500' } }, { txt: 'Com SSD NVMe de 1 TB', pecas: { ssd: 'ssd-kingston-nv3-1tb' } }, { txt: 'Com gabinete de frente em tela e 6 ventoinhas', pecas: { case: 'case-montech-x3-mesh' } }, { txt: 'Com placa-mãe que aceita o processador em qualquer BIOS', pecas: { mobo: 'mobo-gigabyte-a520m-k-v2' } }], video: null },
  { id: 'extreme-10000', nivel: 4, meta: { res: 1440, q: 'alto', fps: 60 }, cat: 'Entusiasta', nome: 'PC entusiasta', teto: 10000, cor: '#EF9F27', img: 'pc-extreme', versao: 2, revisao: '2026-12-31', mudou: 'A RTX 5060 Ti da Gainward esgotou: entrou a da Palit. O gabinete agora tem 6 ventoinhas e custa menos.',
    pecas: { cpu: 'cpu-ryzen-7-5700x', mobo: 'mobo-msi-b550m-a-pro', cooler: 'cooler-mach1-logic-240', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-5060-ti-8gb-palit', ssd: 'ssd-kingston-nv3-1tb', psu: 'psu-corsair-cx650', case: 'case-montech-x3-mesh' },
    antes: { 1: { cpu: 'cpu-ryzen-7-5700x', mobo: 'mobo-msi-b550m-a-pro', cooler: 'cooler-mach1-logic-240', ram: 'ram-ddr4-16-lexar-2x8', gpu: 'gpu-rtx-5060-ti-8gb-gainward', ssd: 'ssd-kingston-nv3-1tb', psu: 'psu-corsair-cx650', case: 'case-montech-air-100' } },
    pra: 'Quad HD na maioria dos jogos, com 8 núcleos para jogar e gravar.',
    atende: { meta: 28, comum: 37, de: 39 }, resolucao: { txt: '1440p no alto', base: 'Favorável em 28 dos 39 jogos.' },
    pontos: ['SSD de 1 TB e gabinete com 6 ventoinhas', 'A placa tem 8 GB: em 1440p, alguns jogos pedem textura menor', 'Sobra dinheiro de propósito: 32 GB de memória não melhoram a estimativa em nenhum dos 39 jogos'],
    evolui: 'Placa de vídeo com 12 GB ou mais, junto de uma fonte maior.',
    opcoes: [{ txt: 'Com 32 GB, para gravar e usar programas pesados', pecas: { ram: 'ram-ddr4-32-patriot-2x16' } }, { txt: 'Com a RTX 5060 Ti da MSI, que tem 3 anos de garantia', pecas: { gpu: 'gpu-rtx-5060-ti-8gb-msi' } }, { txt: 'Com RTX 5070 de 12 GB, que atende mais jogos em 1440p', pecas: { gpu: 'gpu-rtx-5070-12gb-gainward' } }], video: null }
];
