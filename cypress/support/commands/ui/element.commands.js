// ─────────────────────────────────────────────────────────────────────────────
// UI Element Interaction Commands
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Type into a field after clearing it first.
 * @example cy.typeInto('[data-test="first-name"]', 'John')
 */
Cypress.Commands.add('typeInto', (selector, text) => {
  cy.get(selector).clear().type(text);
});

/**
 * Select a dropdown option by visible text.
 * @example cy.selectOption('[data-test="sort"]', 'Price (low to high)')
 */
Cypress.Commands.add('selectOption', (selector, option) => {
  cy.get(selector).select(option);
});

/**
 * Assert element is visible and contains text.
 * @example cy.assertVisible('[data-test="error"]', 'Epic sadface')
 */
Cypress.Commands.add('assertVisible', (selector, text) => {
  const el = cy.get(selector).should('be.visible');
  if (text) el.and('contain.text', text);
});

/**
 * Assert element does NOT exist in the DOM.
 * @example cy.assertNotExists('.loading-spinner')
 */
Cypress.Commands.add('assertNotExists', (selector) => {
  cy.get(selector).should('not.exist');
});

/**
 * Click element after verifying it is enabled.
 * @example cy.clickWhenEnabled('[data-test="checkout-button"]')
 */
Cypress.Commands.add('clickWhenEnabled', (selector) => {
  cy.get(selector).should('be.enabled').click();
});

/**
 * Scroll element into view and click.
 * @example cy.scrollAndClick('[data-test="add-to-cart-sauce-labs-backpack"]')
 */
Cypress.Commands.add('scrollAndClick', (selector) => {
  cy.get(selector).scrollIntoView().click();
});
