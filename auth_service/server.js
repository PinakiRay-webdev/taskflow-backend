import app from "./app.js";
import connectDB from "./config/db.config.js";

const port = 8001

app.listen(port, () =>{
    connectDB()
    console.log(`The auth server is listenning on the port ${port}`)
})