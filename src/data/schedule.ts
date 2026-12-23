export interface WeeklyAttraction {
  day: string;
  title: string;
  description: string;
}

export const WEEKLY_ATTRACTIONS: WeeklyAttraction[] = [
  {
    day: 'SEGUNDA',
    title: 'Piano e Drink & Draw',
    description:
      'Encontro entre artistas com cervejas artesanais e bons papos, enquanto desenham um modelo vivo',
  },
  {
    day: 'TERÇA',
    title: 'Samba',
    description:
      'Dias tranquilos para relaxar e aproveitar as rodas de samba conosco',
  },
  {
    day: 'QUARTA',
    title: 'Karaokê',
    description:
      'Noites divertidas com microfone aberto para cantar e fazer amigos!',
  },
  {
    day: 'QUINTA À DOMINGO',
    title: 'Festival de Bandas',
    description:
      'Bandas autorais se apresentando, trazendo a cultura alternativa para o centro de São Paulo!',
  },
];
