// ─────────────────────────────────────────────────────────────────────────────
// UI › Inventory / Product Listing
// Target: https://www.saucedemo.com/inventory.html
// ─────────────────────────────────────────────────────────────────────────────
import InventoryPage from '../../../support/page-objects/inventory/InventoryPage';
import CartPage from '../../../support/page-objects/cart/CartPage';

describe('UI | Inventory', () => {
  let inventoryData;

  before(() => {
    cy.fixture('ui/inventory').then((data) => {
      inventoryData = data;
    });
  });

  beforeEach(() => {
    cy.uiLogin();
    InventoryPage.assertPageVisible();
  });

  // ── Product Display ───────────────────────────────────────────────────────

  context('Product Display', () => {
    it('[SMOKE] should display 6 products on the inventory page', () => {
      InventoryPage.assertProductCount(inventoryData.totalProducts);
    });

    it('should show product name, price and description for each item', () => {
      cy.get('.inventory_item').each(($item) => {
        cy.wrap($item).find('.inventory_item_name').should('not.be.empty');
        cy.wrap($item).find('.inventory_item_price').should('not.be.empty');
        cy.wrap($item).find('.inventory_item_desc').should('not.be.empty');
      });
    });
  });

  // ── Sorting ───────────────────────────────────────────────────────────────

  context('Product Sorting', () => {
    it('should sort products by Name A→Z', () => {
      InventoryPage.sortProductsBy('Name (A to Z)');

      const names = [];
      cy.get('.inventory_item_name')
        .each(($el) => {
          names.push($el.text());
        })
        .then(() => {
          expect(names).to.deep.equal([...names].sort());
        });
    });

    it('should sort products by Name Z→A', () => {
      InventoryPage.sortProductsBy('Name (Z to A)');

      const names = [];
      cy.get('.inventory_item_name')
        .each(($el) => {
          names.push($el.text());
        })
        .then(() => {
          expect(names).to.deep.equal([...names].sort().reverse());
        });
    });

    it('should sort products by Price Low→High', () => {
      InventoryPage.sortProductsBy('Price (low to high)');
      InventoryPage.assertPriceSortedAscending();
    });

    it('should sort products by Price High→Low', () => {
      InventoryPage.sortProductsBy('Price (high to low)');

      const prices = [];
      cy.get('.inventory_item_price')
        .each(($el) => {
          prices.push(parseFloat($el.text().replace('$', '')));
        })
        .then(() => {
          expect(prices).to.deep.equal([...prices].sort((a, b) => b - a));
        });
    });
  });

  // ── Cart Operations ───────────────────────────────────────────────────────

  context('Cart Operations', () => {
    it('[SMOKE] should add a product to the cart', () => {
      const product = inventoryData.products[0];

      InventoryPage.addProductToCart(product.name).assertCartBadgeCount(1);
    });

    it('should add multiple products to the cart', () => {
      inventoryData.products.forEach((product) => {
        InventoryPage.addProductToCart(product.name);
      });

      InventoryPage.assertCartBadgeCount(inventoryData.products.length);
    });

    it('should remove a product from the inventory page', () => {
      const product = inventoryData.products[0];

      InventoryPage.addProductToCart(product.name)
        .assertCartBadgeCount(1)
        .removeProductFromCart(product.name)
        .assertCartBadgeCount(0);
    });

    it('should navigate to the cart after clicking cart icon', () => {
      InventoryPage.clickCartIcon();
      CartPage.assertPageVisible();
    });
  });
});
