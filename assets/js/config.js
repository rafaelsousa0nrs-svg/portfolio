/* =========================================================
   CONFIGURAÇÃO DO SITE — troque o que estiver marcado SUBSTITUIR.
   ========================================================= */
window.SITE = {
  name: "Rafael Nascimento",
  shortName: "RAFAEL",
  roles: "Filmmaker · Photographer · Video Editor",
  since: 2018,
  tagline: "Luz, tempo e intenção em cada frame.",

  // Contato (SUBSTITUIR)
  email: "seuemail@exemplo.com",
  whatsapp: "5500000000000",       // DDI + DDD + número, só dígitos
  phoneLabel: "+55 (00) 00000-0000",
  instagram: "seuusuario",          // sem @
  youtube: "",                      // link do canal (opcional)
  location: "Brasil",               // ex.: "Brasília, Brasil"

  // Vídeo de fundo da home (link de compartilhamento do Dropbox).
  // Vazio = usa o primeiro vídeo de projeto que já tiver link.
  // Ideal: um showreel curto e leve (30–60 s, < 50 MB).
  heroVideo: "https://www.dropbox.com/scl/fo/a7a1wkw6owm0x71ythj0e/AO2qcwBoTkHQdP9k9b25qoE/IDK%20CHAPADA%20-%20MONTAGEM.mp4?rlkey=9bi5jo6v2lhethqk9pfhhi0zz&dl=0",  // IDK Chapada (43 MB) — troque pelo seu showreel quando tiver

  // Marcas que confiam — escreva o nome e, se tiver, o logo (PNG/SVG em assets/logos/).
  // Só coloque marcas para as quais você realmente trabalhou.
  brands: [
    { name: "Marca 01", logo: "" },
    { name: "Marca 02", logo: "" },
    { name: "Marca 03", logo: "" },
    { name: "Marca 04", logo: "" },
    { name: "Marca 05", logo: "" },
    { name: "Marca 06", logo: "" }
  ],

  // Abas da página Trabalhos (ordem = ordem no site)
  categories: [
    { id: "ads",      label: "Campanhas & Ads" },
    { id: "realtime", label: "Realtimes" },
    { id: "films",    label: "Aftermovies & Eventos" },
    { id: "motion",   label: "Motion Design" },
    { id: "social",   label: "Conteúdo para Redes" },
    { id: "photo",    label: "Fotografia" }
  ]
};
