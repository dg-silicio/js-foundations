let purchaseAmount = 0;
let isVip = true;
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
