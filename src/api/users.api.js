import client from './client'

/**
 * GET /users/profile
 */
export const getProfile = () =>
  client.get('/users/profile').then((r) => r.data)

/**
 * PATCH /users/profile
 * @param {{ name: string }} data
 */
export const updateProfile = (data) =>
  client.patch('/users/profile', data).then((r) => r.data)
