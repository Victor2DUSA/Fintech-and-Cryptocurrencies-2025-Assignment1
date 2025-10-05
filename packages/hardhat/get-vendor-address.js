const hre = require("hardhat");

async function main() {
  const MemeCoin = await hre.ethers.getContractFactory("MemeCoin");
  const memeCoin = MemeCoin.attach("0x5FbDB2315678afecb367f032d93F642f64180aa3");
  const vendorAddress = await memeCoin.vendorAddress();
  console.log("Vendor Address:", vendorAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});