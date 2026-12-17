// Conteúdo das páginas Início, Monte seu PC, Dicas e PC para GTA 6.
// Tudo aqui saiu dos roteiros dos vídeos (números já conferidos) ou de pesquisa com fonte.
const AMZ = k => 'https://www.amazon.com.br/s?k=' + encodeURIComponent(k).replace(/%20/g, '+') + '&tag=giropcgamer-20';
// KaBuM! via Awin (anunciante 17729, afiliado 3187047): link de busca da peça
const KB_URL = u => 'https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=' + encodeURIComponent(u);
const KB = k => KB_URL('https://www.kabum.com.br/busca/' + k.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
// Links de afiliado do Mercado Livre (busca de cada peça, gerados no painel em 15/12/2026, etiqueta juliostos)
const ML_PECAS = {
 "Ryzen 5 5600GT": "https://meli.la/2BHLc1a",
 "Placa-mãe A520M": "https://meli.la/2dp1mAf",
 "Memória 16 GB DDR4 3200": "https://meli.la/1ocWRqg",
 "SSD 512 GB": "https://meli.la/1U6eAJU",
 "MSI MAG A650BN": "https://meli.la/1FskKD9",
 "Gabinete Mid tower com ventoinhas": "https://meli.la/2yUGcfx",
 "Intel Core i3-12100F": "https://meli.la/1vXWGJ2",
 "Placa-mãe H610M DDR4": "https://meli.la/2UAuzLe",
 "RTX 3050 8 GB": "https://meli.la/1fNJDbd",
 "Intel Core i5-12400F": "https://meli.la/1qXeUBU",
 "RTX 5060 8 GB": "https://meli.la/1b3dfij",
 "SSD 512 GB NVMe": "https://meli.la/1VerbgF",
 "RX 9060 XT 16 GB": "https://meli.la/2JGdsHu",
 "SSD 1 TB NVMe": "https://meli.la/1p7U8ZD",
 "Ryzen 5 7600": "https://meli.la/2BYyuRw",
 "Placa-mãe B650M": "https://meli.la/1r3zWJu",
 "Memória 16 GB DDR5": "https://meli.la/2dSs3Ag",
 "RX 9070 16 GB": "https://meli.la/1wpsPmi",
 "Corsair RM750e": "https://meli.la/1NjTtVX",
 "Gabinete Mid tower com boa ventilação": "https://meli.la/2yUGcfx",
 "Ryzen 7 9800X3D": "https://meli.la/1tuC3Zn",
 "DeepCool AK400": "https://meli.la/2Hw6kS5",
 "Memória 32 GB DDR5": "https://meli.la/2cYy4NR",
 "RTX 5080 16 GB": "https://meli.la/325jcGs",
 "SSD 2 TB NVMe": "https://meli.la/1ZtXpxk",
 "Corsair RM850e": "https://meli.la/1GnoBGB"
};
const YT = id => 'https://www.youtube.com/watch?v=' + id;

window.GIRO_CONTEUDO = {
  mlPecas: ML_PECAS,
  // ---------- PCs prontos (estimativa: soma dos menores preços na KaBuM em 14/12/2026) ----------
  pcsData: '14/12/2026',
  pcs: [
    { nivel: 'Entrada', nome: 'Sem placa de vídeo', faixa: 'R$ 4.000', res: 'FULL HD', cor: '#5DCAA5',
      pra: 'Jogos leves e competitivos (LoL, Valorant, CS2) com gráficos no baixo, em 1080p',
      pecas: [['Processador', 'Ryzen 5 5600GT (com vídeo integrado)'], ['Placa-mãe', 'A520M (AM4)'], ['Memória', '16 GB DDR4 3200, em 2 pentes de 8'], ['SSD', '512 GB'], ['Fonte', '650 W 80 Plus Bronze com análise (ex.: MSI MAG A650BN)'], ['Gabinete', 'Mid tower com ventoinhas']],
      dica: 'Os 2 pentes são obrigatórios aqui: o vídeo integrado usa a RAM como memória de vídeo. Depois, é só encaixar uma placa de vídeo.' },
    { nivel: 'Entrada', nome: 'Com placa de vídeo', faixa: 'R$ 4.800', res: 'FULL HD', cor: '#5DCAA5',
      pra: 'A maioria dos jogos em 1080p, com gráficos entre o baixo e o médio',
      pecas: [['Processador', 'Intel Core i3-12100F'], ['Placa-mãe', 'H610M DDR4'], ['Memória', '16 GB DDR4 3200, em 2 pentes de 8'], ['Placa de vídeo', 'RTX 3050 8 GB'], ['SSD', '512 GB'], ['Fonte', '650 W 80 Plus Bronze com análise (ex.: MSI MAG A650BN)'], ['Gabinete', 'Mid tower com ventoinhas']],
      dica: 'Ligue o DLSS no modo qualidade nos jogos mais pesados: é FPS de graça.' },
    { nivel: 'Intermediário', nome: '1080p no alto', faixa: 'R$ 6.600', res: 'FULL HD', cor: '#9184d9',
      pra: 'Jogos atuais em 1080p no alto, com DLSS e geração de quadros',
      pecas: [['Processador', 'Intel Core i5-12400F'], ['Placa-mãe', 'H610M DDR4'], ['Memória', '16 GB DDR4 3200, em 2 pentes de 8'], ['Placa de vídeo', 'RTX 5060 8 GB'], ['SSD', '512 GB NVMe'], ['Fonte', '650 W 80 Plus Bronze com análise (ex.: MSI MAG A650BN)'], ['Gabinete', 'Mid tower com ventoinhas']],
      dica: 'Com 8 GB de VRAM, deixe as texturas no alto, não no ultra, e o ray tracing no leve.' },
    { nivel: 'Intermediário', nome: '1080p no ultra e 1440p', faixa: 'R$ 8.600', res: 'QUAD HD', cor: '#9184d9',
      pra: '1080p no ultra ou 1440p no alto, com VRAM de sobra',
      pecas: [['Processador', 'Intel Core i5-12400F'], ['Placa-mãe', 'H610M DDR4'], ['Memória', '16 GB DDR4 3200, em 2 pentes de 8'], ['Placa de vídeo', 'RX 9060 XT 16 GB'], ['SSD', '1 TB NVMe'], ['Fonte', '650 W 80 Plus Bronze com análise (ex.: MSI MAG A650BN)'], ['Gabinete', 'Mid tower com ventoinhas']],
      dica: 'Em 1440p, mire em 12 a 16 GB de VRAM: essa placa tem 16. Confira na caixa, porque existe versão de 8 GB.' },
    { nivel: 'Avançado', nome: '1440p alto desempenho', faixa: 'R$ 12.800', res: 'QUAD HD', cor: '#EF9F27',
      pra: '1440p no ultra, ray tracing e plataforma nova (AM5) para upgrades',
      pecas: [['Processador', 'Ryzen 5 7600'], ['Placa-mãe', 'B650M (AM5)'], ['Memória', '16 GB DDR5, em 2 pentes de 8 (dá pra subir pra 32 depois)'], ['Placa de vídeo', 'RX 9070 16 GB'], ['SSD', '1 TB NVMe'], ['Fonte', '750 W 80 Plus Gold com análise (ex.: Corsair RM750e)'], ['Gabinete', 'Mid tower com boa ventilação']],
      dica: 'A RAM DDR5 está cara: 32 GB custam hoje mais que uma placa de vídeo de entrada. Comece com 16 em dois pentes e suba quando o preço cair.' },
    { nivel: 'Avançado', nome: '4K com DLSS', faixa: 'R$ 24.600', res: '4K', cor: '#EF9F27',
      pra: '4K no alto com DLSS, para monitor 4K e TV grande',
      pecas: [['Processador', 'Ryzen 7 9800X3D (cache extra)'], ['Cooler', 'Air cooler torre (ex.: DeepCool AK400)'], ['Placa-mãe', 'B650M (AM5)'], ['Memória', '32 GB DDR5, em 2 pentes de 16'], ['Placa de vídeo', 'RTX 5080 16 GB'], ['SSD', '2 TB NVMe'], ['Fonte', '850 W 80 Plus Gold com análise (ex.: Corsair RM850e)'], ['Gabinete', 'Mid tower com boa ventilação']],
      dica: 'Em 4K, quem manda é a placa de vídeo, e o DLSS no modo qualidade faz a diferença. Quer economizar uns R$ 2.900? A RTX 5070 Ti fica uns 13% atrás da 5080 (TechPowerUp).' }
  ],

  // ---------- Não caia nessa ----------
  golpes: [
    { t: 'Placa de vídeo barata demais', d: 'Golpistas regravam o nome da placa. Uma revista alemã comprou 8 GTX 1060 baratas: as 8 eram falsas. Compre pela plataforma, nunca no Pix direto, e teste no GPU-Z antes de confirmar.', yt: 'EDsiDYUlQdM' },
    { t: 'GTA 6 de PC pra baixar', d: 'Não existe. A versão de PC nem foi anunciada. Site que oferece download ou chave instala vírus que rouba senhas e a conta da Steam.', yt: 'BLLvTuSi-4M' },
    { t: 'Fonte barata com número grande', d: 'Uma fonte de 500 W queimou num PC com RTX 5060: na etiqueta, entregava só uns 330 W. Confira a linha de 12 V e procure a análise técnica do modelo.', yt: '9cDvyb8rT9k' },
    { t: 'Placa com o mesmo nome e menos memória', d: 'RTX 5060 Ti e RX 9060 XT existem com 8 e com 16 GB. Em 1440p no ultra, a de 8 GB ficou 18% mais lenta (Tom\'s Hardware). Leia a caixa.', yt: '1-FcZ48iq1w' },
    { t: 'Otimizador milagroso e arquivo .bat', d: 'Mexem no Windows sem você saber o quê e podem estragar o sistema. O que funciona é grátis e está no nosso checklist.', yt: '2JS1IMy3CHg' }
  ],

  // ---------- Configura direito (grátis) ----------
  checklist: [
    { t: 'Ative o XMP ou EXPO na BIOS', d: 'Um kit de 6.000 pode estar rodando a 4.800 sem ele.', yt: 'VzhQ6FO4l34' },
    { t: 'Use dois pentes de memória', d: 'Nos slots que o manual da placa-mãe indica. Com um só, a memória fica com metade da banda.', yt: 'L8vYziBLpNU' },
    { t: 'Ligue o DLSS ou o FSR no modo qualidade', d: 'No Cyberpunk, uma placa foi de 89 para 106 FPS (TechSpot).', yt: 'QJpycpoe8EU' },
    { t: 'Baixe ray tracing e sombras primeiro', d: 'Só desligar o ray tracing levou uma RTX 4070 de 60 para 123 FPS (TechSpot).', yt: '93DBMJTcq3Q' },
    { t: 'Modo de Jogo ligado e notebook na tomada', d: 'Na bateria, um notebook caiu de 120 para 38 FPS (Laptop Mag).', yt: '2JS1IMy3CHg' },
    { t: 'Limpe a poeira e confira a temperatura', d: 'Jogando, o ideal é o processador abaixo de 80 °C. Só a limpeza baixou até 11 °C num teste.', yt: '9THUL2DDzog' },
    { t: 'FreeSync/G-Sync ligado e FPS travado', d: 'Num monitor de 144 Hz, trave em 141 para a imagem não rasgar.', yt: 'EFu2_CpFYAU' }
  ],
  checklistLongo: 'MWFKQFBLIEM',

  // ---------- Dicionário gamer ----------
  dicionario: [
    ['1% low', 'A velocidade dos quadros mais lentos. Mostra os engasgos que a média de FPS esconde.', 'sRXeKzurjxg'],
    ['80 Plus / Cybenetics', 'Selos que medem a eficiência da fonte. O Cybenetics testa em mais situações.', '9cDvyb8rT9k'],
    ['CL (latência)', 'Quantos ciclos a memória espera para responder. Compare junto com a velocidade.', 'h2TIzue91zA'],
    ['DLSS / FSR', 'O jogo é desenhado numa resolução menor e aumentado para a sua tela. Mais FPS.', 'QJpycpoe8EU'],
    ['Dual channel', 'Dois pentes de memória trabalhando juntos: o dobro da banda de um só.', 'L8vYziBLpNU'],
    ['FreeSync / G-Sync', 'O monitor muda os hertz para acompanhar a placa. Acaba com a imagem rasgada.', 'EFu2_CpFYAU'],
    ['Frametime', 'Quanto tempo cada quadro leva. Linha reta no gráfico é jogo liso.', 'sRXeKzurjxg'],
    ['Gargalo', 'Quando uma peça não acompanha a outra e segura o PC inteiro.', '0sC2Rr-3PLA'],
    ['Geração de quadros', 'Imagens inventadas entre os quadros de verdade. No modo 4x, só 1 em 4 é real.', 'V1-h6FNp2Sk'],
    ['MT/s', 'Milhões de envios de dados por segundo: a velocidade da memória RAM.', 'L8vYziBLpNU'],
    ['NVMe', 'SSD que encaixa direto na placa-mãe. Passa de 7.000 MB/s; o SATA trava em uns 550.', '41sqgjNvKAI'],
    ['Path tracing', 'A versão mais pesada do ray tracing. Uma RTX 5070 perdeu 39% do FPS no DOOM.', 'GIu78FDnnFI'],
    ['PFC ativo', 'Fonte que aproveita melhor a energia da tomada e já é bivolt automática.', '9cDvyb8rT9k'],
    ['Ray tracing', 'A placa calcula o caminho de cada raio de luz. Lindo e pesado.', 'GIu78FDnnFI'],
    ['Tearing', 'A imagem rasgada: o quadro novo chega no meio do desenho da tela.', 'EFu2_CpFYAU'],
    ['Thermal throttling', 'A peça corta a própria velocidade para não esquentar demais. O FPS cai junto.', 'MWFKQFBLIEM'],
    ['VRAM', 'A memória dentro da placa de vídeo. Quando enche, vem engasgo e textura borrada.', '1-FcZ48iq1w'],
    ['X3D', 'Ryzen com uma camada extra de cache. O 9800X3D tem 96 MB, o triplo do 9700X.', '3qB4VDuRP6I'],
    ['XMP / EXPO', 'Perfil na BIOS que liga a memória na velocidade da caixa.', 'L8vYziBLpNU']
  ],

  // ---------- Perguntas da galera ----------
  faq: [
    ['Meu jogo mostra 100 FPS e mesmo assim engasga. Por quê?', 'O FPS é uma média e esconde os quadros lentos. Olhe o 1% low e trave o FPS num valor que o PC segura sempre.', 'sRXeKzurjxg'],
    ['Troquei de placa de vídeo e o FPS quase não subiu. O que houve?', 'Provavelmente gargalo no processador. Se o uso da placa fica abaixo de 90% no jogo, é ele que está segurando.', '0sC2Rr-3PLA'],
    ['Placa de vídeo com 8 GB ainda dá?', 'Em 1080p ainda roda, mas já aperta nos jogos novos. Em 1440p, mire em 12 a 16 GB.', '1-FcZ48iq1w'],
    ['16 GB de RAM ainda dão conta?', 'Na maioria dos jogos, sim: em 12 de 13 jogos testados pelo TechSpot deram conta. Use dois pentes.', 'DfXvQLDRm2c'],
    ['DDR4 ou DDR5?', 'No PC novo, DDR5. Uma não encaixa no lugar da outra: quem decide é a placa-mãe.', 'L8vYziBLpNU'],
    ['Trocar o SSD SATA por NVMe aumenta o FPS?', 'Não. Melhora só o carregamento. Se o jogo ainda está num HD, aí sim troque por qualquer SSD.', '41sqgjNvKAI'],
    ['Ray tracing vale a pena?', 'Faça o teste do print, ligado e desligado. Não viu diferença? Desliga e fica com o FPS.', 'GIu78FDnnFI'],
    ['DLSS e FSR deixam o jogo feio?', 'Comece no modo qualidade. Em monitor 1080p, não desça dele, senão a imagem fica borrada.', 'QJpycpoe8EU'],
    ['Geração de quadros dá FPS de verdade?', 'Não: no modo 4x, só 1 em cada 4 quadros é real. Só ligue se o jogo já passa de 60 FPS sem ela.', 'V1-h6FNp2Sk'],
    ['Por que a imagem do jogo rasga?', 'É o tearing. Ligue o FreeSync ou G-Sync e trave o FPS um pouco abaixo dos hertz do monitor.', 'EFu2_CpFYAU'],
    ['Qual a temperatura normal do processador?', 'Jogando, o ideal é ficar abaixo de 80 °C. Perto de 100, ele se freia sozinho.', '9THUL2DDzog'],
    ['De quanto em quanto tempo trocar a pasta térmica?', 'Não tem data certa. Troque se a temperatura subiu com o cooler limpo, ou sempre que tirar o cooler.', '31evpsuqgNY'],
    ['Como escolher a fonte?', 'Pela linha de 12 V e pela análise técnica do modelo, não pelo número da caixa. Compre com folga.', '9cDvyb8rT9k'],
    ['Ryzen G, X ou X3D: qual comprar?', 'Vai ter placa de vídeo? Fuja do G. Quer o máximo de FPS? X3D. Orçamento apertado? O sem X, com cooler na caixa.', '3qB4VDuRP6I'],
    ['Meu PC vai rodar GTA 6?', 'A versão de PC ainda não foi anunciada. Use o console como régua: veja a nossa página do GTA 6.', 'BLLvTuSi-4M']
  ],

  // ---------- Promoções ----------
  ofertas: [
    { nome: 'Ofertas do dia na Amazon', url: 'https://www.amazon.com.br/deals?tag=giropcgamer-20', cor: '#EF9F27' },
    { nome: 'Ofertas do Mercado Livre', url: 'https://www.mercadolivre.com.br/ofertas', cor: '#FFE600' },
    { nome: 'Ofertas da KaBuM!', url: KB_URL('https://www.kabum.com.br/ofertas'), cor: '#0060b1' },
    { nome: 'Promoções da Steam', url: 'https://store.steampowered.com/specials', cor: '#1b2838' }
  ],

  // ---------- PC para GTA 6 ----------
  gta6: {
    videos: [{ yt: 'BLLvTuSi-4M', titulo: 'Seu PC vai rodar GTA 6?' }, { yt: 'gAH9650yLHg', titulo: 'GTA 6 no PC: prepare seu PC desde já', longo: true }],
    fatos: [
      ['19/11/2026', 'O GTA 6 saiu só no PlayStation 5 e no Xbox Series'],
      ['30 FPS', 'É como ele roda no console, segundo a Rockstar'],
      ['Sem data', 'A versão de PC ainda não foi anunciada: nem data, nem requisitos'],
      ['19 meses', 'Foi a espera do GTA 5 entre o console e o PC']
    ],
    regua: 'O PlayStation 5 tem processador de 8 núcleos e uma placa parecida com uma RTX 2060 Super, segundo a Digital Foundry. E a Digital Foundry diz que quem segura o console nos 30 FPS é o processador, que calcula cada pessoa e carro da cidade.',
    pc30: [['Processador', 'Ryzen 7 7700 (8 núcleos, como o console)'], ['Placa de vídeo', 'RTX 5060 Ti ou RX 9060 XT de 16 GB'], ['Memória', '16 GB em dois pentes'], ['SSD', 'NVMe de 1 TB (no console, o jogo já ocupa uns 212 GB)'], ['Fonte', '600 W com selo 80 Plus']],
    pc60: [['Processador', 'Ryzen 7 9800X3D ou 7800X3D (cache extra)'], ['Placa de vídeo', 'RX 9070 16 GB ou RTX 5070'], ['Memória', '16 GB em dois pentes (32 GB se o orçamento deixar)'], ['SSD', 'NVMe de 1 TB'], ['Fonte', '750 W 80 Plus Gold com análise']],
    forca: [['PS5 (régua)', 1.0], ['RTX 5060 Ti 16 GB', 1.9], ['RX 9060 XT 16 GB', 1.8], ['RTX 5070', 2.5], ['RX 9070', 2.7]]
  }
};
