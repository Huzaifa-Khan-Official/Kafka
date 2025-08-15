import kafka from "./client.js"
const group = process.argv[2];

const init = async () => {
    const consumer = kafka.consumer({ groupId: `${group}` });

    console.log("Consumer Connecting");
    await consumer.connect();
    console.log("Consumer Connected successfully!");

    await consumer.subscribe({
        topics: ["Orders"],
        fromBeginning: true,
    });

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log(`
                group ==> ${group}
                topic ==> ${topic}
                partition ==> ${partition}
                key ==> ${message.key}
                value ==> ${message.value.toString()}
            `);
        }
    })
}

init();