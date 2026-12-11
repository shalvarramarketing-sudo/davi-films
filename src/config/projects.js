// ============================================================
//  TRABALHOS  ·  para adicionar um vídeo, copie um bloco { ... }
// ============================================================
//
//  Campos:
//   id          nome curto, sem espaços nem acentos (vira o link #projeto-id)
//   title       título do projeto
//   client      cliente (opcional)
//   category    um id de `categories` abaixo
//   year        ano
//   description frase curta sobre o trabalho
//   role        o que você fez (opcional)
//   video       uma destas opções:
//                 • arquivo seu:        'media/meu-video.mp4'  (coloque em public/media)
//                 • link direto .mp4:   'https://.../video.mp4' (Cloudinary, Bunny, R2...)
//                 • YouTube / Vimeo:    'https://youtu.be/...' ou 'https://vimeo.com/...'
//   instagram   link do post original (opcional). Se não houver `video`, o post
//               do Instagram é incorporado no player.
//   cover       imagem de capa (jpg). Sem capa, o site usa um quadro do próprio vídeo.
//   preview     vídeo curto sem som (3–6 s) para a prévia ao passar o mouse (opcional)
//   format      '9:16', '16:9', '1:1', '4:5'… (opcional: é detectado sozinho)
//   duration    '0:30' (opcional)
//
//  Para gerar capa + prévia + versão leve de um vídeo:  npm run video -- caminho/do/video.mp4
//  A ordem da lista é a ordem da galeria.

export const categories = [
  { id: 'imobiliario', label: 'Imobiliário' },
  { id: 'comercial', label: 'Comercial' },
  { id: 'eventos', label: 'Eventos' },
  { id: 'reels', label: 'Reels' },
  { id: 'motion', label: 'Motion design' },
  { id: 'institucional', label: 'Institucional' },
]

export const projects = [
  {
    id: 'shalvarra-imovel',
    title: 'Imóvel Shalvarra',
    client: 'Imobiliária Shalvarra',
    category: 'imobiliario',
    year: 2026,
    description: 'Filme cinematográfico de um apartamento: interiores, área de lazer e cortes invisíveis no ritmo da trilha.',
    role: 'Direção e edição',
    video: 'media/shalvarra.mp4',
    instagram: '',
    cover: 'media/shalvarra-capa.jpg',
    preview: 'media/shalvarra-previa.mp4',
    format: '16:9',
    duration: '0:27',
  },
  {
    id: 'davi-films-3d',
    title: 'Manifesto DAVI FILMS 3D',
    client: 'DAVI FILMS',
    category: 'motion',
    year: 2026,
    description: 'Motion design em 3D para a minha própria marca: tipografia, luz e câmera a 60 quadros por segundo.',
    role: 'Motion design 3D',
    video: 'media/davi-3d.mp4',
    instagram: '',
    cover: 'media/davi-3d-capa.jpg',
    preview: 'media/davi-3d-previa.mp4',
    format: '9:16',
    duration: '0:30',
  },
  {
    id: 'davi-films-manifesto',
    title: 'Manifesto DAVI FILMS',
    client: 'DAVI FILMS',
    category: 'motion',
    year: 2026,
    description: 'Vídeo de marca em motion design com locução, cada frase sincronizada com o texto na tela.',
    role: 'Roteiro, motion design e edição',
    video: 'media/davi-filme.mp4',
    instagram: '',
    cover: 'media/davi-filme-capa.jpg',
    preview: 'media/davi-filme-previa.mp4',
    format: '9:16',
    duration: '0:30',
  },
  {
    id: 'eclipse-gs',
    title: 'Eclipse GS em detalhes',
    client: '',
    category: 'reels',
    year: 2026,
    description: 'Reels vertical de um Mitsubishi Eclipse GS em exposição: linhas, rodas e acabamento.',
    role: 'Captação e edição',
    video: 'media/eclipse-gs.mp4',
    instagram: '',
    cover: 'media/eclipse-gs-capa.jpg',
    preview: 'media/eclipse-gs-previa.mp4',
    format: '9:16',
    duration: '0:16',
  },
  {
    id: 'natal',
    title: 'Clima de Natal',
    client: '',
    category: 'comercial',
    year: 2026,
    description: 'Filme de Natal em detalhes: laços, luzes e enfeites filmados de perto, com assinatura de direção.',
    role: 'Direção, captação e edição',
    video: 'media/natal.mp4',
    instagram: '',
    cover: 'media/natal-capa.jpg',
    preview: 'media/natal-previa.mp4',
    format: '16:9',
    duration: '0:32',
  },
  {
    id: 'festival-musica',
    title: 'Festival de música',
    client: '',
    category: 'eventos',
    year: 2026,
    description: 'Cobertura de show ao ar livre: o público, o palco e a energia da noite.',
    role: 'Captação e edição',
    video: 'media/festival-musica.mp4',
    instagram: '',
    cover: 'media/festival-musica-capa.jpg',
    preview: 'media/festival-musica-previa.mp4',
    format: '16:9',
    duration: '1:00',
  },
  {
    id: 'carros-antigos',
    title: 'Encontro de carros antigos',
    client: '',
    category: 'eventos',
    year: 2026,
    description: 'Cobertura de exposição de carros antigos, com detalhes de cada máquina.',
    role: 'Captação e edição',
    video: 'media/carros-antigos.mp4',
    instagram: '',
    cover: 'media/carros-antigos-capa.jpg',
    preview: 'media/carros-antigos-previa.mp4',
    format: '16:9',
    duration: '0:41',
  },
  {
    id: 'shalvarra-novo-padrao',
    title: 'Um novo padrão de viver',
    client: 'Imobiliária Shalvarra',
    category: 'imobiliario',
    year: 2026,
    description: 'Filme do empreendimento: acabamentos, área de lazer e a rotina que o imóvel promete.',
    role: 'Captação e edição',
    video: 'media/shalvarra-novo-padrao.mp4',
    instagram: '',
    cover: 'media/shalvarra-novo-padrao-capa.jpg',
    preview: 'media/shalvarra-novo-padrao-previa.mp4',
    format: '16:9',
    duration: '0:35',
  },
  {
    id: 'natureza',
    title: 'Natureza em 4K',
    client: '',
    category: 'comercial',
    year: 2026,
    description: 'Luz entre as folhas, água e textura: um estudo de imagem filmado em 4K a 60 quadros.',
    role: 'Captação e edição',
    video: 'media/natureza.mp4',
    instagram: '',
    cover: 'media/natureza-capa.jpg',
    preview: 'media/natureza-previa.mp4',
    format: '16:9',
    duration: '0:23',
  },
  {
    id: 'dia-das-maes-shalvarra',
    title: 'Dia das Mães',
    client: 'Imobiliária Shalvarra',
    category: 'institucional',
    year: 2026,
    description: 'Homenagem de Dia das Mães para as famílias da Shalvarra, com momentos reais de mães e filhos.',
    role: 'Captação e edição',
    video: 'media/dia-das-maes.mp4',
    instagram: '',
    cover: 'media/dia-das-maes-capa.jpg',
    preview: 'media/dia-das-maes-previa.mp4',
    format: '16:9',
    duration: '2:31',
  },
]
