// ─────────────────────────────────────────────────────────────────────────────
// API › Users — CRUD operations on /users
// Target: https://reqres.in/api
// ─────────────────────────────────────────────────────────────────────────────
import { UserService } from '../../../support/api/services/UserService';
import { DataGenerator } from '../../../support/utils/dataGenerator';
import { validateSchema } from '../../../support/utils/schemaValidator';

describe('API | Users', () => {
  let userData;

  before(() => {
    cy.fixture('api/users').then((data) => {
      userData = data;
    });
  });

  // ── GET Users (List) ──────────────────────────────────────────────────────

  context('GET /users', () => {
    it('[SMOKE] should return 200 and a list of users on page 1', () => {
      UserService.getUsers(1).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.data).to.be.an('array').and.not.be.empty;
        expect(response.body.page).to.eq(userData.pagination.page1.page);
        expect(response.body.per_page).to.eq(userData.pagination.page1.perPage);
        expect(response.body.total).to.eq(userData.pagination.page1.total);
        expect(response.body.total_pages).to.eq(
          userData.pagination.page1.totalPages
        );
      });
    });

    it('should return users on page 2', () => {
      UserService.getUsers(2).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.page).to.eq(2);
        expect(response.body.data).to.be.an('array').and.not.be.empty;
      });
    });

    it('should contain support info in list response', () => {
      UserService.getUsers(1).then((response) => {
        expect(response.body).to.have.property('support');
        expect(response.body.support).to.have.property('url');
        expect(response.body.support).to.have.property('text');
      });
    });
  });

  // ── GET Single User ───────────────────────────────────────────────────────

  context('GET /users/:id', () => {
    it('[SMOKE] should return 200 and correct user data for existing user', () => {
      const { id, expectedEmail, expectedFirstName, expectedLastName } =
        userData.existingUser;

      UserService.getUserById(id).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.data.id).to.eq(id);
        expect(response.body.data.email).to.eq(expectedEmail);
        expect(response.body.data.first_name).to.eq(expectedFirstName);
        expect(response.body.data.last_name).to.eq(expectedLastName);
      });
    });

    it('should match the user JSON schema', () => {
      UserService.getUserById(userData.existingUser.id).then((response) => {
        validateSchema(response.body.data, userData.schema);
      });
    });

    it('should return 404 for a non-existent user', () => {
      UserService.getNonExistentUser().then((response) => {
        expect(response.status).to.eq(404);
        expect(response.body).to.deep.equal({});
      });
    });
  });

  // ── POST — Create User ────────────────────────────────────────────────────

  context('POST /users', () => {
    it('[SMOKE] should create a user and return 201 with id and createdAt', () => {
      const { name, job } = userData.newUser;

      UserService.createUser(name, job).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.name).to.eq(name);
        expect(response.body.job).to.eq(job);
        expect(response.body).to.have.property('id').and.not.be.empty;
        expect(response.body).to.have.property('createdAt').and.not.be.empty;
      });
    });

    it('should create a user with random Faker data', () => {
      const user = DataGenerator.randomUser();

      UserService.createUser(user.name, user.job).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body.name).to.eq(user.name);
        expect(response.body.job).to.eq(user.job);
      });
    });
  });

  // ── PUT — Full Update ─────────────────────────────────────────────────────

  context('PUT /users/:id', () => {
    it('[SMOKE] should update a user and return 200 with updatedAt', () => {
      const { name, job } = userData.updatedUser;

      UserService.updateUser(userData.existingUser.id, name, job).then(
        (response) => {
          expect(response.status).to.eq(200);
          expect(response.body.name).to.eq(name);
          expect(response.body.job).to.eq(job);
          expect(response.body).to.have.property('updatedAt').and.not.be.empty;
        }
      );
    });
  });

  // ── PATCH — Partial Update ────────────────────────────────────────────────

  context('PATCH /users/:id', () => {
    it('should partially update a user and return 200 with updatedAt', () => {
      const { job } = userData.patchedUser;

      UserService.patchUser(userData.existingUser.id, { job }).then(
        (response) => {
          expect(response.status).to.eq(200);
          expect(response.body.job).to.eq(job);
          expect(response.body).to.have.property('updatedAt').and.not.be.empty;
        }
      );
    });
  });

  // ── DELETE ────────────────────────────────────────────────────────────────

  context('DELETE /users/:id', () => {
    it('[SMOKE] should delete a user and return 204 with empty body', () => {
      UserService.deleteUser(userData.existingUser.id).then((response) => {
        expect(response.status).to.eq(204);
        expect(response.body).to.be.empty;
      });
    });
  });
});
