// ─────────────────────────────────────────────────────────────────────────────
// UI › Auth › Login
// Target: https://www.saucedemo.com
// ─────────────────────────────────────────────────────────────────────────────
import LoginPage from '../../../support/page-objects/auth/LoginPage';

describe('UI | Login', () => {
  let loginData;

  before(() => {
    cy.fixture('ui/login').then((data) => {
      loginData = data;
    });
  });

  // Navigate to login page and wait for the form before every test
  beforeEach(() => {
    LoginPage.visit();
  });

  // ── Positive Scenarios ────────────────────────────────────────────────────

  context('Positive Scenarios', () => {
    it('[SMOKE] should login successfully with valid credentials', () => {
      const { username, password } = loginData.validUser;

      LoginPage.enterUsername(username)
        .enterPassword(password)
        .clickLogin()
        .assertRedirectedToDashboard();
    });

    it('should display products on the inventory page after login', () => {
      const { username, password } = loginData.validUser;

      LoginPage.enterUsername(username).enterPassword(password).clickLogin();

      cy.get('.inventory_list').should('be.visible');
      cy.get('.inventory_item').should('have.length.greaterThan', 0);
    });
  });

  // ── Negative Scenarios ────────────────────────────────────────────────────

  context('Negative Scenarios', () => {
    it('should show error when username is missing', () => {
      LoginPage.enterPassword(loginData.validUser.password)
        .clickLogin()
        .assertErrorMessage(loginData.errorMessages.missingUsername);
    });

    it('should show error when password is missing', () => {
      LoginPage.enterUsername(loginData.validUser.username)
        .clickLogin()
        .assertErrorMessage(loginData.errorMessages.missingPassword);
    });

    it('should show error when both fields are empty', () => {
      LoginPage.clickLogin().assertErrorMessage(
        loginData.errorMessages.missingUsername
      );
    });

    it('should show error for invalid credentials', () => {
      const { username, password } = loginData.invalidUser;

      LoginPage.enterUsername(username)
        .enterPassword(password)
        .clickLogin()
        .assertErrorMessage(loginData.errorMessages.invalidCredentials);
    });

    it('should show error for locked out user', () => {
      const { username, password } = loginData.lockedUser;

      LoginPage.enterUsername(username)
        .enterPassword(password)
        .clickLogin()
        .assertErrorMessage(loginData.errorMessages.lockedOut);
    });

    it('should dismiss the error message when X is clicked', () => {
      LoginPage.clickLogin().dismissError();
      cy.get('[data-test="error"]').should('not.exist');
    });
  });

  // ── Logout ────────────────────────────────────────────────────────────────

  context('Logout', () => {
    it('should return to login page after logout', () => {
      const { username, password } = loginData.validUser;

      LoginPage.enterUsername(username).enterPassword(password).clickLogin();

      cy.get('#react-burger-menu-btn').click();
      cy.get('#logout_sidebar_link').click();

      LoginPage.assertLoginPageVisible();
    });
  });
});
