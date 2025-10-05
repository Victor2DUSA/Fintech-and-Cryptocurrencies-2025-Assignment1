//Do not change the solidity version as it negatively impacts submission grading
pragma solidity ^0.8.2;
// SPDX-License-Identifier: MIT

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

// Make the Vendor contract Ownable
contract Vendor is Ownable {
    event BuyTokens(address buyer, uint256 amountOfETH, uint256 amountOfTokens);

    // NOTE: 1 token = 1 * 10**18 expressed in terms of the lowest units
    uint256 public constant tokensPerEth = 100;

    IERC20 public memeCoin;

    // Edit the constructor to set the owner's address
    constructor(address tokenAddress, address owner) Ownable(owner) {
        memeCoin = IERC20(tokenAddress);
    }

    // Helper function to check vendor token balance
    function getVendorTokenBalance() public view returns (uint256) {
        return memeCoin.balanceOf(address(this));
    }

    // Create a payable buyTokens() function
    // NOTE: the purpose of this function is to trade the MC token for the ETH provided by the function called
    function buyTokens() public payable {
        // Check that the msg.value is set
        require(msg.value > 0, "Must send ETH to buy tokens");

        // Calculate the amount of tokens buyable
        // NOTE: tokens should be 10**18 i.e. expressed in the lowest unit
        // msg.value is in wei, tokensPerEth is tokens per ether
        // Result should be in token wei (smallest token unit)
        uint256 tokensToBuy = msg.value * tokensPerEth;

        // Check that vendor has enough tokens to sell to msg.sender
        require(memeCoin.balanceOf(address(this)) >= tokensToBuy, "Vendor has insufficient tokens");

        // Transfer the tokens from the vendor to the msg.sender
        bool success = memeCoin.transfer(msg.sender, tokensToBuy);
        require(success, "Token transfer failed");

        // Calculate any change left from the MC token purchase and refund any excess
        // ETH actually used = tokensToBuy / tokensPerEth
        uint256 ethUsed = tokensToBuy / tokensPerEth;
        uint256 change = msg.value - ethUsed;
        if (change > 0) {
            payable(msg.sender).transfer(change);
        }

        // Emit a BuyTokens event
        emit BuyTokens(msg.sender, msg.value, tokensToBuy);
    }

    // Create a withdraw() function that lets the owner withdraw ETH
    // NOTE: make sure only the owner can withdraw
    function withdraw() public onlyOwner {
        // Get contract ETH balance
        uint256 balance = address(this).balance;

        // Transfer entire balance to owner
        payable(owner()).transfer(balance);
    }

    // Create a sellTokens(uint256 _amount) function:
    function sellTokens(uint256 _amount) public {
        // Check that the requested tokens to sell > 0
        require(_amount > 0, "Amount must be greater than 0");

        // Check that the user has enough tokens to do the swap
        require(memeCoin.balanceOf(msg.sender) >= _amount, "Insufficient token balance");

        // Calculate ethToReturn using formula: _amount / tokensPerEth
        uint256 ethToReturn = _amount / tokensPerEth;

        // Check that the vendor has enough ETH to pay for the tokens
        require(address(this).balance >= ethToReturn, "Vendor has insufficient ETH");

        // Transfer tokens to the vendor and check for success
        require(memeCoin.transferFrom(msg.sender, address(this), _amount), "Token transfer to vendor failed");

        // Transfer ETH to the seller and check for success
        payable(msg.sender).transfer(ethToReturn);
    }
}
