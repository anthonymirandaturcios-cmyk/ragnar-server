import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, { 
  cors: { origin: "*" } 
});

io.on('connection', (socket) => {
  console.log('Ragnar conectado:', socket.id);
});

const PORT = process.env.PORT || 3000; // Render pone el puerto en variable de entorno
server.listen(PORT, () => {
  console.log(`Ragnar Server en puerto ${PORT}`);
});