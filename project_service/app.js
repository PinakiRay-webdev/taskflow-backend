import express from "express"
import projectRouter from "./router/project.router.js"

const app = express()

app.use(express.json())
app.use(projectRouter)

app.get('/', (req,res) =>{
    res.status(200).send(`welcome to the project service`)
})

export default app