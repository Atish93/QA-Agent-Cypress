// ─────────────────────────────────────────────────────────────────────────────
// schemaValidator — JSON Schema validation helpers using AJV
// ─────────────────────────────────────────────────────────────────────────────
import Ajv from 'ajv';

const ajv = new Ajv({ allErrors: true });

/**
 * Validate a response body against a JSON Schema.
 * Throws an AssertionError with detailed messages on failure.
 *
 * @param {Object} body   - The API response body to validate
 * @param {Object} schema - A valid JSON Schema object
 *
 * @example
 * import { validateSchema } from '../../support/utils/schemaValidator';
 * import userSchema from '../../fixtures/api/schemas/user.schema.json';
 *
 * cy.apiGet('/users/2').then(({ body }) => {
 *   validateSchema(body.data, userSchema);
 * });
 */
export const validateSchema = (body, schema) => {
  const validate = ajv.compile(schema);
  const valid = validate(body);

  if (!valid) {
    const errors = ajv.errorsText(validate.errors);
    throw new Error(`Schema validation failed:\n${errors}`);
  }
};
