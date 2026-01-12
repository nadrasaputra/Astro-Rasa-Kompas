// src/pages/sitemap.xml.js
import { getAllPosts, getAllTags } from '../lib/ghost';

export async function GET() {
  const posts = await getAllPosts();
  const tags = await getAllTags();
  const siteUrl = 'https://rodakeadilan.com'; // Sesuaikan jika nanti pindah domain

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      <url>
        <loc>${siteUrl}/</loc>
        <priority>1.0</priority>
        <changefreq>daily</changefreq>
      </url>
      
      <url><loc>${siteUrl}/tentang</loc><priority>0.5</priority></url>
      <url><loc>${siteUrl}/redaksi</loc><priority>0.5</priority></url>

      ${posts.map((post) => `
        <url>
          <loc>${siteUrl}/${post.slug}</loc>
          <lastmod>${new Date(post.updated_at || post.published_at).toISOString()}</lastmod>
          <priority>0.8</priority>
          <changefreq>weekly</changefreq>
        </url>
      `).join('')}

      ${tags.map((tag) => `
        <url>
          <loc>${siteUrl}/tag/${tag.slug}</loc>
          <priority>0.6</priority>
          <changefreq>weekly</changefreq>
        </url>
      `).join('')}
    </urlset>`.replace(/\s+/g, ' ').trim(); // Membersihkan spasi berlebih

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600' // Cache 1 jam agar tidak membebani server
    }
  });
}