// Dados da ferramenta "Testa seu PC" do Giro PC Gamer (levantados em 13/12/2026).
//
// PLACAS: desempenho relativo da TechPowerUp (GPU Database, RTX 3060 12 GB = 100).
//   [nome, desempenho, VRAM em GB]
// PROCESSADORES: PassMark, nota de um núcleo (single thread), CPU Mega List.
//   [nome, nota, núcleos×threads informados pela PassMark (só referência)]
//   Processadores X3D ganham +15% na conta (o cache extra rende mais em jogo do que a nota de um núcleo mostra;
//   na Tom's Hardware o 7800X3D faz 85,6% contra 70,6% do 7700X em jogos 1080p).
// JOGOS: requisitos oficiais (Steam, Epic, Riot). Cada nível tem as peças citadas pelo estúdio;
//   a régua do nível é a mediana das peças citadas que estão nas tabelas acima.
//   gpu: 0 = vídeo integrado já atende.

window.TESTA = {
  atualizado: "13/12/2026",

  gpus: [
    ["Vídeo integrado (sem placa de vídeo)", 0, 0],
    ["GeForce GT 1030", 13, 2],
    ["GeForce GTX 750 Ti", 19, 2],
    ["GeForce GTX 950", 24, 2],
    ["GeForce GTX 960", 30, 2],
    ["GeForce GTX 970", 47, 4],
    ["GeForce GTX 980", 55, 4],
    ["GeForce GTX 980 Ti", 62, 6],
    ["GeForce GTX 1050", 26, 2],
    ["GeForce GTX 1050 Ti", 32, 4],
    ["GeForce GTX 1060 6 GB", 51, 6],
    ["GeForce GTX 1070", 69, 8],
    ["GeForce GTX 1070 Ti", 76, 8],
    ["GeForce GTX 1080", 78, 8],
    ["GeForce GTX 1080 Ti", 104, 11],
    ["GeForce GTX 1630", 26, 4],
    ["GeForce GTX 1650", 40, 4],
    ["GeForce GTX 1650 Super", 54, 4],
    ["GeForce GTX 1660", 60, 6],
    ["GeForce GTX 1660 Super", 66, 6],
    ["GeForce GTX 1660 Ti", 65, 6],
    ["GeForce RTX 2060", 80, 6],
    ["GeForce RTX 2060 Super", 86, 8],
    ["GeForce RTX 2070", 93, 8],
    ["GeForce RTX 2070 Super", 105, 8],
    ["GeForce RTX 2080", 113, 8],
    ["GeForce RTX 2080 Super", 118, 8],
    ["GeForce RTX 2080 Ti", 147, 11],
    ["GeForce RTX 3050 8 GB", 62, 8],
    ["GeForce RTX 3060 12 GB", 100, 12],
    ["GeForce RTX 3060 Ti", 130, 8],
    ["GeForce RTX 3070", 148, 8],
    ["GeForce RTX 3070 Ti", 158, 8],
    ["GeForce RTX 3080", 187, 10],
    ["GeForce RTX 3080 Ti", 208, 12],
    ["GeForce RTX 3090", 211, 24],
    ["GeForce RTX 3090 Ti", 236, 24],
    ["GeForce RTX 4060", 117, 8],
    ["GeForce RTX 4060 Ti 8 GB", 146, 8],
    ["GeForce RTX 4070", 192, 12],
    ["GeForce RTX 4070 Super", 201, 12],
    ["GeForce RTX 4070 Ti", 216, 12],
    ["GeForce RTX 4070 Ti Super", 236, 16],
    ["GeForce RTX 4080", 280, 16],
    ["GeForce RTX 4080 Super", 282, 16],
    ["GeForce RTX 4090", 365, 24],
    ["GeForce RTX 5050", 114, 8],
    ["GeForce RTX 5060", 144, 8],
    ["GeForce RTX 5060 Ti 8 GB", 166, 8],
    ["GeForce RTX 5060 Ti 16 GB", 167, 16],
    ["GeForce RTX 5070", 214, 12],
    ["GeForce RTX 5070 Ti", 275, 16],
    ["GeForce RTX 5080", 316, 16],
    ["GeForce RTX 5090", 479, 32],
    ["Radeon RX 470", 43, 4],
    ["Radeon RX 480", 50, 8],
    ["Radeon RX 560", 23, 4],
    ["Radeon RX 570", 46, 4],
    ["Radeon RX 580", 53, 8],
    ["Radeon RX 590", 57, 8],
    ["Radeon RX Vega 56", 72, 8],
    ["Radeon RX Vega 64", 82, 8],
    ["Radeon RX 5500 XT", 53, 8],
    ["Radeon RX 5600 XT", 76, 6],
    ["Radeon RX 5700", 79, 8],
    ["Radeon RX 5700 XT", 94, 8],
    ["Radeon RX 6400", 40, 4],
    ["Radeon RX 6500 XT", 54, 4],
    ["Radeon RX 6600", 89, 8],
    ["Radeon RX 6600 XT", 99, 8],
    ["Radeon RX 6650 XT", 110, 8],
    ["Radeon RX 6700 XT", 127, 12],
    ["Radeon RX 6750 XT", 141, 12],
    ["Radeon RX 6800", 153, 16],
    ["Radeon RX 6800 XT", 180, 16],
    ["Radeon RX 6900 XT", 190, 16],
    ["Radeon RX 6950 XT", 195, 16],
    ["Radeon RX 7600", 110, 8],
    ["Radeon RX 7600 XT", 117, 16],
    ["Radeon RX 7700 XT", 164, 12],
    ["Radeon RX 7800 XT", 187, 16],
    ["Radeon RX 7900 GRE", 198, 16],
    ["Radeon RX 7900 XT", 241, 20],
    ["Radeon RX 7900 XTX", 279, 24],
    ["Radeon RX 9060 XT 8 GB", 150, 8],
    ["Radeon RX 9060 XT 16 GB", 159, 16],
    ["Radeon RX 9070 GRE", 196, 12],
    ["Radeon RX 9070", 236, 16],
    ["Radeon RX 9070 XT", 263, 16],
    ["Intel Arc A380", 39, 6],
    ["Intel Arc A580", 86, 8],
    ["Intel Arc A750", 96, 8],
    ["Intel Arc A770", 104, 16],
    ["Intel Arc B580", 117, 12]
  ],

  // Placas citadas nos requisitos que não entram na lista acima (só para a régua)
  gpusRef: { "GeForce GTX 770": 31, "Radeon R9 290": 43, "Radeon R7 370": 22 },

  cpus: [
    ["Core Ultra 9 285K",5088],["Core Ultra 7 270K Plus",5073],["Core Ultra 7 265K",4928],["Core Ultra 7 265KF",4923],["Core Ultra 9 285",4904],["Core Ultra 5 250K Plus",4760],["Core Ultra 7 265F",4757],["Core Ultra 5 245KF",4719],["Core Ultra 5 245K",4711],["Core Ultra 7 265",4604],["Core Ultra 5 245",4475],["Core Ultra 5 225",4421],["Core Ultra 5 225F",4401],["Core Ultra 5 235",4388],
    ["Core i9-14900K",4689],["Core i9-14900KF",4689],["Core i9-14900F",4507],["Core i9-14900",4309],["Core i7-14700KF",4466],["Core i7-14700K",4452],["Core i7-14700F",4256],["Core i7-14700",4231],["Core i5-14600K",4262],["Core i5-14600KF",4250],["Core i5-14600",4160],["Core i5-14500",3924],["Core i5-14400",3739],["Core i5-14400F",3700],["Core i3-14100F",3773],["Core i3-14100",3761],
    ["Core i9-13900K",4593],["Core i9-13900KF",4579],["Core i9-13900F",4384],["Core i9-13900",4267],["Core i7-13700KF",4329],["Core i7-13700K",4324],["Core i7-13700F",4116],["Core i7-13700",4092],["Core i5-13600K",4110],["Core i5-13600KF",4109],["Core i5-13600",4022],["Core i5-13500",3845],["Core i5-13400F",3628],["Core i5-13400",3590],["Core i3-13100F",3598],["Core i3-13100",3543],
    ["Core i9-12900K",4127],["Core i9-12900KF",4115],["Core i9-12900F",4010],["Core i9-12900",4002],["Core i7-12700K",4001],["Core i7-12700KF",3978],["Core i7-12700F",3843],["Core i7-12700",3840],["Core i5-12600K",3917],["Core i5-12600KF",3916],["Core i5-12600",3810],["Core i5-12500",3645],["Core i5-12400F",3483],["Core i5-12400",3466],["Core i3-12300",3552],["Core i3-12100F",3431],["Core i3-12100",3251],
    ["Core i9-11900K",3500],["Core i9-11900KF",3514],["Core i9-11900F",3405],["Core i9-11900",3373],["Core i7-11700K",3385],["Core i7-11700KF",3357],["Core i7-11700",3254],["Core i7-11700F",3252],["Core i5-11600K",3336],["Core i5-11600KF",3326],["Core i5-11600",3280],["Core i5-11500",3130],["Core i5-11400",2979],["Core i5-11400F",2979],
    ["Core i9-10900K",3107],["Core i9-10900KF",3119],["Core i9-10850K",3066],["Core i9-10900F",3019],["Core i9-10900",2974],["Core i7-10700K",3034],["Core i7-10700KF",3021],["Core i7-10700",2879],["Core i7-10700F",2869],["Core i5-10600K",2910],["Core i5-10600KF",2905],["Core i5-10600",2910],["Core i5-10500",2775],["Core i5-10400",2556],["Core i5-10400F",2541],["Core i3-10300",2681],["Core i3-10105F",2644],["Core i3-10105",2607],["Core i3-10100",2586],["Core i3-10100F",2578],
    ["Core i9-9900K",2907],["Core i9-9900KF",2897],["Core i9-9900",2799],["Core i7-9700K",2855],["Core i7-9700KF",2853],["Core i7-9700",2741],["Core i7-9700F",2729],["Core i5-9600K",2720],["Core i5-9600KF",2708],["Core i5-9600",2687],["Core i5-9500",2564],["Core i5-9500F",2573],["Core i5-9400",2413],["Core i5-9400F",2420],["Core i3-9100",2468],["Core i3-9100F",2478],
    ["Core i7-8700K",2712],["Core i7-8700",2624],["Core i5-8600K",2565],["Core i5-8600",2553],["Core i5-8500",2428],["Core i5-8400",2363],["Core i3-8350K",2451],["Core i3-8300",2256],["Core i3-8100",2184],
    ["Core i7-7700K",2698],["Core i7-7700",2440],["Core i5-7600K",2537],["Core i5-7600",2449],["Core i5-7500",2244],["Core i5-7400",2067],["Core i3-7100",2268],
    ["Core i7-6700K",2494],["Core i7-6700",2274],["Core i5-6600K",2314],["Core i5-6600",2252],["Core i5-6500",2087],["Core i5-6400",1947],["Core i3-6100",2145],["Core i3-6300",2261],
    ["Core i7-4790K",2463],["Core i7-4790",2226],["Core i7-4770K",2160],["Core i7-4770",2171],["Core i5-4690K",2185],["Core i5-4690",2188],["Core i5-4670K",2143],["Core i5-4670",2123],["Core i5-4590",2079],["Core i5-4570",2025],["Core i5-4460",1902],["Core i5-4440",1854],["Core i5-4430",1800],["Core i3-4160",1960],["Core i3-4150",1915],["Core i3-4130",1872],
    ["Core i5-3470",1930],["Core i5-2500K",1696],
    ["Ryzen 9 9900X",4671],["Ryzen 9 9900X3D",4627],["Ryzen 7 9800X3D",4420],["Ryzen 7 9700X",4643],["Ryzen 5 9600X",4569],["Ryzen 5 9600",4379],["Ryzen 5 9500F",4263],
    ["Ryzen 7 8700G",3920],["Ryzen 7 8700F",3872],["Ryzen 5 8600G",3875],["Ryzen 5 8500G",3873],["Ryzen 5 8400F",3684],
    ["Ryzen 9 7900X",4225],["Ryzen 9 7900",4121],["Ryzen 9 7900X3D",4117],["Ryzen 7 7800X3D",3760],["Ryzen 7 7700X",4174],["Ryzen 7 7700",4049],["Ryzen 5 7600X",4127],["Ryzen 5 7600",3907],["Ryzen 5 7600X3D",3605],["Ryzen 5 7500F",3823],["Ryzen 5 7400F",3681],
    ["Ryzen 9 5900X",3465],["Ryzen 9 5900XT",3479],["Ryzen 7 5800X",3449],["Ryzen 7 5800XT",3532],["Ryzen 7 5800X3D",3235],["Ryzen 7 5700X3D",2969],["Ryzen 7 5700X",3387],["Ryzen 7 5700G",3282],["Ryzen 7 5700",3299],["Ryzen 5 5600X",3366],["Ryzen 5 5600XT",3464],["Ryzen 5 5600X3D",3195],["Ryzen 5 5600",3254],["Ryzen 5 5600GT",3332],["Ryzen 5 5600G",3178],["Ryzen 5 5500X3D",2932],["Ryzen 5 5500",3062],["Ryzen 5 5500GT",3084],["Ryzen 3 5300G",3056],
    ["Ryzen 7 4700G",2731],["Ryzen 5 4600G",2646],["Ryzen 5 4500",2583],["Ryzen 3 4100",2532],
    ["Ryzen 9 3900X",2702],["Ryzen 7 3800X",2709],["Ryzen 7 3700X",2654],["Ryzen 5 3600X",2645],["Ryzen 5 3600",2557],["Ryzen 5 3500X",2500],["Ryzen 5 3500",2493],["Ryzen 5 3400G",2302],["Ryzen 3 3300X",2669],["Ryzen 3 3100",2409],["Ryzen 3 3200G",2180],
    ["Ryzen 7 2700X",2411],["Ryzen 7 2700",2169],["Ryzen 5 2600X",2377],["Ryzen 5 2600",2233],["Ryzen 5 2400G",2139],["Ryzen 3 2200G",2035],
    ["Ryzen 7 1800X",2196],["Ryzen 7 1700X",2098],["Ryzen 7 1700",1995],["Ryzen 5 1600X",2190],["Ryzen 5 1600",2063],["Ryzen 5 1500X",2107],["Ryzen 5 1400",1890],["Ryzen 3 1300X",2122],["Ryzen 3 1200",1925]
  ],

  // Processadores citados nos requisitos que não entram na lista acima (só para a régua)
  // Vídeo integrado, modelo a modelo (fichas técnicas da Intel e da AMD; conferido em 21/12/2026).
  // true = tem vídeo integrado; false = não tem. Modelo fora desta lista não é bloqueado.
  video: {
    // COM vídeo integrado: 138
    "Core Ultra 9 285K": true, "Core Ultra 7 270K Plus": true, "Core Ultra 7 265K": true, "Core Ultra 9 285": true, "Core Ultra 5 250K Plus": true, "Core Ultra 5 245K": true,
    "Core Ultra 7 265": true, "Core Ultra 5 245": true, "Core Ultra 5 225": true, "Core Ultra 5 235": true, "Core i9-14900K": true, "Core i9-14900": true,
    "Core i7-14700K": true, "Core i7-14700": true, "Core i5-14600K": true, "Core i5-14600": true, "Core i5-14500": true, "Core i5-14400": true,
    "Core i3-14100": true, "Core i9-13900K": true, "Core i9-13900": true, "Core i7-13700K": true, "Core i7-13700": true, "Core i5-13600K": true,
    "Core i5-13600": true, "Core i5-13500": true, "Core i5-13400": true, "Core i3-13100": true, "Core i9-12900K": true, "Core i9-12900": true,
    "Core i7-12700K": true, "Core i7-12700": true, "Core i5-12600K": true, "Core i5-12600": true, "Core i5-12500": true, "Core i5-12400": true,
    "Core i3-12300": true, "Core i3-12100": true, "Core i9-11900K": true, "Core i9-11900": true, "Core i7-11700K": true, "Core i7-11700": true,
    "Core i5-11600K": true, "Core i5-11600": true, "Core i5-11500": true, "Core i5-11400": true, "Core i9-10900K": true, "Core i9-10850K": true,
    "Core i9-10900": true, "Core i7-10700K": true, "Core i7-10700": true, "Core i5-10600K": true, "Core i5-10600": true, "Core i5-10500": true,
    "Core i5-10400": true, "Core i3-10300": true, "Core i3-10105": true, "Core i3-10100": true, "Core i9-9900K": true, "Core i9-9900": true,
    "Core i7-9700K": true, "Core i7-9700": true, "Core i5-9600K": true, "Core i5-9600": true, "Core i5-9500": true, "Core i5-9400": true,
    "Core i3-9100": true, "Core i7-8700K": true, "Core i7-8700": true, "Core i5-8600K": true, "Core i5-8600": true, "Core i5-8500": true,
    "Core i5-8400": true, "Core i3-8350K": true, "Core i3-8300": true, "Core i3-8100": true, "Core i7-7700K": true, "Core i7-7700": true,
    "Core i5-7600K": true, "Core i5-7600": true, "Core i5-7500": true, "Core i5-7400": true, "Core i3-7100": true, "Core i7-6700K": true,
    "Core i7-6700": true, "Core i5-6600K": true, "Core i5-6600": true, "Core i5-6500": true, "Core i5-6400": true, "Core i3-6100": true,
    "Core i3-6300": true, "Core i7-4790K": true, "Core i7-4790": true, "Core i7-4770K": true, "Core i7-4770": true, "Core i5-4690K": true,
    "Core i5-4690": true, "Core i5-4670K": true, "Core i5-4670": true, "Core i5-4590": true, "Core i5-4570": true, "Core i5-4460": true,
    "Core i5-4440": true, "Core i5-4430": true, "Core i3-4160": true, "Core i3-4150": true, "Core i3-4130": true, "Core i5-3470": true,
    "Core i5-2500K": true, "Ryzen 9 9900X": true, "Ryzen 9 9900X3D": true, "Ryzen 7 9800X3D": true, "Ryzen 7 9700X": true, "Ryzen 5 9600X": true,
    "Ryzen 5 9600": true, "Ryzen 7 8700G": true, "Ryzen 5 8600G": true, "Ryzen 5 8500G": true, "Ryzen 9 7900X": true, "Ryzen 9 7900": true,
    "Ryzen 9 7900X3D": true, "Ryzen 7 7800X3D": true, "Ryzen 7 7700X": true, "Ryzen 7 7700": true, "Ryzen 5 7600X": true, "Ryzen 5 7600": true,
    "Ryzen 5 7600X3D": true, "Ryzen 7 5700G": true, "Ryzen 5 5600GT": true, "Ryzen 5 5600G": true, "Ryzen 5 5500GT": true, "Ryzen 3 5300G": true,
    "Ryzen 7 4700G": true, "Ryzen 5 4600G": true, "Ryzen 5 3400G": true, "Ryzen 3 3200G": true, "Ryzen 5 2400G": true, "Ryzen 3 2200G": true,
    // SEM vídeo integrado (precisam de placa de vídeo para dar imagem): 89
    "Core Ultra 7 265KF": false, "Core Ultra 7 265F": false, "Core Ultra 5 245KF": false, "Core Ultra 5 225F": false, "Core i9-14900KF": false, "Core i9-14900F": false,
    "Core i7-14700KF": false, "Core i7-14700F": false, "Core i5-14600KF": false, "Core i5-14400F": false, "Core i3-14100F": false, "Core i9-13900KF": false,
    "Core i9-13900F": false, "Core i7-13700KF": false, "Core i7-13700F": false, "Core i5-13600KF": false, "Core i5-13400F": false, "Core i3-13100F": false,
    "Core i9-12900KF": false, "Core i9-12900F": false, "Core i7-12700KF": false, "Core i7-12700F": false, "Core i5-12600KF": false, "Core i5-12400F": false,
    "Core i3-12100F": false, "Core i9-11900KF": false, "Core i9-11900F": false, "Core i7-11700KF": false, "Core i7-11700F": false, "Core i5-11600KF": false,
    "Core i5-11400F": false, "Core i9-10900KF": false, "Core i9-10900F": false, "Core i7-10700KF": false, "Core i7-10700F": false, "Core i5-10600KF": false,
    "Core i5-10400F": false, "Core i3-10105F": false, "Core i3-10100F": false, "Core i9-9900KF": false, "Core i7-9700KF": false, "Core i7-9700F": false,
    "Core i5-9600KF": false, "Core i5-9500F": false, "Core i5-9400F": false, "Core i3-9100F": false, "Ryzen 5 9500F": false, "Ryzen 7 8700F": false,
    "Ryzen 5 8400F": false, "Ryzen 5 7500F": false, "Ryzen 5 7400F": false, "Ryzen 9 5900X": false, "Ryzen 9 5900XT": false, "Ryzen 7 5800X": false,
    "Ryzen 7 5800XT": false, "Ryzen 7 5800X3D": false, "Ryzen 7 5700X3D": false, "Ryzen 7 5700X": false, "Ryzen 7 5700": false, "Ryzen 5 5600X": false,
    "Ryzen 5 5600XT": false, "Ryzen 5 5600X3D": false, "Ryzen 5 5600": false, "Ryzen 5 5500X3D": false, "Ryzen 5 5500": false, "Ryzen 5 4500": false,
    "Ryzen 3 4100": false, "Ryzen 9 3900X": false, "Ryzen 7 3800X": false, "Ryzen 7 3700X": false, "Ryzen 5 3600X": false, "Ryzen 5 3600": false,
    "Ryzen 5 3500X": false, "Ryzen 5 3500": false, "Ryzen 3 3300X": false, "Ryzen 3 3100": false, "Ryzen 7 2700X": false, "Ryzen 7 2700": false,
    "Ryzen 5 2600X": false, "Ryzen 5 2600": false, "Ryzen 7 1800X": false, "Ryzen 7 1700X": false, "Ryzen 7 1700": false, "Ryzen 5 1600X": false,
    "Ryzen 5 1600": false, "Ryzen 5 1500X": false, "Ryzen 5 1400": false, "Ryzen 3 1300X": false, "Ryzen 3 1200": false
  },

  cpusRef: {
    "Core i5-750": 1221, "Core i3-540": 1263, "Core i3-530": 1166, "Core i3-3225": 1698,
    "Athlon 200GE": 1791, "FX-4100": 1285, "FX-4350": 1555, "FX-6300": 1487, "FX-8350": 1580, "FX-9590": 1808,
    "Core i5-8250U": 1868, "Core i5-7300U": 1866, "Ryzen 3 3300U": 1822
  },

  // Requisitos oficiais. Em cada nível: cpu/gpu = peças citadas; ram e vram em GB.
  // Sugestões de compra (custo-benefício). preco = menor preço na KaBuM! em 17/12/2026, só para ordenar: nunca aparece na página.
  sugestoes: {
    placas: [
      {"nome": "RTX 3060 12 GB", "chave": "GeForce RTX 3060 12 GB", "preco": 2600, "porque": "Os 12 GB de VRAM mais baratos entre as placas novas", "amz": "https://www.amazon.com.br/s?k=RTX+3060+12GB&tag=giropcgamer-20", "ml": "https://meli.la/17KruZM", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frtx-3060-12gb"},
      {"nome": "RX 7600 8 GB", "chave": "Radeon RX 7600", "preco": 2870, "porque": "Um pouco mais forte que a RTX 3060, com 8 GB de VRAM", "amz": "https://www.amazon.com.br/s?k=RX+7600+8GB&tag=giropcgamer-20", "ml": "https://meli.la/1Y2QDSy", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frx-7600-8gb"},
      {"nome": "RTX 5060 8 GB", "chave": "GeForce RTX 5060", "preco": 3600, "porque": "Geração atual, com DLSS 4 e geração de quadros", "amz": "https://www.amazon.com.br/s?k=RTX+5060+8GB&tag=giropcgamer-20", "ml": "https://meli.la/1b3dfij", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frtx-5060-8gb"},
      {"nome": "RTX 5060 Ti 8 GB", "chave": "GeForce RTX 5060 Ti 8 GB", "preco": 4000, "porque": "Mais força que a 5060, ainda com 8 GB de VRAM", "amz": "https://www.amazon.com.br/s?k=RTX+5060+Ti+8GB&tag=giropcgamer-20", "ml": "https://meli.la/1a2Vf7i", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frtx-5060-ti-8gb"},
      {"nome": "RX 9060 XT 16 GB", "chave": "Radeon RX 9060 XT 16 GB", "preco": 5100, "porque": "16 GB de VRAM e FSR 4. Confira na caixa: existe versão de 8 GB", "amz": "https://www.amazon.com.br/s?k=RX+9060+XT+16GB&tag=giropcgamer-20", "ml": "https://meli.la/1Ru4AYc", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frx-9060-xt-16gb"},
      {"nome": "RTX 5060 Ti 16 GB", "chave": "GeForce RTX 5060 Ti 16 GB", "preco": 5600, "porque": "16 GB de VRAM com DLSS 4. Confira na caixa: existe versão de 8 GB", "amz": "https://www.amazon.com.br/s?k=RTX+5060+Ti+16GB&tag=giropcgamer-20", "ml": "https://meli.la/2od6HRG", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frtx-5060-ti-16gb"},
      {"nome": "RTX 5070 12 GB", "chave": "GeForce RTX 5070", "preco": 6700, "porque": "Para 1440p no alto, com DLSS 4", "amz": "https://www.amazon.com.br/s?k=RTX+5070&tag=giropcgamer-20", "ml": "https://meli.la/1FsTeKx", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frtx-5070"},
      {"nome": "RX 9070 16 GB", "chave": "Radeon RX 9070", "preco": 6800, "porque": "Mais forte que a RTX 5070 e com 16 GB de VRAM", "amz": "https://www.amazon.com.br/s?k=RX+9070+16GB&tag=giropcgamer-20", "ml": "https://meli.la/1wpsPmi", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frx-9070-16gb"},
      {"nome": "RX 9070 XT 16 GB", "chave": "Radeon RX 9070 XT", "preco": 8000, "porque": "Para 1440p no ultra e 4K com FSR", "amz": "https://www.amazon.com.br/s?k=RX+9070+XT&tag=giropcgamer-20", "ml": "https://meli.la/2VFr1PD", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frx-9070-xt"},
      {"nome": "RTX 5070 Ti 16 GB", "chave": "GeForce RTX 5070 Ti", "preco": 9980, "porque": "Para 4K com DLSS e ray tracing pesado", "amz": "https://www.amazon.com.br/s?k=RTX+5070+Ti&tag=giropcgamer-20", "ml": "https://meli.la/2Po899X", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frtx-5070-ti"},
      {"nome": "RTX 5080 16 GB", "chave": "GeForce RTX 5080", "preco": 13450, "porque": "Topo para 4K; só se a de baixo não bastar", "amz": "https://www.amazon.com.br/s?k=RTX+5080&tag=giropcgamer-20", "ml": "https://meli.la/325jcGs", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frtx-5080"}
    ],
    cpus: [
      {"nome": "Ryzen 5 5600", "chave": "Ryzen 5 5600", "preco": 914, "plat": "am4", "porque": "6 núcleos. Na placa-mãe AM4 é só trocar o processador, depois de atualizar a BIOS", "amz": "https://www.amazon.com.br/s?k=Ryzen+5+5600&tag=giropcgamer-20", "ml": "https://meli.la/2NeGo7r", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-5-5600"},
      {"nome": "Ryzen 7 5700X", "chave": "Ryzen 7 5700X", "preco": 1400, "plat": "am4", "porque": "8 núcleos, para quem joga e faz live na mesma placa AM4", "amz": "https://www.amazon.com.br/s?k=Ryzen+7+5700X&tag=giropcgamer-20", "ml": "https://meli.la/1DYPZkY", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-7-5700x"},
      {"nome": "Ryzen 7 5800X3D", "chave": "Ryzen 7 5800X3D", "preco": 2300, "plat": "am4", "porque": "O mais forte para jogos na AM4, pelo cache extra", "amz": "https://www.amazon.com.br/s?k=Ryzen+7+5800X3D&tag=giropcgamer-20", "ml": "https://meli.la/2eFqbMf", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-7-5800x3d"},
      {"nome": "Intel Core i5-12400F", "chave": "Core i5-12400F", "preco": 900, "plat": "lga1700", "porque": "6 núcleos. Placa-mãe LGA1700 com DDR4 deixa aproveitar a sua memória", "amz": "https://www.amazon.com.br/s?k=Core+i5-12400F&tag=giropcgamer-20", "ml": "https://meli.la/1qXeUBU", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fcore-i5-12400f"},
      {"nome": "Intel Core i5-14400F", "chave": "Core i5-14400F", "preco": 1200, "plat": "lga1700", "porque": "10 núcleos no mesmo soquete LGA1700. Placa de 12ª geração pede BIOS atualizada", "amz": "https://www.amazon.com.br/s?k=Core+i5-14400F&tag=giropcgamer-20", "ml": "https://meli.la/1yZnizn", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fcore-i5-14400f"},
      {"nome": "Intel Core i5-14600KF", "chave": "Core i5-14600KF", "preco": 1600, "plat": "lga1700", "porque": "O mais forte para jogos no LGA1700 sem ir pro i7", "amz": "https://www.amazon.com.br/s?k=Core+i5-14600KF&tag=giropcgamer-20", "ml": "https://meli.la/2aWcGGM", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fcore-i5-14600kf"},
      {"nome": "Ryzen 5 7600", "chave": "Ryzen 5 7600", "preco": 1300, "plat": "am5", "porque": "Plataforma AM5, que a AMD promete até 2029. Pede DDR5", "amz": "https://www.amazon.com.br/s?k=Ryzen+5+7600&tag=giropcgamer-20", "ml": "https://meli.la/2BYyuRw", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-5-7600"},
      {"nome": "Ryzen 5 9600X", "chave": "Ryzen 5 9600X", "preco": 1500, "plat": "am5", "porque": "Geração atual da AM5, 6 núcleos. Pede DDR5", "amz": "https://www.amazon.com.br/s?k=Ryzen+5+9600X&tag=giropcgamer-20", "ml": "https://meli.la/2eeCcBe", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-5-9600x"},
      {"nome": "Ryzen 7 9800X3D", "chave": "Ryzen 7 9800X3D", "preco": 2400, "plat": "am5", "porque": "O mais rápido para jogos, pelo cache extra. Pede DDR5", "amz": "https://www.amazon.com.br/s?k=Ryzen+7+9800X3D&tag=giropcgamer-20", "ml": "https://meli.la/178uvGq", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-7-9800x3d"}
    ],
    ram: [
      {"nome": "Kingston Fury Beast DDR4 16 GB (2 x 8) 3200", "tipo": "ddr4", "gb": 16, "porque": "Dois pentes com XMP, para placa-mãe DDR4", "amz": "https://www.amazon.com.br/s?k=Kingston+Fury+Beast+DDR4+16GB+2x8+3200&tag=giropcgamer-20", "ml": "https://meli.la/1LLFKHu", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fkingston-fury-beast-ddr4-16gb-2x8-3200"},
      {"nome": "Kingston Fury Beast DDR4 32 GB (2 x 16) 3200", "tipo": "ddr4", "gb": 32, "porque": "Dois pentes com XMP, para placa-mãe DDR4", "amz": "https://www.amazon.com.br/s?k=Kingston+Fury+Beast+DDR4+32GB+2x16+3200&tag=giropcgamer-20", "ml": "https://meli.la/1J5zqwL", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fkingston-fury-beast-ddr4-32gb-2x16-3200"},
      {"nome": "Memória DDR5 16 GB (2 x 8)", "tipo": "ddr5", "gb": 16, "porque": "Dois pentes iguais, para placa-mãe DDR5. Ative o EXPO ou XMP", "amz": "https://www.amazon.com.br/s?k=memoria+DDR5+16GB+2x8&tag=giropcgamer-20", "ml": "https://meli.la/2dSs3Ag", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fmemoria-ddr5-16gb-2x8"},
      {"nome": "Kingston Fury Beast DDR5 32 GB (2 x 16) 6000 CL30", "tipo": "ddr5", "gb": 32, "porque": "Dois pentes com EXPO e XMP, para placa-mãe DDR5", "amz": "https://www.amazon.com.br/s?k=Kingston+Fury+Beast+DDR5+32GB+2x16+6000&tag=giropcgamer-20", "ml": "https://meli.la/2dYKNTP", "kb": "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fkingston-fury-beast-ddr5-32gb-2x16-6000"}
    ]
  },
  jogos: [
    { id:"fortnite", nome:"Fortnite", fonte:"Epic Games (suporte)", niveis:[
      { n:"Mínimo", cpu:["Core i3-3225"], gpu:0, ram:8 },
      { n:"Recomendado", cpu:["Core i5-7300U","Ryzen 3 3300U"], gpu:["GeForce GTX 960"], ram:16, vram:2, ssd:true },
      { n:"Qualidade Épica", cpu:["Core i7-8700","Ryzen 7 3700X"], gpu:["GeForce RTX 3070","Radeon RX 6700 XT"], ram:16, vram:8, ssd:true } ]},
    { id:"valorant", nome:"VALORANT", fonte:"Riot Games (suporte)", niveis:[
      { n:"Mínimo (30 FPS, segundo a Riot)", cpu:["Core i3-540","Athlon 200GE"], gpu:0, ram:4 },
      { n:"Recomendado (60 FPS, segundo a Riot)", cpu:["Core i3-4150","Ryzen 3 1200"], gpu:0, ram:4, nota:"A Riot cita GT 730 e R7 240, placas mais fracas que qualquer uma da lista." },
      { n:"Topo de linha (144 FPS, segundo a Riot)", cpu:["Core i5-9400F","Ryzen 5 2600X"], gpu:["GeForce GTX 1050 Ti","Radeon R7 370"], ram:4 } ]},
    { id:"lol", nome:"League of Legends", fonte:"Riot Games (suporte)", niveis:[
      { n:"Mínimo", cpu:["Core i3-530","FX-4100"], gpu:0, ram:2 },
      { n:"Recomendado", cpu:["Core i5-8250U","Ryzen 3 1200"], gpu:0, ram:4, ssd:true } ]},
    { id:"cod", nome:"Call of Duty (Black Ops / Warzone)", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Ryzen 5 1400","Core i5-6600"], gpu:["Radeon RX 470","GeForce GTX 970","GeForce GTX 1060 6 GB","Intel Arc A580"], ram:8, ssd:true },
      { n:"Recomendado", cpu:["Ryzen 5 3600","Core i7-8700K"], gpu:["Radeon RX 6600 XT","GeForce RTX 3060 12 GB","Intel Arc B580"], ram:16, ssd:true } ]},
    { id:"bf6", nome:"Battlefield 6", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-8400","Ryzen 5 2600"], gpu:["GeForce RTX 2060","Radeon RX 5600 XT","Intel Arc A380"], ram:16 },
      { n:"Recomendado", cpu:["Core i7-10700","Ryzen 7 3700X"], gpu:["GeForce RTX 3060 Ti","Radeon RX 6700 XT","Intel Arc B580"], ram:16 } ],
      obs:"Exige TPM 2.0 e Inicialização Segura ligados na BIOS." },
    { id:"apex", nome:"Apex Legends", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i3-6300","FX-4350"], gpu:["GeForce GTX 950"], ram:6 },
      { n:"Recomendado", cpu:null, gpu:["Radeon R9 290","GeForce GTX 970"], ram:8, nota:"Para o processador, a EA só diz \"Ryzen 5 ou equivalente\"." } ]},
    { id:"r6", nome:"Rainbow Six Siege X", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Ryzen 3 3100","Core i3-8100"], gpu:["GeForce GTX 1650","Radeon RX 5500 XT","Intel Arc A380"], ram:8 },
      { n:"Recomendado", cpu:["Ryzen 5 3600","Core i5-10400"], gpu:["GeForce RTX 2060","Radeon RX 6600"], ram:8 } ]},
    { id:"pubg", nome:"PUBG: Battlegrounds", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-4430","FX-6300"], gpu:["GeForce GTX 960","Radeon R7 370"], ram:8 },
      { n:"Recomendado", cpu:["Core i5-6600K","Ryzen 5 1600"], gpu:["Radeon RX 580"], ram:16 } ]},
    { id:"rivals", nome:"Marvel Rivals", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-6600K","Ryzen 5 1600X"], gpu:["GeForce GTX 1060 6 GB","Radeon RX 580","Intel Arc A380"], ram:16 },
      { n:"Recomendado", cpu:["Core i5-10400","Ryzen 5 5600X"], gpu:["GeForce RTX 2060 Super","Radeon RX 5700 XT","Intel Arc A750"], ram:16, ssd:true } ]},
    { id:"fc26", nome:"EA Sports FC 26", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Ryzen 5 1600","Core i5-6600K"], gpu:["Radeon RX 570","GeForce GTX 1050 Ti"], ram:8 },
      { n:"Recomendado", cpu:["Ryzen 7 2700X","Core i7-6700"], gpu:["Radeon RX 5600 XT","GeForce GTX 1660"], ram:12 } ]},
    { id:"gta5", nome:"GTA V (versão Enhanced)", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i7-4770","FX-9590"], gpu:["GeForce GTX 1630","Radeon RX 6400"], ram:8, vram:4, ssd:true },
      { n:"Recomendado", cpu:["Core i5-9600K","Ryzen 5 3600"], gpu:["GeForce RTX 3060 12 GB","Radeon RX 6600 XT"], ram:16, vram:8, ssd:true } ]},
    { id:"rdr2", nome:"Red Dead Redemption 2", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-2500K","FX-6300"], gpu:["GeForce GTX 770"], ram:8 },
      { n:"Recomendado", cpu:["Core i7-4770K","Ryzen 5 1500X"], gpu:["GeForce GTX 1060 6 GB","Radeon RX 480"], ram:12 } ]},
    { id:"cyberpunk", nome:"Cyberpunk 2077", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i7-6700","Ryzen 5 1600"], gpu:["GeForce GTX 1060 6 GB","Radeon RX 580","Intel Arc A380"], ram:12, ssd:true },
      { n:"Recomendado", cpu:["Core i7-12700","Ryzen 7 7800X3D"], gpu:["GeForce RTX 2060 Super","Radeon RX 5700 XT","Intel Arc A770"], ram:16, ssd:true } ]},
    { id:"eldenring", nome:"Elden Ring", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-8400","Ryzen 3 3300X"], gpu:["Radeon RX 580"], ram:12 },
      { n:"Recomendado", cpu:["Core i7-8700K","Ryzen 5 3600X"], gpu:["GeForce GTX 1070","Radeon RX Vega 56"], ram:16 } ]},
    { id:"wukong", nome:"Black Myth: Wukong", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-8400","Ryzen 5 1600"], gpu:["GeForce GTX 1060 6 GB","Radeon RX 580"], ram:16 },
      { n:"Recomendado", cpu:["Core i7-9700","Ryzen 5 5500"], gpu:["GeForce RTX 2060","Radeon RX 5700 XT","Intel Arc A750"], ram:16, ssd:true } ],
      obs:"O estúdio diz que os requisitos foram medidos com DLSS/FSR/XeSS ligado." },
    { id:"hogwarts", nome:"Hogwarts Legacy", fonte:"Steam", niveis:[
      { n:"Mínimo (720p, 30 FPS, baixo, segundo o estúdio)", cpu:["Core i5-6600","Ryzen 5 1400"], gpu:["GeForce GTX 960","Radeon RX 470"], ram:16 },
      { n:"Recomendado (1080p, 60 FPS, alto, segundo o estúdio)", cpu:["Core i7-8700","Ryzen 5 3600"], gpu:["GeForce GTX 1080 Ti","Radeon RX 5700 XT","Intel Arc A770"], ram:16, ssd:true } ]},
    { id:"witcher3", nome:"The Witcher 3 (versão nova)", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-8400","Ryzen 5 2600"], gpu:["GeForce GTX 1660","Radeon RX 5500 XT","Intel Arc A580"], ram:12, vram:6, ssd:true },
      { n:"Recomendado", cpu:["Core i7-8700K","Ryzen 5 3600X"], gpu:["GeForce RTX 2060 Super","Radeon RX 6600 XT","Intel Arc B580"], ram:16, vram:8, ssd:true } ]},
    { id:"fh5", nome:"Forza Horizon 5", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-4460","Ryzen 3 1200"], gpu:["GeForce GTX 970","Radeon RX 470","Intel Arc A380"], ram:8 },
      { n:"Recomendado", cpu:["Core i5-8400","Ryzen 5 1500X"], gpu:["GeForce GTX 1070","Radeon RX 590","Intel Arc A750"], ram:16 } ]},
    { id:"mhwilds", nome:"Monster Hunter Wilds", fonte:"Steam", niveis:[
      { n:"Mínimo (720p reescalado, 30 FPS, baixo, segundo a Capcom)", cpu:["Core i5-10400","Core i3-12100","Ryzen 5 3600"], gpu:["GeForce GTX 1660","Radeon RX 5500 XT"], ram:16, vram:6, ssd:true },
      { n:"Recomendado (1080p, 60 FPS com geração de quadros, médio, segundo a Capcom)", cpu:["Core i5-10400","Core i3-12100","Ryzen 5 3600"], gpu:["GeForce RTX 2060 Super","Radeon RX 6600"], ram:16, vram:8, ssd:true } ]},
    { id:"bg3", nome:"Baldur's Gate 3", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-4690","FX-8350"], gpu:["GeForce GTX 970","Radeon RX 480","Intel Arc A380"], ram:8, vram:4, ssd:true },
      { n:"Recomendado", cpu:["Core i7-8700K","Ryzen 5 3600"], gpu:["GeForce RTX 2060 Super","Radeon RX 5700 XT","Intel Arc A580"], ram:16, vram:8, ssd:true } ]},
    { id:"palworld", nome:"Palworld", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i5-9400F"], gpu:["GeForce GTX 1660"], ram:16, ssd:true },
      { n:"Recomendado", cpu:["Core i5-12400","Ryzen 5 5600X"], gpu:["GeForce RTX 3060 Ti","Radeon RX 6700 XT"], ram:32, ssd:true } ]},
    { id:"ghost", nome:"Ghost of Tsushima", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i3-7100","Ryzen 3 1200"], gpu:["GeForce GTX 960","Radeon RX 5500 XT"], ram:8 },
      { n:"Recomendado", cpu:["Core i5-8600","Ryzen 5 3600"], gpu:["GeForce RTX 2060","Radeon RX 5600 XT"], ram:16, ssd:true } ]},
    { id:"spiderman", nome:"Marvel's Spider-Man Remastered", fonte:"Steam", niveis:[
      { n:"Mínimo", cpu:["Core i3-4160"], gpu:["GeForce GTX 950","Radeon RX 470"], ram:8 },
      { n:"Recomendado", cpu:["Core i5-4670","Ryzen 5 1600"], gpu:["GeForce GTX 1060 6 GB","Radeon RX 580"], ram:16 } ]}
  ]
};
