const username = "dg-silicio";
let currentstreak = 74;
const targetdays = 100;

const daysleft = targetdays - currentstreak;
console.log(`user:{username}`);

if (daysleft > 0) {
  console.log(`days left to ${targetdays}-day goal: ${daysleft}`);
} else {
  console.log(`goal reached! current streak: ${currentstreak} days`);
}
