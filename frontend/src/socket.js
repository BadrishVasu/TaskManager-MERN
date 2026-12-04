import { io } from "socket.io-client";
import { BACKEND_API_URL } from "../config.js";

export const socket = io(BACKEND_API_URL, { autoConnect: false });