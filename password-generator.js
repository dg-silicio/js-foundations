const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
function generatedPassword(length) {
  let passWord = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    passWord += chars[randomIndex];
  }

  console.log("generated passWord:", passWord);
}
generatedPassword(6);
generatedPassword(16);
