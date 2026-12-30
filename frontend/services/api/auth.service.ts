import { resolveApiBase } from '@/services/api/client'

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

function getOrigin(apiBase: string): string {
  return apiBase.replace(/\/api\/?$/, '') || ''
}

export async function ensureSanctumCsrf(apiBase: string): Promise<void> {
  const origin = getOrigin(apiBase)

  await fetch(`${origin}/sanctum/csrf-cookie`, {
    credentials: 'include',
    cache: 'no-store',
  })
}

async function readApiResponse(response: Response): Promise<ApiResponse> {
  const body = (await response.json().catch(() => null)) as ApiResponse | null
  const message = body?.message || `Request failed (${response.status})`

  if (!response.ok || !body?.success) {
    throw new Error(message)
  }

  return body
}

export async function verifyEmail(
  id: string,
  hash: string,
  expires: string,
  signature: string,
): Promise<ApiResponse> {
  const apiBase = resolveApiBase()
  const qs = new URLSearchParams({ expires, signature }).toString()
  const url = `${apiBase}/email/verify/${encodeURIComponent(id)}/${encodeURIComponent(hash)}?${qs}`
  const response = await fetch(url, { cache: 'no-store' })

  return readApiResponse(response)
}

/** Requires an active Sanctum session (user logged in). */
export async function resendVerificationEmail(): Promise<ApiResponse> {
  const apiBase = resolveApiBase()
  await ensureSanctumCsrf(apiBase)

  const headers: HeadersInit = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  }
  const xsrf = xsrfTokenFromCookie()
  if (xsrf) {
    headers['X-XSRF-TOKEN'] = xsrf
  }

  const response = await fetch(`${apiBase}/auth/email/resend`, {
    method: 'POST',
    credentials: 'include',
    headers,
    cache: 'no-store',
  })

  return readApiResponse(response)
}