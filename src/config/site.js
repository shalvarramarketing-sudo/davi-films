// ============================================================
//  DADOS GERAIS DO SITE  ·  edite aqui contatos e textos
// ============================================================

export const site = {
  brand: 'DAVI FILMS',
  name: 'Davi Pazzi',
  role: 'Videomaker',
  tagline: 'Cinema que cabe na mão',
  headline: ['Minha visão.', 'Sua história.', 'Em movimento.'],

  // Usuário do Instagram, sem @. Todo contato e orçamento vai para o Direct deste perfil.
  instagram: 'davipazzi',

  // Endereço público do site depois de publicado (usado no botão "Compartilhar").
  // Deixe vazio para usar o endereço atual da página.
  url: 'https://davi-films.vercel.app',

  // Vídeo de destaque da abertura (sem som, em loop).
  // desktop = horizontal · mobile = vertical. Pode ser o mesmo arquivo.
  hero: {
    desktop: { src: 'media/hero-16x9.mp4', poster: 'media/hero-16x9.jpg' },
    mobile: { src: 'media/hero-9x16.mp4', poster: 'media/hero-9x16.jpg' },
    // id do projeto que abre no botão "Assistir em destaque"
    featuredProject: 'shalvarra-imovel',
  },

  about: {
    photo: 'media/davi-pazzi.jpg',
    title: 'Eu filmo como quem conta uma história.',
    paragraphs: [
      'Sou Davi Pazzi, videomaker independente. Cuido pessoalmente de cada etapa do seu vídeo: a ideia, a gravação, a edição e o motion design.',
      'Trabalho no formato que a sua história pede: vertical, para quem assiste na palma da mão, ou horizontal, para quem quer cinema. Atendo negócios, imóveis e eventos em cidades pequenas, com cuidado de cinema e preço justo.',
    ],
    skills: ['Direção e captação', 'Edição e cor', 'Motion design', 'Animação de logotipo'],
    steps: [
      { t: 'Você me conta a ideia', d: 'Uma conversa rápida pelo Direct do Instagram para entender o objetivo e o prazo.' },
      { t: 'Eu planejo e filmo', d: 'Roteiro simples, gravação no local ou edição do material que você já tem.' },
      { t: 'Entrego pronto para postar', d: 'Arquivo final no formato certo para Instagram, YouTube ou site.' },
    ],
  },
}
