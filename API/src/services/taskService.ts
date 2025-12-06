// connection to db, bypassed for now
// import { prisma } from '../prisma';
import { Task } from "../models/task";
import { tasks } from "../routes/taskRoutes";
export const pushTask = async (newTask:Task) => {
  return tasks.push(newTask);
};
export const getAllTasks = async ()=>{
  return tasks;
}
export const getTask = async (id:Number=NaN)=>{
  const task=tasks.find((t)=> t.id === id);
  return task;
}
// export const deleteTask = async(id:Number)=>{
//   const task= await getTask(id);
  
// }