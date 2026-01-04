import { renderOrderSummary } from "./cheackout/orderSummary.js";
import { renderPaymentSummary } from "./cheackout/paymentSummary.js";
import { renderCheckoutHeader } from "./cheackout/checkoutheader.js";

renderCheckoutHeader();
renderOrderSummary();
renderPaymentSummary();
/*finally we use the updated model to regenerate all the html or view or the page renderOrderSummary(); */
