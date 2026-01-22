import mongoose from "mongoose";

const taskmodel = mongoose.Schema({
    title:{
        type:String,
        required: [true, 'please enter the task title']
    },
    description:{
        type:String,
        required: [true, 'please enter the task description']
    },
    status:{
        type:String,
        enum: ['to do', 'in progress', 'done'],
        default: 'to do',
    },
    priority:{
        type:String,
        enum: ['low', 'medium', 'high'],
        default: 'medium',
    },
    projectId:{
        type:String,
        required: [true, 'please mentioned the project id']
    },
    assignedTo:{
        type:String,
        required: [true, 'please mentioned the team member id']
    },
})

const TASKDB = mongoose.model("TASKDB", taskmodel)

export default TASKDB