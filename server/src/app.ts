import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./modules/user/auth.routes";
import notificationRoutes from "./modules/notification/notification.routes";

export function createApp() {
  const app = express();

  app.use(morgan('short'));
  app.use(express.json());
  app.use(cors({
      origin: "http://localhost:3000",
      allowedHeaders: ["Content-Type", "Authorization"],
    }
  ));

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/notifications", notificationRoutes);

  // Fallback error handler
  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}
