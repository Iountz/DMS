import { Request, Response } from 'express';
import { getAllTasks, getTask, pushTask } from '../services/taskService';
import { Task } from '../models/task';
import { tasks } from '../routes/taskRoutes';

export const posttask = async (req: Request, res: Response)=> {
    const task: Task = {
        id:tasks.length+1, //hacky
        title:req.body.title,
        description:req.body.description,
        completed: false,
    };
    await pushTask(task);
    res.status(201).json(task);
}

export const gettasks = async (req: Request, res: Response)=>{
    const THEtasks= await getAllTasks();
    // console.log(THEtasks);
    res.json(THEtasks);
}

export const gettask= async(req: Request, res: Response)=>{
    const task = await getTask(parseInt(req.params.id));
    if(!task){
        res.status(404).send('Task not found');
    } else{
        res.json(task);
    }
}

export const updatetask = async(req: Request, res: Response)=>{
    const task = await getTask(parseInt(req.params.id));
    if(!task){
        res.status(404).send('Task not found');
    } else{
        task.title=req.body.title||task.title;
        task.description=req.body.description||task.description;
        task.completed=req.body.completed||task.completed;
    }
    res.json(task);
}

export const deletetask = async(req: Request, res: Response)=>{
    const index = tasks.findIndex((t) => t.id === parseInt(req.params.id));
    if (index === -1) {
        res.status(404).send('Task not found');
    } else {
        tasks.splice(index, 1);
        res.status(204).send();
    }
}