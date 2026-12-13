const currentRam = 8;
const idealRam = 16;

const statusMessage =
  currentRam >= idealRam
    ? "laptop is ready to run docker!"
    : `upgrade needed: missing ${idealRam - currentRam}GB of RAM.`;
console.log(statusMessage);
