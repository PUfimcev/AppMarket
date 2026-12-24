import { resolveApiBase } from '@/services/api/client'
import { cacheLife, cacheTag } from 'next/cache'
import { cache } from 'react'

type Image = {
  path: string | null
}


export type CategoryChild = {
  slug: string
  name: string
  description: string
  new_text: string
  icon_url?: string
  images?: Image[]
  parent_slug: string
  parent_name: string
}

export type Category = {
  slug: string
  name: string
  description: string
  new_text: string
  icon_url?: string
  images?: Image[]
  children?: CategoryChild[]
}

type CategoriesApiResponse = {
  success: boolean
  message: string
  data: Category[]
}

type CategoryApiResponse = {
  success: boolean
  message: string
  data: Category
}

export async function getCategories(): Promise<Category[]> {
  'use cache'

  cacheLife({ revalidate: 60, stale: 10 })
  cacheTag('categories')


  const apiBase = resolveApiBase()
  const response = await fetch(`${apiBase}/categories`, {
    next: { tags: ['categories'], revalidate: 60 },
  })

  if (!response.ok) {
    throw new Error(
      `Categories API failed: ${response.status} ${response.statusText} (${apiBase}/categories)`,
    )
  }

  const body = (await response.json()) as CategoriesApiResponse

  if (!body.success || !Array.isArray(body.data)) {
    throw new Error(
      `Categories API invalid payload: success=${body.success}, message=${body.message ?? 'n/a'}`,
    )
  }

  return body.data
}

/** One fetch per request when called from several Server Components (nav + home). */
export const getCategoriesCached = cache((): Promise<Category[]> => getCategories())

export async function getCategory(slug: string): Promise<Category | null> {
  'use cache'

  cacheLife({ revalidate: 60, stale: 10 })
  cacheTag(`category:${slug}`)

  const apiBase = resolveApiBase()
  const response = await fetch(`${apiBase}/${slug}`)

  if (!response.ok) {
    if (response.status === 404) {
      return null
    }
    throw new Error(
      `Category API failed: ${response.status} ${response.statusText} (${apiBase}/${slug})`,
    )
  }

  const body = (await response.json()) as CategoryApiResponse

  if (!body.success || !body.data) {
    throw new Error(
      `Category API invalid payload for "${slug}": success=${body.success}, message=${body.message ?? 'n/a'}`,
    )
  }

  return body.data
}

export const getCategoryCached = cache((slug: string): Promise<Category | null> => getCategory(slug))
