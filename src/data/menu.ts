import { whatsappUrl } from './site';

export interface MenuItem {
  name: string;
  description: string;
  badge?: string;
  whatsappHref: string;
}

export interface MenuCategory {
  id: 'artesanais' | 'populares' | 'drinks';
  label: string;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'artesanais',
    label: 'ARTESANAIS',
    items: [
      {
        name: 'IPA',
        description:
          'Ideal para acompanhar alimentos calóricos e picantes. Possui intenso aroma, amargor e teor alcoólico. Sinta o verdadeiro sabor do lúpulo.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (IPA) do bar.'),
      },
      {
        name: 'Pilsen',
        description: 'Cerveja Leve e Refrescante, ideal para qualquer momento!',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (Pilsen) do bar.'),
      },
      {
        name: 'Stout',
        badge: 'Sazonal (não fixa)',
        description: 'Cerveja escura, com malte tostado que remete ao café.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (Stout) do bar.'),
      },
      {
        name: 'Red Ale',
        description: 'Cerveja da escola inglesa, com sabor levemente caramelizado.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (Red Ale) do bar.'),
      },
      {
        name: 'Sour',
        description:
          'Cerveja com elevada acidez, advinda das leveduras lácteas, normalmente com alguma fruta.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (Sour) do bar.'),
      },
      {
        name: 'NEIPA',
        description:
          'Uma evolução da IPA tradicional, adicionando trigo, centeio e aveia. Um pouco mais adocicada.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (NEIPA) do bar.'),
      },
    ],
  },
  {
    id: 'populares',
    label: 'POPULARES',
    items: [
      {
        name: 'Heineken',
        description: 'Lager premium puro malte, encorpada e sempre bem gelada.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (Heineken) do bar.'),
      },
      {
        name: 'Paulistânia',
        description: 'Cerveja paulista clássica, equilibrada e refrescante para curtir o som.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (Paulistânia) do bar.'),
      },
      {
        name: 'Original',
        description: 'Tradicional Pilsen de sabor suave e espuma cremosa.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de cervejas (Original) do bar.'),
      },
    ],
  },
  {
    id: 'drinks',
    label: 'DRINKS',
    items: [
      {
        name: 'Gin Tônica',
        description: 'Refrescante combinação de gin, água tônica e botânicos selecionados.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de drinks (Gin Tônica) do bar.'),
      },
      {
        name: 'Negroni',
        description: 'Clássico italiano intenso e aromático com gin, vermute tinto e bitter.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de drinks (Negroni) do bar.'),
      },
      {
        name: 'Caipirinha',
        description: 'O clássico brasileiro feito na hora com limão fresco e cachaça.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de drinks (Caipirinha) do bar.'),
      },
      {
        name: 'Aperol Spritz',
        description: 'Leve, cítrico e vibrante com espumante, Aperol e toque de laranja.',
        whatsappHref: whatsappUrl('Olá! Eu gostaria de saber mais sobre o catálogo de drinks (Aperol Spritz) do bar.'),
      },
    ],
  },
];
