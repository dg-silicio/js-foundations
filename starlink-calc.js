function calculateStarlinkcost(months, hasHardwareDiscount) {
  const monthlyPlanPrice = 236;
  const baseAntennaPrice = hasHardwareDiscount ? 1200 * 0.5 : 1200;
  const totalCost = baseAntennaPrice + monthlyPlanPrice * months;
  console.log(
    `base antenna: $${baseAntennaPrice} | plan: $${monthlyPlanPrice} (${months}m) | total: $${totalCost}`,
  );

  if (totalCost > 3500) {
    console.log("high budget alert: consider a shorter Plan.");
  } else {
    console.log("budget approved!");
  }
}

calculateStarlinkcost(12, true);
calculateStarlinkcost(6, false);
