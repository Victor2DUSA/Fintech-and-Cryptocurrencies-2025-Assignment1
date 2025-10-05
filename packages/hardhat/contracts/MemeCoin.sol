//Do not change the solidity version as it negatively impacts submission grading
pragma solidity ^0.8.2;
// SPDX-License-Identifier: MIT

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./Vendor.sol";

contract MemeCoin is ERC20, Ownable {
    uint8 constant _decimals = 18;
    Vendor public vendor;
    address public vendorAddress;

    uint256 constant _totalSupply = 1000 * 10 ** 18; // 1000 tokens with 18 decimal places

    constructor(address owner) ERC20("Meme Coin", "MC") Ownable(owner) {
        // Create a vendor smart contract. This contract will be responsible for buying and selling your token in ETH
        vendor = new Vendor(address(this), owner);

        // Assign the vendorAddress
        vendorAddress = address(vendor);

        // Mint the _totalSupply of tokens to the vendor address
        _mint(vendorAddress, _totalSupply);
    }
}
