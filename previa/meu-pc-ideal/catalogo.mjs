// Catálogo técnico do Meu PC Ideal. Só fatos de peças: nenhum preço e nenhum desempenho.
// Ids são permanentes (entram em links). null = dado não confirmado, nunca "compatível".
// fonte.tipo: "oficial" (fabricante) ou "loja" (ficha da KaBuM!). "motor" é o nome da peça no Meu PC Roda?, quando existe lá.
const of = (url, rev) => ({ tipo: 'oficial', url, rev });
const loja = cod => ({ tipo: 'loja', url: 'https://www.kabum.com.br/produto/' + cod, rev: '2026-12-31' });
const AMD = p => 'https://www.amd.com/en/support/downloads/drivers.html/processors/ryzen/' + p + '.html';

export const VERSAO = '2026-12-31.1';
export const SLOTS = [
  { k: 'cpu', nome: 'Processador' }, { k: 'gpu', nome: 'Placa de vídeo' }, { k: 'mobo', nome: 'Placa-mãe' },
  { k: 'ram', nome: 'Memória' }, { k: 'ssd', nome: 'Armazenamento' }, { k: 'psu', nome: 'Fonte' },
  { k: 'case', nome: 'Gabinete' }, { k: 'cooler', nome: 'Cooler' }
];
export const PECAS = [
  // processadores
  { id: 'cpu-ryzen-3-3200g', cat: 'cpu', marca: 'AMD', nome: 'Ryzen 3 3200G', soquete: 'AM4', ddr: ['DDR4'], tdp: 65, igpu: 'Radeon Vega 8', cooler: 'Wraith Stealth', resumo: '4 núcleos, vídeo integrado', motor: 'Ryzen 3 3200G', fonte: of(AMD('ryzen-3000-series/amd-ryzen-3-3200g'), '2026-12-31') },
  { id: 'cpu-ryzen-5-5500', cat: 'cpu', marca: 'AMD', nome: 'Ryzen 5 5500', soquete: 'AM4', ddr: ['DDR4'], tdp: 65, igpu: false, cooler: 'Wraith Stealth', resumo: '6 núcleos, 12 threads', motor: 'Ryzen 5 5500', fonte: of(AMD('ryzen-5000-series/amd-ryzen-5-5500'), '2026-12-21') },
  { id: 'cpu-ryzen-5-5500f', cat: 'cpu', marca: 'AMD', nome: 'Ryzen 5 5500F', soquete: 'AM4', ddr: ['DDR4'], tdp: 65, igpu: false, cooler: false, resumo: '6 núcleos, 12 threads (só em kit)', motor: null, fonte: of('https://www.amd.com/en/products/processors/desktops/ryzen/5000-series/amd-ryzen-5-5500f.html', '2026-12-31') },
  { id: 'cpu-ryzen-7-5700', cat: 'cpu', marca: 'AMD', nome: 'Ryzen 7 5700', soquete: 'AM4', ddr: ['DDR4'], tdp: 65, igpu: false, cooler: 'Wraith Stealth', resumo: '8 núcleos, 16 threads', motor: 'Ryzen 7 5700', fonte: of(AMD('ryzen-5000-series/amd-ryzen-7-5700'), '2026-12-21') },
  { id: 'cpu-ryzen-7-5700x', cat: 'cpu', marca: 'AMD', nome: 'Ryzen 7 5700X', soquete: 'AM4', ddr: ['DDR4'], tdp: 65, igpu: false, cooler: false, resumo: '8 núcleos, 16 threads', motor: 'Ryzen 7 5700X', fonte: of(AMD('ryzen-5000-series/amd-ryzen-7-5700x'), '2026-12-21') },
  { id: 'cpu-ryzen-5-7600', cat: 'cpu', marca: 'AMD', nome: 'Ryzen 5 7600', soquete: 'AM5', ddr: ['DDR5'], tdp: 65, igpu: 'Radeon Graphics (básico)', cooler: 'Wraith Stealth', resumo: '6 núcleos, 12 threads', motor: 'Ryzen 5 7600', fonte: of(AMD('ryzen-7000-series/amd-ryzen-5-7600'), '2026-12-21') },
  { id: 'cpu-core-i5-12400f', cat: 'cpu', marca: 'Intel', nome: 'Core i5-12400F', soquete: 'LGA1700', ddr: ['DDR4', 'DDR5'], tdp: 65, igpu: false, cooler: 'Laminar RM1', resumo: '6 núcleos, 12 threads', motor: 'Core i5-12400F', fonte: of('https://www.intel.com/content/www/us/en/support/articles/000089190/processors/intel-core-processors.html', '2026-12-21') },
  // placas-mãe
  { id: 'mobo-asus-prime-a520m-e', cat: 'mobo', marca: 'ASUS', nome: 'ASUS Prime A520M-E', soquete: 'AM4', ddr: 'DDR4', chipset: 'A520', formato: 'mATX', slots: 2, m2: 1, sata: 4, resumo: 'A520, 2 slots DDR4, 1 M.2', fonte: of('https://www.asus.com/motherboards-components/motherboards/prime/prime-a520m-e/techspec/', '2026-12-31') },
  { id: 'mobo-msi-a520m-a-pro', cat: 'mobo', marca: 'MSI', nome: 'MSI A520M-A PRO', soquete: 'AM4', ddr: 'DDR4', chipset: 'A520', formato: 'mATX', slots: 2, m2: 1, sata: 4, resumo: 'A520, 2 slots DDR4, 1 M.2', fonte: of('https://www.msi.com/Motherboard/A520M-A-PRO/support#cpu', '2026-12-21') },
  { id: 'mobo-husky-nexus-a520', cat: 'mobo', marca: 'Husky', nome: 'Husky Nexus A520', soquete: 'AM4', ddr: 'DDR4', chipset: 'A520', formato: 'mATX', slots: 2, m2: 1, sata: 4, resumo: 'A520, 2 slots DDR4, 1 M.2', fonte: loja('692456') },
  { id: 'mobo-msi-b550m-a-pro', cat: 'mobo', marca: 'MSI', nome: 'MSI B550M-A PRO', soquete: 'AM4', ddr: 'DDR4', chipset: 'B550', formato: 'mATX', slots: 2, m2: 1, sata: 4, resumo: 'B550, 2 slots DDR4, 1 M.2', fonte: of('https://www.msi.com/Motherboard/B550M-A-PRO/Specification', '2026-12-31') },
  { id: 'mobo-colorful-b550m-d-pro', cat: 'mobo', marca: 'Colorful', nome: 'Colorful Battle-AX B550M-D PRO V14', soquete: 'AM4', ddr: 'DDR4', chipset: 'B550', formato: 'mATX', slots: 2, m2: 1, sata: 4, resumo: 'B550, 2 slots DDR4, 1 M.2', fonte: loja('522300') },
  { id: 'mobo-asus-prime-a620am-k', cat: 'mobo', marca: 'ASUS', nome: 'ASUS Prime A620AM-K', soquete: 'AM5', ddr: 'DDR5', chipset: 'A620A', formato: 'mATX', slots: 2, m2: 1, sata: 4, resumo: 'A620A, 2 slots DDR5, 1 M.2', fonte: of('https://www.asus.com/motherboards-components/motherboards/prime/prime-a620am-k/helpdesk_cpu/', '2026-12-21') },
  { id: 'mobo-msi-pro-h610m-b-ddr5', cat: 'mobo', marca: 'MSI', nome: 'MSI PRO H610M-B DDR5', soquete: 'LGA1700', ddr: 'DDR5', chipset: 'H610', formato: 'mATX', slots: 2, m2: 1, sata: 4, resumo: 'H610, 2 slots DDR5, 1 M.2', fonte: of('https://www.msi.com/Motherboard/PRO-H610M-B/support#cpu', '2026-12-21') },
  { id: 'mobo-asus-prime-b760m-a-d4', cat: 'mobo', marca: 'ASUS', nome: 'ASUS Prime B760M-A D4', soquete: 'LGA1700', ddr: 'DDR4', chipset: 'B760', formato: 'mATX', slots: 4, m2: 2, sata: 4, resumo: 'B760, 4 slots DDR4, 2 M.2', fonte: of('https://www.asus.com/motherboards-components/motherboards/prime/prime-b760m-a-d4/helpdesk_qvl_cpu/?model2Name=PRIME-B760M-A-D4', '2026-12-21') },
  // memória (o item já traz a quantidade de pentes)
  { id: 'ram-ddr4-16-lexar-2x8', cat: 'ram', marca: 'Lexar', nome: '16 GB DDR4 3200 (2 x 8 GB) Lexar', ddr: 'DDR4', gb: 16, pentes: 2, resumo: 'Dois pentes, dois canais', fonte: loja('548584') },
  { id: 'ram-ddr4-8-lexar-1x8', cat: 'ram', marca: 'Lexar', nome: '8 GB DDR4 3200 (1 x 8 GB) Lexar', ddr: 'DDR4', gb: 8, pentes: 1, resumo: 'Um pente, um canal', fonte: loja('548584') },
  { id: 'ram-ddr4-32-patriot-2x16', cat: 'ram', marca: 'Patriot', nome: '32 GB DDR4 3200 (2 x 16 GB) Patriot Viper Elite II', ddr: 'DDR4', gb: 32, pentes: 2, resumo: 'Dois pentes, dois canais', fonte: loja('1078362') },
  { id: 'ram-ddr5-16-xpg-1x16', cat: 'ram', marca: 'XPG', nome: '16 GB DDR5 5600 (1 x 16 GB) XPG Lancer Blade', ddr: 'DDR5', gb: 16, pentes: 1, resumo: 'Um pente, espaço para outro', fonte: loja('921677') },
  { id: 'ram-ddr5-32-xpg-2x16', cat: 'ram', marca: 'XPG', nome: '32 GB DDR5 5600 (2 x 16 GB) XPG Lancer Blade', ddr: 'DDR5', gb: 32, pentes: 2, resumo: 'Dois pentes, dois canais', fonte: loja('921677') },
  // placas de vídeo (cada VRAM é um id)
  { id: 'gpu-rtx-3050-6gb-zotac', cat: 'gpu', marca: 'Zotac', nome: 'GeForce RTX 3050 6 GB Zotac Twin Edge OC', vram: 6, watts: 70, fonteW: 450, conector: 'nenhum', comp: 162, resumo: '6 GB, sem cabo de energia', motor: 'GeForce RTX 3050 6 GB', fonte: of('https://www.zotac.com/us/product/graphics_card/zotac-gaming-geforce-rtx-3050-6gb-gddr6-twin-edge-oc', '2026-12-31') },
  { id: 'gpu-rx-7600-8gb-asrock', cat: 'gpu', marca: 'ASRock', nome: 'Radeon RX 7600 8 GB ASRock Challenger OC', vram: 8, watts: 165, fonteW: 550, conector: '8', comp: 270, resumo: '8 GB', motor: 'Radeon RX 7600', fonte: of('https://www.asrock.com/Graphics-Card/AMD/Radeon%20RX%207600%20Challenger%208GB%20OC/index.asp', '2026-12-31') },
  { id: 'gpu-rtx-5060-8gb-msi', cat: 'gpu', marca: 'MSI', nome: 'GeForce RTX 5060 8 GB MSI Ventus 2X OC', vram: 8, watts: 145, fonteW: 550, conector: '8', comp: 197, resumo: '8 GB', motor: 'GeForce RTX 5060', fonte: of('https://www.msi.com/Graphics-Card/GeForce-RTX-5060-8G-VENTUS-2X-OC/Specification', '2026-12-31') },
  { id: 'gpu-rtx-5060-ti-8gb-gainward', cat: 'gpu', marca: 'Gainward', nome: 'GeForce RTX 5060 Ti 8 GB Gainward Ghost', vram: 8, watts: 180, fonteW: 600, conector: '8', comp: 263, resumo: '8 GB (existe versão de 16 GB)', motor: 'GeForce RTX 5060 Ti 8 GB', fonte: of('https://www.gainward.com/main/vgapro.php?id=1248&lang=en', '2026-12-31') },
  { id: 'gpu-rtx-5070-12gb-gainward', cat: 'gpu', marca: 'Gainward', nome: 'GeForce RTX 5070 12 GB Gainward Python III', vram: 12, watts: 250, fonteW: 650, conector: '16', comp: 292, resumo: '12 GB', motor: 'GeForce RTX 5070', fonte: of('https://www.gainward.com/main/vgapro.php?id=1237&lang=en', '2026-12-31') },
  // armazenamento
  { id: 'ssd-rise-240-sata', cat: 'ssd', marca: 'Rise Mode', nome: 'SSD 240 GB SATA Rise Mode', gb: 240, tipo: 'SATA', resumo: 'SATA 2,5"', fonte: loja('105105') },
  { id: 'ssd-adata-su650-256-sata', cat: 'ssd', marca: 'Adata', nome: 'SSD 256 GB SATA Adata SU650', gb: 256, tipo: 'SATA', resumo: 'SATA 2,5"', fonte: loja('593423') },
  { id: 'ssd-kingston-nv3-500', cat: 'ssd', marca: 'Kingston', nome: 'SSD 500 GB NVMe Kingston NV3', gb: 500, tipo: 'NVMe', resumo: 'M.2 2280, PCIe 4.0', fonte: loja('621161') },
  { id: 'ssd-kingston-nv3-1tb', cat: 'ssd', marca: 'Kingston', nome: 'SSD 1 TB NVMe Kingston NV3', gb: 1000, tipo: 'NVMe', resumo: 'M.2 2280, PCIe 4.0', fonte: loja('621162') },
  // fontes (pcie = conectores PCIe de 8 pinos confirmados; null = a ficha não diz)
  { id: 'psu-husky-flow-550', cat: 'psu', marca: 'Husky', nome: 'Fonte 550 W Husky Flow (80 Plus Bronze)', watts: 550, pcie: null, comp: 140, resumo: '550 W', fonte: loja('1027454') },
  { id: 'psu-msi-bn65a-650', cat: 'psu', marca: 'MSI', nome: 'Fonte 650 W MSI MAG BN65A (80 Plus Bronze)', watts: 650, pcie: null, comp: 140, resumo: '650 W, garantia de 5 anos', fonte: of('https://us.msi.com/Power-Supply/MAG-BN65A/Specification', '2026-12-31') },
  { id: 'psu-corsair-cx650', cat: 'psu', marca: 'Corsair', nome: 'Fonte 650 W Corsair CX650 (80 Plus Bronze)', watts: 650, pcie: 2, comp: 125, resumo: '650 W, garantia de 5 anos', fonte: loja('516056') },
  { id: 'psu-msi-gn65a-650', cat: 'psu', marca: 'MSI', nome: 'Fonte 650 W MSI MAG GN65A (80 Plus Gold)', watts: 650, pcie: null, comp: null, resumo: '650 W, garantia de 5 anos', fonte: loja('1051920') },
  // gabinetes (gpu/cooler/fonte = limites em mm)
  { id: 'case-squad-qg200', cat: 'case', marca: 'SQUAD', nome: 'Gabinete SQUAD QG200', formatos: ['mATX', 'ITX'], gpu: 280, cooler: 160, fonte_mm: 140, rad: [240], fans: 0, resumo: 'Micro-ATX, vidro, sem ventoinhas', fonte: loja('1056523') },
  { id: 'case-husky-dome-20', cat: 'case', marca: 'Husky', nome: 'Gabinete Husky Dome 20', formatos: ['mATX', 'ITX'], gpu: 280, cooler: null, fonte_mm: null, rad: null, fans: 3, resumo: 'Micro-ATX, 3 ventoinhas', fonte: loja('992307') },
  { id: 'case-montech-air-100', cat: 'case', marca: 'Montech', nome: 'Gabinete Montech Air 100 ARGB', formatos: ['mATX', 'ITX'], gpu: 330, cooler: 161, fonte_mm: 160, rad: [120, 140, 240, 280], fans: 4, resumo: 'Micro-ATX, frente em tela, 4 ventoinhas', fonte: loja('905385') },
  { id: 'case-montech-x3-mesh', cat: 'case', marca: 'Montech', nome: 'Gabinete Montech X3 Mesh', formatos: ['ATX', 'mATX', 'ITX'], gpu: 305, cooler: 160, fonte_mm: null, rad: [120, 240], fans: 6, resumo: 'ATX, frente em tela, 6 ventoinhas', fonte: loja('905395') },
  // coolers ("da caixa" não é produto: some da compra)
  { id: 'cooler-da-caixa', cat: 'cooler', marca: '', nome: 'Cooler que vem com o processador', daCaixa: true, resumo: 'Sem custo extra', fonte: null },
  { id: 'cooler-brazil-pc-cl-823', cat: 'cooler', marca: 'Brazil PC', nome: 'Air cooler Brazil PC CL-823', soquetes: ['AM4'], tdp: 65, altura: 45, resumo: 'Compacto, até 65 W', fonte: loja('1075371') },
  { id: 'cooler-hyper-212-spectrum-v3', cat: 'cooler', marca: 'Cooler Master', nome: 'Air cooler Hyper 212 Spectrum V3', soquetes: ['AM4', 'AM5', 'LGA1700'], tdp: null, altura: null, resumo: 'Torre de 120 mm', fonte: loja('532493') },
  { id: 'cooler-mach1-logic-240', cat: 'cooler', marca: 'MACH1', nome: 'Water cooler MACH1 Logic RGB 240 mm (só em kit)', soquetes: ['AM4'], tdp: null, radiador: 240, resumo: 'Radiador de 240 mm', fonte: loja('1064748') }
];
const POR = new Map(PECAS.map(p => [p.id, p]));
export const peca = id => POR.get(id) || null;
export const daCategoria = c => PECAS.filter(p => p.cat === c);

// Suporte do processador pela placa-mãe: ok true/false/null. Só lista ou página do fabricante vale como true.
const A520MSI = 'https://www.msi.com/Motherboard/A520M-A-PRO/support#cpu', A520AS = 'https://www.asus.com/motherboards-components/motherboards/prime/prime-a520m-e/helpdesk_cpu?model2Name=PRIME-A520M-E', B550MSI = 'https://www.msi.com/Motherboard/B550M-A-PRO/Specification';
const APU = 'A própria MSI informa que esta placa não é compatível com o Ryzen 3 3200G, embora haja kits à venda com os dois.';
export const SUPORTE = {
  'mobo-asus-prime-a520m-e': { 'cpu-ryzen-3-3200g': { ok: true, bios: '2803', url: A520AS }, 'cpu-ryzen-5-5500': { ok: true, bios: '2423', url: A520AS } },
  'mobo-msi-a520m-a-pro': { 'cpu-ryzen-3-3200g': { ok: false, nota: APU, url: 'https://us-store.msi.com/A520M-A-PRO' }, 'cpu-ryzen-5-5500': { ok: true, bios: '7C96v19', url: A520MSI }, 'cpu-ryzen-7-5700': { ok: true, bios: '7C96v19', url: A520MSI }, 'cpu-ryzen-7-5700x': { ok: true, bios: '7C96v19', url: A520MSI } },
  'mobo-msi-b550m-a-pro': { 'cpu-ryzen-3-3200g': { ok: false, nota: APU, url: B550MSI }, ...Object.fromEntries(['5-5500', '5-5500f', '7-5700', '7-5700x'].map(k => ['cpu-ryzen-' + k, { ok: true, bios: null, nota: 'A MSI lista a família Ryzen 5000 inteira, sem dizer a versão de BIOS de cada modelo.', url: B550MSI }])) },
  'mobo-asus-prime-a620am-k': { 'cpu-ryzen-5-7600': { ok: true, bios: 'all', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-a620am-k/helpdesk_cpu/' } },
  'mobo-msi-pro-h610m-b-ddr5': { 'cpu-core-i5-12400f': { ok: true, bios: '7D46vA0', url: 'https://www.msi.com/Motherboard/PRO-H610M-B/support#cpu' } },
  'mobo-asus-prime-b760m-a-d4': { 'cpu-core-i5-12400f': { ok: true, bios: '0245', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-b760m-a-d4/helpdesk_qvl_cpu/?model2Name=PRIME-B760M-A-D4' } }
};
