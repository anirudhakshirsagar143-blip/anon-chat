const socket = io();

function joinChat() {
    const username = document.getElementById("username").value.trim();
    if (!username) return alert("Enter a nickname!");

    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("chat-screen").classList.remove("hidden");

    socket.emit("join", username);
}

socket.on("message", (data) => {
    const messages = document.getElementById("messages");
    messages.innerHTML += `<div class="message"><b>${data.user}:</b> ${data.text}</div>`;
});

socket.on("userList", (list) => {
    const userList = document.getElementById("userList");
    userList.innerHTML = "";

    list.forEach(user => {
        let li = document.createElement("li");
        li.textContent = user;
        userList.appendChild(li);
    });
});

function sendMessage() {
    const msg = document.getElementById("messageInput").value;
    if (!msg) return;

    socket.emit("sendMessage", { user: "You", text: msg });
    document.getElementById("messageInput").value = "";
}
