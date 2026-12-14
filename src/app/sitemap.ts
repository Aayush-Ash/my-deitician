import type { MetadataRoute } from 'next';
import { PROGRAMS } from '@/data/programs';
import { HEALTH_HUBS } from '@/data/healthHubs';
import { RECIPES, BLOGS } from '@/data/recipes';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://nutritionbylovneet.vercel.app';
  const lastModified = new Date();

  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/issues`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/programs`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/stories`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/care-finder`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/health-hubs`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/recipes`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/learn`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/enquire`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/quiz`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const programPages: MetadataRoute.Sitemap = PROGRAMS.map((p) => ({
    url: `${baseUrl}/programs/${p.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const hubPages: MetadataRoute.Sitemap = HEALTH_HUBS.map((h) => ({
    url: `${baseUrl}/health-hubs/${h.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const recipePages: MetadataRoute.Sitemap = RECIPES.map((r) => ({
    url: `${baseUrl}/recipes/${r.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const blogPages: MetadataRoute.Sitemap = BLOGS.map((b) => ({
    url: `${baseUrl}/learn/${b.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [
    ...corePages,
    ...programPages,
    ...hubPages,
    ...recipePages,
    ...blogPages,
  ];
}
