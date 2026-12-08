const userName = "lenovo ryzen 7";
let currentBalance = 100;
const pixHistory = [];

function sendPix(pixAmount) {
  if (currentBalance < pixAmount) {
    console.log(
      `failed to send $${pixAmount}: ${userName} needs $${pixAmount - currentBalance} more.`,
    );
    return;
  }
  currentBalance -= pixAmount;
  pixHistory.push(pixAmount);
  console.log(
    `pix sent: $${pixAmount} | remaining balance: $${currentBalance}`,
  );
}

for (const amount of pixHistory) {
  console.log(`pix sent: R$ ${amount}`);
}
