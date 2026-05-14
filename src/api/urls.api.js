import client from "./client";

/**
 * POST /urls — works for both guest and authenticated users
 * @param {{ baseUrl: string, expiresAt?: string, allowDuplicate?: boolean, customCode?: string }} data
 */
export const createUrl = (data) =>
  client.post("/urls", data).then((r) => r.data);

/**
 * GET /urls/:shortCode — owner only
 * @param {string} shortCode
 */
export const getUrlDetails = (shortCode) =>
  client.get(`/urls/${shortCode}`).then((r) => r.data);

/**
 * GET /urls — paginated list for authenticated user
 * @param {{ status?: string, page?: number, size?: number }} params
 */
export const listUrls = (params) =>
  client.get("/urls", { params }).then((r) => r.data);

/**
 * PATCH /urls/:id/disable
 * @param {string} id — UUID
 */
export const disableUrl = (id) =>
  client.patch(`/urls/${id}/disable`).then((r) => r.data);

/**
 * PATCH /urls/:id/enable
 * @param {string} id — UUID
 */
export const enableUrl = (id) =>
  client.patch(`/urls/${id}/enable`).then((r) => r.data);

/**
 * DELETE /urls/:id
 * @param {string} id — UUID
 */
export const deleteUrl = (id) =>
  client.delete(`/urls/${id}`).then((r) => r.data);
export const updateExpiration = (id, data) =>
  client.patch(`/urls/${id}/expiration`, data).then((r) => r.data);
