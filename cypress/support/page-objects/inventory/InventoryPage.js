// ─────────────────────────────────────────────────────────────────────────────
// InventoryPage — Page Object for the Sauce Demo products / inventory screen
// ─────────────────────────────────────────────────────────────────────────────
import { BasePage } from '../base/BasePage';

export class InventoryPage extends BasePage {
  // ── Selectors ─────────────────────────────────────────────────────────────
  selectors = {
    pageTitle:        '.title',
    productList:      '.inventory_list',
    productItem:      '.inventory_item',
    productName:      '.inventory_item_name',
    productPrice:     '.inventory_item_price',
    productDesc:      '.inventory_item_desc',
    addToCartBtn:     '[data-test^="add-to-cart"]',
    removeBtn:        '[data-test^="remove"]',
    cartBadge:        '.shopping_cart_badge',
    cartIcon:         '.shopping_cart_link',
    sortDropdown:     '[data-test="product_sort_container"]',
    burgerMenu:       '#react-burger-menu-btn',
    logoutLink:       '#logout_sidebar_link',
  };

  // ── Actions ───────────────────────────────────────────────────────────────

  visit() {
    cy.visit('/inventory.html');
    return this;
  }

  addProductToCart(productName) {
    cy.contains(this.selectors.productItem, productName)
      .find(this.selectors.addToCartBtn)
      .click();
    return this;
  }

  removeProductFromCart(productName) {
    cy.contains(this.selectors.productItem, productName)
      .find(this.selectors.removeBtn)
      .click();
    return this;
  }

  sortProductsBy(optionText) {
    this.getElement(this.selectors.sortDropdown).select(optionText);
    return this;
  }

  clickCartIcon() {
    this.getElement(this.selectors.cartIcon).click();
    return this;
  }

  openBurgerMenu() {
    this.getElement(this.selectors.burgerMenu).click();
    return this;
  }

  logout() {
    this.openBurgerMenu();
    this.getElement(this.selectors.logoutLink).click();
    return this;
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  assertPageVisible() {
    this.getElement(this.selectors.pageTitle).should('be.visible').and('contain.text', 'Products');
    return this;
  }

  assertCartBadgeCount(count) {
    if (count === 0) {
      this.getElement(this.selectors.cartBadge).should('not.exist');
    } else {
      this.getElement(this.selectors.cartBadge).should('have.text', String(count));
    }
    return this;
  }

  assertProductCount(count) {
    this.getElement(this.selectors.productItem).should('have.length', count);
    return this;
  }

  /**
   * Assert products are sorted by price ascending.
   */
  assertPriceSortedAscending() {
    const prices = [];
    this.getElement(this.selectors.productPrice).each(($el) => {
      prices.push(parseFloat($el.text().replace('$', '')));
    }).then(() => {
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
    return this;
  }
}

export default new InventoryPage();
