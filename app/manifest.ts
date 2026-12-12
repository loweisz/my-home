import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Lorenz Weiß',
    short_name: 'Lorenz Weiß',
    start_url: '/',
    display: 'minimal-ui',
    // Light theme colours from the Gatsby config
    background_color: '#c3d7ee',
    theme_color: '#1d2a3a',
    icons: [{ src: '/icon.png', type: 'image/png', sizes: 'any' }],
  };
}
