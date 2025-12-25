export let cart = [
  {
    productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 2,
  },
  {
    productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity: 1,
  },
];

export function addToCart(productId) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  const selectElement = document.querySelector(
    `.js-quantity-selector-${productId}`
  );
  const quantity = Number(selectElement.value);

  if (matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    cart.push({
      productId: productId,
      quantity: quantity,
    });
  }
}

let addedMessageTimeoutId;
export function addedToCartMessage(productId) {
  let addedMessage = document.querySelector(`.js-added-to-cart-${productId}`);
  addedMessage.classList.add("added-to-cart-visible");

  if (addedMessageTimeoutId) {
    clearTimeout(addedMessageTimeoutId);
  }

  const timeoutId = setTimeout(() => {
    addedMessage.classList.remove("added-to-cart-visible");
  }, 2000);

  addedMessageTimeoutId = timeoutId;
}

export function removeFromCart(productId) {
  const newCart = []; // Create an empty shopping bag

  // Look at each item in the current cart
  cart.forEach((cartItem) => {
    // If this item is NOT the one we want to remove
    if (cartItem.productId !== productId) {
      newCart.push(cartItem); // Put it in the new bag
    }
    // If it IS the one to remove, we skip it (don't put in new bag)
  });

  cart = newCart; // Replace old cart with new cart
}
