async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Deploying with:", deployer.address);
    const TaskManager = await ethers.getContractFactory("TaskManager");
    const tm = await TaskManager.deploy();
    await tm.deployed();
    console.log("TaskManager deployed to:", tm.address);
  }
  main().catch(e => { console.error(e); process.exit(1); });
  