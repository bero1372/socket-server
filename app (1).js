const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// صفحة تيست بسيطة
app.get('/', (req, res) => {
  res.send('Socket.IO Server is running! ✅');
});

io.on('connection', (socket) => {
  console.log('✅ User connected:', socket.id);

  // تيست: استقبال رسالة وبعتها للكل
  socket.on('message', (data) => {
    console.log('Message received:', data);
    io.emit('message', data);
  });

  socket.on('disconnect', () => {
    console.log('❌ User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
