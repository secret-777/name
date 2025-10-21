const { json } = require("express");
const { Server } = require("socket.io");

function socketConnection(server) {
    // 🔹 Socket.IO instance yaratish
    const io = new Server(server, {
        cors: {
            origin: "*", // frontend domenini bu yerda cheklash mumkin
            methods: ["GET", "POST"],
        },
    });

    console.log("⚡ Socket.IO ulandi");

    const users = []

    // 🔹 Har bir foydalanuvchi ulanayotganda
    io.on("connection", (socket) => {
        console.log("yangi user:", socket.id);
        socket.on('w', (malumot) => {
            console.log(malumot);
        })
        socket.on('s', (malumot) => {
            console.log(malumot)
        })
        socket.on('a', (malumot) => {
            console.log(malumot)
        })
        socket.on('d', (malumot) => {
            console.log(malumot)
        })

        socket.on('join', (user) => {
            const checkuser = users.find(item => item.name === user.name)

            if (!checkuser) {
                users.push(user)
                console.log(users)
            }
            io.emit('userConnected', users);
        })
    });
}

module.exports = socketConnection;
