import { getAllPosts } from '../lib/ghost';

export async function GET() {
  const posts = await getAllPosts();
  return new Response(
    JSON.stringify(
      posts.map((post) => ({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
      }))
    ),
    {
      headers: { 'Content-Type': 'application/json' }
    }
  );
}
