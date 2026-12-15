import { resolveApiBase } from '@/services/api/client'

export type SearchHit = {
  slug: string
  name: string
  description?: string
  icon_url?: string
}

type SearchApiResponse = {
  success: boolean
  message: string
  data?: SearchHit[]
}

export async function search(query: string): Promise<SearchHit[]> {
  const q = query.trim()
  if (!q || q.length < 3) {
    return []
  }

  const apiBase = resolveApiBase()
  const url = `${apiBase}/search?${new URLSearchParams({ q })}`
  const response = await fetch(url, { cache: 'no-store' })

  if (response.status === 404) {
    return []
  }

  if (!response.ok) {
    throw new Error(`Search API failed: ${response.status} ${response.statusText}`)
  }

  const body = (await response.json()) as SearchApiResponse

  if (!body.success || !Array.isArray(body.data)) {
    return []
  }

  return body.data
}

export async function getSuggestedSearchData(query: string): Promise<SearchHit[]> {
  const q = query.trim()
  if (!q || q.length < 3) {
    return []
  }

  const apiBase = resolveApiBase()
  const url = `${apiBase}/suggestedsearch?${new URLSearchParams({ q })}`

  const response = await fetch(url, { cache: 'no-store' })

  if (response.status === 404) {
    return []
  }

  if (!response.ok) {
    throw new Error(`Search API failed: ${response.status} ${response.statusText}`)
  }

  const body = (await response.json()) as SearchApiResponse

  if (!body.success || !Array.isArray(body.data)) {
    return []
  }

  return body.data
}