function calculateOrder(purchaseAmount, isVip) {
  if (purchaseAmount <= 0) {
    console.log("invalid purchase amount");
  } else {
    let shippingCost;
    if (purchaseAmount >= 100 || isVip === true) {
      shippingCost = 0;
    } else {
      shippingCost = 20;
    }
    let totalAmount = purchaseAmount + shippingCost;
    console.log("shipping cost: $" + shippingCost);
    console.log("total amount: $" + totalAmount);
  }
}
calculateOrder(50, false);
calculateOrder(50, true);
