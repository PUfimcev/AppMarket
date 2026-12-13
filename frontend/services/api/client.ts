export function resolveApiBase(): string {
  const fromEnv = process.env.API_URL?.replace(/\/$/, '')
  if (fromEnv) {
    return fromEnv
  }
  if (process.env.NEXT_PUBLIC_API_URL === '/api') {
    return 'http://nginx/api'
  }
  return 'http://localhost/api'
}