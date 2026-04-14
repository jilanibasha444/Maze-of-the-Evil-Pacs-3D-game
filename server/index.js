const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

let gameState = {
  score: 0,
  zombiesKilled: 0,
  bombsUsed: 0,
  wave: 1
};

app.use(express.json());

app.get('/api/game-state', (req, res) => {
  res.json(gameState);
});

app.post('/api/game-state', (req, res) => {
  gameState = { ...gameState, ...req.body };
  io.emit('gameStateUpdate', gameState);
  res.json(gameState);
});

app.post('/api/reset', (req, res) => {
  gameState = {
    score: 0,
    zombiesKilled: 0,
    bombsUsed: 0,
    wave: 1
  };
  io.emit('gameReset', gameState);
  res.json(gameState);
});

io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  socket.emit('gameStateUpdate', gameState);

  socket.on('killZombie', (data) => {
    gameState.zombiesKilled++;
    gameState.score += data.points || 10;
    gameState.wave = Math.floor(gameState.zombiesKilled / 10) + 1;
    io.emit('gameStateUpdate', gameState);
  });

  socket.on('dropBomb', (data) => {
    gameState.bombsUsed++;
    gameState.score += data.points || 50;
    io.emit('gameStateUpdate', gameState);
  });

  socket.on('disconnect', () => {
    console.log('Player disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Game server running on port ${PORT}`);
});
