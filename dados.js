// Conteúdo da página "Peças dos vídeos" do Giro PC Gamer.
// Para atualizar: edite só este arquivo. Cada seção é uma peça; cada produto tem os links de afiliado.
// Link vazio ("") = botão aparece como "link em breve".
window.GIRO = {
  atualizado: "13/12/2026",
  autor: {
    nome: "Júlio César",
    titulo: "Engenheiro da Computação · Unisanta, Santos",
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
    tiktok: "" // preencher quando a conta existir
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
        { titulo: "Placa de vídeo usada: como não cair em golpe", yt: "EDsiDYUlQdM" }
      ],
      dicas: [
        "1080p: 8 GB ainda roda, mas já aperta nos jogos novos",
        "1440p: mire em 12 a 16 GB de VRAM. 4K: 16 GB é o mínimo confortável",
        "Usada: compre pela plataforma (nunca Pix direto) e teste no GPU-Z antes de confirmar o recebimento"
      ],
      produtos: [
        { nome: "RTX 5060 Ti 16 GB", porque: "Acima do console e com VRAM de sobra para 1440p. Atenção: existe versão de 8 GB com o mesmo nome; confira os 16 GB", ml: "https://meli.la/2od6HRG", amz: "https://www.amazon.com.br/s?k=RTX+5060+Ti+16GB&tag=giropcgamer-20" },
        { nome: "RX 9060 XT 16 GB", porque: "Alternativa mais barata, com os mesmos 16 GB. Também existe de 8 GB: confira antes", ml: "https://meli.la/1Ru4AYc", amz: "https://www.amazon.com.br/s?k=RX+9060+XT+16GB&tag=giropcgamer-20" }
      ]
    },
    {
      id: "fonte",
      nome: "Fonte",
      cor: "#EF9F27",
      icone: "fonte",
      videos: [
        { titulo: "A fonte pode queimar o seu PC", yt: "9cDvyb8rT9k" }
      ],
      dicas: [
        "Confira na etiqueta a linha de 12 V, e não só o número da caixa. Compre com folga",
        "Selo 80 Plus ou Cybenetics, e PFC ativo (bivolt automática)",
        "Só modelo com análise técnica mostrando as proteções (pico, sobrecarga e curto)"
      ],
      produtos: [
        { nome: "XPG Core Reactor II VE 650 W", porque: "80 Plus Gold e Cybenetics Gold, modular, 7 anos de garantia; análise técnica na Hardware Busters. Folga para RTX 5060 / 5060 Ti", ml: "https://meli.la/2LxSMw8", amz: "https://www.amazon.com.br/s?k=XPG+Core+Reactor+II+VE+650W&tag=giropcgamer-20" },
        { nome: "Corsair RM750e", porque: "80 Plus Gold, ATX 3.1, totalmente modular; análises da Tom's Hardware e AnandTech. Para placa mais forte ou upgrade futuro", ml: "https://meli.la/2Xtww56", amz: "https://www.amazon.com.br/s?k=Corsair+RM750e&tag=giropcgamer-20" }
      ]
    },
    {
      id: "ram",
      nome: "Memória RAM",
      cor: "#5DCAA5",
      icone: "ram",
      videos: [
        { titulo: "Sua memória RAM está roubando FPS? DDR4 x DDR5", yt: "L8vYziBLpNU" },
        { titulo: "Por que as peças ficaram tão caras, e como não pagar caro", yt: "3rCgPO9H0zE" }
      ],
      dicas: [
        "Sempre dois pentes, nos slots que o manual da placa-mãe indica",
        "Ative o XMP ou EXPO na BIOS",
        "Pare nos 32 GB: é o ponto certo para jogar. Use um site de histórico de preço"
      ],
      produtos: [
        { nome: "Kingston Fury Beast DDR5 32 GB (2 x 16) 6000 CL30", porque: "Kit de 2 pentes, perfil EXPO e XMP. Para PC novo: o ponto certo para jogos", ml: "https://meli.la/2dYKNTP", amz: "https://www.amazon.com.br/s?k=Kingston+Fury+Beast+DDR5+32GB+2x16GB+6000+CL30&tag=giropcgamer-20" },
        { nome: "Kingston Fury Beast DDR4 16 GB (2 x 8) 3200", porque: "Para quem já tem placa-mãe DDR4: dois pentes com XMP", ml: "https://meli.la/1LLFKHu", amz: "https://www.amazon.com.br/s?k=Kingston+Fury+Beast+DDR4+16GB+2x8GB+3200&tag=giropcgamer-20" }
      ]
    },
    {
      id: "cpu",
      nome: "Processador",
      cor: "#9184d9",
      icone: "cpu",
      videos: [
        { titulo: "GTA 6 no PC: o seu vai rodar?", yt: "BLLvTuSi-4M" },
        { titulo: "Trocou de placa e o FPS não subiu? É gargalo", yt: "0sC2Rr-3PLA" }
      ],
      dicas: [
        "Em 1080p o processador pesa mais; em 1440p e 4K quem manda é a placa",
        "8 núcleos é a régua do console atual"
      ],
      produtos: [
        { nome: "AMD Ryzen 7 7700", porque: "8 núcleos, na régua do PlayStation 5. Plataforma AM5, com DDR5", ml: "https://meli.la/2YzYyvR", amz: "https://www.amazon.com.br/s?k=Ryzen+7+7700&tag=giropcgamer-20" }
      ]
    },
    {
      id: "ssd",
      nome: "SSD",
      cor: "#EF9F27",
      icone: "ssd",
      videos: [
        { titulo: "GTA 6 no PC: o seu vai rodar?", yt: "BLLvTuSi-4M" }
      ],
      dicas: [
        "Sempre SSD NVMe para jogos",
        "1 TB no mínimo: só o GTA 6 ocupa cerca de 212 GB no console"
      ],
      produtos: [
        { nome: "Kingston NV3 1 TB", porque: "NVMe de entrada mais em conta, rápido o bastante para jogos" , ml: "https://meli.la/2ba8m7h", amz: "https://www.amazon.com.br/s?k=Kingston+NV3+1TB&tag=giropcgamer-20" },
        { nome: "WD Black SN7100 1 TB", porque: "Melhor desempenho geral na avaliação da PC Gamer", ml: "https://meli.la/2AMtSxH", amz: "https://www.amazon.com.br/s?k=WD+Black+SN7100+1TB&tag=giropcgamer-20" }
      ]
    }
  ]
};
