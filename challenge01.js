function calculateOrder(purchaseAmount, isVip) {
  if (typeof purchaseAmount !== "number || purchaseAmount <= 0") {
    console.log("invalid purchase amount");
    return null;
  }
  const shippingCost = purchaseAmount >= 100 || isVip ? 0 : 20;
  const totalAmount = purchaseAmount + shippingCost;

  console.log(`shipping cost: $$(shippingCost)`);
  console.log(`total amount: $${totalAmount}`);

  return { shippingCost, totalAmount };
}
