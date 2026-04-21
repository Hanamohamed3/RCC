import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";

export const authenticateSocket = async (socket, next) => {
  try {
    // const token = socket.handshake.auth?.token;
    const token = socket.handshake.query.token;
    if (!token) return next(new Error("Authentication error"));

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "supersecret");
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });

    if (!user) return next(new Error("User not found"));

    socket.user = user;
    next();
  } catch (err) {
    next(new Error("Authentication error"));
  }
};
