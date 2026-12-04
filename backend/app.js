import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import { createServer } from 'http';

import { port, mongoDbUrl, corsOptions } from './config.js';
import { taskController } from './controller/taskController.js';
import { socketHandler } from './sockets/socketHandler.js';

// Main
const app = express();
const server = createServer(app);
export const io = new Server(server, { cors: corsOptions });
export const clients = new Set();

app.use(express.json());
app.use(cors(corsOptions));
app.use("/api/tasks", taskController);

const startServer = async () => {
    await mongoose.connect(mongoDbUrl);
    console.log(`App connected to database: ${mongoDbUrl}`);
    server.listen(port, () => console.log(`Server is running at port: ${port}`));
};

startServer().catch((err) => console.error("Unable to start server: \n", err));
socketHandler(io);