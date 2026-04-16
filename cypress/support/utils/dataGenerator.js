// ─────────────────────────────────────────────────────────────────────────────
// dataGenerator — dynamic test data using @faker-js/faker
// ─────────────────────────────────────────────────────────────────────────────
import { faker } from '@faker-js/faker';

export const DataGenerator = {
  /**
   * Generate a random user payload for API creation tests.
   */
  randomUser() {
    return {
      name: faker.person.fullName(),
      job:  faker.person.jobTitle(),
    };
  },

  /**
   * Generate a random email address.
   */
  randomEmail() {
    return faker.internet.email();
  },

  /**
   * Generate a secure random password.
   * @param {number} length
   */
  randomPassword(length = 12) {
    return faker.internet.password({ length, memorable: false });
  },

  /**
   * Generate a random integer between min and max (inclusive).
   */
  randomInt(min = 1, max = 100) {
    return faker.number.int({ min, max });
  },

  /**
   * Generate a random future date as ISO string.
   */
  futureDate() {
    return faker.date.future().toISOString();
  },

  /**
   * Generate a random past date as ISO string.
   */
  pastDate() {
    return faker.date.past().toISOString();
  },

  /**
   * Generate a random product name (for cart / checkout tests).
   */
  productName() {
    return faker.commerce.productName();
  },
};
