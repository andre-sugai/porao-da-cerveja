export interface FaqItem {
  question: string;
  answer: string;
  ctaLabel: string;
  ctaHref: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'COMO TOCAR OU FAZER MEU EVENTO NO PORÃO DA CERVEJA?',
    answer:
      'Entre em contato pelo formulário na página Seu Evento Aqui ou pelo nosso e-mail: comercial@poraodacerveja.com.br',
    ctaLabel: 'Entrar em Contato',
    ctaHref: '/seu-evento-aqui/#formulario-evento',
  },
  {
    question: 'QUAL O HORÁRIO DE ABERTURA DA CASA?',
    answer:
      'A abertura da casa de Segunda à Sexta é às 17:00. Aos fins de semana é às 15:00.',
    ctaLabel: 'Ver Programação',
    ctaHref: '/programacao/',
  },
  {
    question: 'PODEM IR MENORES DE 18 ANOS?',
    answer: 'Sim, desde que acompanhado de um adulto responsável.',
    ctaLabel: 'Ver Programação',
    ctaHref: '/programacao/',
  },
];

export const NOT_TOLERATED = ['Homofobia', 'Assédio', 'Racismo', 'Violência'];
