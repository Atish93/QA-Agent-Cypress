// ─────────────────────────────────────────────────────────────────────────────
// API Endpoints — single source of truth for all API routes
// Update paths here when the API changes — tests never hard-code URLs.
// ─────────────────────────────────────────────────────────────────────────────

export const ENDPOINTS = {
  AUTH: {
    LOGIN:    '/login',
    REGISTER: '/register',
  },

  USERS: {
    BASE:      '/users',
    BY_ID:     (id) => `/users/${id}`,
    UNKNOWN:   '/unknown',
    UNKNOWN_ID:(id) => `/unknown/${id}`,
  },
};
