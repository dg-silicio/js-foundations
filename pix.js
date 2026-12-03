const userName = "lenovo ryzen 7";
let currentBalance = 100;
let pixHistory = [];

function sendPix(pixAmount) {
  if (currentBalance >= pixAmount) {
    currentBalance = currentBalance - pixAmount;
    pixHistory.push(pixAmount);
    console.log(
      `pix sent: ${pixAmount} | remaining balance: $${currentBalance}`,
    );
  } else {
    console.log(
      `failed to send $${pixAmount}: ${userName} needs $${pixAmount - currentBalance} more.`,
    );
  }
}
function receivePix(pixAmount) {
  currentBalance = currentBalance + pixAmount;
  console.log(`pix received: $${pixAmount} | new balance: $${currentBalance}`);
}

sendPix(40);
sendPix(35);
sendPix(50);
receivePix(100);
sendPix(50);

for (let i = 0; i < pixHistory.length; i++) {
  console.log("pix envied: R$ " + pixHistory[i]);
}
