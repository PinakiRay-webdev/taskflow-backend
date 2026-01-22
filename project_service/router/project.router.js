import express from "express"
import { createProject, deleteProjectById, displayAllProject, updateProjectById } from "../controller/project.controller.js";

const projectRouter = express.Router()

projectRouter.post('/createproject', createProject)
projectRouter.get('/projects', displayAllProject)
projectRouter.delete('/deleteproject/:id', deleteProjectById)
projectRouter.patch('/updateproject/:id', updateProjectById)

export default projectRouter