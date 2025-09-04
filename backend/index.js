import express from "express";
import dotenv from "dotenv";
import authRoutes from "./src/routes/auth.routes.js";
import messageRoutes from "./src/routes/message.route.js";
import { app, server, io } from "./src/lib/socket.js";
// import messageRoutes from "./src/routes/message.route.js";
import connectDb from "./config/db.js";
dotenv.config();

import cors from "cors";
// const app = express();

app.use(cors());
app.use(express.json());

//normal routing

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);
server.listen(process.env.PORT, () => {
  connectDb();
  console.log(`server is running 🏃‍➡️\n http://localhost:${process.env.PORT}`);
});
