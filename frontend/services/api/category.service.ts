import { cacheLife } from 'next/cache'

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

  cacheLife({ revalidate: 10, stale: 10, expire: 300 })

  const response = await fetch(`${process.env.API_URL}/categories`, {
    next: { revalidate: 10 },
  })

  if (!response.ok) {
    return []
  }

  const body = (await response.json()) as CategoriesApiResponse

  if (!body.success || !Array.isArray(body.data)) {
    return []
  }

  return body.data
}
export async function getCategory(slug: string): Promise<Category | null> {
  'use cache'

  cacheLife({ revalidate: 10, stale: 10, expire:3100 })

  const response = await fetch(`${process.env.API_URL}/${slug}`, {
    next: { revalidate: 10 },
  })

  if (!response.ok) {
    return null
  }

  const body = (await response.json()) as CategoryApiResponse

  if (!body.success || !body.data) {
    return null
  }

  return body.data
}
