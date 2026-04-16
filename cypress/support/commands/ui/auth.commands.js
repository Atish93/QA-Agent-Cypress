// ─────────────────────────────────────────────────────────────────────────────
// UI Auth Commands
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Login via the UI login form, using cy.session() to cache the session.
 * The browser session (cookies + localStorage) is restored on subsequent calls
 * with the same credentials — no repeated round-trips through the login form.
 *
 * @example cy.uiLogin()                              // uses env credentials
 * @example cy.uiLogin('locked_out_user', 'secret_sauce')
 */
Cypress.Commands.add('uiLogin', (username, password) => {
  const user = username || Cypress.env('ui_username');
  const pass = password || Cypress.env('ui_password');

  cy.session(
    // Session ID — unique per credential pair so each user gets its own cache
    [user, pass],
    () => {
      cy.visit('/');
      cy.get('[data-test="username"]').clear().type(user);
      cy.get('[data-test="password"]').clear().type(pass, { log: false });
      cy.get('[data-test="login-button"]').click();
      // Wait for successful login before Cypress snapshots the session
      cy.url().should('include', 'inventory.html');
    },
    {
      cacheAcrossSpecs: true,
      validate() {
        // Saucedemo stores the logged-in username in sessionStorage.
        // If this key is missing the cached session is stale — Cypress will
        // automatically re-run the setup function above.
        cy.window()
          .its('sessionStorage')
          .invoke('getItem', 'session-username')
          .should('not.be.null');
      },
    }
  );

  // cy.session() leaves the browser on about:blank after restoring a cached
  // session. Always navigate to the app so every test starts on a real page.
  cy.visit('/inventory.html');
});

/**
 * Login bypassing the UI — injects the session cookie/localStorage token directly.
 * Useful for tests that need a logged-in state but don't want to test login itself.
 * @example cy.loginByToken()
 */
Cypress.Commands.add('loginByToken', (token) => {
  window.localStorage.setItem('auth_token', token || 'test-session-token');
  cy.visit('/inventory.html');
});

/**
 * Logout via the UI burger menu.
 * @example cy.uiLogout()
 */
Cypress.Commands.add('uiLogout', () => {
  cy.get('#react-burger-menu-btn').click();
  cy.get('#logout_sidebar_link').click();
  cy.url().should('include', '/');
});
