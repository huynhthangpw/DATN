import express from 'express';
import { deleteTask, getAllTasks, postTasks, putTasks } from '../controllers/tasksControllers.js';

const router = express.Router();

router.post("/", postTasks)

router.get("/", getAllTasks)

router.put("/:id", putTasks)

router.delete("/:id", deleteTask)

export default router;