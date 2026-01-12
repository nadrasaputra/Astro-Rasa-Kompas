import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import nodejs from '@astrojs/node';

export default defineConfig({
  site: 'https://rodakeadilan.com',
  output: 'server', // Memastikan mode SSR aktif
  adapter: nodejs({
    mode: 'standalone',
  }),
  integrations: [
    tailwind()],
  image: {
    domains: ['progresif.co', 'static.ghost.org'],
   },
  build: {
    assets: '_astro'
  },
});