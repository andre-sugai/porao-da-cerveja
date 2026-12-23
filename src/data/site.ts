export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  children?: { label: string; href: string }[];
}

export const SITE = {
  name: 'Porão da Cerveja',
  tagline: 'Bar Underground em São Paulo - Punk, Rock & Jazz',
  description:
    'Bar Underground com Cervejas Artesanais em São Paulo, bandas autorais e alternativas dos mais diversos estilos. Rua Lopes de Oliveira, 610 - Barra Funda.',
  cnpj: '46.842.289/0001-97',
  address: {
    street: 'Rua Lopes de Oliveira, 610',
    neighborhood: 'Barra Funda',
    city: 'São Paulo - SP',
    zip: '01152-010',
    full: 'Rua Lopes de Oliveira, 610 - Barra Funda, São Paulo - SP',
    reference: 'Ao lado do Metrô Marechal Deodoro',
  },
  hours: {
    sunMon: 'DOMINGO e SEGUNDA: 3pm às 9pm',
    tueFri: 'TERÇA à SEXTA: 3pm às 2am',
    shortSunMon: 'DOM e SEG: 3pm~9pm',
    shortTueFri: 'TER à SEX: 3pm~2am',
  },
  contact: {
    phoneDisplay: '(11) 99206-5559',
    whatsappNumber: '+5511992065559',
    email: 'comercial@poraodacerveja.com.br',
  },
  social: {
    instagram: 'https://www.instagram.com/poraodacervejasp/',
    facebook: 'https://www.facebook.com/poraodacervejasp',
  },
  maps: {
    directionsUrl:
      'https://maps.google.com/maps/dir//Por%C3%A3o+da+Cerveja+R.+Lopes+de+Oliveira,+610+-+Barra+Funda+S%C3%A3o+Paulo+-+SP+01152-010/@-23.5322268,-46.6561736,16z/data=!4m5!4m4!1m0!1m2!1m1!1s0x94ce5816b934c96f:0x5c3f5d39e278e90c',
    embedUrl:
      'https://maps.google.com/maps?q=Por%C3%A3o%20da%20Cerveja%20Rua%20Lopes%20de%20Oliveira%20610%20Barra%20Funda%20S%C3%A3o%20Paulo&t=m&z=16&output=embed&iwloc=near',
  },
} as const;

export function whatsappUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://api.whatsapp.com/send/?phone=%2B5511992065559&text=${encoded}&type=phone_number&app_absent=0`;
}

export const NAV_ITEMS: NavLink[] = [
  { label: 'Início', href: '/' },
  {
    label: 'Sobre Nós',
    href: '/sobre/',
    children: [
      { label: 'Conheça o Porão da Cerveja', href: '/sobre/' },
      { label: 'Perguntas Frequentes', href: '/perguntas-frequentes/' },
      { label: 'Cervejas Artesanais', href: '/cervejas/' },
    ],
  },
  {
    label: 'Programação',
    href: '/programacao/',
    children: [
      { label: 'Próximos eventos', href: '/programacao/' },
      { label: 'SEU EVENTO AQUI', href: '/seu-evento-aqui/' },
    ],
  },
  {
    label: 'COMO CHEGAR',
    href: SITE.maps.directionsUrl,
    external: true,
  },
  { label: 'Parceiros', href: '/parceiros/' },
];

export const GALLERY_PHOTOS = [
  { src: '/media/gallery/foto-01.jpg', alt: 'Interior do Porão da Cerveja com iluminação underground' },
  { src: '/media/gallery/foto-02.jpg', alt: 'Show ao vivo no palco do Porão da Cerveja' },
  { src: '/media/gallery/foto-03.jpg', alt: 'Público aproveitando a noite na Barra Funda' },
  { src: '/media/gallery/foto-04.jpg', alt: 'Ambiente do bar decorado com arte e música' },
  { src: '/media/gallery/foto-05.jpg', alt: 'Apresentação de banda autoral no Porão da Cerveja' },
  { src: '/media/gallery/foto-06.jpg', alt: 'Balcão e cervejas artesanais da casa' },
  { src: '/media/gallery/foto-07.jpg', alt: 'Espaço de convivência e jardim do Porão da Cerveja' },
  { src: '/media/gallery/foto-08.jpg', alt: 'Detalhes da decoração alternativa do bar' },
  { src: '/media/gallery/foto-09.jpg', alt: 'Noite cultural e música independente no Porão' },
  { src: '/media/gallery/foto-10.jpg', alt: 'Encontro de amigos no Porão da Cerveja' },
];
