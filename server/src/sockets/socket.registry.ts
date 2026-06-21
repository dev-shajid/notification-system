import { Server } from "socket.io";

let ioInstance: Server | null = null;

export function setSocketServer(io: Server) {
  ioInstance = io;
}

export function getSocketServer(): Server {
  if (!ioInstance) throw new Error("Socket.io server not initialized yet");
  return ioInstance;
}
