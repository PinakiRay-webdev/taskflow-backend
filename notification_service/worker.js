import amqp from "amqplib";
import dotenv from "dotenv";

dotenv.config();

export const startNotificationWorker = async () => {
    try {
        const connection = await amqp.connect(process.env.AMQP_URL);
        const channel = await connection.createChannel();
        
        await channel.assertQueue("task_notifications", { durable: true });
        
        console.log("Notification Worker is waiting for messages...");

        channel.consume("task_notifications", (msg) => {
            if (msg !== null) {
                const taskData = JSON.parse(msg.content.toString());
                
                console.log("-----------------------------------------");
                console.log("RECEIVED NOTIFICATION EVENT");
                console.log(`Sending alert to User: ${taskData.assignedTo}`);
                console.log(`Message: You have been assigned to "${taskData.title}"`);
                console.log("-----------------------------------------");
                
                channel.ack(msg);
            }
        });
    } catch (error) {
        console.error("Worker Error:", error.message);
    }
};