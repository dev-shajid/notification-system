import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { setSocketServer } from "./socket.registry";

export function initSocketServer(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    cors: { origin: "*" }, // tighten in real production
  });

  // Auth middleware: client connects with ?token=<jwt>
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.query?.token;
    if (!token || typeof token !== "string") {
      return next(new Error("Missing auth token"));
    }
    try {
      const payload = jwt.verify(token, env.jwtSecret) as { userId: string };
      (socket as any).userId = payload.userId;
      next();
    } catch {
      next(new Error("Invalid auth token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = (socket as any).userId as string;
    // Each user joins a private room keyed by their userId.
    // This lets us emit to "all of this user's connected devices" without tracking socket ids.
    socket.join(`user:${userId}`);

    socket.on("disconnect", () => {
      // room membership cleans up automatically
    });
  });

  setSocketServer(io);
  return io;
}
