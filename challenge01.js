function calculateOrder(purchaseAmount, isVip) {
  if (purchaseAmount <= 0) {
    console.log("invalid purchase amount");
    return;
  }

  const shippingCost = purchaseAmount >= 100 || isVip ? 0 : 20;
  const totalAmount = purchaseAmount + shippingCost;

  console.log(`shipping cost: $$(shippingCost)`);
  console.log(`total amount: $${totalAmount}`);
}
