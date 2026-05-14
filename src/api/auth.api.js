import client from './client'

/**
 * POST /auth/signup
 * @param {{ name: string, email: string, password: string }} data
 */
export const signup = (data) =>
  client.post('/auth/signup', data).then((r) => r.data)

/**
 * POST /auth/login
 * @param {{ email: string, password: string }} data
 * @returns {{ token: string, expiresIn: string }}
 */
export const login = (data) =>
  client.post('/auth/login', data).then((r) => r.data)
