function checkStreak(userName, currentStrake, targetDays = 100) {
  const daysleft = targetDays - currentStrake;
  const status =
    daysleft > 0
      ? `days left to ${targetDays}-day goal: ${daysleft}`
      : `goal reached current streak: ${currentStrake} days`;

  console.log(`user: ${userName}\n${status}`);
}

checkStreak("dg-silicio", 74);
