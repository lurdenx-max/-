// Подключаемся к серверу
const socket = io();

// Находим все квадраты
const boxes = document.querySelectorAll('.box');

// Когда сервер присылает обновление — обновляем цвета
socket.on('update', (colors) => {
  boxes.forEach((box, index) => {
    if (colors[index] === 1) {
      box.classList.add('white');
    } else {
      box.classList.remove('white');
    }
  });
});

// При клике на квадрат — отправляем сигнал на сервер
boxes.forEach(box => {
  box.addEventListener('click', () => {
    const index = box.dataset.index;
    socket.emit('toggle', parseInt(index));
  });
});