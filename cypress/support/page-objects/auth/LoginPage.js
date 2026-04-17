// ─────────────────────────────────────────────────────────────────────────────
// LoginPage — Page Object for the Sauce Demo login screen
// ─────────────────────────────────────────────────────────────────────────────
import { BasePage } from '../base/BasePage';

export class LoginPage extends BasePage {
  // ── Selectors ─────────────────────────────────────────────────────────────
  selectors = {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    errorMessage: '[data-test="error"]',
    errorCloseBtn: '[data-test="error"] button',
    logo: '.login_logo',
  };

  // ── Actions ───────────────────────────────────────────────────────────────

  visit() {
    cy.visit('/', {
      // onBeforeLoad runs after the browser has navigated to saucedemo.com
      // (origin is valid) but before React's JS executes (no redirect yet).
      // Clearing storage here prevents a stale session-username key from
      // triggering a client-side redirect to /inventory.html.
      //
      // cy.clearAllSessionStorage() / cy.clearLocalStorage() are NOT used
      // here because they read the *current* page origin before the visit —
      // when the browser is on Cypress's blank page the origin is undefined,
      // causing "Cannot read properties of undefined (reading 'origin')".
      onBeforeLoad(win) {
        win.sessionStorage.clear();
        win.localStorage.clear();
        // Patch window.fetch to drop backtrace.io telemetry synchronously,
        // before the page script can fire those requests. This is a fallback
        // for the cy.intercept regex stub in case the intercept races the visit.
        const _fetch = win.fetch.bind(win);
        win.fetch = (url, ...args) => {
          if (url && url.toString().includes('backtrace.io')) {
            return Promise.resolve(new win.Response('', { status: 200 }));
          }
          return _fetch(url, ...args);
        };
      },
    });
    // Login button visible = React rendered the form = safe to interact.
    cy.get(this.selectors.loginButton, { timeout: 30000 }).should('be.visible');
    return this;
  }

  enterUsername(username) {
    this.getElement(this.selectors.usernameInput).clear().type(username);
    return this;
  }

  enterPassword(password) {
    this.getElement(this.selectors.passwordInput)
      .clear()
      .type(password, { log: false });
    return this;
  }

  clickLogin() {
    this.getElement(this.selectors.loginButton).click();
    return this;
  }

  /**
   * Full login flow in one method.
   * @param {string} username
   * @param {string} password
   */
  login(username, password) {
    return this.enterUsername(username).enterPassword(password).clickLogin();
  }

  dismissError() {
    this.getElement(this.selectors.errorCloseBtn).click();
    return this;
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  assertErrorMessage(message) {
    this.getElement(this.selectors.errorMessage)
      .should('be.visible')
      .and('contain.text', message);
    return this;
  }

  assertLoginPageVisible() {
    this.getElement(this.selectors.logo).should('be.visible');
    this.getElement(this.selectors.loginButton).should('be.visible');
    return this;
  }

  assertRedirectedToDashboard() {
    this.assertUrl('inventory.html');
    return this;
  }
}

export default new LoginPage();
