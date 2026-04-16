// ─────────────────────────────────────────────────────────────────────────────
// UserService — reusable methods for /users endpoints
// ─────────────────────────────────────────────────────────────────────────────
import { ENDPOINTS } from '../endpoints';

export const UserService = {
  /**
   * GET /users?page=N
   * @param {number} page
   */
  getUsers(page = 1) {
    return cy.apiGet(ENDPOINTS.USERS.BASE, { page });
  },

  /**
   * GET /users/:id
   * @param {number} id
   */
  getUserById(id) {
    return cy.apiGet(ENDPOINTS.USERS.BY_ID(id));
  },

  /**
   * POST /users
   * @param {string} name
   * @param {string} job
   */
  createUser(name, job) {
    return cy.apiPost(ENDPOINTS.USERS.BASE, { name, job });
  },

  /**
   * PUT /users/:id
   * @param {number} id
   * @param {string} name
   * @param {string} job
   */
  updateUser(id, name, job) {
    return cy.apiPut(ENDPOINTS.USERS.BY_ID(id), { name, job });
  },

  /**
   * PATCH /users/:id
   * @param {number} id
   * @param {Object} fields
   */
  patchUser(id, fields) {
    return cy.apiPatch(ENDPOINTS.USERS.BY_ID(id), fields);
  },

  /**
   * DELETE /users/:id
   * @param {number} id
   */
  deleteUser(id) {
    return cy.apiDelete(ENDPOINTS.USERS.BY_ID(id));
  },

  /**
   * GET /users/:id — id guaranteed to not exist (negative test helper)
   */
  getNonExistentUser() {
    return cy.apiGet(ENDPOINTS.USERS.BY_ID(9999));
  },
};
