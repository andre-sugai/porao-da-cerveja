import { SITE } from './site';

export interface InstagramPost {
  id: string;
  imageUrl: string;
  permalink: string;
  caption: string;
}

const CAROUSEL_POSTS: InstagramPost[] = [2, 3, 4, 5, 6, 7].map((slide) => {
  const num = String(slide).padStart(2, '0');
  return {
    id: `dhq4-slide-${num}`,
    imageUrl: `/media/instagram/dhq4-slide-${num}.webp`,
    permalink: `https://www.instagram.com/p/DhQ4vEFn12k/?img_index=${slide}`,
    caption: `Programação Porão da Cerveja — Carrossel de eventos (slide ${slide})`,
  };
});

const BACKUP_POSTS: InstagramPost[] = Array.from({ length: 12 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `fallback-${num}`,
    imageUrl: `/media/instagram/post-${num}.webp`,
    permalink: SITE.social.instagram,
    caption: `Programação e registros do Porão da Cerveja #${idx + 1}`,
  };
});

export const INSTAGRAM_FALLBACK_POSTS: InstagramPost[] = [...CAROUSEL_POSTS, ...BACKUP_POSTS];
