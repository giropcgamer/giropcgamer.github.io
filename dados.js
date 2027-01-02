// Conteúdo da página "Peças dos vídeos" do Giro PC Gamer.
// Para atualizar: edite só este arquivo. Cada seção é uma peça; cada produto tem os links de afiliado.
// Link vazio ("") = botão aparece como "link em breve".
window.GIRO = {
  atualizado: "01/01/2027",
  autor: {
    nome: "Júlio César",
    titulo: "Engenheiro da Computação · Santos - SP",
    texto: "Jogo desde os 9 anos e já montei muitos PCs para lan houses. No Giro, explico hardware sem enrolação, com número de teste de verdade, para você gastar só no que faz diferença.",
    criterios: [
      "Só indicamos modelos com análise técnica independente (Tom's Hardware, Hardware Busters, PC Gamer e outras)",
      "Nenhuma marca paga para aparecer nesta página",
      "Os números dos vídeos vêm de testes publicados, e a fonte é citada no vídeo"
    ]
  },
  redes: {
    youtube: "https://www.youtube.com/@giropcgamer",
    instagram: "https://www.instagram.com/giropcgamer/",
    tiktok: "https://www.tiktok.com/@giropcgamer"
  },
  secoes: [
    {
      id: "placa",
      nome: "Placa de vídeo",
      cor: "#9184d9",
      icone: "gpu",
      videos: [
        { titulo: "Seu jogo engasga mesmo com placa forte? A culpa pode ser a VRAM", yt: "1-FcZ48iq1w" },
        { titulo: "Trocou de placa e o FPS não subiu? É gargalo", yt: "0sC2Rr-3PLA" },
        { titulo: "Placa de vídeo usada: como não cair em golpe", yt: "EDsiDYUlQdM" },
        { titulo: "Peças caras: 5 erros que jogam dinheiro fora", yt: "s3mPc43LMs8" },
        { titulo: "O presente de Natal que mais dá FPS", yt: "Ve2bE-Vgk6c" },
        { titulo: "Qual peça trocar primeiro? O upgrade certo para cada PC (vídeo completo)", yt: "xrR-pscrnVo" },
        { titulo: "Qual peça trocar primeiro? Seu PC já mostra", yt: "gYIHLRV2SsY" },
        { titulo: "PC de 5, 8 ou 16 mil: qual roda melhor?", yt: "IPwaSDKI2RA" },
        { titulo: "Montar um PC Gamer em 2027 virou LUXO? (vídeo completo)", yt: "hX7LQGkmy7I" },
        { titulo: "Sua placa de vídeo precisa mesmo ser trocada?", yt: "NVbRXbbyats" }
      ],
      dicas: [
        "1080p: 8 GB ainda roda, mas já aperta nos jogos novos",
        "1440p: mire em 12 a 16 GB de VRAM. 4K: 16 GB é o mínimo confortável",
        "Usada: compre pela plataforma (nunca Pix direto) e teste no GPU-Z antes de confirmar o recebimento"
      ],
      produtos: [
        { nome: "RTX 5060 Ti 16 GB", porque: "Acima do console e com VRAM de sobra para 1440p. Atenção: existe versão de 8 GB com o mesmo nome; confira os 16 GB", ml: "https://meli.la/2od6HRG", amz: "https://www.amazon.com.br/s?k=RTX+5060+Ti+16GB&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frtx-5060-ti-16gb" },
        { nome: "RX 9060 XT 16 GB", porque: "Alternativa mais barata, com os mesmos 16 GB. Também existe de 8 GB: confira antes", ml: "https://meli.la/1Ru4AYc", amz: "https://www.amazon.com.br/s?k=RX+9060+XT+16GB&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Frx-9060-xt-16gb" }
      ]
    },
    {
      id: "fonte",
      nome: "Fonte",
      cor: "#EF9F27",
      icone: "fonte",
      videos: [
        { titulo: "A fonte pode queimar o seu PC", yt: "9cDvyb8rT9k" },
        { titulo: "Peças caras: 5 erros que jogam dinheiro fora", yt: "s3mPc43LMs8" }
      ],
      dicas: [
        "Confira na etiqueta a linha de 12 V, e não só o número da caixa. Compre com folga",
        "Selo 80 Plus ou Cybenetics, e PFC ativo (bivolt automática)",
        "Só modelo com análise técnica mostrando as proteções (pico, sobrecarga e curto)"
      ],
      produtos: [
        { nome: "XPG Core Reactor II VE 650 W", porque: "80 Plus Gold e Cybenetics Gold, modular, 7 anos de garantia; análise técnica na Hardware Busters. Folga para RTX 5060 / 5060 Ti", ml: "https://meli.la/2LxSMw8", amz: "https://www.amazon.com.br/s?k=XPG+Core+Reactor+II+VE+650W&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fxpg-core-reactor-ii-ve-650w" },
        { nome: "Corsair RM750e", porque: "80 Plus Gold, ATX 3.1, totalmente modular; análises da Tom's Hardware e AnandTech. Para placa mais forte ou upgrade futuro", ml: "https://meli.la/2Xtww56", amz: "https://www.amazon.com.br/s?k=Corsair+RM750e&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fcorsair-rm750e" }
      ]
    },
    {
      id: "ram",
      nome: "Memória RAM",
      cor: "#5DCAA5",
      icone: "ram",
      videos: [
        { titulo: "Sua memória RAM está roubando FPS? DDR4 x DDR5", yt: "L8vYziBLpNU" },
        { titulo: "Por que as peças ficaram tão caras, e como não pagar caro", yt: "3rCgPO9H0zE" },
        { titulo: "16 GB de RAM ainda dão conta?", yt: "DfXvQLDRm2c" },
        { titulo: "DDR4 x DDR5 no GTA e no Marvel Rivals (vídeo completo)", yt: "h2TIzue91zA" },
        { titulo: "O presente de Natal que mais dá FPS", yt: "Ve2bE-Vgk6c" },
        { titulo: "Qual peça trocar primeiro? O upgrade certo para cada PC (vídeo completo)", yt: "xrR-pscrnVo" },
        { titulo: "Qual peça trocar primeiro? Seu PC já mostra", yt: "gYIHLRV2SsY" },
        { titulo: "Montar um PC Gamer em 2027 virou LUXO? (vídeo completo)", yt: "hX7LQGkmy7I" },
        { titulo: "3 upgrades que eu NÃO faria em 2027", yt: "36onGCCg2p4" }
      ],
      dicas: [
        "Sempre dois pentes, nos slots que o manual da placa-mãe indica",
        "Ative o XMP ou EXPO na BIOS",
        "Pare nos 32 GB: é o ponto certo para jogar. Use um site de histórico de preço"
      ],
      produtos: [
        { nome: "Kingston Fury Beast DDR5 32 GB (2 x 16) 6000 CL30", porque: "Kit de 2 pentes, perfil EXPO e XMP. Para PC novo: o ponto certo para jogos", ml: "https://meli.la/2dYKNTP", amz: "https://www.amazon.com.br/s?k=Kingston+Fury+Beast+DDR5+32GB+2x16GB+6000+CL30&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fkingston-fury-beast-ddr5-32gb-2x16gb-6000-cl30" },
        { nome: "Kingston Fury Beast DDR4 16 GB (2 x 8) 3200", porque: "Para quem já tem placa-mãe DDR4: dois pentes com XMP", ml: "https://meli.la/1LLFKHu", amz: "https://www.amazon.com.br/s?k=Kingston+Fury+Beast+DDR4+16GB+2x8GB+3200&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fkingston-fury-beast-ddr4-16gb-2x8gb-3200" },
        { nome: "Kingston Fury Beast DDR4 32 GB (2 x 16) 3200", porque: "Placa-mãe DDR4 e a RAM vive no limite? Os mesmos dois pentes com XMP, agora com 32 GB", ml: "https://meli.la/1J5zqwL", amz: "https://www.amazon.com.br/s?k=Kingston+Fury+Beast+DDR4+32GB+2x16+3200&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fkingston-fury-beast-ddr4-32gb-2x16-3200" }
      ]
    },
    {
      id: "cpu",
      nome: "Processador",
      cor: "#9184d9",
      icone: "cpu",
      videos: [
        { titulo: "GTA 6 no PC: o seu vai rodar?", yt: "BLLvTuSi-4M" },
        { titulo: "Trocou de placa e o FPS não subiu? É gargalo", yt: "0sC2Rr-3PLA" },
        { titulo: "Ryzen G, X ou X3D: qual comprar?", yt: "3qB4VDuRP6I" },
        { titulo: "Intel ou Ryzen: qual é melhor pra jogar?", yt: "bI-1GghTGBQ" },
        { titulo: "i3, i5, i7 ou i9: qual a diferença?", yt: "fGfP22iGT68" },
        { titulo: "Montagem completa de um PC gamer, passo a passo (vídeo completo)", yt: "qq-zvdAehKQ" },
        { titulo: "Qual peça trocar primeiro? O upgrade certo para cada PC (vídeo completo)", yt: "xrR-pscrnVo" }
      ],
      dicas: [
        "Em 1080p o processador pesa mais; em 1440p e 4K quem manda é a placa",
        "8 núcleos é a régua do console atual",
        "Só joga? Ryzen X3D. Joga, edita vídeo e faz live? Intel com mais núcleos",
        "Pense no upgrade: a AMD prometeu o AM5 até 2029",
        "Intel: leia o nome inteiro. O número diz a geração, e o F no final quer dizer sem vídeo integrado (precisa de placa de vídeo)"
      ],
      produtos: [
        { nome: "AMD Ryzen 7 7700", porque: "8 núcleos, na régua do PlayStation 5. Plataforma AM5, com DDR5", ml: "https://meli.la/2YzYyvR", amz: "https://www.amazon.com.br/s?k=Ryzen+7+7700&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-7-7700" },
        { nome: "AMD Ryzen 7 9800X3D", porque: "96 MB de cache L3, o triplo do 9700X: o queridinho de quem quer o máximo de FPS (análise da Tom's Hardware)", ml: "https://meli.la/178uvGq", amz: "https://www.amazon.com.br/s?k=Ryzen+7+9800X3D&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-7-9800x3d" },
        { nome: "AMD Ryzen 5 9600", porque: "Orçamento apertado: rende só uns 2% a menos que o 9600X e já vem com cooler na caixa", ml: "https://meli.la/1mPzQgj", amz: "https://www.amazon.com.br/s?k=Ryzen+5+9600+box&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fryzen-5-9600-box" },
        { nome: "Intel Core Ultra 7 265K", porque: "20 núcleos: para quem joga, edita vídeo e faz live no mesmo PC", ml: "https://meli.la/2wbDnjK", amz: "https://www.amazon.com.br/s?k=Intel+Core+Ultra+7+265K&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fintel-core-ultra-7-265k" }
      ]
    },
    {
      id: "ssd",
      nome: "SSD",
      cor: "#EF9F27",
      icone: "ssd",
      videos: [
        { titulo: "GTA 6 no PC: o seu vai rodar?", yt: "BLLvTuSi-4M" },
        { titulo: "Trocar o SSD SATA por NVMe dá FPS?", yt: "41sqgjNvKAI" },
        { titulo: "Seu SSD M.2 pode estar preso no SATA", yt: "uedNJ0ZkaI0" },
        { titulo: "O presente de Natal que mais dá FPS", yt: "Ve2bE-Vgk6c" },
        { titulo: "Qual peça trocar primeiro? O upgrade certo para cada PC (vídeo completo)", yt: "xrR-pscrnVo" },
        { titulo: "Montar um PC Gamer em 2027 virou LUXO? (vídeo completo)", yt: "hX7LQGkmy7I" },
        { titulo: "3 upgrades que eu NÃO faria em 2027", yt: "36onGCCg2p4" }
      ],
      dicas: [
        "Sempre SSD NVMe para jogos",
        "M.2 é só o formato: no anúncio tem que estar escrito NVMe. Confira no manual da placa-mãe o que o encaixe aceita",
        "1 TB no mínimo: só o GTA 6 ocupa cerca de 212 GB no console"
      ],
      produtos: [
        { nome: "Kingston NV3 1 TB", porque: "NVMe de entrada mais em conta, rápido o bastante para jogos" , ml: "https://meli.la/2ba8m7h", amz: "https://www.amazon.com.br/s?k=Kingston+NV3+1TB&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fkingston-nv3-1tb" },
        { nome: "WD Black SN7100 1 TB", porque: "Melhor desempenho geral na avaliação da PC Gamer", ml: "https://meli.la/2AMtSxH", amz: "https://www.amazon.com.br/s?k=WD+Black+SN7100+1TB&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fwd-black-sn7100-1tb" }
      ]
    },
    {
      id: "cooler",
      nome: "Cooler",
      cor: "#9184d9",
      icone: "cooler",
      videos: [
        { titulo: "Air cooler ou water cooler: qual escolher?", yt: "y5fIhzcYtcQ" }
      ],
      dicas: [
        "Só joga, com Ryzen 7 ou i5? Air cooler de torre dupla: mais barato e sem bomba pra quebrar",
        "Water cooler de 360 mm compensa em processador que esquenta muito, como o i9-14900K (até 253 W)",
        "Meça o gabinete antes: um air cooler de torre dupla popular tem 15,5 cm de altura",
        "Foi de water? Deixe o radiador mais alto que a bomba, senão o ar vai parar nela e faz barulho"
      ],
      produtos: [
        { nome: "Thermalright Peerless Assassin 120 SE", porque: "Torre dupla: aguentou 200 W com as ventoinhas a 50% (Tom's Hardware). Tem 15,5 cm de altura", ml: "https://meli.la/1Y1QMeP", amz: "https://www.amazon.com.br/s?k=Thermalright+Peerless+Assassin+120+SE&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fthermalright-peerless-assassin-120-se" }
      ]
    },
    {
      id: "pasta",
      nome: "Pasta térmica",
      cor: "#5DCAA5",
      icone: "pasta",
      videos: [
        { titulo: "Pasta térmica: quando trocar e qual usar?", yt: "31evpsuqgNY" },
        { titulo: "Seu PC está virando uma air fryer?", yt: "9THUL2DDzog" },
        { titulo: "Montagem completa de um PC gamer, passo a passo (vídeo completo)", yt: "qq-zvdAehKQ" }
      ],
      dicas: [
        "Pasta boa dura anos: tirou o cooler, limpe e reaplique",
        "Prefira pasta não condutiva; metal líquido pode dar curto"
      ],
      produtos: [
        { nome: "Arctic MX-4", porque: "Não condutiva e dura até 8 anos, segundo a Arctic", ml: "https://meli.la/2EL9obE", amz: "https://www.amazon.com.br/s?k=Arctic+MX-4&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Farctic-mx-4" },
        { nome: "Noctua NT-H2", porque: "Citada no vídeo; dura até 5 anos, segundo a Noctua", ml: "https://meli.la/2rfMU4w", amz: "https://www.amazon.com.br/s?k=Noctua+NT-H2&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fnoctua-nt-h2" }
      ]
    },
    {
      id: "perifericos",
      nome: "Periféricos",
      cor: "#e86a9a",
      icone: "perif",
      videos: [
        { titulo: "Seu monitor de 144 Hz pode estar rodando a 60", yt: "UpMoeP7TfUY" },
        { titulo: "OLED, IPS ou VA: qual monitor vale a pena?", yt: "VNMzEXclHqQ" },
        { titulo: "1080p, 1440p ou 4K: quanto FPS você perde?", yt: "xlU5-98qzYs" },
        { titulo: "3 upgrades que eu NÃO faria em 2027", yt: "36onGCCg2p4" }
      ],
      dicas: [
        "Monitor: compre pelo FPS que o seu PC faz. Roda uns 100 FPS? 144 Hz já sobra; 240 Hz para cima é para jogo competitivo",
        "Resolução: 4K tem 4 vezes mais pontos que 1080p, e a perda de FPS muda de jogo para jogo. Antes de trocar o monitor, veja no Meu PC Roda? a estimativa do seu PC na resolução nova",
        "Monitor novo: no Windows, escolha a maior taxa em Tela avançada e use o cabo DisplayPort",
        "Tipo de tela: trabalha e joga no mesmo monitor? IPS. Quarto escuro, gastando menos? VA. Mais joga do que trabalha? OLED, com garantia contra burn-in por escrito",
        "Mouse: sensor bom e peso leve valem mais que botão a mais e luz RGB",
        "Teclado: mecânico dura mais e responde igual em todas as teclas; tamanho menor sobra espaço pro mouse",
        "Headset: conforto em sessão longa e microfone claro pesam mais que o \"7.1 virtual\" da caixa"
      ],
      produtos: [
        { nome: "Monitor AOC Q27G3XMN", porque: "27\", 1440p, 180 Hz e mini LED; a RTINGS o aponta como o melhor monitor gamer barato. Costuma vir importado: confira prazo e garantia", ml: "https://meli.la/2qJys6n", amz: "https://www.amazon.com.br/s?k=AOC+Q27G3XMN&tag=giropcgamer-20", kb: "" },
        { nome: "Monitor ASUS ROG Strix XG27ACS (IPS)", porque: "27\", 1440p e 180 Hz, para trabalhar e jogar na mesma tela; levou o selo Editor's Choice do Tom's Hardware pela cor precisa já de fábrica. Use o cabo DisplayPort ou USB-C: no HDMI ele para em 144 Hz", ml: "https://meli.la/2aZ8y2s", amz: "https://www.amazon.com.br/s?k=ASUS+ROG+Strix+XG27ACS&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fasus-rog-strix-xg27acs" },
        { nome: "Monitor AOC AGON Q27G4ZDR (OLED)", porque: "27\", 1440p, 240 Hz e preto de verdade; o Q27G4ZD, da mesma linha, levou o selo Editor's Choice do Tom's Hardware. Antes de comprar, peça por escrito se a garantia cobre burn-in", ml: "https://meli.la/2KKmsjt", amz: "https://www.amazon.com.br/s?k=AOC+Q27G4ZDR&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Faoc-q27g4zdr" },
        { nome: "Mouse Logitech G305 Lightspeed", porque: "Sem fio, leve e com sensor de jogo; a RTINGS o aponta como o melhor mouse gamer barato", ml: "https://meli.la/2ABAQnt", amz: "https://www.amazon.com.br/s?k=Logitech+G305+Lightspeed&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Flogitech-g305-lightspeed" },
        { nome: "Mouse Redragon M916 Pro", porque: "Opção de entrada escolhida como o melhor mouse gamer barato pelo Tom's Guide", ml: "https://meli.la/2N8fFgz", amz: "https://www.amazon.com.br/s?k=Redragon+M916+Pro&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fredragon-m916-pro" },
        { nome: "Teclado Corsair K70 Core", porque: "Mecânico, tamanho completo; a RTINGS o aponta como o melhor teclado gamer barato", ml: "https://meli.la/18SN1Hy", amz: "https://www.amazon.com.br/s?k=Corsair+K70+Core&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fcorsair-k70-core" },
        { nome: "Teclado Corsair K65 Pro Mini", porque: "Compacto (65%), sobra espaço pro mouse; recomendado pela RTINGS para quem joga", ml: "https://meli.la/2s4p5Cj", amz: "https://www.amazon.com.br/s?k=Corsair+K65+Pro+Mini&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fcorsair-k65-pro-mini" },
        { nome: "Headset Logitech G432", porque: "Com fio, leve e barato; já foi o melhor headset gamer barato nos testes da RTINGS", ml: "https://meli.la/1vruLnd", amz: "https://www.amazon.com.br/s?k=Logitech+G432&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Flogitech-g432" },
        { nome: "Headset Corsair HS55 Stereo", porque: "Confortável e com microfone claro; foi a escolha de headset barato da PC Gamer", ml: "https://meli.la/2ry1vGE", amz: "https://www.amazon.com.br/s?k=Corsair+HS55+Stereo&tag=giropcgamer-20", kb: "https://www.awin1.com/cread.php?awinmid=17729&awinaffid=3187047&ued=https%3A%2F%2Fwww.kabum.com.br%2Fbusca%2Fcorsair-hs55-stereo" }
      ]
    }
  ]
};
