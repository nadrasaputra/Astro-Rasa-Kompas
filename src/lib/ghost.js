// src/lib/ghost.js
import GhostContentAPI from '@tryghost/content-api';

// Fallback untuk memastikan API KEY terbaca meski di lingkungan PM2/Node yang berbeda
const apiKey = import.meta.env.CONTENT_API_KEY || process.env.CONTENT_API_KEY;

// Konfigurasi API Client
export const api = new GhostContentAPI({
  url: 'https://indoberita.id',
  key: apiKey, 
  version: "v5.0"
});

/**
 * SSR: Mengambil 1 artikel spesifik berdasarkan slug
 */
export async function getPostBySlug(slug) {
  try {
    return await api.posts.read(
      { slug },
      { include: "tags,authors" }
    );
  } catch (error) {
    // Jika tidak ditemukan, return null agar Astro bisa handle 404
    console.error(`Ghost API Error (getPostBySlug) for slug ${slug}:`, error.message);
    return null;
  }
}

/**
 * SSR: Mengambil artikel berdasarkan tag tertentu
 * Filter diperkuat agar lebih akurat mencari slug tag
 */
export async function getPostsByTag(tagSlug, limit = 15) {
  try {
    // Gunakan format filter yang benar untuk Ghost v5
    return await api.posts.browse({
      filter: `tag:${tagSlug}`, // Format yang benar untuk Ghost v5
      limit: limit,
      include: "tags,authors",
      order: "published_at DESC"
    });
  } catch (error) {
    console.error(`Ghost API Error (getPostsByTag) for tag ${tagSlug}:`, error.message);
    return [];
  }
}
/**
 * Mengambil semua post untuk Sitemap atau Arsip (limit diperbesar)
 */
export async function getAllPosts() {
  try {
    return await api.posts.browse({
      limit: "all",
      include: "tags,authors",
      order: "published_at DESC"
    });
  } catch (error) {
    console.error("Ghost API Error (getAllPosts):", error.message);
    return [];
  }
}

/**
 * Mengambil data untuk Homepage
 */
export async function getHomepagePosts() {
  try {
    return await api.posts.browse({
      limit: 50, 
      include: "tags,authors",
      order: "published_at DESC"
    });
  } catch (error) {
    console.error("Ghost API Error (getHomepagePosts):", error.message);
    return [];
  }
}

/**
 * Mengambil daftar semua tag
 */
export async function getAllTags() {
  try {
    return await api.tags.browse({
      limit: "all",
      include: "count.posts"
    });
  } catch (error) {
    console.error("Ghost API Error (getAllTags):", error.message);
    return [];
  }
}

// src/lib/ghost.js - Tambahkan fungsi ini
/**
 * SSR: Mengambil data tag berdasarkan slug
 */
export async function getTagBySlug(tagSlug) {
  try {
    // Menggunakan browse dengan filter untuk mencari tag spesifik
    const tags = await api.tags.browse({
      filter: `slug:${tagSlug}`,
      limit: 1,
      include: "count.posts"
    });
    
    return tags[0] || null;
  } catch (error) {
    console.error(`Ghost API Error (getTagBySlug) for slug ${tagSlug}:`, error.message);
    return null;
  }
}
export function getValidImageUrl(imageUrl, defaultImage = 'https://rodakeadilan.com/images/default-og.jpg') {
  if (!imageUrl) return defaultImage;
  
  // Pastikan URL adalah absolute URL
  try {
    const url = new URL(imageUrl);
    
    // WhatsApp membutuhkan HTTPS
    if (url.protocol === 'http:') {
      return imageUrl.replace('http://', 'https://');
    }
    
    return imageUrl;
  } catch (error) {
    // Jika bukan valid URL, gunakan default
    console.warn('Invalid image URL:', imageUrl);
    return defaultImage;
  }
}

/**
 * Generate optimized image URL untuk social media
 */
export function getOptimizedImageUrl(imageUrl, width = 1200, height = 630) {
  if (!imageUrl) return 'https://rodakeadilan.com/images/default-og.jpg';
  
  // Jika menggunakan Ghost image service
  if (imageUrl.includes('ghost.io') || imageUrl.includes('rodakeadilan.com')) {
    return `${imageUrl}?width=${width}&height=${height}&fit=crop`;
  }
  
  return imageUrl;
}