import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {   
  cors: {
    origin: "http://localhost:5173"
  } });

io.on("connection", (socket) => {
  console.log(socket.rooms); 

  // On receiving chat request
  socket.on('chat', (arg) => {
    console.log("New message received");
    io.emit("chat", arg)
  })
});

httpServer.listen(4000);