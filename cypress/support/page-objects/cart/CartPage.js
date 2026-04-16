// ─────────────────────────────────────────────────────────────────────────────
// CartPage — Page Object for the Sauce Demo shopping cart
// ─────────────────────────────────────────────────────────────────────────────
import { BasePage } from '../base/BasePage';

export class CartPage extends BasePage {
  // ── Selectors ─────────────────────────────────────────────────────────────
  selectors = {
    pageTitle:       '.title',
    cartItem:        '.cart_item',
    cartItemName:    '.inventory_item_name',
    cartItemPrice:   '.inventory_item_price',
    removeBtn:       '[data-test^="remove"]',
    continueShopBtn: '[data-test="continue-shopping"]',
    checkoutBtn:     '[data-test="checkout"]',
  };

  // ── Actions ───────────────────────────────────────────────────────────────

  visit() {
    cy.visit('/cart.html');
    return this;
  }

  removeItem(productName) {
    cy.contains(this.selectors.cartItem, productName)
      .find(this.selectors.removeBtn)
      .click();
    return this;
  }

  continueShopping() {
    this.getElement(this.selectors.continueShopBtn).click();
    return this;
  }

  proceedToCheckout() {
    this.getElement(this.selectors.checkoutBtn).click();
    return this;
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  assertPageVisible() {
    this.getElement(this.selectors.pageTitle).should('contain.text', 'Your Cart');
    return this;
  }

  assertItemInCart(productName) {
    this.getElement(this.selectors.cartItemName).should('contain.text', productName);
    return this;
  }

  assertCartEmpty() {
    this.getElement(this.selectors.cartItem).should('not.exist');
    return this;
  }

  assertCartItemCount(count) {
    this.getElement(this.selectors.cartItem).should('have.length', count);
    return this;
  }
}

export default new CartPage();
