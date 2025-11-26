const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let onlineUsers = {};

io.on("connection", (socket) => {
    socket.on("join", (username) => {
        onlineUsers[socket.id] = username;
        io.emit("userList", Object.values(onlineUsers));
        io.emit("message", { user: "System", text: `${username} joined the chat` });
    });

    socket.on("sendMessage", (data) => {
        io.emit("message", data);
    });

    socket.on("privateMessage", (data) => {
        io.to(data.to).emit("privateMessage", {
            from: socket.id,
            senderName: onlineUsers[socket.id],
            text: data.text
        });
    });

    socket.on("disconnect", () => {
        const user = onlineUsers[socket.id];
        delete onlineUsers[socket.id];
        io.emit("userList", Object.values(onlineUsers));
        io.emit("message", { user: "System", text: `${user} left the chat` });
    });
});

http.listen(4000, () => console.log("Server running on http://localhost:4000"));
