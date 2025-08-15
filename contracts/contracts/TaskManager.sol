// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

contract TaskManager is Ownable, Pausable {
    uint256 public constant STAKE = 0.05 ether;
    uint256 public nextTaskId;

    struct Task {
        uint256 id;
        address creator;
        string ipfsHash;
        uint256 stake;
        uint8 rejections;
        bool completed;
        address completer;
    }

    mapping(uint256 => Task) public tasks;
    mapping(address => uint256) public reputation;

    event TaskCreated(uint256 indexed taskId, address indexed creator, string ipfsHash);
    event TaskCompleted(uint256 indexed taskId, address indexed completer);
    event TaskRejected(uint256 indexed taskId, address indexed by);
    event ReputationDecayed(uint256 indexed timestamp);

    constructor() { nextTaskId = 1; }

    function createTask(string calldata ipfsHash) external payable whenNotPaused {
        require(msg.value == STAKE, "Stake required");
        uint256 id = nextTaskId++;
        tasks[id] = Task({
            id: id,
            creator: msg.sender,
            ipfsHash: ipfsHash,
            stake: msg.value,
            rejections: 0,
            completed: false,
            completer: address(0)
        });
        emit TaskCreated(id, msg.sender, ipfsHash);
    }

    // Called by the creator to mark task as completed and to reward completer
    function completeTask(uint256 taskId, address completer) external whenNotPaused {
        Task storage t = tasks[taskId];
        require(msg.sender == t.creator, "Only creator can confirm completion");
        require(!t.completed, "Already completed");
        t.completed = true;
        t.completer = completer;
        // award reputation to completer
        reputation[completer] += 1;
        // return stake to creator
        payable(t.creator).transfer(t.stake);
        emit TaskCompleted(taskId, completer);
    }

    // Anyone can call to record a rejection (e.g., by voters or backend)
    function rejectTask(uint256 taskId) external whenNotPaused {
        Task storage t = tasks[taskId];
        require(!t.completed, "Completed");
        t.rejections += 1;
        if (t.rejections >= 3) {
            // slashing: transfer stake to owner (simple)
            uint256 slashed = t.stake;
            t.stake = 0;
            payable(owner()).transfer(slashed);
        }
        emit TaskRejected(taskId, msg.sender);
    }

    // Burn 5% of each account's reputations (floor to int)
    function decayReputation(address[] calldata addrs) external whenNotPaused {
        for (uint i = 0; i < addrs.length; i++) {
            uint256 rep = reputation[addrs[i]];
            uint256 decay = (rep * 5) / 100;
            reputation[addrs[i]] = rep > decay ? rep - decay : 0;
        }
        emit ReputationDecayed(block.timestamp);
    }

    // helper getters for front-end convenience
    function getTask(uint256 id) external view returns (Task memory) { return tasks[id]; }
}
