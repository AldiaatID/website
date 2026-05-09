import type { Content } from './types'

const RAW_BASE = (import.meta.env.VITE_API_URL ?? 'http://localhost:8000') as string
export const API_BASE = RAW_BASE.replace(/\/$/, '')

const TOKEN_KEY = 'portfolio.admin.token'

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function setToken(token: string | null): void {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    // ignore quota / privacy-mode failures
  }
}

export function clearToken(): void {
  setToken(null)
}

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

async function request<T>(
  path: string,
  init: RequestInit = {},
  authed = false,
): Promise<T> {
  const headers = new Headers(init.headers)
  headers.set('Content-Type', 'application/json')
  if (authed) {
    const token = getToken()
    if (!token) throw new ApiError(401, 'Belum login')
    headers.set('Authorization', `Bearer ${token}`)
  }

  const res = await fetch(`${API_BASE}${path}`, { ...init, headers })
  if (!res.ok) {
    let detail = res.statusText
    try {
      const body = await res.json()
      if (body && typeof body.detail === 'string') detail = body.detail
    } catch {
      // ignore non-JSON error bodies
    }
    if (res.status === 401) clearToken()
    throw new ApiError(res.status, detail)
  }
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}

export type ContentResponse = { data: Content; updated_at: string | null }

export function fetchContent(): Promise<ContentResponse> {
  return request<ContentResponse>('/api/content')
}

export function saveContent(data: Content): Promise<ContentResponse> {
  return request<ContentResponse>(
    '/api/content',
    { method: 'PUT', body: JSON.stringify(data) },
    true,
  )
}

export function resetContent(): Promise<ContentResponse> {
  return request<ContentResponse>(
    '/api/content/reset',
    { method: 'POST' },
    true,
  )
}

export async function login(password: string): Promise<void> {
  const res = await request<{ access_token: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  })
  setToken(res.access_token)
}

export async function verifyToken(): Promise<boolean> {
  if (!getToken()) return false
  try {
    await request<{ ok: boolean }>('/api/auth/verify', {}, true)
    return true
  } catch {
    return false
  }
}
