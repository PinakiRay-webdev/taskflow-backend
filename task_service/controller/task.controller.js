import TASKDB from "../model/task.model.js";
import { sendToNotificationQueue } from "../utils/producer.js";

export const createTask = async (req,res) =>{
    try {
        const {title, description, status, priority, projectId, assignedTo} = req.body

        const newTask = await new TASKDB({title,description, status, priority, projectId, assignedTo})
        
        newTask.save()

        await sendToNotificationQueue({taskId: newTask._id, assignedTo: newTask.assignedTo, title: newTask.title})

        res.status(201).send({status:"success", newTask})
        
    } catch (error) {
        res.status(400).send({status:"error", message:error.message})
    }
}

export const displayAllTask = async (req,res) =>{
    try {

        const tasks = await TASKDB.find()

        res.status(200).send({status:"success", tasks})
        
    } catch (error) {
        res.status(400).send({status:"error", message:error.message})
    }
}


export const deleteTaskById = async (req,res) =>{
    try {

        await TASKDB.findByIdAndDelete(req.params.id)

        res.status(200).send({status:"success", message: `Your task with id ${req.params.id} is deleted`})
        
    } catch (error) {
        res.status(400).send({status:"error", message:error.message})
    }
}

export const updateTaskById = async (req,res) =>{
    try {

        const updates = req.body

        await TASKDB.findByIdAndUpdate(req.params.id, updates, {new: true})

        res.status(200).send({status:"success", message: `Your task with id ${req.params.id} is update`})
        
    } catch (error) {
        res.status(400).send({status:"error", message:error.message})
    }
}