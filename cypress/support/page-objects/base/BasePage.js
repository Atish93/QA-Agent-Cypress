// ─────────────────────────────────────────────────────────────────────────────
// BasePage — shared behaviours inherited by all Page Objects
// ─────────────────────────────────────────────────────────────────────────────

export class BasePage {
  /**
   * Navigate to this page's route.
   * Override in subclasses.
   */
  visit() {
    throw new Error('visit() must be implemented by the page object subclass.');
  }

  /**
   * Return a Cypress chainable for a selector.
   * @param {string} selector
   */
  getElement(selector) {
    return cy.get(selector);
  }

  /**
   * Return a Cypress chainable filtered by data-test attribute.
   * @param {string} testId
   */
  getByTestId(testId) {
    return cy.get(`[data-test="${testId}"]`);
  }

  /**
   * Assert the current URL contains the page's expected path segment.
   * @param {string} urlPart
   */
  assertUrl(urlPart) {
    cy.url().should('include', urlPart);
    return this;
  }

  /**
   * Assert page title matches.
   * @param {string} title
   */
  assertTitle(title) {
    cy.title().should('eq', title);
    return this;
  }

  /**
   * Wait for the page to finish loading.
   */
  waitForLoad() {
    cy.document().its('readyState').should('eq', 'complete');
    return this;
  }
}
