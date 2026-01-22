import app from "./app.js";
import connectDB from "./config/db.config.js";

const port = 8003

app.listen(port, () =>{
    connectDB()
    console.log(`The task server is listenning on the port ${port}`)
})