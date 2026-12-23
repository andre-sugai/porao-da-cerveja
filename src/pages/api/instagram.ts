import type { APIRoute } from 'astro';

export const prerender = false;

interface InstagramMediaItem {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
}

export const GET: APIRoute = async ({ url }) => {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const limitParam = Number(url.searchParams.get('limit') || '12');
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 12) : 12;

  if (!token) {
    return new Response(JSON.stringify({ live: false, items: [] }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=300',
      },
    });
  }

  try {
    const endpoint = new URL('https://graph.instagram.com/me/media');
    endpoint.searchParams.set('fields', 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp');
    endpoint.searchParams.set('limit', String(limit));
    endpoint.searchParams.set('access_token', token);

    const response = await fetch(endpoint.toString());
    if (!response.ok) {
      return new Response(JSON.stringify({ live: false, items: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const payload = (await response.json()) as { data?: InstagramMediaItem[] };
    const items = (payload.data || [])
      .map((item) => ({
        id: item.id,
        imageUrl: item.media_type === 'VIDEO' ? item.thumbnail_url || item.media_url : item.media_url,
        permalink: item.permalink,
        caption: item.caption || 'Publicação do Porão da Cerveja',
      }))
      .filter((item) => Boolean(item.imageUrl));

    return new Response(JSON.stringify({ live: true, items }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch {
    return new Response(JSON.stringify({ live: false, items: [] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
