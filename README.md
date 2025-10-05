# 🪙 MemeCoin Vendor - Ethereum Class Assignment 2025

A complete decentralized token exchange system built on Ethereum, featuring a custom ERC-20 token (MemeCoin) with an automated vendor contract for seamless token trading.

## 🎯 Project Overview

This project implements a **MemeCoin (MC) token ecosystem** with a dedicated **Vendor contract** that acts as a decentralized exchange for trading MC tokens with ETH at a fixed exchange rate. Built using [Scaffold-ETH 2](https://scaffoldeth.io), this system demonstrates core DeFi concepts including token creation, automated market making, and decentralized trading.

### 🌟 Key Features

- **🪙 MemeCoin (MC) Token**: ERC-20 compliant token with 1000 MC total supply
- **🏪 Vendor Contract**: Automated market maker with fixed pricing
- **💱 Fixed Exchange Rate**: 100 MC tokens per 1 ETH (0.01 ETH per token)
- **🔄 Bidirectional Trading**: Buy tokens with ETH, sell tokens for ETH
- **🔐 Access Controls**: Owner-only withdrawal functionality
- **🌐 Web Interface**: User-friendly frontend for token interactions
- **✅ Comprehensive Testing**: 14 test cases covering all functionality

### 📊 Token Economics

| Metric                   | Value                   |
| ------------------------ | ----------------------- |
| **Token Name**           | Meme Coin               |
| **Symbol**               | MC                      |
| **Decimals**             | 18                      |
| **Total Supply**         | 1,000 MC                |
| **Exchange Rate**        | 100 MC = 1 ETH          |
| **Token Price**          | 0.01 ETH per MC         |
| **Initial Distribution** | 100% to Vendor contract |

## 🏗️ Architecture

### Smart Contracts

#### 1. **MemeCoin Contract** (`MemeCoin.sol`)

- **Standard**: ERC-20 compliant
- **Inheritance**: OpenZeppelin ERC20 + Ownable
- **Features**:
  - Automatic Vendor contract deployment
  - Initial token minting to Vendor
  - Standard ERC-20 functionality (transfer, approve, etc.)

#### 2. **Vendor Contract** (`Vendor.sol`)

- **Purpose**: Automated token exchange
- **Inheritance**: OpenZeppelin Ownable
- **Core Functions**:
  - `buyTokens()`: Purchase MC tokens with ETH
  - `sellTokens(uint256 _amount)`: Sell MC tokens for ETH
  - `withdraw()`: Owner-only ETH withdrawal
- **Features**:
  - Fixed exchange rate (100:1)
  - Automatic change calculation and refund
  - Event emission for tracking
  - Comprehensive input validation

### 🔄 Trading Flow

```mermaid
graph LR
    A[User] -->|Send ETH| B[Vendor Contract]
    B -->|Transfer MC Tokens| A
    A -->|Approve + Send MC| B
    B -->|Transfer ETH| A
    C[Owner] -->|Withdraw| B
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- Yarn package manager
- Git

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Victor2DUSA/Fintech-and-Cryptocurrencies-2025-Assignment1.git
   cd EthereumClassAssignment-2025
   ```

2. **Install dependencies:**

   ```bash
   yarn install
   ```

3. **Start local blockchain:**

   ```bash
   yarn chain
   ```

4. **Deploy contracts:**

   ```bash
   yarn deploy --network localhost
   ```

5. **Start web application:**

   ```bash
   yarn start
   ```

6. **Access the application:**
   - Main app: `http://localhost:3000`
   - Debug contracts: `http://localhost:3000/debug`
   - Token vendor: `http://localhost:3000/token-vendor`

## 💻 Usage Guide

### 🛒 Buying MC Tokens

**Via Web Interface:**

1. Navigate to `http://localhost:3000/token-vendor`
2. Enter desired MC token amount
3. Review ETH cost calculation
4. Click "Buy [X] MC" button
5. Confirm transaction in wallet

**Via Debug Interface:**

1. Go to `http://localhost:3000/debug`
2. Find Vendor contract section
3. Use `buyTokens` function with ETH value

**Example Calculations:**

- 1 MC token = 0.01 ETH
- 10 MC tokens = 0.1 ETH
- 100 MC tokens = 1.0 ETH

### 💰 Selling MC Tokens

1. **Approve tokens** for Vendor contract
2. **Sell tokens** back to Vendor for ETH
3. Receive ETH at the same 100:1 rate

### 🔧 Testing

Run the comprehensive test suite:

```bash
yarn test test/Assignment1.ts
```

**Test Coverage:**

- ✅ Contract deployment and initialization
- ✅ Token purchase functionality
- ✅ Token selling with approval flow
- ✅ Access control and ownership
- ✅ Edge cases and error handling

## 📋 Contract Addresses (Localhost)

| Contract     | Address                                      |
| ------------ | -------------------------------------------- |
| **MemeCoin** | `0x5FbDB2315678afecb367f032d93F642f64180aa3` |
| **Vendor**   | `0xa16E02E87b7454126E5E10d957A927A7F5B5d2be` |

## 🔍 Key Functions

### MemeCoin Contract

```solidity
// Standard ERC-20 functions
function transfer(address to, uint256 amount) external returns (bool)
function approve(address spender, uint256 amount) external returns (bool)
function balanceOf(address account) external view returns (uint256)

// Custom properties
function vendorAddress() external view returns (address)
function vendor() external view returns (address)
```

### Vendor Contract

```solidity
// Trading functions
function buyTokens() external payable
function sellTokens(uint256 _amount) external
function withdraw() external onlyOwner

// View functions
function tokensPerEth() external view returns (uint256)  // Returns 100
function getVendorTokenBalance() external view returns (uint256)
```

## 🎨 Web Interface Features

### Token Vendor Page (`/token-vendor`)

- **Real-time balance display** (MC tokens and ETH)
- **Vendor status monitoring** (token/ETH reserves)
- **Buy tokens interface** with cost calculation
- **Sell tokens interface** with approval flow
- **Transfer tokens** to other addresses
- **User-friendly formatting** (displays "100 MC" instead of wei)

### Debug Contracts Page (`/debug`)

- **Contract interaction interface**
- **Function testing capabilities**
- **Real-time contract state viewing**
- **Transaction execution and monitoring**

# 🏗 Scaffold-ETH 2

<h4 align="center">
  <a href="https://docs.scaffoldeth.io">Documentation</a> |
  <a href="https://scaffoldeth.io">Website</a>
</h4>

🧪 An open-source, up-to-date toolkit for building decentralized applications (dapps) on the Ethereum blockchain. It's designed to make it easier for developers to create and deploy smart contracts and build user interfaces that interact with those contracts.

⚙️ Built using NextJS, RainbowKit, Hardhat, Wagmi, Viem, and Typescript.

- ✅ **Contract Hot Reload**: Your frontend auto-adapts to your smart contract as you edit it.
- 🪝 **[Custom hooks](https://docs.scaffoldeth.io/hooks/)**: Collection of React hooks wrapper around [wagmi](https://wagmi.sh/) to simplify interactions with smart contracts with typescript autocompletion.
- 🧱 [**Components**](https://docs.scaffoldeth.io/components/): Collection of common web3 components to quickly build your frontend.
- 🔥 **Burner Wallet & Local Faucet**: Quickly test your application with a burner wallet and local faucet.
- 🔐 **Integration with Wallet Providers**: Connect to different wallet providers and interact with the Ethereum network.

## Requirements

> NOTE: This assignment follows from the tutorials done in class and can be accessed on this [repository](https://github.com/FinHubSA/EthereumClassWorkshop-2025). Please follow through the assignment on the [wiki](https://github.com/FinHubSA/EthereumClassWorkshop-2025/wiki).

- Go through the [wiki](https://github.com/FinHubSA/EthereumClassAssignment-2025/wiki) for the assignment and complete all the `TODO`s for `Assignment 1`.

> NOTE: Add comments were necessary. Marks will also be given for following good coding standards and practices.

- When you get to part 8 on the wiki complete the following checkpoints below:

## Checkpoint 1:

- Take a screenshot of the `Vendor` smart contract button on the `Debug Contracts` page and insert here:
  > NOTE: It is easier to do this by editing you readme directly on your github account in the browser.

<img src="" width="400">
<img width="1089" height="659" alt="Screenshot 2025-10-05 at 12 18 17" src="https://github.com/user-attachments/assets/c6b524a4-a16a-4aba-860f-56211938ca0d" />

<img width="1090" height="606" alt="Screenshot 2025-10-05 at 12 18 49" src="https://github.com/user-attachments/assets/c055e5d7-ccf3-42c9-8719-1e26075750c6" />

## Checkpoint 2:

- Purchase 100MC tokens from `Vendor` contract.
- Take a screenshot of the `http://localhost:3000/token-vendor` page and insert here:
  > NOTE: It is easier to do this by editing you readme directly on your github account in the browser.

<img src="" width="400">

<img width="1091" height="606" alt="Screenshot 2025-10-05 at 13 05 13" src="https://github.com/user-attachments/assets/847e6124-c9a6-42d1-a8c3-dba672a925f1" />
<img width="1089" height="607" alt="Screenshot 2025-10-05 at 13 05 34" src="https://github.com/user-attachments/assets/5fa54862-9242-4739-adf9-33acc95a71a0" />

## 🛠️ Technical Implementation

### Smart Contract Architecture

The system follows a **factory pattern** where the MemeCoin contract automatically deploys its own Vendor contract during initialization. This approach is commonly used in DeFi protocols like Uniswap for creating trading pairs.

#### Key Design Decisions

1. **Fixed Exchange Rate**: Simplifies calculations and eliminates price discovery complexity
2. **Wei-based Arithmetic**: All calculations use 18-decimal precision to avoid rounding errors
3. **Ownable Pattern**: Secure access control for administrative functions
4. **Event Emission**: Comprehensive logging for transaction tracking
5. **Input Validation**: Robust error handling and edge case management

#### Security Features

- **Access Control**: Owner-only withdrawal functionality
- **Input Validation**: Comprehensive checks for all user inputs
- **Balance Verification**: Ensures sufficient funds before transactions
- **Transfer Verification**: Confirms successful token/ETH transfers
- **Reentrancy Protection**: Follows checks-effects-interactions pattern

### Testing Strategy

The project includes **14 comprehensive test cases** covering:

- **Deployment Tests**: Contract initialization and linking
- **Functionality Tests**: Buy/sell operations with various amounts
- **Edge Case Tests**: Zero amounts, insufficient balances, unauthorized access
- **Integration Tests**: End-to-end trading workflows
- **Event Tests**: Proper event emission with correct parameters

### Web Interface Implementation

Built with **Next.js** and **TypeScript**, featuring:

- **Real-time Updates**: Automatic balance refreshing
- **User-friendly Formatting**: Displays readable token amounts (e.g., "100 MC" vs wei)
- **Transaction Feedback**: Clear success/error messaging
- **Responsive Design**: Works on desktop and mobile devices
- **Wallet Integration**: Seamless MetaMask connectivity

## 📈 Usage Examples

### Example 1: Buying Tokens

```javascript
// Buy 50 MC tokens (costs 0.5 ETH)
await vendor.buyTokens({ value: ethers.parseEther("0.5") });
```

### Example 2: Selling Tokens

```javascript
// First approve the vendor to spend your tokens
await memeCoin.approve(vendorAddress, ethers.parseEther("25"));

// Then sell 25 MC tokens (receive 0.25 ETH)
await vendor.sellTokens(ethers.parseEther("25"));
```

### Example 3: Checking Balances

```javascript
// Check your MC token balance
const balance = await memeCoin.balanceOf(userAddress);
console.log("MC Balance:", ethers.formatEther(balance));

// Check vendor's token reserves
const vendorTokens = await memeCoin.balanceOf(vendorAddress);
console.log("Vendor MC Tokens:", ethers.formatEther(vendorTokens));
```

## 🔮 Future Enhancements

Potential improvements for the system:

- **Dynamic Pricing**: Implement bonding curve or AMM pricing
- **Liquidity Mining**: Reward users for providing liquidity
- **Governance Token**: Add voting mechanisms for protocol changes
- **Multi-token Support**: Extend vendor to support multiple token pairs
- **Advanced Trading**: Add limit orders, stop-loss functionality
- **Analytics Dashboard**: Real-time trading metrics and charts
- **Mobile App**: Native mobile application for token trading

## 🤝 Contributing

This project was developed as part of the **Fintech and Cryptocurrencies 2025** course assignment. The implementation demonstrates:

- **Smart Contract Development**: Solidity programming with OpenZeppelin
- **DeFi Concepts**: Automated market making and token economics
- **Web3 Integration**: Frontend interaction with blockchain
- **Testing Practices**: Comprehensive test coverage
- **Documentation**: Clear code documentation and user guides

## 📚 Learning Outcomes

Through this project, students learn:

1. **ERC-20 Token Standards**: Implementation and best practices
2. **Smart Contract Security**: Access controls and input validation
3. **DeFi Mechanics**: Automated market making and liquidity provision
4. **Web3 Development**: Frontend-blockchain integration
5. **Testing Methodologies**: Unit and integration testing for smart contracts
6. **Gas Optimization**: Efficient contract design and deployment

## 🔗 Resources

- [Scaffold-ETH 2 Documentation](https://docs.scaffoldeth.io)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Ethereum Development Documentation](https://ethereum.org/developers/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [Hardhat Framework](https://hardhat.org/docs)

---

**Built with ❤️ for Fintech and Cryptocurrencies 2025**
