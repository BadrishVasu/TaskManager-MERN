import { io } from "../app.js";
import { taskModel } from "../model/task.js";
import { getTasksRepo,
        getTaskByIdRepo,
        addTaskRepo,
        updateTaskByIdRepo,
        deleteTaskByIdRepo } from "../repository/taskRepository.js";

const broadcastTasks = async () => {
    const tasks = await getTasksRepo();
    io.emit('send-task', tasks);
};

export const getTasks = async (req, res) => {
    try {
        const allTasks = await getTasksRepo();
        return res.status(200).json({
            count: allTasks.length,
            data: allTasks
        });
    } catch (err) {
        console.error("Error fetching tasks: \n", err);
        return res.status(500).json({ message : err.message });
    }
};

export const getTaskById = async (req, res) => {
    try {
        const taskId = req.params.id;
        const task = await getTaskByIdRepo(taskId);
        return res.status(200).json(task);
    } catch (err) {
        console.error(`Error finding task ${taskId}: \n`, err);
        return res.status(500).json({ message : err.message });
    }
}

export const addTask = async (req, res) => {
    try {
        const newTask = new taskModel(req.body);
        console.log(newTask);
        newTask.uploadDate = new Date();

        const savedNewTask = await addTaskRepo(newTask);
        await broadcastTasks();

        return res.status(201).json(savedNewTask);
    } catch (err) {
        console.error("Error creating task: \n", err);
        return res.status(501).json({ message : err.message });
    }
}

export const updateTaskById = async (req, res) => {
    try {
        if (req.body.uploadDate) {
            return res.status(403).json({ message : `Cannot accept new upload date` });
        }
        const taskId = req.params.id;
        const updatedTask = {
            title : req.body.title,
            description : req.body.description,
            status: req.body.status
        }
        const savedUpdatedTask = await updateTaskByIdRepo(taskId, updatedTask);
        await broadcastTasks();

        return res.status(202).json(savedUpdatedTask);
    } catch (err) {
        console.error("Error updating task: \n", err);
        return res.status(502).json({ message : err.message });
    }
}

export const deleteTaskById = async (req, res) => {
    try {
        const taskId = req.params.id;
        await deleteTaskByIdRepo(taskId);
        await broadcastTasks();

        return res.status(203).json({ message: `Task ${taskId} has been deleted`});
    } catch (err) {
        console.error("Error deleting task: \n", err);
        return res.status(503).json({ message: err.message });
    }
}
