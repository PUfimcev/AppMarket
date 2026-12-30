export type ApiResponse = {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

export function xsrfTokenFromCookie(): string | null {
  if (typeof document === 'undefined') {
    return null
  }
  const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

export function getOrigin(apiBase: string): string {
  return apiBase.replace(/\/api\/?$/, '') || ''
}

export async function ensureSanctumCsrf(apiBase: string): Promise<void> {
  const origin = getOrigin(apiBase)

  await fetch(`${origin}/sanctum/csrf-cookie`, {
    credentials: 'include',
    cache: 'no-store',
  })
}

export async function parseApiResponse(response: Response): Promise<ApiResponse> {
  const body = (await response.json().catch(() => null)) as ApiResponse | null
  return (
    body ?? {
      success: false,
      message: `Request failed (${response.status})`,
    }
  )
}

export async function readApiResponse(response: Response): Promise<ApiResponse> {
  const body = await parseApiResponse(response)
  const message = body.message || `Request failed (${response.status})`

  if (!response.ok || !body.success) {
    throw new Error(message)
  }

  return body
}