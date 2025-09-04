import { Server } from "socket.io";
import express from "express";
import http from "http";

const app = express();
const server = http.createServer(app);

// Keep track of online users using a Map
const onlineUsers = new Map();

// Helper function to get a receiver's socket ID
export const getreceiverSocketId = (userId) => {
  return onlineUsers.get(userId);
};

const io = new Server(server, {
  cors: {
    origin: "*", // adjust this in production
    methods: ["GET", "POST"],
  },
  pingInterval: 25000, // send ping every 25s
  pingTimeout: 60000, // wait 60s for pong before disconnect
});

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;

  console.log(`User connected: ${socket.id}, userId: ${userId}`);

  if (userId) {
    onlineUsers.set(userId, socket.id);
    console.log(onlineUsers);
  }

  // Send updated online users to all clients
  io.emit("onlineUsers", Array.from(onlineUsers.keys()));

  socket.on("disconnect", () => {
    if (userId) {
      onlineUsers.delete(userId); // remove user from the map
      console.log(`User disconnected: ${userId}`);
    }
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });
});

export { app, server, io };
