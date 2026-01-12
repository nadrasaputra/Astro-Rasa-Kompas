import rss from '@astrojs/rss';
import { getAllPosts } from '../lib/ghost';

export async function GET(context) {
  const posts = await getAllPosts();
  return rss({
    title: 'Roda Keadilan',
    description: 'Portal Berita Roda Keadilan',
    site: context.site,
    items: posts.map((post) => ({
      title: post.title,
      pubDate: post.published_at,
      description: post.excerpt,
      link: `/${post.slug}/`,
    })),
  });
}
