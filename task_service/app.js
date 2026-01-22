import express from "express"
import taskRouter from "./router/task.router.js"

const app = express()

app.use(express.json())
app.use(taskRouter)

app.get('/', (req, res) =>{
    res.status(200).send(`welcome to the task service`)
})

export default app