import PROJECTDB from "../model/project.model.js";

export const createProject = async (req, res) =>{
    try {
        const {projectName, ownerId, member} = req.body;

        const newProject = await new PROJECTDB({projectName, ownerId, member})

        newProject.member.push({userId: ownerId, role: "admin"})

        newProject.save()

        res.status(201).send({status: "success", newProject})
    } catch (error) {
        res.status(400).send({status: "error", message: error.message})
    }
}

export const displayAllProject = async (req, res) =>{
    try {
        const projects = await PROJECTDB.find()
        res.status(200).send({status: "success", projects})
    } catch (error) {
        res.status(400).send({status: "error", message: error.message})
    }
}

export const deleteProjectById = async (req, res) =>{
    try {
        await PROJECTDB.findByIdAndDelete(req.params.id)
        res.status(200).send({status: "success", message: `Your project with id ${req.params.id} is deleted`})
    } catch (error) {
        res.status(400).send({status: "error", message: error.message})
    }
}

export const updateProjectById = async (req,res) =>{
    try {
        const updates = req.body
        await PROJECTDB.findByIdAndUpdate(req.params.id, updates, {new: true})
        res.status(200).send({status: "success", message: `Your project with id ${req.params.id} is updates`})
    } catch (error) {
        res.status(400).send({status: "error", message: error.message})
    }
}