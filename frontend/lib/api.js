const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'

const TOKEN_KEY = 'auth_token'
const USER_KEY = 'auth_user'

function normalizeProgram(program) {
  return {
    ...program,
    outcomes: Array.isArray(program?.outcomes) ? program.outcomes : [],
    curriculum: Array.isArray(program?.curriculum) ? program.curriculum : [],
    delivery: Array.isArray(program?.delivery) ? program.delivery : [],
  }
}

export async function fetchPrograms() {
  const response = await fetch(`${API_BASE_URL}/programs`)

  if (!response.ok) {
    throw new Error('Failed to fetch programs')
  }

  const data = await response.json()

  if (!Array.isArray(data)) {
    return []
  }

  return data.map(normalizeProgram)
}

export async function fetchProgramBySlug(slug) {
  const response = await fetch(`${API_BASE_URL}/programs/${slug}`)

  if (!response.ok) {
    throw new Error('Failed to fetch program')
  }

  const data = await response.json()

  return normalizeProgram(data)
}

async function postJson(path, payload, token) {
  return requestJson(path, {
    method: 'POST',
    token,
    payload,
  })
}

async function requestJson(path, { method = 'GET', token, payload } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(payload ? { body: JSON.stringify(payload) } : {}),
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const message = data?.message || 'Request failed'
    throw new Error(message)
  }

  return data
}

export async function login(credentials) {
  const data = await postJson('/auth/login', credentials)
  persistAuth(data)
  return data
}

export async function register(payload) {
  const data = await postJson('/auth/register', payload)
  persistAuth(data)
  return data
}

export async function logout() {
  const token = getAuthToken()

  if (token) {
    await postJson('/auth/logout', {}, token).catch(() => {})
  }

  clearAuth()
}

export async function fetchMyProfile() {
  const token = getAuthToken()

  if (!token) {
    throw new Error('Not authenticated')
  }

  const user = await requestJson('/auth/me', { method: 'GET', token })
  persistAuth({ access_token: token, user })
  return user
}

export async function updateMyProfile(payload) {
  const token = getAuthToken()

  if (!token) {
    throw new Error('Not authenticated')
  }

  const data = await requestJson('/auth/me', {
    method: 'PUT',
    token,
    payload,
  })

  persistAuth(data)
  return data
}

export function persistAuth(data) {
  if (typeof window === 'undefined') return

  if (data?.access_token) {
    localStorage.setItem(TOKEN_KEY, data.access_token)
  }

  if (data?.user) {
    localStorage.setItem(USER_KEY, JSON.stringify(data.user))
  }

  window.dispatchEvent(new Event('auth-changed'))
}

export function getAuthToken() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_KEY)
}

export function getAuthUser() {
  if (typeof window === 'undefined') return null

  const raw = localStorage.getItem(USER_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function clearAuth() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
  window.dispatchEvent(new Event('auth-changed'))
}

export { API_BASE_URL }
