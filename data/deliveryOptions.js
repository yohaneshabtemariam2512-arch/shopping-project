import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";

export const deliveryOptions = [
  {
    id: "1",
    deliveryDays: 7,
    priceCents: 0,
  },
  {
    id: "2",
    deliveryDays: 3,
    priceCents: 499,
  },
  {
    id: "3",
    deliveryDays: 1,
    priceCents: 999,
  },
];

export function getDeliveryOption(deliveryOptionId) {
  let deliveryOption;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      deliveryOption = option;
    }
  });

  return deliveryOption || deliveryOptions[0];
}

// Check if a date is Saturday or Sunday
function isWeekend(date) {
  const dayOfWeek = date.format("dddd");
  return dayOfWeek === "Saturday" || dayOfWeek === "Sunday";
}

// Calculate delivery date skipping weekends
export function calculateDeliveryDate(deliveryOption) {
  let remainingDays = deliveryOption.deliveryDays; // Days left to count
  let deliveryDate = dayjs(); // Start from today

  // Count weekdays only, skip weekends
  while (remainingDays > 0) {
    deliveryDate = deliveryDate.add(1, "day"); // Move to next day

    if (!isWeekend(deliveryDate)) {
      remainingDays--; // Count this weekday
    }
  }

  // Return formatted date (e.g., "Friday, November 15")
  return deliveryDate.format("dddd, MMMM D");
}
