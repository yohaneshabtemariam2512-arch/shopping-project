import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";
import { loadFromStorage, cart } from "../../data/cart.js";
import { renderPaymentSummary } from "../../scripts/checkout/paymentSummary.js";
/*
describe('test suiet: renderOrderSummary', () => {
  it('displays the cart', () => {
    document.querySelector('.js-test-container').innerHTML = `
    <div class="js-order-summary"></div>
    `;
    const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
    const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
        spyOn(localStorage, 'getItem').and.callFake(() => {
          return JSON.stringify([{
              productId: productId1,
              Quantity: 2,
              deliveryOptionId: '1'
            },
            {
              productId: productId2,
              Quantity: 1,
              deliveryOptionId: '2'
            }]);
            });

        loadFromStorage();
        renderOrderSummary();
        expect(
          document.querySelectorAll('.js-cart-item-containr').length
        ).toEqual(2)

        expect(
          document.querySelector(`.js-product-quantity-${productId1}`).innerText
        ).toContain('Quantity: 2');
        expect(
        document.querySelector(`.js-product-quantity-${productId2}`).innerText
        ).toContain('Quantity: 1')   
        
        document.querySelector('.js-test-container').innerHTML = '';
  });

     it('removes a product', () => {
      spyOn(localStorage, 'setItem')
    document.querySelector('.js-test-container').innerHTML = `
    <div class="js-order-summary"></div>
    <div class="js-payment-summary"></div>
    <div class="js-cheackout-header"></div>
    `;
    const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
    const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
      spyOn(localStorage, 'getItem').and.callFake(() => {
        return JSON.stringify([{
            productId: productId1,
            Quantity: 2,
            deliveryOptionId: '1'
          },
          {
            productId: productId2,
            Quantity: 1,
            deliveryOptionId: '2'
          }]);
          });

      loadFromStorage();
      renderOrderSummary();

      document.querySelector(`.js-deletes-link-${productId1}`).click();
      expect(
        document.querySelectorAll('.js-cart-item-containr').length
      ).toEqual(1)
      expect(
      document.querySelector( `.js-cart-item-container-${productId1}`)
      ).toEqual(null)
      expect(
      document.querySelector( `.js-cart-item-container-${productId2}`)
      ).not.toEqual(null);
      expect(cart.length).toEqual(1);
      expect(cart[0].productId).toEqual(productId2);
       document.querySelector('.js-test-container').innerHTML = '';
        });
         });

*/

// shortcut // below

describe('test suiet: renderOrderSummary', () => {

const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
const productId1Name = 'Black and Gray Athletic Cotton Socks - 6 Pairs';
const productId2Name = 'Intermediate Size Basketball';

beforeEach(() => {
 spyOn(localStorage, 'setItem')
    document.querySelector('.js-test-container').innerHTML = `
    <div class="js-order-summary"></div>
    <div class="js-payment-summary"></div>
    <div class="js-cheackout-header"></div>
    `;

      spyOn(localStorage, 'getItem').and.callFake(() => {
        return JSON.stringify([{
            productId: productId1,
            Quantity: 2,
            deliveryOptionId: '1'
          },
          {
            productId: productId2,
            Quantity: 1,
            deliveryOptionId: '2'
          }]);
          });

      loadFromStorage();
      renderOrderSummary();
      renderPaymentSummary();
})

  it('displays the cart', () => {
        expect(
          document.querySelectorAll('.js-cart-item-containr').length
        ).toEqual(2)

        expect(
          document.querySelector(`.js-product-quantity-${productId1}`).innerText
        ).toContain('Quantity: 2');
        expect(
        document.querySelector(`.js-product-quantity-${productId2}`).innerText
        ).toContain('Quantity: 1')  
        
        expect(
          document.querySelector(`.js-product-name-${productId1}`).innerText
        ).toEqual(productId1Name);
        expect(
        document.querySelector(`.js-product-price-${productId1}`).innerText
        ).toEqual('$10.90')
  });

     it('removes a product', () => {
      document.querySelector(`.js-deletes-link-${productId1}`).click();
      expect(
        document.querySelectorAll('.js-cart-item-containr').length
      ).toEqual(1)
      expect(
      document.querySelector( `.js-cart-item-container-${productId1}`)
      ).toEqual(null)
      expect(
      document.querySelector( `.js-cart-item-container-${productId2}`)
      ).not.toEqual(null);
      expect(cart.length).toEqual(1);
      expect(cart[0].productId).toEqual(productId2);
      expect(
      document.querySelector(`.js-product-name-${productId2}`).innerText
    ).toEqual(productId2Name);
       expect(
        document.querySelector(`.js-product-price-${productId2}`).innerText
        ).toEqual('$20.95')
      });

    it('update the delivery option', () => {
      document.querySelector(`.js-delivery-optin-${productId1}-3`).click();
      document.querySelector(`.js-delivery-optin-${productId2}-1`).click();
      expect(
        document.querySelector(`.js-delivery-input-${productId1}-3`).checked
      ).toEqual(true)

      expect(
        document.querySelector(`.js-delivery-input-${productId2}-1`).checked
      ).toEqual(true)

      expect(
        cart.length
      ).toEqual(2);

      expect(
        cart[0].productId
      ).toEqual(productId1)

      expect(
        cart[0].deliveryOptionId
      ).toEqual('3')

      expect(
        cart[1].productId
      ).toEqual(productId2)

       expect(
        cart[1].deliveryOptionId
      ).toEqual('1')
     expect(
       document.querySelector('.js-payment-summary-shipping').innerText 
     ).toEqual('$9.99')

     expect(
      document.querySelector('.js-payment-summary-total').innerText
     ).toEqual('$58.01')

     
 });

      afterEach(() => {
        document.querySelector('.js-test-container').innerHTML = '';
      });


    });

  