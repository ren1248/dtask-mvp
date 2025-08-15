import { ethers } from 'ethers';

// Configuration
const CONTRACT_ADDRESS = '0x35a16F8f626E63dC435Dcf2EfE7C7aC2d79e3B70';
let CONTRACT_ABI;
let provider, signer, contract;

// State management
let currentUser = null;
let tasks = [];
let leaderboard = [];

// DOM elements
const connectBtn = document.getElementById('connectBtn');
const disconnectBtn = document.getElementById('disconnectBtn');
const walletInfo = document.getElementById('walletInfo');
const walletAddress = document.getElementById('walletAddress');
const statsSection = document.getElementById('statsSection');
const createTaskForm = document.getElementById('createTaskForm');
const taskFeed = document.getElementById('taskFeed');
const leaderboardDiv = document.getElementById('leaderboard');
const refreshLeaderboardBtn = document.getElementById('refreshLeaderboardBtn');

// Initialize the app
async function initApp() {
    try {
        await loadABI();
        setupEventListeners();
        await checkWalletConnection();
        await loadInitialData();
    } catch (error) {
        console.error('Failed to initialize app:', error);
        showError('Failed to initialize application');
    }
}

// Load ABI from backend
async function loadABI() {
    try {
        const res = await fetch('http://localhost:3001/abi');
        if (!res.ok) throw new Error('Failed to fetch ABI');
        CONTRACT_ABI = await res.json();
        console.log('ABI loaded successfully');
    } catch (error) {
        console.error('Error loading ABI:', error);
        throw error;
    }
}

// Setup event listeners
function setupEventListeners() {
    connectBtn.onclick = connectWallet;
    disconnectBtn.onclick = disconnectWallet;
    createTaskForm.onsubmit = createTask;
    refreshLeaderboardBtn.onclick = loadLeaderboard;
    
    // Listen for wallet changes
    if (window.ethereum) {
        window.ethereum.on('accountsChanged', handleAccountsChanged);
        window.ethereum.on('chainChanged', handleChainChanged);
    }
}

// Connect wallet
async function connectWallet() {
    try {
        if (!window.ethereum) {
            showError('Please install MetaMask!');
            return;
        }

        // Request account access
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        if (accounts.length === 0) {
            showError('No accounts found. Please connect your wallet.');
            return;
        }

        // Create provider and signer
        provider = new ethers.BrowserProvider(window.ethereum);
        signer = await provider.getSigner();
        
        // Check network
        const network = await provider.getNetwork();
        if (network.chainId !== 11155111n) { // Sepolia testnet
            showError('Please connect to Sepolia testnet (Chain ID: 11155111)');
            return;
        }

        // Initialize contract
        contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
        
        // Get user info
        const address = await signer.getAddress();
        currentUser = address;
        
        // Update UI
        updateWalletUI(true);
        await loadUserProfile();
        await loadTasks();
        await loadLeaderboard();
        await loadStats();
        
        console.log('Wallet connected successfully:', address);
        showSuccess('Wallet connected successfully!');
        
    } catch (error) {
        console.error('Error connecting wallet:', error);
        showError('Failed to connect wallet: ' + error.message);
    }
}

// Disconnect wallet
function disconnectWallet() {
    provider = null;
    signer = null;
    contract = null;
    currentUser = null;
    
    updateWalletUI(false);
    clearUserData();
    
    showSuccess('Wallet disconnected');
}

// Handle account changes
async function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        disconnectWallet();
    } else {
        await connectWallet();
    }
}

// Handle chain changes
async function handleChainChanged(chainId) {
    if (chainId !== '0xaa36a7') { // 11155111 in hex
        showError('Please connect to Sepolia testnet');
        disconnectWallet();
    }
}

// Check if wallet is already connected
async function checkWalletConnection() {
    if (window.ethereum && window.ethereum.selectedAddress) {
        await connectWallet();
    }
}

// Update wallet UI
function updateWalletUI(connected) {
    if (connected) {
        connectBtn.style.display = 'none';
        walletInfo.style.display = 'flex';
        walletAddress.textContent = `${currentUser.slice(0, 6)}...${currentUser.slice(-4)}`;
        statsSection.style.display = 'grid';
    } else {
        connectBtn.style.display = 'inline-block';
        walletInfo.style.display = 'none';
        statsSection.style.display = 'none';
    }
}

// Load initial data
async function loadInitialData() {
    if (currentUser) {
        await Promise.all([
            loadUserProfile(),
            loadTasks(),
            loadLeaderboard(),
            loadStats()
        ]);
    }
}

// Load user profile
async function loadUserProfile() {
    if (!currentUser) return;
    
    try {
        const reputation = await contract.reputation(currentUser);
        const profileAddress = document.getElementById('profileAddress');
        const profileReputation = document.getElementById('profileReputation');
        const profileCompleted = document.getElementById('profileCompleted');
        const profileCreated = document.getElementById('profileCreated');
        
        profileAddress.textContent = `${currentUser.slice(0, 6)}...${currentUser.slice(-4)}`;
        profileReputation.textContent = reputation.toString();
        
        // Count user's tasks (this would need to be implemented in the contract or tracked off-chain)
        profileCompleted.textContent = '0'; // Placeholder
        profileCreated.textContent = '0'; // Placeholder
        
    } catch (error) {
        console.error('Error loading user profile:', error);
    }
}

// Create task
async function createTask(event) {
    event.preventDefault();
    
    if (!currentUser) {
        showError('Please connect your wallet first!');
        return;
    }
    
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const category = document.getElementById('taskCategory').value;
    
    if (!title || !description) {
        showError('Please fill in both title and description!');
        return;
    }
    
    try {
        // Disable form during submission
        const submitBtn = document.getElementById('createTaskBtn');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating...';
        
        // Create task metadata
        const taskMetadata = {
            title,
            description,
            category,
            creator: currentUser,
            timestamp: Date.now()
        };
        
        // Pin to IPFS via backend
        const res = await fetch('http://localhost:3001/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskMetadata)
        });
        
        if (!res.ok) throw new Error('Failed to pin task to IPFS');
        
        const data = await res.json();
        const cid = data.cid;
        
        // Create task on blockchain
        const tx = await contract.createTask(cid, { value: ethers.parseEther("0.05") });
        await tx.wait();
        
        // Clear form
        createTaskForm.reset();
        
        // Reload data
        await loadTasks();
        await loadStats();
        
        showSuccess('Task created successfully! CID: ' + cid);
        
    } catch (error) {
        console.error('Error creating task:', error);
        showError('Failed to create task: ' + error.message);
    } finally {
        // Re-enable form
        const submitBtn = document.getElementById('createTaskBtn');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-rocket"></i> Create Task (0.05 ETH)';
    }
}

// Load tasks
async function loadTasks() {
    try {
        taskFeed.innerHTML = '<div class="loading">Loading tasks...</div>';
        
        // Get tasks from backend
        const res = await fetch('http://localhost:3001/tasks');
        if (!res.ok) throw new Error('Failed to fetch tasks');
        
        const backendTasks = await res.json();
        
        // Get on-chain task data
        const nextTaskId = await contract.nextTaskId();
        const onChainTasks = [];
        
        for (let i = 0; i < nextTaskId; i++) {
            try {
                const task = await contract.tasks(i);
                if (task.ipfsHash) {
                    onChainTasks.push({
                        id: i,
                        creator: task.creator,
                        ipfsHash: task.ipfsHash,
                        stake: task.stake,
                        rejections: task.rejections,
                        completed: task.completed,
                        completer: task.completer
                    });
                }
            } catch (error) {
                console.warn(`Failed to load task ${i}:`, error);
            }
        }
        
        // Combine and display tasks
        displayTasks(backendTasks, onChainTasks);
        
    } catch (error) {
        console.error('Error loading tasks:', error);
        taskFeed.innerHTML = '<div class="error">Failed to load tasks</div>';
    }
}

// Display tasks
function displayTasks(backendTasks, onChainTasks) {
    if (onChainTasks.length === 0) {
        taskFeed.innerHTML = '<div class="loading">No tasks available yet. Be the first to create one!</div>';
        return;
    }
    
    const taskHtml = onChainTasks.map((task, index) => {
        const backendTask = backendTasks.find(bt => bt.cid === task.ipfsHash);
        const title = backendTask?.title || 'Untitled Task';
        const description = backendTask?.description || 'No description available';
        const category = backendTask?.category || 'other';
        
        return `
            <div class="task-item">
                <div class="task-header">
                    <div class="task-title">${title}</div>
                    <div class="task-stake">${ethers.formatEther(task.stake)} ETH</div>
                </div>
                <div class="task-description">${description}</div>
                <div class="task-meta">
                    <div>
                        <i class="fas fa-tag"></i> ${category.charAt(0).toUpperCase() + category.slice(1)}
                        <i class="fas fa-user ml-3"></i> ${task.creator.slice(0, 6)}...${task.creator.slice(-4)}
                    </div>
                    <div>
                        ${task.completed ? 
                            '<span class="reputation-badge">Completed</span>' : 
                            '<button class="btn btn-secondary" onclick="completeTask(' + task.id + ')">Complete Task</button>'
                        }
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    taskFeed.innerHTML = taskHtml;
}

// Complete task
async function completeTask(taskId) {
    if (!currentUser) {
        showError('Please connect your wallet first!');
        return;
    }
    
    try {
        const res = await fetch(`http://localhost:3001/tasks/${taskId}/complete`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completer: currentUser })
        });
        
        if (!res.ok) throw new Error('Failed to complete task');
        
        const result = await res.json();
        
        // Reload data
        await loadTasks();
        await loadLeaderboard();
        await loadStats();
        await loadUserProfile();
        
        showSuccess('Task completed successfully! +1 reputation earned!');
        
    } catch (error) {
        console.error('Error completing task:', error);
        showError('Failed to complete task: ' + error.message);
    }
}

// Load leaderboard
async function loadLeaderboard() {
    try {
        leaderboardDiv.innerHTML = '<div class="loading">Loading leaderboard...</div>';
        
        const res = await fetch('http://localhost:3001/leaderboard');
        if (!res.ok) throw new Error('Failed to fetch leaderboard');
        
        leaderboard = await res.json();
        displayLeaderboard();
        
    } catch (error) {
        console.error('Error loading leaderboard:', error);
        leaderboardDiv.innerHTML = '<div class="error">Failed to load leaderboard</div>';
    }
}

// Display leaderboard
function displayLeaderboard() {
    if (leaderboard.length === 0) {
        leaderboardDiv.innerHTML = '<div class="loading">No reputation data available yet</div>';
        return;
    }
    
    const leaderboardHtml = leaderboard.map((user, index) => `
        <div class="leaderboard-item">
            <div class="rank">#${index + 1}</div>
            <div class="user-info">
                <div class="user-avatar">${user.addr.slice(2, 4).toUpperCase()}</div>
                <div>
                    <div>${user.addr.slice(0, 6)}...${user.addr.slice(-4)}</div>
                    <div style="font-size: 0.8rem; color: #888;">Reputation: ${user.rep}</div>
                </div>
            </div>
        </div>
    `).join('');
    
    leaderboardDiv.innerHTML = leaderboardHtml;
}

// Load stats
async function loadStats() {
    try {
        // Get total tasks
        const nextTaskId = await contract.nextTaskId();
        
        // Count completed tasks
        let completedCount = 0;
        for (let i = 0; i < nextTaskId; i++) {
            try {
                const task = await contract.tasks(i);
                if (task.completed) completedCount++;
            } catch (error) {
                break;
            }
        }
        
        // Get total reputation
        const totalReputation = await contract.totalReputation ? await contract.totalReputation() : 0;
        
        // Update stats
        document.getElementById('totalTasks').textContent = nextTaskId.toString();
        document.getElementById('completedTasks').textContent = completedCount.toString();
        document.getElementById('totalReputation').textContent = totalReputation.toString();
        document.getElementById('activeUsers').textContent = leaderboard.length.toString();
        
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Clear user data
function clearUserData() {
    document.getElementById('profileAddress').textContent = 'Not connected';
    document.getElementById('profileReputation').textContent = '0';
    document.getElementById('profileCompleted').textContent = '0';
    document.getElementById('profileCreated').textContent = '0';
    
    taskFeed.innerHTML = '<div class="loading">Connect wallet to view tasks</div>';
    leaderboardDiv.innerHTML = '<div class="loading">Connect wallet to view leaderboard</div>';
    
    document.getElementById('totalTasks').textContent = '0';
    document.getElementById('completedTasks').textContent = '0';
    document.getElementById('totalReputation').textContent = '0';
    document.getElementById('activeUsers').textContent = '0';
}

// Utility functions
function showSuccess(message) {
    const div = document.createElement('div');
    div.className = 'success';
    div.textContent = message;
    document.querySelector('.container').insertBefore(div, document.querySelector('.wallet-section').nextSibling);
    
    setTimeout(() => div.remove(), 5000);
}

function showError(message) {
    const div = document.createElement('div');
    div.className = 'error';
    div.textContent = message;
    document.querySelector('.container').insertBefore(div, document.querySelector('.wallet-section').nextSibling);
    
    setTimeout(() => div.remove(), 5000);
}

// Make completeTask function globally available
window.completeTask = completeTask;

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);


