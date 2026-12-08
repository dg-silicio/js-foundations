const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
function generatePassword(length) {
  let passWord = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    passWord += chars[randomIndex];
  }
  return passWord;
}
console.log("generated password:", generatePassword(6));
console.log("generated password:", generatePassword(16));
