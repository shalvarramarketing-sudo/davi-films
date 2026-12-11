// ============================================================
//  SERVIÇOS E VALORES  ·  altere preços e textos à vontade
// ============================================================
//  price: valor inicial em reais (número)
//  from:  true mostra "a partir de" em destaque
//  unit:  como o serviço é contado

export const services = [
  { id: 'reels-simples', group: 'Edição', name: 'Edição simples de Reels', price: 50, unit: 'por vídeo', desc: 'Cortes, legendas e trilha a partir do material que você gravou.' },
  { id: 'edicao-avancada', group: 'Edição', name: 'Edição avançada', price: 80, unit: 'por vídeo', desc: 'Ritmo, cor, efeitos sonoros e textos animados.' },
  { id: 'reels-completo', group: 'Gravação', name: 'Reels com gravação e edição', price: 120, unit: 'por vídeo', desc: 'Eu vou até você, gravo e entrego o Reels pronto.' },
  { id: 'comercial', group: 'Gravação', name: 'Vídeo comercial', price: 150, unit: 'por vídeo', desc: 'Para apresentar seu produto, loja ou serviço.' },
  { id: 'imobiliario', group: 'Gravação', name: 'Vídeo imobiliário', price: 180, unit: 'por imóvel', desc: 'Filme do imóvel com movimentos suaves e cortes invisíveis.' },
  { id: 'institucional', group: 'Gravação', name: 'Vídeo institucional', price: 250, unit: 'por vídeo', desc: 'A história da sua empresa contada com cuidado de cinema.' },
  { id: 'eventos', group: 'Gravação', name: 'Cobertura de pequenos eventos', price: 250, from: true, unit: 'por evento', desc: 'Aniversários, inaugurações e encontros. Valor final conforme a duração.' },
  { id: 'logo', group: 'Motion', name: 'Animação de logotipo', price: 60, unit: 'por animação', desc: 'Sua marca ganha movimento para abrir e fechar vídeos.' },
  { id: 'motion', group: 'Motion', name: 'Motion design', price: 100, unit: 'por vídeo', desc: 'Textos, gráficos e elementos animados.' },
]

export const pricingNote =
  'Valores iniciais. O preço final depende da complexidade, da duração e do deslocamento, e é combinado antes de começar.'
