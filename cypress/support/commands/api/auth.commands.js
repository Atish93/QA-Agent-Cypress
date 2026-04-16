// ─────────────────────────────────────────────────────────────────────────────
// API Auth Commands
// ─────────────────────────────────────────────────────────────────────────────
import { ENDPOINTS } from '../../api/endpoints';

/**
 * Authenticate against the API and store the token in Cypress.env('authToken').
 * Call this in a beforeEach / before hook for suites that need auth.
 *
 * @example
 * before(() => cy.apiLogin());
 * before(() => cy.apiLogin('user@example.com', 'password123'));
 */
Cypress.Commands.add('apiLogin', (email, password) => {
  const body = {
    email:    email    || Cypress.env('api_email'),
    password: password || Cypress.env('api_password'),
  };

  cy.apiPost(ENDPOINTS.AUTH.LOGIN, body).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body).to.have.property('token');
    // Store token for subsequent cy.apiRequest({ useAuth: true }) calls
    Cypress.env('authToken', response.body.token);
    cy.log(`API Token stored: ${response.body.token}`);
  });
});

/**
 * Clear the stored API token.
 * @example cy.apiLogout()
 */
Cypress.Commands.add('apiLogout', () => {
  Cypress.env('authToken', null);
});
