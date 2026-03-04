// Import the functions we want to test
import { renderOrderSummary } from "../../scripts/cheackout/orderSummary.js";
import { loadFromStorage, cart } from "../../data/cart.js";
import { renderPaymentSummary } from "../../scripts/cheackout/paymentSummary.js";
import { renderCheckoutHeader } from "../../scripts/cheackout/checkoutheader.js";

// Describe what we're testing
describe("test suite: renderOrderSummary", () => {
  // Test data we'll use in all tests
  const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
  const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";
  const productId1Name = "Black and Gray Athletic Cotton Socks - 6 Pairs";
  const productId2Name = "Intermediate Size Basketball";

  // ========== BEFORE EACH TEST ==========
  // Runs BEFORE every test to set things up
  beforeEach(() => {
    // 1. Create empty HTML containers where our code will put content
    document.querySelector(".js-test-container").innerHTML = `
      <div class="js-order-summary"></div>
      <div class="js-payment-summary"></div>
      <div class="js-cheackout-header"></div>
    `;

    // 2. Mock localStorage.setItem so we don't actually save to browser
    spyOn(localStorage, "setItem");

    // 3. Clear the shopping cart array so each test starts fresh
    cart.length = 0;
  });

  // ========== TEST 1: Display Cart ==========
  it("displays the cart", () => {
    // PART A: SETUP THE TEST DATA
    // Mock localStorage.getItem to return our test cart data
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2, // User wants 2 of product 1
          deliveryOptionId: "1", // Delivery option #1
        },
        {
          productId: productId2,
          quantity: 1, // User wants 1 of product 2
          deliveryOptionId: "2", // Delivery option #2
        },
      ]);
    });

    // PART B: RUN THE ACTUAL CODE
    loadFromStorage(); // Load cart from (mocked) localStorage
    renderOrderSummary(); // Show cart items on screen
    renderPaymentSummary(); // Show order total
    renderCheckoutHeader(); // Show cart count in header

    // PART C: CHECK THE RESULTS
    // Check 1: Are there 2 cart items displayed?
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      2
    );

    // Check 2: Does product 1 show quantity 2?
    const quantityElement1 = document.querySelector(
      `.js-quantity-label-${productId1}`
    );
    expect(quantityElement1.textContent).toEqual("2");

    // Check 3: Does product 2 show quantity 1?
    const quantityElement2 = document.querySelector(
      `.js-quantity-label-${productId2}`
    );
    expect(quantityElement2.textContent).toEqual("1");

    // Check 4: Are product names showing?
    const orderSummaryHTML =
      document.querySelector(".js-order-summary").innerHTML;
    expect(orderSummaryHTML).toContain(productId1Name); // "Black and Gray Athletic..."
    expect(orderSummaryHTML).toContain(productId2Name); // "Intermediate Size Basketball"
  });

  // ========== TEST 2: Remove Product ==========
  it("removes a product", () => {
    // PART A: SETUP TEST CART
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionId: "1",
        },
        {
          productId: productId2,
          quantity: 1,
          deliveryOptionId: "2",
        },
      ]);
    });

    // PART B: SHOW THE CART
    loadFromStorage();
    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();

    // PART C: CLICK DELETE BUTTON
    // Find the delete button for product 1
    const deleteButton = document.querySelector(
      `.js-delete-link-${productId1}`
    );

    // Simulate a real mouse click
    if (deleteButton) {
      const clickEvent = new MouseEvent("click", {
        view: window,
        bubbles: true, // Event bubbles up through DOM
        cancelable: true, // Event can be cancelled
      });
      deleteButton.dispatchEvent(clickEvent); // "Click" the button
    }

    // PART D: CHECK WHAT HAPPENED
    // Check 1: Cart should now have only 1 item
    expect(cart.length).toEqual(1);

    // Check 2: Remaining item should be product 2
    expect(cart[0].productId).toEqual(productId2);

    // Check 3: Update the screen to see changes
    renderOrderSummary(); // Re-draw the cart

    // Check 4: Screen should now show only 1 cart item
    expect(document.querySelectorAll(".js-cart-item-container").length).toEqual(
      1
    );
  });

  // ========== TEST 3: Change Delivery Option ==========
  it("update the delivery option", () => {
    // PART A: SETUP TEST CART
    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionId: "1", // Currently option 1
        },
        {
          productId: productId2,
          quantity: 1,
          deliveryOptionId: "2", // Currently option 2
        },
      ]);
    });

    // PART B: SHOW THE CART
    loadFromStorage();
    renderOrderSummary();
    renderPaymentSummary();

    // PART C: FIND DELIVERY OPTION BUTTONS
    // Find delivery option #3 for product 1
    const deliveryOption1 = document.querySelector(
      `[data-product-id="${productId1}"][data-delivery-option-id="3"]`
    );

    // Find delivery option #1 for product 2
    const deliveryOption2 = document.querySelector(
      `[data-product-id="${productId2}"][data-delivery-option-id="1"]`
    );

    // PART D: CLICK THE OPTIONS
    // Simulate clicking "Option 3" for product 1
    if (deliveryOption1) {
      const clickEvent1 = new MouseEvent("click", { bubbles: true });
      deliveryOption1.dispatchEvent(clickEvent1);
    }

    // Simulate clicking "Option 1" for product 2
    if (deliveryOption2) {
      const clickEvent2 = new MouseEvent("click", { bubbles: true });
      deliveryOption2.dispatchEvent(clickEvent2);
    }

    // PART E: CHECK THE CHANGES
    // Check 1: Still have 2 products
    expect(cart.length).toEqual(2);

    // Check 2: Product 1 now has delivery option 3
    expect(cart[0].productId).toEqual(productId1);
    expect(cart[0].deliveryOptionId).toEqual("3");

    // Check 3: Product 2 now has delivery option 1
    expect(cart[1].productId).toEqual(productId2);
    expect(cart[1].deliveryOptionId).toEqual("1");
  });
  // ========== AFTER EACH TEST ==========
  // Runs AFTER every test to clean up
  afterEach(() => {
    // Remove all test HTML so next test starts clean
    document.querySelector(".js-test-container").innerHTML = "";
  });
});
