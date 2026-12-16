const MONTHLY_PLAN_PRICE = 236;
const STANDARD_ANTENNA_PRICE = 1200;
const DISCOUNT_RATE = 0.5;
const BUDGET_LIMIT = 3500;

function calculateStarlinkCost(months, hasHardawareDiscount = false) {
  const baseAntennaPrice = hasHardawareDiscount
    ? STANDARD_ANTENNA_PRICE * DISCOUNT_RATE
    : STANDARD_ANTENNA_PRICE;

  const totalcost = baseAntennaPrice + MONTHLY_PLAN_PRICE * months;

  const budgetStatus =
    totalcost > BUDGET_LIMIT
      ? "high budget alert: consider a shorter plan."
      : "budget approved!";

  console.log(
    `base antenna: ${baseAntennaPrice} | plan: $${MONTHLY_PLAN_PRICE} (${months}m) || total: $$(totalcost)`,
  );
  console.log(budgetStatus);
}

calculateStarlinkCost(6);
calculateStarlinkCost(12,true);