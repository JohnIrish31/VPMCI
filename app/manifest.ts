import type { MetadataRoute } from 'next'
 
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Venture Protect Management Consultancy Inc. | Strategic Business & Compliance Solutions',
    short_name: 'VPMCI',
    description: 'Venture Protect Management Consultancy Inc. delivers expert business consulting, compliance management, and operational support services tailored for regulated industries. Discover scalable solutions at [ventureprotect.co](https://www.ventureprotect.co/).',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff',
    theme_color: '#fff',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}