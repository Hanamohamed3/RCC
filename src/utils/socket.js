// socket.js
import {Server} from "socket.io";
// import { authenticateSocket } from "./middlewares/authSocket.js";
// import prisma from "./config/prisma.js";

let io; // store reference globally

export const initSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: "*", // set to your frontend URL in production
            methods: ["GET", "POST"],
        },
    });

    io.on("connection", (socket) => {
        console.log(`🔌 User connected: ${socket.id}`);

        socket.on("joinConversation", ({conversationId, userId}) => {
            socket.join(conversationId);
            console.log(`User ${userId} joined conversation ${conversationId}`);
        });

        socket.on("typing", ({conversationId, userId}) => {
            socket.to(conversationId).emit("typing", {userId, conversationId});
        });

        socket.on("leaveConversation", ({conversationId, userId}) => {
            socket.leave(conversationId);
            console.log(`User ${userId} left conversation ${conversationId}`);
        });

        socket.on("disconnect", () => {
            console.log(`❌ User disconnected: ${socket.id}`);
        });
    });

    return io;
};

// Helper to use in controllers
export const getIO = () => {
    if (!io) throw new Error("Socket.io not initialized!");
    return io;
};
