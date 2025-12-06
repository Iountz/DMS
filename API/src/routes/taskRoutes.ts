import { Router , Request, Response} from 'express';
import { Task } from '../models/task';
import { deletetask, gettask, gettasks, posttask, updatetask } from '../controllers/taskController';

const router = Router();
export let tasks: Task[] = [];

router.post('/posttask',posttask);
router.get('/',gettasks);
router.get('/:id',gettask);
router.put('/:id',updatetask);
router.delete('/:id',deletetask)
export default router;