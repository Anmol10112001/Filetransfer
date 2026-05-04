require('dotenv').config();

// EXIT HANDLERS FOR DEBUGGING
process.on('uncaughtException', (err) => {
  console.error('\n❌ CRITICAL UNCAUGHT EXCEPTION:');
  console.error(err.stack);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('\n❌ UNHANDLED REJECTION:');
  console.error(reason);
});

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');
const Message = require('./models/Message');
const jwt = require('jsonwebtoken');
const User = require('./models/User');

// Connect to MongoDB
connectDB();

const app = express();
const server = http.createServer(app);

// Socket.io setup with CORS for React Native
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: '🚀 Chat Server is running', status: 'OK' });
});

// ─────────── Socket.io Logic ───────────
const onlineUsers = new Map(); // userId -> socketId

io.use(async (socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) return next(new Error('Authentication error'));
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = await User.findById(decoded.id).select('-password');
    next();
  } catch {
    next(new Error('Authentication error'));
  }
});

io.on('connection', async (socket) => {
  const userId = socket.user._id.toString();
  const username = socket.user.username;

  console.log(`🟢 User connected: ${username} (${socket.id})`);

  // Track online users
  onlineUsers.set(userId, socket.id);
  await User.findByIdAndUpdate(userId, { isOnline: true });

  // Broadcast updated online users list
  io.emit('online_users', Array.from(onlineUsers.keys()));

  // Join global room
  socket.join('global');

  // Handle send_message event
  socket.on('send_message', async (data) => {
    try {
      const { content } = data;
      if (!content || !content.trim()) return;

      // Save to DB
      const message = await Message.create({
        sender: socket.user._id,
        receiver: null,
        content: content.trim(),
      });

      const populated = await message.populate('sender', 'username');

      // Broadcast to all in global room
      io.to('global').emit('new_message', {
        _id: populated._id,
        content: populated.content,
        sender: { _id: populated.sender._id, username: populated.sender.username },
        createdAt: populated.createdAt,
      });
    } catch (err) {
      console.error('Send message error:', err.message);
    }
  });

  // Handle typing events
  socket.on('typing', () => {
    socket.to('global').emit('user_typing', { username });
  });

  socket.on('stop_typing', () => {
    socket.to('global').emit('user_stop_typing', { username });
  });

  // Disconnect
  socket.on('disconnect', async () => {
    console.log(`🔴 User disconnected: ${username}`);
    onlineUsers.delete(userId);
    await User.findByIdAndUpdate(userId, { isOnline: false });
    io.emit('online_users', Array.from(onlineUsers.keys()));
  });
});

// ─────────────────────────────────────────
const PORT = process.env.PORT || 5000;

// GLOBAL ERROR HANDLER MIDDLEWARE
app.use((err, req, res, next) => {
  console.error('\n❌ SERVER ERROR MIDDLEWARE:');
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

server.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://127.0.0.1:${PORT}`); // Changed localhost to 127.0.0.1 for clarity
});
