// Conteúdo da página "Peças dos vídeos" do Giro PC Gamer.
// Para atualizar: edite só este arquivo. Cada seção é uma peça; cada produto tem os links de afiliado.
// Link vazio ("") = botão aparece como "link em breve".
window.GIRO = {
  atualizado: "06/12/2026",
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
        { nome: "RTX 5060 Ti 16 GB", porque: "Acima do console e com VRAM de sobra para 1440p", ml: "", amz: "" },
        { nome: "RX 9060 XT 16 GB", porque: "Alternativa mais barata, com os mesmos 16 GB", ml: "", amz: "" }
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
        { nome: "Fonte 600 W, 80 Plus, PFC ativo", porque: "Folga para uma RTX 5060 / 5060 Ti", ml: "", amz: "" },
        { nome: "Fonte 750 W, 80 Plus Gold, PFC ativo", porque: "Para placa mais forte ou upgrade futuro", ml: "", amz: "" }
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
        { nome: "Kit DDR5 32 GB (2 x 16) 6000", porque: "Para PC novo: o ponto certo para jogos", ml: "", amz: "" },
        { nome: "Kit DDR4 16 GB (2 x 8) 3200", porque: "Para quem já tem placa-mãe DDR4", ml: "", amz: "" }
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
        { nome: "Ryzen 7 7700", porque: "8 núcleos, na régua do PlayStation 5", ml: "", amz: "" }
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
        { nome: "SSD NVMe 1 TB", porque: "Espaço para os jogos grandes", ml: "", amz: "" }
      ]
    }
  ]
};
