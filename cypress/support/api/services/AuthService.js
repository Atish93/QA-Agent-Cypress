// ─────────────────────────────────────────────────────────────────────────────
// AuthService — reusable methods for /login and /register endpoints
// ─────────────────────────────────────────────────────────────────────────────
import { ENDPOINTS } from '../endpoints';

export const AuthService = {
  /**
   * POST /login
   * @param {string} email
   * @param {string} password
   * @returns Cypress.Chainable<Response>
   */
  login(email, password) {
    return cy.apiPost(ENDPOINTS.AUTH.LOGIN, { email, password });
  },

  /**
   * POST /login with missing password (negative test helper)
   * @param {string} email
   */
  loginMissingPassword(email) {
    return cy.apiPost(ENDPOINTS.AUTH.LOGIN, { email });
  },

  /**
   * POST /register
   * @param {string} email
   * @param {string} password
   */
  register(email, password) {
    return cy.apiPost(ENDPOINTS.AUTH.REGISTER, { email, password });
  },

  /**
   * POST /register with missing password (negative test helper)
   * @param {string} email
   */
  registerMissingPassword(email) {
    return cy.apiPost(ENDPOINTS.AUTH.REGISTER, { email });
  },
};
