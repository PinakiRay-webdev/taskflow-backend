import amqp from "amqplib";
import dotenv from "dotenv";

dotenv.config();

let channel;

export const connectQueue = async () => {
    try {
        const connection = await amqp.connect(process.env.AMQP_URL);
        channel = await connection.createChannel();
        // We ensure the queue exists before sending
        await channel.assertQueue("task_notifications", { durable: true });
        console.log("Connected to CloudAMQP");
    } catch (error) {
        console.error("CloudAMQP Connection Error:", error.message);
    }
};

export const sendToNotificationQueue = async (data) => {
    try {
        if (!channel) await connectQueue();
        

        const message = Buffer.from(JSON.stringify(data));
        
        channel.sendToQueue("task_notifications", message, { persistent: true });
        console.log("Message sent to Notification Queue");
    } catch (error) {
        console.error("Error sending message to queue:", error.message);
    }
};