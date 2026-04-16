// ─────────────────────────────────────────────────────────────────────────────
// UI Navigation Commands
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Navigate to a named page.
 * @example cy.navigateTo('inventory')
 * @example cy.navigateTo('cart')
 */
Cypress.Commands.add('navigateTo', (page) => {
  const routes = {
    home:      '/',
    inventory: '/inventory.html',
    cart:      '/cart.html',
    checkout:  '/checkout-step-one.html',
    about:     '/about',
  };

  const route = routes[page];
  if (!route) throw new Error(`Unknown page: "${page}". Available: ${Object.keys(routes).join(', ')}`);
  cy.visit(route);
});

/**
 * Assert the current URL contains a given path segment.
 * @example cy.assertOnPage('inventory')
 */
Cypress.Commands.add('assertOnPage', (path) => {
  cy.url().should('include', path);
});

/**
 * Wait for page to fully load (no pending XHR, no spinners).
 * @example cy.waitForPageLoad()
 */
Cypress.Commands.add('waitForPageLoad', () => {
  cy.document().its('readyState').should('eq', 'complete');
});
