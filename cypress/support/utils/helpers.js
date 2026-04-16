// ─────────────────────────────────────────────────────────────────────────────
// helpers — generic utility functions used across the framework
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Return the base URL for UI tests based on current environment.
 */
export const getUiBaseUrl = () => {
  const env = Cypress.env('environment') || 'development';
  return Cypress.env('ui_base_url')[env];
};

/**
 * Return the base URL for API tests based on current environment.
 */
export const getApiBaseUrl = () => Cypress.env('apiBaseUrl');

/**
 * Format a price string to a float.
 * @param {string} priceStr  e.g. "$29.99"
 * @returns {number}
 */
export const parsePrice = (priceStr) => parseFloat(priceStr.replace('$', ''));

/**
 * Assert that an array of price strings is sorted in ascending order.
 * @param {string[]} prices
 */
export const assertPriceAscending = (prices) => {
  const nums = prices.map(parsePrice);
  expect(nums).to.deep.equal([...nums].sort((a, b) => a - b));
};

/**
 * Assert that an array of price strings is sorted in descending order.
 * @param {string[]} prices
 */
export const assertPriceDescending = (prices) => {
  const nums = prices.map(parsePrice);
  expect(nums).to.deep.equal([...nums].sort((a, b) => b - a));
};

/**
 * Assert that an API response body matches expected properties.
 * @param {Object} body     - The actual response body
 * @param {Object} expected - Key-value pairs to assert
 */
export const assertResponseBody = (body, expected) => {
  Object.entries(expected).forEach(([key, value]) => {
    expect(body).to.have.property(key, value);
  });
};

/**
 * Build a test tag string for use in Cypress test titles.
 * @example tagTest('smoke') => '[SMOKE]'
 */
export const tagTest = (tag) => `[${tag.toUpperCase()}]`;
