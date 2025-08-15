# 🚀 DeTask Deployment Guide

This guide covers deploying DeTask to different environments, from local development to production.

## 🏠 Local Development

### Prerequisites
- Node.js 18+
- MetaMask with Sepolia testnet
- Sepolia testnet ETH

### Quick Start
```bash
# Clone and install
git clone https://github.com/yourusername/dtask-mvp.git
cd dtask-mvp
npm install

# Install subdirectory dependencies
cd backend && npm install
cd ../frontend && npm install
cd ../contracts && npm install

# Start services
cd ../backend && npm start &
cd ../frontend && npx vite --host &
```

## 🌐 Testnet Deployment (Sepolia)

### 1. Environment Setup
Create `.env` files:

**Backend (.env):**
```env
RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
CONTRACT_ADDRESS=YOUR_DEPLOYED_CONTRACT_ADDRESS
PORT=3001
```

**Contracts (.env):**
```env
ALCHEMY_SEPOLIA_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY
PRIVATE_KEY=your_deployment_wallet_private_key
```

### 2. Deploy Smart Contract
```bash
cd contracts
npx hardhat run scripts/deploy.js --network sepolia
```

### 3. Update Contract Addresses
After deployment, update:
- `frontend/main.js` - CONTRACT_ADDRESS
- `backend/.env` - CONTRACT_ADDRESS

### 4. Deploy Backend
```bash
cd backend
npm start
```

### 5. Deploy Frontend
```bash
cd frontend
npm run build
# Serve dist/ folder with your preferred web server
```

## 🏭 Production Deployment

### Smart Contract (Mainnet)

1. **Audit & Security**
   - Complete smart contract audit
   - Test on multiple testnets
   - Verify contract on Etherscan

2. **Deploy to Mainnet**
   ```bash
   cd contracts
   npx hardhat run scripts/deploy.js --network mainnet
   ```

3. **Verify Contract**
   ```bash
   npx hardhat verify --network mainnet DEPLOYED_CONTRACT_ADDRESS
   ```

### Backend (Production)

1. **Environment Variables**
   ```env
   NODE_ENV=production
   RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY
   CONTRACT_ADDRESS=MAINNET_CONTRACT_ADDRESS
   PORT=3001
   ```

2. **Process Manager (PM2)**
   ```bash
   npm install -g pm2
   pm2 start backend/index.js --name "detask-backend"
   pm2 startup
   pm2 save
   ```

3. **Reverse Proxy (Nginx)**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

### Frontend (Production)

1. **Build for Production**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to CDN/Web Server**
   - Upload `dist/` folder to your web server
   - Configure HTTPS
   - Set up caching headers

3. **Environment Configuration**
   Update contract addresses and RPC endpoints for mainnet.

## 🔧 Infrastructure Options

### Self-Hosted
- **VPS/Dedicated Server** - Full control, more maintenance
- **Docker** - Containerized deployment
- **Kubernetes** - Scalable orchestration

### Cloud Platforms
- **AWS** - EC2, Lambda, S3
- **Google Cloud** - Compute Engine, Cloud Run
- **Azure** - Virtual Machines, App Service
- **Vercel** - Frontend hosting
- **Netlify** - Frontend hosting

### Blockchain Infrastructure
- **Alchemy** - RPC endpoints, analytics
- **Infura** - RPC endpoints, IPFS
- **QuickNode** - RPC endpoints
- **Pinata** - IPFS pinning service

## 📊 Monitoring & Analytics

### Backend Monitoring
```bash
# PM2 monitoring
pm2 monit
pm2 logs

# Health check endpoint
curl https://your-domain.com/health
```

### Smart Contract Monitoring
- **Etherscan** - Transaction monitoring
- **Tenderly** - Contract analytics
- **Dune Analytics** - Custom dashboards

### Frontend Analytics
- **Google Analytics** - User behavior
- **Mixpanel** - Event tracking
- **Hotjar** - User experience

## 🔒 Security Considerations

### Smart Contract
- [ ] Multi-sig wallet for admin functions
- [ ] Timelock for critical operations
- [ ] Emergency pause functionality
- [ ] Rate limiting for functions

### Backend
- [ ] HTTPS enforcement
- [ ] Rate limiting
- [ ] Input validation
- [ ] CORS configuration
- [ ] Security headers

### Frontend
- [ ] Content Security Policy
- [ ] HTTPS only
- [ ] Secure cookie settings
- [ ] XSS protection

## 📈 Scaling Considerations

### Horizontal Scaling
- **Load Balancer** - Distribute traffic
- **Multiple Backend Instances** - Handle increased load
- **Database Clustering** - For future database integration
- **CDN** - Static asset delivery

### Performance Optimization
- **Caching** - Redis for session data
- **Database Indexing** - For future database integration
- **Asset Optimization** - Image compression, minification
- **Lazy Loading** - Load components on demand

## 🚨 Emergency Procedures

### Smart Contract Issues
1. **Pause Contract** - Use emergency pause if available
2. **Assess Impact** - Determine scope of issue
3. **Communicate** - Notify users and community
4. **Fix & Deploy** - Deploy patched contract
5. **Migrate** - Move users to new contract

### Backend Issues
1. **Rollback** - Deploy previous version
2. **Scale Up** - Add more instances
3. **Database Recovery** - Restore from backup
4. **Monitor** - Watch for recurrence

## 📋 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Security audit completed
- [ ] Environment variables configured
- [ ] Contract addresses updated
- [ ] Documentation updated

### Deployment
- [ ] Smart contract deployed
- [ ] Contract verified on Etherscan
- [ ] Backend deployed and running
- [ ] Frontend built and deployed
- [ ] Health checks passing

### Post-Deployment
- [ ] Functionality verified
- [ ] Performance monitored
- [ ] Error tracking enabled
- [ ] Backup procedures tested
- [ ] Team notified

## 🔍 Troubleshooting

### Common Issues

1. **Contract Deployment Fails**
   - Check gas limits
   - Verify private key has sufficient ETH
   - Check network configuration

2. **Backend Won't Start**
   - Verify environment variables
   - Check port availability
   - Review error logs

3. **Frontend Build Fails**
   - Check Node.js version
   - Clear node_modules and reinstall
   - Verify import paths

4. **Wallet Connection Issues**
   - Check network configuration
   - Verify MetaMask setup
   - Check console for errors

### Debug Commands
```bash
# Check backend status
curl http://localhost:3001/health

# Check frontend build
cd frontend && npm run build

# Check contract deployment
npx hardhat run scripts/deploy.js --network sepolia --verbose
```

---

**Need help?** Check the [README](README.md) or open an [issue](https://github.com/yourusername/dtask-mvp/issues).
