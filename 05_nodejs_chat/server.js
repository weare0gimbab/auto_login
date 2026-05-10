const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("사용자 연결됨");

  socket.on("chat message", (msg) => {
    io.emit("chat message", `${socket.id}: ${msg}`);
    console.log("메시지 받음:", msg);

    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("사용자 나감");
  });
});

server.listen(3000, () => {
  console.log("서버 실행: http://localhost:3000");
});
