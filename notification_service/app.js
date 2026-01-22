import express from "express"

const app = express()

app.get('/', (req,res) =>{
    res.send(`welcome to notification service`)
})

export default app