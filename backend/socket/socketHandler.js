const initSocket = (io) => {
  io.on('connection', (socket) => {
    socket.on('join-room', (room) => room && socket.join(room));
  });
};
module.exports = initSocket;
