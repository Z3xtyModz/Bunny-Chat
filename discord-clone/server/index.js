require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const { Server: IOServer } = require('socket.io');

const authRoutes = require('./routes/auth');
const serversRoutes = require('./routes/servers');
const channelsRoutes = require('./routes/channels');
const authMiddleware = require('./middleware/auth');

const Message = require('./models/Message');
const Channel = require('./models/Channel');

const app = express();
const server = http.createServer(app);
const io = new IOServer(server, {
  cors: { origin: 'http://localhost:5173', credentials: true }
});

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/servers', authMiddleware, serversRoutes);
app.use('/api/channels', authMiddleware, channelsRoutes);

const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> {
    console.log('Mongo connected');
    server.listen(PORT, ()=> console.log(`Server listening on ${PORT}`));
  })
  .catch(err => console.error(err));

// Socket.IO real-time messaging
io.use(async (socket, next) => {
  // optional: implement JWT auth for sockets later
  next();
});

io.on('connection', (socket) => {
  console.log('socket connected:', socket.id);

  // join channel room
  socket.on('join_channel', (channelId) => {
    socket.join(channelId);
    console.log(`${socket.id} joined channel ${channelId}`);
  });

  socket.on('leave_channel', (channelId) => {
    socket.leave(channelId);
    console.log(`${socket.id} left channel ${channelId}`);
  });

  // new message
  socket.on('send_message', async (data) => {
    try {
      const channel = await Channel.findById(data.channelId);
      if (!channel) return;

      const message = new Message({
        channel: data.channelId,
        author: data.authorId,
        authorName: data.authorName,
        content: data.text,
        createdAt: new Date()
      });
      await message.save();

      io.to(data.channelId).emit('new_message', {
        _id: message._id,
        channel: message.channel,
        author: message.author,
        authorName: message.authorName,
        content: message.content,
        createdAt: message.createdAt
      });
    } catch (err) {
      console.error('send_message error', err);
    }
  });

  socket.on('disconnect', () => {
    console.log('socket disconnected', socket.id);
  });
});
