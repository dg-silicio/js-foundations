function checkApproval(grade1, grade2) {
  const average = (grade1 + grade2) / 2;
  return average >= 7 ? "approved" : "failed";
}
console.log(checkApproval(8, 6));
