import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import proxy from "express-http-proxy";
import http from "http";
import httpProxy from "http-proxy";

import protect from "./middleware/isLogin.js";
import { getCurrectUser } from "./controllers/userController.js";
import { proxyWithHeader } from "./utils/proxyWithHeader.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;
const terminalServiceUrl =
  process.env.TERMINAL_SERVICE_URL || "http://localhost:8005";

app.use(express.json());

const server = http.createServer(app);

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(cookieParser());
app.use(morgan("dev"));

// Auth microservice
app.use(
  "/api/auth",
  proxy(process.env.AUTH_SERVICE_URL || "http://localhost:8001")
);

// Current user
app.get("/api/me", protect, getCurrectUser);

// Project microservice
app.use(
  "/api/project",
  protect,
  proxyWithHeader(process.env.PROJECT_SERVICE_URL || "http://localhost:8002")
);

// File microservice
app.use(
  "/api/file",
  protect,
  proxyWithHeader(process.env.FILE_SERVICE_URL || "http://localhost:8003")
);

// AI microservice
app.use(
  "/api/ai",
  protect,
  proxyWithHeader(process.env.AI_SERVICE_URL || "http://localhost:8004")
);

// Terminal microservice
app.use("/api/terminal", protect, proxy(terminalServiceUrl));

// Gateway health check
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Gateway is up and running",
  });
});

const socketProxy = httpProxy.createProxyServer({
  target: terminalServiceUrl || "http://localhost:8005",
  ws: true,
});

socketProxy.on("error", (err, req, resOrSocket) => {
  console.error("Socket proxy error:", err.message);

  if (resOrSocket && typeof resOrSocket.writeHead === "function") {
    if (!resOrSocket.headersSent) {
      resOrSocket.writeHead(502, { "Content-Type": "application/json" });
    }
    resOrSocket.end(JSON.stringify({ message: "Terminal service unavailable" }));
    return;
  }

  if (resOrSocket && !resOrSocket.destroyed) {
    resOrSocket.end();
  }
});

app.use("/socket.io", (req, res) => {
  socketProxy.web(req, res, {
    target: terminalServiceUrl || "http://localhost:8005",
  });
});

server.on("upgrade", (req, socket, head) => {
  if (req.url.startsWith("/socket.io")) {
    socketProxy.ws(req, socket, head, {
      target: terminalServiceUrl || "http://localhost:8005",
    });
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Gateway is running on port ${port}`);
});