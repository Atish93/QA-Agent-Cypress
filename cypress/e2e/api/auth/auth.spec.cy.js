// ─────────────────────────────────────────────────────────────────────────────
// API › Auth — /login & /register
// Target: https://reqres.in/api
// ─────────────────────────────────────────────────────────────────────────────
import { AuthService } from '../../../support/api/services/AuthService';

describe('API | Auth', () => {
  let authData;

  before(() => {
    cy.fixture('api/auth').then((data) => {
      authData = data;
    });
  });

  // ── Login ─────────────────────────────────────────────────────────────────

  context('POST /login', () => {
    context('Positive Scenarios', () => {
      it('[SMOKE] should return 200 and a token for valid credentials', () => {
        AuthService.login(
          authData.validLogin.email,
          authData.validLogin.password
        ).then((response) => {
          expect(response.status).to.eq(200);
          expect(response.body).to.have.property('token').and.not.be.empty;
        });
      });

      it('should return a non-empty string token', () => {
        AuthService.login(
          authData.validLogin.email,
          authData.validLogin.password
        )
          .its('body.token')
          .should('be.a', 'string')
          .and('have.length.greaterThan', 0);
      });
    });

    context('Negative Scenarios', () => {
      it('should return 400 when password is missing', () => {
        AuthService.loginMissingPassword(authData.missingPassword.email).then(
          (response) => {
            expect(response.status).to.eq(400);
            expect(response.body.error).to.eq(
              authData.expectedErrors.missingPassword
            );
          }
        );
      });

      it('should return 400 for user not found', () => {
        AuthService.login(
          authData.invalidLogin.email,
          authData.invalidLogin.password
        ).then((response) => {
          expect(response.status).to.eq(400);
          expect(response.body).to.have.property('error');
        });
      });
    });
  });

  // ── Register ──────────────────────────────────────────────────────────────

  context('POST /register', () => {
    context('Positive Scenarios', () => {
      it('[SMOKE] should return 200 with id and token on valid registration', () => {
        AuthService.register(
          authData.validRegister.email,
          authData.validRegister.password
        ).then((response) => {
          expect(response.status).to.eq(200);
          expect(response.body).to.have.property('id');
          expect(response.body).to.have.property('token').and.not.be.empty;
        });
      });
    });

    context('Negative Scenarios', () => {
      it('should return 400 when password is missing on registration', () => {
        AuthService.registerMissingPassword(authData.validRegister.email).then(
          (response) => {
            expect(response.status).to.eq(400);
            expect(response.body.error).to.eq(
              authData.expectedErrors.missingPassword
            );
          }
        );
      });
    });
  });
});
