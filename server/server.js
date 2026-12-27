const express  = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app        = express();
const httpServer = createServer(app);
const io         = new Server(httpServer, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

const players    = {};

// CORS — permette fetch dal browser (Netlify → Railway)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/', (req, res) => {
  res.json({ status: 'ok', online: Object.keys(players).length });
});

io.on('connection', (socket) => {
  socket.on('join', (data) => {
    players[socket.id] = {
      id: socket.id, username: data.username, skin: data.skin,
      x: data.x, y: data.y, angle: data.angle, hp: data.hp, score: 0,
    };
    socket.emit('players', players);
    socket.broadcast.emit('player_joined', players[socket.id]);
    console.log(`[+] ${data.username} in partita. Online: ${Object.keys(players).length}`);
  });

  socket.on('update', (data) => {
    if (!players[socket.id]) return;
    Object.assign(players[socket.id], data);
    socket.broadcast.emit('player_update', { id: socket.id, ...data });
  });

  socket.on('bullet', (data) => {
    socket.broadcast.emit('bullet', { shooterId: socket.id, ...data });
  });

  socket.on('hit', (data) => {
    const target = players[data.targetId];
    if (!target) return;
    target.hp = Math.max(0, target.hp - (data.damage || 3));
    io.to(data.targetId).emit('take_damage', {
      from: socket.id, fromUsername: players[socket.id]?.username || '?',
      damage: data.damage || 3, hp: target.hp,
    });
    io.emit('player_update', { id: data.targetId, hp: target.hp });
  });

  socket.on('leave_game', () => {
    if (players[socket.id]) {
      console.log(`[-] ${players[socket.id].username} uscito`);
      delete players[socket.id];
    }
    io.emit('player_left', socket.id);
  });

  socket.on('disconnect', () => {
    if (players[socket.id]) {
      console.log(`[-] ${players[socket.id].username} disconnesso`);
      delete players[socket.id];
    }
    io.emit('player_left', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => console.log(`Space Race server sulla porta ${PORT}`));
