import dotenv from "dotenv";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import { connect } from "./config/db";

import userRoutes from "./routes/userRoutes";
import transporterRoutes from "./routes/transporterRoutes";
import purchaseOrderRoutes from "./routes/purchaseOrderRoutes";
import goodsRoutes from "./routes/goodsRoutes";
import bookingRoutes from "./routes/bookingRoutes";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Adjust for production
    methods: ["GET", "POST"]
  }
});

const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN || "https://transport-managment-system-xi.vercel.app/";
const allowedOrigins = ["http://localhost:5173", ALLOW_ORIGIN].filter(Boolean);

app.use(express.json());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  })
);

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  if (err.message === "Not allowed by CORS") {
    return res
      .status(403)
      .json({ error: "CORS policy does not allow this origin." });
  }
  next(err);
});

// Database connection
connect();

// Socket.io for Real-time Fleet Tracking
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("updateLocation", (data) => {
    // data: { bookingId: string, lat: number, lng: number }
    console.log("Location update received:", data);
    // Broadcast to other interested clients (e.g., the farmer)
    io.emit(`locationUpdate:${data.bookingId}`, data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.get("/api", (req: Request, res: Response) => {
  res.send("Transportation System API Started");
});

app.use("/api", userRoutes);
app.use("/api", transporterRoutes);
app.use("/api", purchaseOrderRoutes);
app.use("/api", goodsRoutes);
app.use("/api", bookingRoutes);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server is running on http://0.0.0.0:${PORT}`);
});
