import app from "./app.js";
import connectDB from "./config/db.config.js";

const port = 8002

app.listen(port, () =>{
    connectDB()
    console.log(`The project server is listening on ${port}`)
})