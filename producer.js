import readline from "readline";
import kafka from "./client.js";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
})

const init = async () => {
    const producer = kafka.producer();

    console.log("Producer Connecting...");
    await producer.connect();
    console.log("Producer Connected successfully!");

    rl.setPrompt("> ");
    rl.prompt();

    rl.on("line", async (line) => {
        const [id, orderName, price, location] = line.split(" ");

        if (!id || !orderName || !price || !location) return rl.prompt();
        await producer.send({
            topic: "Orders",
            messages: [
                {
                    partition: location.toLowerCase() === "karachi" ? 0 : 1,
                    key: id,
                    value: `${orderName} - ${price}`,
                }
            ]
        })
    }).on("close", async () => {
        await producer.disconnect();
    })
}

init();