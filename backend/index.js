import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { create } from 'ipfs-http-client';
import { ethers } from 'ethers';
import TaskAbi from '../contracts/artifacts/contracts/TaskManager.sol/TaskManager.json' assert { type: 'json' };

const app = express();
app.use(cors());
app.use(express.json());

// IPFS client - using local fallback for now
let ipfs = null;
console.log('Using local storage fallback for task metadata');

// Ethers v6 provider & contract
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

// If you need to send transactions, you need a signer
// const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, TaskAbi.abi, provider);

// In-memory storage for tasks and leaderboard
let tasks = [];
let leaderboard = {};

// Event listeners
contract.on('TaskCompleted', (taskId, completer) => {
  console.log('TaskCompleted', taskId.toString(), completer);
  leaderboard[completer] = (leaderboard[completer] || 0) + 1;
});

contract.on('TaskCreated', (taskId, creator, ipfsHash) => {
  console.log('TaskCreated', taskId.toString(), creator, ipfsHash);
});

contract.on('TaskRejected', (taskId, by) => {
  console.log('TaskRejected', taskId.toString(), by);
});

// Endpoints
app.post('/tasks', async (req, res) => {
  const body = req.body;
  const meta = {
    title: body.title || 'Untitled',
    description: body.description || '',
    category: body.category || 'other',
    creator: body.creator || '',
    timestamp: body.timestamp || Date.now(),
    cid: null
  };
  
  try {
    // Generate a local CID-like identifier for now
    const cidString = 'local_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    // Store task metadata locally
    const taskData = {
      ...meta,
      cid: cidString,
      createdAt: new Date().toISOString()
    };
    
    tasks.push(taskData);
    console.log('Task stored locally:', taskData);
    
    return res.json({ cid: cidString, task: taskData });
  } catch (err) {
    console.error('Task creation error:', err);
    return res.status(500).json({ error: 'Task creation failed: ' + err.message });
  }
});

app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.get('/leaderboard', (req, res) => {
  const arr = Object.entries(leaderboard).map(([addr, rep]) => ({ addr, rep }));
  arr.sort((a, b) => b.rep - a.rep);
  res.json(arr.slice(0, 10));
});

// New endpoint to get task by CID
app.get('/tasks/:cid', (req, res) => {
  const task = tasks.find(t => t.cid === req.params.cid);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

// New endpoint to get user stats
app.get('/user/:address', (req, res) => {
  const address = req.params.address.toLowerCase();
  const userTasks = tasks.filter(t => t.creator.toLowerCase() === address);
  const completedTasks = userTasks.filter(t => t.completed).length;
  const createdTasks = userTasks.length;
  const reputation = leaderboard[address] || 0;
  
  res.json({
    address,
    reputation,
    completedTasks,
    createdTasks,
    totalTasks: userTasks.length
  });
});

// New endpoint to get platform stats
app.get('/stats', (req, res) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalReputation = Object.values(leaderboard).reduce((sum, rep) => sum + rep, 0);
  const activeUsers = Object.keys(leaderboard).length;
  
  res.json({
    totalTasks,
    completedTasks,
    totalReputation,
    activeUsers
  });
});

// Endpoint to mark task as completed (for testing)
app.post('/tasks/:taskId/complete', (req, res) => {
  const taskId = parseInt(req.params.taskId);
  const completer = req.body.completer;
  
  if (!completer) {
    return res.status(400).json({ error: 'Completer address required' });
  }
  
  if (taskId >= 0 && taskId < tasks.length) {
    tasks[taskId].completed = true;
    tasks[taskId].completer = completer;
    
    // Update reputation
    leaderboard[completer] = (leaderboard[completer] || 0) + 1;
    
    res.json({ success: true, task: tasks[taskId] });
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log('Backend listening on', port));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    ipfs: ipfs ? 'connected' : 'local_storage',
    contract: process.env.CONTRACT_ADDRESS,
    network: process.env.RPC_URL?.includes('sepolia') ? 'sepolia' : 'unknown'
  });
});

// Endpoint to serve ABI
app.get('/abi', (req, res) => {
    res.json(TaskAbi.abi); // send only the ABI, not the full JSON
  });
