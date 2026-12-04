import type { MetadataRoute } from 'next'
import { getCategories } from '@/services/api/category.service'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categories = await getCategories()

  const categoryEntries: MetadataRoute.Sitemap = categories.flatMap((category) => {
    const parent = {
      url: `${siteUrl}/${category.slug}`,
      lastModified: new Date(),
    }

    const children =
      category.children?.map((child) => ({
        url: `${siteUrl}/${child.slug}`,
        lastModified: new Date(),
      })) ?? []

    return [parent, ...children]
  })

  return [{ url: `${siteUrl}/`, lastModified: new Date() }, ...categoryEntries]
}