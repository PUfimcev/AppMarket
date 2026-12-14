export function resolveApiBase(): string {
  if (typeof window === 'undefined') {
    return (process.env.API_URL ?? 'http://nginx/api').replace(/\/$/, '')
  }
  return (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost/api').replace(/\/$/, '')
}
