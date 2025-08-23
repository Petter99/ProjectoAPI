import { json } from "express";
import tasks from "../database.js";
import { v4 as uuidv4 } from "uuid";

function getAll(req, res) {
    res.json(tasks);
    console.log(JSON.stringify({
        action: "get",
        route: "/tasks"
    }));
}
function create(req, res) {
    const uuid = uuidv4();
    if (!req.body.title || !req.body.state) {
        return res.status(400).json({ error: "Faltan datos obligatorios: title o state" });
    }
    const { title, state } = req.body;
    const newTask = { id: uuid, title, state };
    tasks.push(newTask);
    res.status(201).json({
        message: "Tarea creada correctamente",
        nuevaTarea: newTask,
    });
    console.log(JSON.stringify({
        action: "post",
        route: "/insert-task"
    }));
}


function deleteById(req, res) {
    const { id } = req.params;
    if (!req.params.id) {
        return res.status(400).json({
            error: "Falta el ID de la tarea"
        });
    }
    const index = tasks.findIndex(task => task.id === id);
    console.log(index)
    if (index === -1) {
        return res.status(404).json({
            error: "Tarea no encontrada",
            message: `No se encontró ninguna tarea con el ID: ${id}`
        });
    }
    const deletedTask = tasks[index];
    tasks.splice(index, 1);
    res.status(200).json({
        message: "Tarea eliminada correctamente",
        deletedTask: deletedTask
    });
    console.log(JSON.stringify({
        action: "delete",
        route: `/delete-task/:id`
    }));
}

function updateById(req, res) {
    if (!req.params.id) {
        return res.status(400).json({
            error: "Falta el ID de la tarea"
        });
    }
    const { id } = req.params;
    const { title, state } = req.body;

    const index = tasks.findIndex(task => task.id === id);

    const updatedTask = { id, title, state };
    tasks[index] = updatedTask;
    res.status(200).json({
        message: "Tarea actualizada correctamente",
        updatedTask: updatedTask,
    });
    console.log(JSON.stringify({
        action: "put",
        route: `/update-task/:id`
    }));
}
function getbyId(req, res) {
    const id = req.params.id;
    if (!req.params.id) {
        return res.status(400).json({
            error: "Falta el ID de la tarea"
        });
    }
    const index = tasks.findIndex(b => b.id === id);
    if (index === -1) {
        return res.status(404).json({
            error: "Tarea no encontrada",
            message: `No se encontró ninguna tarea con el ID: ${id}`
        });
    }
    res.json({
        tarea: tasks[index]
    });
    console.log(JSON.stringify({
        action: "get",
        route: `/get-task/:id`
    }));
}


function encontrarTareasCompletadas(req, res) {
    const completedTasks = tasks.filter(task => task.state === "completada");
    res.json({
        tareasCompletadas: completedTasks
    });
    console.log(JSON.stringify({
        action: "get",
        route: `/completed-tasks`
    }));
}

export { getAll, create, deleteById, updateById, getbyId, encontrarTareasCompletadas };