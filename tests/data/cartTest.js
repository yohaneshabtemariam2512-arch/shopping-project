import { addToCart, cart, loadFromStorage } from "../../data/cart.js";

describe("test suite: add to cart", () => {
  const productId = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";

  beforeEach(() => {
    // Spy on localStorage
    spyOn(localStorage, "setItem");

    // USE THE EXISTING CONTAINER FROM YOUR HTML
    // Your HTML already has: <div class="js-test-container"></div>
    const testContainer = document.querySelector(".js-test-container");

    // Create the select element with the EXACT class that addToCart looks for
    testContainer.innerHTML = `
      <select class="js-quantity-selector-${productId}">
        <option value="1" selected>1</option>
        <option value="2">2</option>
        <option value="3">3</option>
      </select>
    `;
  });

  it("adds an existing product to the cart", () => {
    // Mock localStorage with existing cart
    spyOn(localStorage, "getItem").and.returnValue(
      JSON.stringify([
        {
          productId: productId,
          quantity: 1,
          deliveryOptionId: "1",
        },
      ])
    );

    loadFromStorage();
    addToCart(productId);

    expect(cart.length).toEqual(1);
    expect(cart[0].quantity).toEqual(2); // 1 + 1 = 2
    expect(cart[0].productId).toEqual(productId);
  });

  it("adds a new product to the cart", () => {
    spyOn(localStorage, "getItem").and.returnValue(JSON.stringify([]));

    loadFromStorage();
    addToCart(productId);

    expect(cart.length).toEqual(1);
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].productId).toEqual(productId);
  });

  it("add a new product with quantity of 3", () => {
    // Change the select value BEFORE calling addToCart
    const selectElement = document.querySelector(
      `.js-quantity-selector-${productId}`
    );
    selectElement.value = "3";

    spyOn(localStorage, "getItem").and.returnValue(JSON.stringify([]));

    loadFromStorage();
    addToCart(productId);

    expect(cart[0].quantity).toEqual(3);
    expect(cart[0].productId).toEqual(productId);
  });

  afterEach(() => {
    // Clean up - JUST CLEAR THE CONTAINER, DON'T REMOVE IT
    const testContainer = document.querySelector(".js-test-container");
    if (testContainer) {
      testContainer.innerHTML = ""; // Just empty it, don't remove
    }

    // Clear cart array
    cart.length = 0;
  });
});
