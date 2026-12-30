import { resolveApiBase } from '@/services/api/client'
import type { LoginInput, SignUpInput } from '@/services/auth/auth-schemas'
import {
  ApiResponse,
  ensureSanctumCsrf,
  parseApiResponse,
  readApiResponse,
  xsrfTokenFromCookie,
} from '@/services/helpers/AuthHelper'

async function statefulJsonPost(
  path: string,
  body: Record<string, unknown>,
): Promise<{ response: Response; body: ApiResponse }> {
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

  const response = await fetch(`${apiBase}${path}`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify(body),
    cache: 'no-store',
  })

  const parsed = await parseApiResponse(response)
  return { response, body: parsed }
}

export async function loginUser(input: LoginInput): Promise<ApiResponse> {
  const { response, body } = await statefulJsonPost('/auth/login', {
    email: input.email,
    password: input.password,
    remember: input.remember ?? false,
  })

  if (!response.ok || !body.success) {
    return body
  }

  return body
}

export async function registerUser(input: SignUpInput): Promise<ApiResponse> {
  const { response, body } = await statefulJsonPost('/auth/register', { ...input })

  if (!response.ok || !body.success) {
    return body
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
  const { response, body } = await statefulJsonPost('/auth/email/resend', {})

  if (!response.ok || !body.success) {
    throw new Error(body.message || `Request failed (${response.status})`)
  }

  return body
}