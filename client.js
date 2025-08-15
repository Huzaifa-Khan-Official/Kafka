import { Kafka } from "kafkajs"

const kafka = new Kafka({
    clientId: "kafka-app",
    brokers: ["<PRIVATE_IP>:9092"],
})

export default kafka