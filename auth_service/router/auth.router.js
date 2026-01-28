import { displayAllUser, login, logout, register, viewProfile } from "../controller/auth.controller.js";
import protect from "../middleware/protected.js"
import express from "express"

const authRouter = express.Router()

authRouter.post('/register', register)
authRouter.post('/login', login)
authRouter.get('/logout', logout)
authRouter.get('/profile', protect, viewProfile)
authRouter.get('/users', protect, displayAllUser)

export default authRouter