import type { MetadataRoute } from 'next'
 
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.ventureprotect.co/',
      lastModified: new Date('2025-06-01'),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: 'https://www.ventureprotect.co/frequently-asked-questions',
      lastModified: new Date('2025-06-01'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: 'https://www.ventureprotect.co/case-study',
      lastModified: new Date('2025-06-01'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: 'https://www.ventureprotect.co/governance',
      lastModified: new Date('2025-06-01'),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ];
}