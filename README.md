# 🚀 DeTask - Decentralized Gig Economy Platform

> **A trustless, reputation-based task management system built on Ethereum with on-chain reputation tracking**

[![Solidity](https://img.shields.io/badge/Solidity-0.8.20+-blue.svg)](https://soliditylang.org/)
[![Ethereum](https://img.shields.io/badge/Ethereum-Sepolia%20Testnet-green.svg)](https://sepolia.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 📖 Overview

DeTask is a decentralized gig economy protocol where users can create and post tasks, while volunteers complete them to earn non-transferable reputation points. The system leverages smart contracts for task verification and immutable storage, creating a meritocratic ecosystem where every contribution is transparently recorded.

### 🌟 Key Features

- **🔐 Trustless Task Management** - Smart contract-based task creation and completion
- **🏆 On-Chain Reputation System** - Earn reputation points for completed tasks
- **💰 Stake-Based Anti-Spam** - 0.05 ETH stake per task to deter fraud
- **⚡ Automated Dispute Resolution** - Three-strike slashing mechanism
- **🎯 Gamified Experience** - Leaderboards and reputation badges
- **🌐 IPFS Integration** - Decentralized task metadata storage
- **📱 Modern Web Interface** - Responsive, user-friendly DApp

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Smart        │
│   (React/Vite)  │◄──►│   (Express.js)  │◄──►│   Contract     │
│                 │    │                 │    │   (Sepolia)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   MetaMask      │    │   Local Storage │    │   IPFS (Future) │
│   Wallet        │    │   + Events      │    │   Integration   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ 
- **MetaMask** browser extension
- **Sepolia Testnet ETH** (get from [faucets](#faucets))

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/dtask-mvp.git
cd dtask-mvp

# Install dependencies
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 2. Environment Setup

Create `.env` files in both `backend/` and `contracts/` directories:

**Backend (.env):**
```env
RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
CONTRACT_ADDRESS=0x35a16F8f626E63dC435Dcf2EfE7C7aC2d79e3B70
PORT=3001
```

**Contracts (.env):**
```env
ALCHEMY_SEPOLIA_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
PRIVATE_KEY=your_private_key_for_deployment
```

### 3. Deploy Smart Contract

```bash
cd contracts
npx hardhat run scripts/deploy.js --network sepolia
```

**Note:** Update the contract address in `frontend/main.js` and `backend/.env` after deployment.

### 4. Start Services

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npx vite --host
```

### 5. Connect & Test

1. Open [http://localhost:5173](http://localhost:5173)
2. Connect MetaMask to **Sepolia Testnet** (Chain ID: 11155111)
3. Create your first task!
4. Complete tasks to earn reputation

## 🎯 How It Works

### Task Creation Flow

1. **User connects wallet** to Sepolia testnet
2. **Creates task** with title, description, and category
3. **Stakes 0.05 ETH** to prevent spam
4. **Task metadata** stored locally (IPFS integration planned)
5. **Smart contract** records task on blockchain

### Task Completion Flow

1. **Volunteer browses** available tasks
2. **Completes task** according to requirements
3. **Submits completion** via backend API
4. **Reputation +1** awarded automatically
5. **Leaderboard updated** in real-time

### Reputation System

- **+1 point** per completed task
- **Non-transferable** reputation tokens
- **Leaderboard rankings** based on total points
- **Gamified badges** for different achievement levels

## 🛠️ Technology Stack

### Frontend
- **Vite** - Fast build tool and dev server
- **Vanilla JavaScript** - Modern ES6+ features
- **CSS3** - Responsive design with gradients and animations
- **Font Awesome** - Icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Local Storage** - Task metadata storage
- **Event Streaming** - Real-time updates

### Blockchain
- **Solidity** - Smart contract language
- **Hardhat** - Development framework
- **Ethers.js** - Ethereum library
- **Sepolia Testnet** - Ethereum test network

### Storage
- **Local Storage** - Current implementation
- **IPFS** - Planned decentralized storage
- **Smart Contracts** - On-chain task data

## 📁 Project Structure

```
dtask-mvp/
├── 📁 contracts/           # Smart contracts & deployment
│   ├── 📁 contracts/       # Solidity source files
│   ├── 📁 artifacts/       # Compiled contracts
│   ├── 📁 scripts/         # Deployment scripts
│   └── hardhat.config.js   # Hardhat configuration
├── 📁 backend/             # Express.js API server
│   ├── index.js            # Main server file
│   ├── package.json        # Backend dependencies
│   └── .env                # Environment variables
├── 📁 frontend/            # Web application
│   ├── index.html          # Main HTML file
│   ├── main.js             # Application logic
│   ├── package.json        # Frontend dependencies
│   └── dist/               # Built files
├── 📁 scripts/             # Utility scripts
├── package.json            # Root dependencies
└── README.md               # This file
```

## 🔧 Configuration

### Smart Contract Addresses

Update these addresses after deployment:

- **Frontend:** `frontend/main.js` line 3
- **Backend:** `backend/.env` CONTRACT_ADDRESS
- **Deployment:** `contracts/scripts/deploy.js`

### Network Configuration

**Sepolia Testnet:**
- **Chain ID:** 11155111
- **RPC URL:** `https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY`
- **Explorer:** [https://sepolia.etherscan.io](https://sepolia.etherscan.io)

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `RPC_URL` | Sepolia RPC endpoint | `https://eth-sepolia.g.alchemy.com/v2/...` |
| `CONTRACT_ADDRESS` | Deployed contract address | `0x35a16F8f626E63dC435Dcf2EfE7C7aC2d79e3B70` |
| `PORT` | Backend server port | `3001` |

## 🧪 Testing

### Manual Testing

1. **Wallet Connection**
   - Connect MetaMask to Sepolia
   - Verify network validation

2. **Task Creation**
   - Fill form with valid data
   - Submit and verify blockchain transaction
   - Check local storage

3. **Task Completion**
   - Browse available tasks
   - Complete a task
   - Verify reputation increase

4. **Leaderboard**
   - Check reputation rankings
   - Verify real-time updates

### Automated Testing

```bash
# Run smart contract tests
cd contracts
npx hardhat test

# Run backend tests (if implemented)
cd backend
npm test
```

## 🚧 Known Issues & Limitations

### Current Limitations
- **Local Storage Only** - IPFS integration pending
- **Basic UI** - Advanced features planned
- **Single Network** - Only Sepolia testnet supported

### Planned Improvements
- **IPFS Integration** - Decentralized metadata storage
- **Advanced UI** - Better UX and mobile optimization
- **Multi-chain Support** - Ethereum mainnet and L2s
- **Governance** - DAO-based decision making

## 🔒 Security Considerations

- **Stake Requirements** - Prevents spam and ensures commitment
- **Three-Strike Rule** - Automated dispute resolution
- **Reputation Decay** - Encourages sustained engagement
- **Smart Contract Audits** - Planned for mainnet deployment

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Style

- **JavaScript:** ES6+ with async/await
- **Solidity:** Solidity 0.8.20+ with OpenZeppelin
- **CSS:** Modern CSS with CSS Grid and Flexbox

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenZeppelin** - Smart contract security libraries
- **Hardhat** - Ethereum development framework
- **Ethers.js** - Ethereum library
- **Vite** - Build tool and dev server

## 📞 Support

- **Issues:** [GitHub Issues](https://github.com/yourusername/dtask-mvp/issues)
- **Discussions:** [GitHub Discussions](https://github.com/yourusername/dtask-mvp/discussions)
- **Documentation:** [Wiki](https://github.com/yourusername/dtask-mvp/wiki)

## 🔗 Useful Links

### Faucets
- [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
- [Chainlink Faucet](https://faucets.chain.link/sepolia)
- [Infura Faucet](https://www.infura.io/faucet/sepolia)

### Documentation
- [Solidity Docs](https://docs.soliditylang.org/)
- [Hardhat Docs](https://hardhat.org/docs)
- [Ethers.js Docs](https://docs.ethers.org/)
- [MetaMask Docs](https://docs.metamask.io/)

---

**Built with ❤️ for the decentralized future**

*DeTask - Where Trust Meets Technology*
