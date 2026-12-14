function simulatedInstallments(totalAmount, maxInstallments = 6) {
  const formatter = new Intl.NumberFormat(`pt-br`, {
    style: `currency`,
    currency: `BRL`,
  });

  for (let i = 1; i <= maxInstallments; i++) {
    const installmentsValue = totalAmount / i;
    console.log(`$(i)x de ${formatter.format(installmentsValue)}`);
  }
}
simulatedInstallments(600);
