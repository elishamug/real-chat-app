const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname)); // serves frontend files

// Tubike users bose
let users = {};

io.on("connection", (socket) => {
  console.log("Umukoresha yinjiye!");

  // User yinjiye
  socket.on("setUsername", (username) => {
    socket.username = username;
    users[socket.id] = username;

    // Bamenyeshe abandi
    io.emit("chatMessage", { user: "System", text: `${username} yinjiyemo 👋` });

    // Update users list
    io.emit("usersList", Object.values(users));
  });

  // Message
  socket.on("chatMessage", (msg) => {
    io.emit("chatMessage", { user: socket.username, text: msg });
  });

  // User asohotse
  socket.on("disconnect", () => {
    if (socket.username) {
      io.emit("chatMessage", { user: "System", text: `${socket.username} yasohotse 🚪` });
      delete users[socket.id];
      io.emit("usersList", Object.values(users));
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server iri kuri http://localhost:${PORT}`);
});

