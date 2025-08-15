import kafka from "./client.js"

const init = async () => {
    const admin = kafka.admin();
    console.log("Admin Connecting...");
    await admin.connect();
    console.log("Admin Connected successfully!");

    console.log("Creating Topic [Orders]");
    await admin.createTopics({
        topics: [
            {
                topic: "Orders",
                numPartitions: 2,
            }
        ]
    });
    console.log("Topic [Orders] created successfully!");

    console.log("Disconnecting Admin...");
    await admin.disconnect();
}

init();