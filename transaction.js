const Web3 = require('web3');
const readline = require('readline');

// connect to Ganache
const web3 = new Web3("http://127.0.0.1:8545");

// input setup
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function sendTransaction() {

    const accounts = await web3.eth.getAccounts();

    console.log("Sender Address:", accounts[0]);
    console.log("Receiver Address:", accounts[1]);

    rl.question("Enter amount to send (ETH): ", async (amount) => {

        const balance1 = await web3.eth.getBalance(accounts[0]);
        const balance2 = await web3.eth.getBalance(accounts[1]);

        console.log("\nBefore Transaction:");
        console.log("Sender Balance:", web3.utils.fromWei(balance1, 'ether'));
        console.log("Receiver Balance:", web3.utils.fromWei(balance2, 'ether'));

        try {
            const value = web3.utils.toWei(amount, 'ether');

            await web3.eth.sendTransaction({
                from: accounts[0],
                to: accounts[1],
                value: value
            });

            const newBalance1 = await web3.eth.getBalance(accounts[0]);
            const newBalance2 = await web3.eth.getBalance(accounts[1]);

            console.log("\nAfter Transaction:");
            console.log("Sender Balance:", web3.utils.fromWei(newBalance1, 'ether'));
            console.log("Receiver Balance:", web3.utils.fromWei(newBalance2, 'ether'));

        } catch (error) {
            console.log("\nTransaction Failed:", error.message);
        }

        rl.close();
    });
}

sendTransaction();
