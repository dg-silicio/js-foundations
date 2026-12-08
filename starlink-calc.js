function calculateStarlinkCost(months, hasHardwareDiscount) {
  const monthlyPlanPrice = 236;
  const baseAntennaPrice = hasHardwareDiscount ? 1200 * 0.5 : 1200;
  const totalCost = baseAntennaPrice + monthlyPlanPrice * months;
  console.log(
    `base antenna: $${baseAntennaPrice} | plan: $${monthlyPlanPrice} (${months}m) | total: $${totalCost}`,
  );

  const budgetStatus =
    totalCost > 3500
      ? "high budget alert: cosnider a shorter plan."
      : "budget approved!";

  console.log(budgetStatus);
}

calculateStarlinkcost(12, true);
calculateStarlinkcost(6, false);
