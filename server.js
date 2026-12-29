const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
app.use(express.static("public"));
app.get("/health", (_, res) => res.json({ ok: true, game: "VOID REIGN" }));

const rooms = new Map();
const makeCode = () => Math.random().toString(36).slice(2, 7).toUpperCase();
const newRoom = code => ({ code, players: {}, orb: { x: 450, y: 260 } });
function snapshot(room) { return { players: room.players, orb: room.orb }; }
function placeOrb(room) { room.orb = { x: 40 + Math.random()*820, y: 40 + Math.random()*440 }; }
function join(socket, code) {
  let room = rooms.get(code);
  if (!room) return socket.emit("notice", "Room not found. Check the code.");
  if (Object.keys(room.players).length >= 2) return socket.emit("roomFull");
  room.players[socket.id] = { x: 120 + Object.keys(room.players).length*620, y: 260, score: 0, name: "Pilot" };
  socket.join(code); socket.data.room = code;
  socket.emit("roomJoined", { code, state: snapshot(room) });
  io.to(code).emit("gameState", snapshot(room));
  io.to(code).emit("notice", "Player joined. Energy-orb round started!");
}
io.on("connection", socket => {
  socket.on("createRoom", () => {
    let code; do { code = makeCode(); } while (rooms.has(code));
    rooms.set(code, newRoom(code)); join(socket, code);
  });
  socket.on("joinRoom", code => join(socket, String(code||"").toUpperCase().slice(0,8)));
  socket.on("move", input => {
    const room = rooms.get(socket.data.room); if (!room || !room.players[socket.id]) return;
    const p = room.players[socket.id]; const dx = Math.max(-1,Math.min(1,Number(input?.dx)||0)); const dy = Math.max(-1,Math.min(1,Number(input?.dy)||0));
    const mag = Math.hypot(dx,dy)||1; p.x = Math.max(18,Math.min(882,p.x+dx/mag*4)); p.y = Math.max(18,Math.min(502,p.y+dy/mag*4));
    if (Math.hypot(p.x-room.orb.x,p.y-room.orb.y)<26) { p.score++; placeOrb(room); }
    io.to(room.code).emit("gameState", snapshot(room));
  });
  socket.on("disconnect", () => {
    const code = socket.data.room, room = rooms.get(code); if (!room) return;
    delete room.players[socket.id]; io.to(code).emit("gameState", snapshot(room)); io.to(code).emit("notice","A player disconnected.");
    if (!Object.keys(room.players).length) rooms.delete(code);
  });
});
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`VOID REIGN server listening on ${PORT}`));
