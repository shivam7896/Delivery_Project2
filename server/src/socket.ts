import { Server as SocketIOServer } from 'socket.io';
import http from 'http';

let io: SocketIOServer | null = null;

export function initSocket(server: http.Server, corsOrigin: string): SocketIOServer {
  io = new SocketIOServer(server, {
    cors: { origin: corsOrigin, methods: ['GET', 'POST'] }
  });

  io.on('connection', (socket) => {
    // simple connection logs
    // eslint-disable-next-line no-console
    console.log('Socket connected', socket.id);

    socket.on('disconnect', () => {
      // eslint-disable-next-line no-console
      console.log('Socket disconnected', socket.id);
    });
  });

  return io;
}

export function getIO(): SocketIOServer {
  if (!io) {
    throw new Error('Socket.io not initialized. Call initSocket first.');
    }
  return io;
}
