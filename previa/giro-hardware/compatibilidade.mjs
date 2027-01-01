// Giro Hardware, camada 2: o que decide se uma peça combina com a outra. null = não confirmado, nunca "compatível".
// pico = limite de consumo do processador (Intel: Maximum Turbo Power; AMD: 1,35 x TDP, regra do soquete). w12 = potência da fonte em +12 V.
// sata_livre: true = o manual não prevê perda de porta SATA com SSD NVMe. cpu_w = maior TDP que a placa declara aceitar.
// conector '8+8' = dois de 8 pinos, sem adaptador. Nas fontes, pcie = conectores de 6+2 pinos e faltaProt = proteções que a ficha não cita (null = a ficha não lista).
// gabinete: gpu, cooler e fonte_mm são limites em mm. cooler do processador = o que vem na caixa. O 5500F em caixa traz o Wraith Stealth, mas só o vendemos citado em kit com outro cooler.
export const COMPAT = {
  // processadores
  'cpu-ryzen-3-3200g': {soquete: 'AM4', ddr: ['DDR4'], tdp: 65, cooler: 'Wraith Stealth', pico: 88, ram_mhz: 2933, ram_max: null},
  'cpu-ryzen-5-5500': {soquete: 'AM4', ddr: ['DDR4'], tdp: 65, cooler: 'Wraith Stealth', pico: 88, ram_mhz: 3200, ram_max: 128},
  'cpu-ryzen-5-5500f': {soquete: 'AM4', ddr: ['DDR4'], tdp: 65, cooler: false, pico: 88, ram_mhz: 3200, ram_max: 128},
  'cpu-ryzen-7-5700': {soquete: 'AM4', ddr: ['DDR4'], tdp: 65, cooler: 'Wraith Stealth', pico: 88, ram_mhz: 3200, ram_max: 128},
  'cpu-ryzen-7-5700x': {soquete: 'AM4', ddr: ['DDR4'], tdp: 65, cooler: false, pico: 88, ram_mhz: 3200, ram_max: 128},
  'cpu-ryzen-5-7600': {soquete: 'AM5', ddr: ['DDR5'], tdp: 65, cooler: 'Wraith Stealth', pico: 88, ram_mhz: 5200, ram_max: 128},
  'cpu-core-i5-12400f': {soquete: 'LGA1700', ddr: ['DDR4', 'DDR5'], tdp: 65, cooler: 'Laminar RM1', pico: 117, ram_mhz: {DDR4: 3200, DDR5: 4800}, ram_max: 128},
  // placas-mãe
  'mobo-asus-prime-a520m-e': {soquete: 'AM4', ddr: 'DDR4', chipset: 'A520', formato: 'mATX', slots: 2, m2: 1, sata: 4, ram_max: 64, pcie: '3.0', m2_pcie: '3.0', eps: 8, sata_livre: true, cpu_w: null},
  'mobo-msi-a520m-a-pro': {soquete: 'AM4', ddr: 'DDR4', chipset: 'A520', formato: 'mATX', slots: 2, m2: 1, sata: 4, ram_max: 64, pcie: '3.0', m2_pcie: '3.0', eps: 4, sata_livre: true, cpu_w: null},
  'mobo-husky-nexus-a520': {soquete: 'AM4', ddr: 'DDR4', chipset: 'A520', formato: 'mATX', slots: 2, m2: 1, sata: 4, ram_max: 64, pcie: '3.0', m2_pcie: null, eps: 8, sata_livre: null, cpu_w: null},
  'mobo-msi-b550m-a-pro': {soquete: 'AM4', ddr: 'DDR4', chipset: 'B550', formato: 'mATX', slots: 2, m2: 1, sata: 4, ram_max: 64, pcie: '4.0', m2_pcie: '4.0', eps: 4, sata_livre: true, cpu_w: null},
  'mobo-colorful-b550m-d-pro': {soquete: 'AM4', ddr: 'DDR4', chipset: 'B550', formato: 'mATX', slots: 2, m2: 1, sata: 4, ram_max: null, pcie: '4.0', m2_pcie: null, eps: null, sata_livre: null, cpu_w: 95},
  'mobo-asus-prime-a620am-k': {soquete: 'AM5', ddr: 'DDR5', chipset: 'A620A', formato: 'mATX', slots: 2, m2: 1, sata: 4, ram_max: 96, pcie: '4.0', m2_pcie: '4.0', eps: null, sata_livre: null, cpu_w: 120},
  'mobo-msi-pro-h610m-b-ddr5': {soquete: 'LGA1700', ddr: 'DDR5', chipset: 'H610', formato: 'mATX', slots: 2, m2: 1, sata: 4, ram_max: 128, pcie: '4.0', m2_pcie: '3.0', eps: null, sata_livre: true, cpu_w: null},
  'mobo-asus-prime-b760m-a-d4': {soquete: 'LGA1700', ddr: 'DDR4', chipset: 'B760', formato: 'mATX', slots: 4, m2: 2, sata: 4, ram_max: 128, pcie: '4.0', m2_pcie: '4.0', eps: 8, sata_livre: null, cpu_w: null},
  // memória (o item já traz a quantidade de pentes)
  'ram-ddr4-16-lexar-2x8': {ddr: 'DDR4', pentes: 2, mhz: 3200, base: 3200, altura: null},
  'ram-ddr4-8-lexar-1x8': {ddr: 'DDR4', pentes: 1, mhz: 3200, base: 3200, altura: null},
  'ram-ddr4-32-patriot-2x16': {ddr: 'DDR4', pentes: 2, mhz: 3200, base: 2666, perfil: 'XMP', altura: null},
  'ram-ddr5-16-xpg-1x16': {ddr: 'DDR5', pentes: 1, mhz: 5600, base: null, perfil: 'XMP ou EXPO', altura: 34},
  'ram-ddr5-32-xpg-2x16': {ddr: 'DDR5', pentes: 2, mhz: 5600, base: null, perfil: 'XMP ou EXPO', altura: 34},
  // placas de vídeo (cada VRAM é um id)
  'gpu-rtx-3050-6gb-zotac': {watts: 70, fonteW: 450, conector: 'nenhum', comp: 162, pcie: '4.0'},
  'gpu-rx-7600-8gb-asrock': {watts: 165, fonteW: 550, conector: '8', comp: 270, pcie: '4.0'},
  'gpu-rtx-3060-12gb-msi': {watts: 170, fonteW: 550, conector: '8', comp: 235, pcie: '4.0'},
  'gpu-rx-7600-8gb-asrock-pro': {watts: 165, fonteW: 550, conector: '8', comp: 303, pcie: '4.0'},
  'gpu-rtx-5060-8gb-msi': {watts: 145, fonteW: 550, conector: '8', comp: 197, pcie: '5.0'},
  'gpu-rtx-5060-ti-8gb-gainward': {watts: 180, fonteW: 600, conector: '8', comp: 263, pcie: '5.0'},
  'gpu-rtx-5060-ti-8gb-msi': {watts: 180, fonteW: 600, conector: '8', comp: 227, pcie: '5.0'},
  'gpu-rtx-5060-ti-8gb-palit': {watts: 180, fonteW: 600, conector: '8', comp: 263, pcie: '5.0'},
  'gpu-rtx-5070-12gb-gainward': {watts: 250, fonteW: 650, conector: '16', comp: 292, pcie: '5.0'},
  'gpu-rx-9070-16gb-asrock': {watts: 220, fonteW: 700, conector: '8+8', comp: 290, pcie: '5.0'},
  // armazenamento
  'ssd-rise-240-sata': {tipo: 'SATA', pcie: null},
  'ssd-adata-su650-256-sata': {tipo: 'SATA', pcie: null},
  'ssd-husky-480-sata': {tipo: 'SATA', pcie: null},
  'ssd-husky-512-sata': {tipo: 'SATA', pcie: null},
  'ssd-kingston-nv3-500': {tipo: 'NVMe', pcie: '4.0'},
  'ssd-kingston-nv3-1tb': {tipo: 'NVMe', pcie: '4.0'},
  // fontes
  'psu-husky-flow-550': {pcie: 1, comp: 140, w12: 550, eps: 1, sata: 2, faltaProt: ['OCP (excesso de corrente)', 'OTP (excesso de calor)']},
  'psu-msi-bn65a-650': {pcie: 2, comp: 140, w12: 650, eps: 1, sata: 4, faltaProt: []},
  'psu-corsair-cx650': {pcie: 2, comp: 125, w12: 624, eps: 1, sata: 3, faltaProt: null},
  'psu-msi-gn65a-650': {pcie: 2, comp: 140, w12: null, eps: 1, sata: 4, faltaProt: []},
  'psu-corsair-cx750': {pcie: 3, comp: 125, w12: 744, eps: 1, sata: 3, faltaProt: null},
  // gabinetes
  'case-squad-qg200': {formatos: ['mATX', 'ITX'], gpu: 280, cooler: 160, fonte_mm: 140, fans: 0, rad_topo: [240], rad_frente: []},
  'case-liketec-quest': {formatos: ['mATX', 'ITX'], gpu: 270, cooler: 150, fonte_mm: 160, fans: 3, rad_topo: [240], rad_frente: []},
  'case-husky-dome-20': {formatos: ['mATX', 'ITX'], gpu: 280, cooler: null, fonte_mm: null, fans: 3, rad_topo: null, rad_frente: null},
  'case-montech-air-100': {formatos: ['mATX', 'ITX'], gpu: 330, cooler: 161, fonte_mm: 160, fans: 4, rad_topo: [120, 140, 240], rad_frente: [120, 140, 240, 280]},
  'case-montech-x3-mesh': {formatos: ['ATX', 'mATX', 'ITX'], gpu: 305, cooler: 160, fonte_mm: 160, fans: 6, rad_topo: [120, 240], rad_frente: []},
  // refrigeração ("da caixa" não é produto: some da compra)
  'cooler-da-caixa': {daCaixa: true},
  'cooler-brazil-pc-cl-823': {soquetes: ['AM4'], tdp: 65, altura: 45},
  'cooler-hyper-212-spectrum-v3': {soquetes: ['AM4', 'AM5', 'LGA1700'], tdp: 200, altura: 152, torre: true},
  'cooler-mach1-logic-240': {soquetes: ['AM4'], tdp: 240, radiador: 240},
};
// Suporte do processador pela placa-mãe: ok true/false/null. Só lista ou página do fabricante vale como true.
const A520MSI = 'https://www.msi.com/Motherboard/A520M-A-PRO/support#cpu', A520AS = 'https://www.asus.com/motherboards-components/motherboards/prime/prime-a520m-e/helpdesk_cpu?model2Name=PRIME-A520M-E', B550MSI = 'https://www.msi.com/Motherboard/B550M-A-PRO/Specification';
const HUSKY = 'https://www.kabum.com.br/produto/692456';
const APU = 'A própria MSI informa que esta placa não é compatível com o Ryzen 3 3200G, embora haja kits à venda com os dois.';
export const SUPORTE = {
  'mobo-asus-prime-a520m-e': { 'cpu-ryzen-3-3200g': { ok: true, bios: '2803', url: A520AS }, 'cpu-ryzen-5-5500': { ok: true, bios: '2423', url: A520AS } },
  'mobo-msi-a520m-a-pro': { 'cpu-ryzen-3-3200g': { ok: false, nota: APU, url: 'https://us-store.msi.com/A520M-A-PRO' }, 'cpu-ryzen-5-5500': { ok: true, bios: '7C96v19', url: A520MSI }, 'cpu-ryzen-7-5700': { ok: true, bios: '7C96v19', url: A520MSI }, 'cpu-ryzen-7-5700x': { ok: true, bios: '7C96v19', url: A520MSI }, 'cpu-ryzen-5-5500f': { ok: true, bios: null, nota: 'A ficha da MSI cita a família Ryzen 5000 inteira, sem dizer a versão de BIOS de cada modelo.', url: 'https://storage-asset.msi.com/datasheet/mb/global/A520M-A-PRO.pdf' } },
  // manual da Husky (link na página do produto): séries 5000 e 3000; 3200G e 3400G só com atualização de BIOS
  'mobo-husky-nexus-a520': { 'cpu-ryzen-3-3200g': { ok: true, bios: null, atualiza: true, nota: 'O manual da Husky diz que o 3200G só funciona depois de uma atualização de BIOS.', url: HUSKY }, ...Object.fromEntries(['5-5500', '5-5500f', '7-5700', '7-5700x'].map(k => ['cpu-ryzen-' + k, { ok: true, bios: null, nota: 'O manual da Husky cita a série Ryzen 5000 inteira, sem dizer a versão de BIOS de cada modelo.', url: HUSKY }])) },
  'mobo-msi-b550m-a-pro': { 'cpu-ryzen-3-3200g': { ok: false, nota: APU, url: B550MSI }, ...Object.fromEntries(['5-5500', '5-5500f', '7-5700', '7-5700x'].map(k => ['cpu-ryzen-' + k, { ok: true, bios: null, nota: 'A MSI lista a família Ryzen 5000 inteira, sem dizer a versão de BIOS de cada modelo.', url: B550MSI }])) },
  'mobo-asus-prime-a620am-k': { 'cpu-ryzen-5-7600': { ok: true, bios: 'all', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-a620am-k/helpdesk_cpu/' } },
  'mobo-msi-pro-h610m-b-ddr5': { 'cpu-core-i5-12400f': { ok: true, bios: '7D46vA0', url: 'https://www.msi.com/Motherboard/PRO-H610M-B/support#cpu' } },
  'mobo-asus-prime-b760m-a-d4': { 'cpu-core-i5-12400f': { ok: true, bios: '0245', url: 'https://www.asus.com/motherboards-components/motherboards/prime/prime-b760m-a-d4/helpdesk_qvl_cpu/?model2Name=PRIME-B760M-A-D4' } }
};
