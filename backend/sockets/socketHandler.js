import { clients } from "../app.js";
import { getTasksRepo } from "../repository/taskRepository.js";

export const socketHandler = (io) => {
    io.on('connection', async (socket) => {
        clients.add(socket);
        console.log("A User connected:", socket.id);

        try {
            const tasks = await getTasksRepo();
            socket.emit('send-task', tasks);
        } catch (err) {
            console.error("Failed to send initial tasks: \n", err);
        }

        socket.on('disconnect', () => {
            clients.delete(socket);
            console.log('User disconnected:', socket.id);
        });
    });
};