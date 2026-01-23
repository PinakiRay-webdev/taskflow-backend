import express from "express"
import expressProxy from "express-http-proxy"
import cors from "cors"

const app = express()

app.use(cors())

app.use('/api/auth', expressProxy('http://localhost:8001'))
app.use('/api/project', expressProxy('http://localhost:8002'))
app.use('/api/task', expressProxy('http://localhost:8003'))
app.use('/api/notification', expressProxy('http://localhost:8004'))

app.get('/', (req,res) =>{
    res.send(`Welcome to the taskflow`)
})

export default app