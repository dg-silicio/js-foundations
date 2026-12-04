const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
let passWord = "";

for (let i = 0; i < 12; i++) {
  const randomIndex = Math.floor(Math.random() * chars.length);
  passWord += chars[randomIndex];
}

console.log("generated passWord:", passWord);
