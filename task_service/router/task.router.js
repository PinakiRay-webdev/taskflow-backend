import express from "express";
import { createTask, deleteTaskById, displayAllTask, updateTaskById } from "../controller/task.controller.js";

const taskRouter = express.Router()

taskRouter.post('/createtask', createTask)
taskRouter.get('/displaytasks', displayAllTask)
taskRouter.delete('/deletetask/:id', deleteTaskById)
taskRouter.patch('/updatetask/:id', updateTaskById)

export default taskRouter