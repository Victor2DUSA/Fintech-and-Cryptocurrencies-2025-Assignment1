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
  
  // Check calculation manually
  const ethAmount = hre.ethers.parseEther("0.001");
  const tokensPerEth = await vendor.tokensPerEth();
  const expectedTokens = ethAmount * tokensPerEth / hre.ethers.parseEther("1");
  console.log("ETH amount:", hre.ethers.formatEther(ethAmount));
  console.log("Tokens per ETH:", tokensPerEth.toString());
  console.log("Expected tokens:", hre.ethers.formatEther(expectedTokens));

  // Try to buy tokens with odd amount
  console.log("\nBuying tokens with 0.0015 ETH (should get 0.15 tokens)...");
  const startingBalance = await hre.ethers.provider.getBalance(owner.address);
  try {
    const tx = await vendor.buyTokens({ value: hre.ethers.parseEther("0.0015") });
    const receipt = await tx.wait();
    console.log("Transaction successful, gas used:", receipt.gasUsed.toString());
    
    const newBalance = await hre.ethers.provider.getBalance(owner.address);
    const gasCost = receipt.gasUsed * receipt.gasPrice;
    const ethChange = startingBalance - newBalance - gasCost;
    console.log("ETH change (should be 0.0005):", hre.ethers.formatEther(ethChange));
    
    // Check for events
    const events = receipt.logs;
    console.log("BuyTokens event args:", events[1].args);
  } catch (error) {
    console.log("Transaction failed:", error.message);
    return;
  }
  
  console.log("After purchase:");
  console.log("Vendor token balance:", hre.ethers.formatEther(await vendor.getVendorTokenBalance()));
  console.log("Owner token balance:", hre.ethers.formatEther(await memeCoin.balanceOf(owner.address)));
  console.log("Vendor ETH balance:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(vendorAddress)));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});