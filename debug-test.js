const hre = require("hardhat");

async function main() {
  const [owner] = await hre.ethers.getSigners();
  
  // Deploy MemeCoin
  const MemeCoinFactory = await hre.ethers.getContractFactory("MemeCoin");
  const memeCoin = await MemeCoinFactory.deploy(owner.address);
  await memeCoin.waitForDeployment();
  
  console.log("MemeCoin deployed to:", await memeCoin.getAddress());
  
  // Get vendor address
  const vendorAddress = await memeCoin.vendorAddress();
  console.log("Vendor address:", vendorAddress);
  
  // Get vendor contract
  const vendor = await hre.ethers.getContractAt("Vendor", vendorAddress);
  
  // Check initial balances
  console.log("Total supply:", hre.ethers.formatEther(await memeCoin.totalSupply()));
  console.log("Vendor token balance:", hre.ethers.formatEther(await vendor.getVendorTokenBalance()));
  console.log("Owner token balance:", hre.ethers.formatEther(await memeCoin.balanceOf(owner.address)));
  
  // Try to buy tokens
  console.log("\nBuying tokens with 0.001 ETH...");
  const tx = await vendor.buyTokens({ value: hre.ethers.parseEther("0.001") });
  await tx.wait();
  
  console.log("After purchase:");
  console.log("Vendor token balance:", hre.ethers.formatEther(await vendor.getVendorTokenBalance()));
  console.log("Owner token balance:", hre.ethers.formatEther(await memeCoin.balanceOf(owner.address)));
  console.log("Vendor ETH balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(vendorAddress)));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});