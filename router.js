import express from 'express';
import * as taskController from './controllers/taskController.js';

const router = express.Router();

router.get("/tasks", taskController.getAll);
router.post("/insert-task", taskController.create);
router.delete("/delete-task/:id", taskController.deleteById);
router.put("/update-task/:id", taskController.updateById);
router.get("/get-task/:id", taskController.getbyId);
router.get("/completed-tasks", taskController.encontrarTareasCompletadas);

export default router;