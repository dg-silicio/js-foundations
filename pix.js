const userName = "lenovo ryzen 7";
let currentBalance = 100;
const pixHistory = [];

function sendPix(pixAmount) {
  if (pixAmount <= 0 || currentBalance < pixAmount) {
    console.log(`failed to send $${pixAmount} from ${userName}.`);

    return;
  }
  currentBalance -= pixAmount;
  pixHistory.push(pixAmount);
  console.log(
    `pix sent: $${pixAmount} | remaining balance: R$ ${currentBalance}`,
  );
}

pixHistory.forEach((amount) => console.log(`pix sent: R$ ${amount}`));
