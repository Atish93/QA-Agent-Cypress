// ─────────────────────────────────────────────────────────────────────────────
// UI › Cart
// Target: https://www.saucedemo.com/cart.html
// ─────────────────────────────────────────────────────────────────────────────
import InventoryPage from '../../../support/page-objects/inventory/InventoryPage';
import CartPage from '../../../support/page-objects/cart/CartPage';

describe('UI | Cart', () => {
  let inventoryData;

  before(() => {
    cy.fixture('ui/inventory').then((data) => {
      inventoryData = data;
    });
  });

  beforeEach(() => {
    cy.uiLogin();
  });

  // ── Cart Contents ─────────────────────────────────────────────────────────

  context('Cart Contents', () => {
    it('[SMOKE] should display added products in the cart', () => {
      const product = inventoryData.products[0];

      InventoryPage.addProductToCart(product.name).clickCartIcon();

      CartPage.assertPageVisible()
        .assertItemInCart(product.name)
        .assertCartItemCount(1);
    });

    it('should display all added products in the cart', () => {
      inventoryData.products.forEach((p) =>
        InventoryPage.addProductToCart(p.name)
      );

      InventoryPage.clickCartIcon();

      CartPage.assertCartItemCount(inventoryData.products.length);
    });

    it('should display an empty cart when no products are added', () => {
      InventoryPage.clickCartIcon();
      CartPage.assertPageVisible().assertCartEmpty();
    });
  });

  // ── Cart Actions ──────────────────────────────────────────────────────────

  context('Cart Actions', () => {
    it('should remove a product from the cart', () => {
      const product = inventoryData.products[0];

      InventoryPage.addProductToCart(product.name).clickCartIcon();

      CartPage.assertItemInCart(product.name)
        .removeItem(product.name)
        .assertCartEmpty();
    });

    it('should navigate back to inventory when "Continue Shopping" is clicked', () => {
      InventoryPage.clickCartIcon();
      CartPage.continueShopping();

      InventoryPage.assertPageVisible();
    });

    it('[SMOKE] should navigate to checkout when "Checkout" is clicked', () => {
      const product = inventoryData.products[0];

      InventoryPage.addProductToCart(product.name).clickCartIcon();

      CartPage.proceedToCheckout();

      cy.assertOnPage('checkout-step-one');
    });
  });
});
