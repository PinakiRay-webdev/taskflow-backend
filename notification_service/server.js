import app from "./app.js";
import { startNotificationWorker } from "./worker.js";

const port = 8004

app.listen(port, () =>{
    console.log(`The notification server is listenning on port ${port}`)
    startNotificationWorker()
})
