const express = require('express');
const { Server } = require('socket.io');
const http = require('http');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// ЭТА СТРОКА ОБЯЗАТЕЛЬНА — РАЗДАЁТ ФАЙЛЫ
app.use(express.static('.'));

let colors = [0, 0, 0, 0];

io.on('connection', (socket) => {
  console.log('Пользователь зашёл');
  socket.emit('update', colors);

  socket.on('toggle', (index) => {
    colors[index] = 1 - colors[index];
    io.emit('update', colors);
  });
});

server.listen(3000, () => {
  console.log('Сайт запущен! Открой http://localhost:3000');
});