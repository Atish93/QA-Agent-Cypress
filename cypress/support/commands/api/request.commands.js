// ─────────────────────────────────────────────────────────────────────────────
// API Request Commands — thin wrappers around cy.request with auth header injection
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Build the full API URL using explicit string concatenation.
 *
 * WHY: cy.request()'s `baseUrl` option follows standard URL resolution rules —
 * a path starting with "/" is treated as root-relative, which strips any path
 * segment from the base URL.
 *   e.g.  baseUrl='https://reqres.in/api'  +  url='/login'
 *         resolves to https://reqres.in/login  ← wrong (drops /api)
 *
 * Explicit concatenation is unambiguous and always produces the correct URL.
 */
const buildUrl = (endpoint) => {
  const base = Cypress.env('apiBaseUrl');
  if (!base) {
    throw new Error(
      'Cypress.env("apiBaseUrl") is not set. ' +
      'Ensure setupNodeEvents runs in cypress.config.js and returns config.'
    );
  }
  // Normalise: strip trailing slash from base, ensure leading slash on endpoint
  const normalBase     = base.replace(/\/$/, '');
  const normalEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${normalBase}${normalEndpoint}`;
};

/**
 * Generic API request with automatic Authorization header injection.
 *
 * @param {Object} options  - Same as cy.request options + optional `useAuth`
 * @param {boolean} options.useAuth  - Attach Bearer token from Cypress.env('authToken')
 *
 * @example
 * cy.apiRequest({ method: 'GET', url: '/users/2', useAuth: true })
 *   .its('status').should('eq', 200)
 */
Cypress.Commands.add('apiRequest', ({ useAuth = false, ...options }) => {
  const headers = { ...(options.headers || {}), 'Content-Type': 'application/json' };

  // reqres.in requires a free API key on every request (introduced 2024).
  // Register at https://reqres.in to get your key, then set it in .env as API_KEY=<key>.
  // The required header name is x-api-key (confirmed from https://reqres.in/docs).
  const apiKey = Cypress.env('api_key');
  if (apiKey) {
    headers['x-api-key'] = apiKey;
  }

  if (useAuth) {
    const token = Cypress.env('authToken');
    if (!token) throw new Error('authToken not set. Run cy.apiLogin() first.');
    headers['Authorization'] = `Bearer ${token}`;
  }

  return cy.request({
    failOnStatusCode: false,   // allow tests to assert on 4xx/5xx
    ...options,
    url: buildUrl(options.url), // always a fully-qualified URL — no ambiguous resolution
    headers,
  });
});

/**
 * GET request helper.
 * @example cy.apiGet('/users', { page: 2 })
 */
Cypress.Commands.add('apiGet', (endpoint, qs = {}, useAuth = false) => {
  return cy.apiRequest({ method: 'GET', url: endpoint, qs, useAuth });
});

/**
 * POST request helper.
 * @example cy.apiPost('/users', { name: 'Jane', job: 'QA' })
 */
Cypress.Commands.add('apiPost', (endpoint, body = {}, useAuth = false) => {
  return cy.apiRequest({ method: 'POST', url: endpoint, body, useAuth });
});

/**
 * PUT request helper.
 * @example cy.apiPut('/users/2', { name: 'Jane', job: 'Lead QA' })
 */
Cypress.Commands.add('apiPut', (endpoint, body = {}, useAuth = false) => {
  return cy.apiRequest({ method: 'PUT', url: endpoint, body, useAuth });
});

/**
 * PATCH request helper.
 * @example cy.apiPatch('/users/2', { job: 'Automation Lead' })
 */
Cypress.Commands.add('apiPatch', (endpoint, body = {}, useAuth = false) => {
  return cy.apiRequest({ method: 'PATCH', url: endpoint, body, useAuth });
});

/**
 * DELETE request helper.
 * @example cy.apiDelete('/users/2', true)
 */
Cypress.Commands.add('apiDelete', (endpoint, useAuth = false) => {
  return cy.apiRequest({ method: 'DELETE', url: endpoint, useAuth });
});
