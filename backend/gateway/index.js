

// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import morgan from "morgan";
// import proxy from "express-http-proxy";

// import protect from "./middleware/isLogin.js";
// import { getCurrectUser } from "./controllers/userController.js";
// import { proxyWithHeader } from "./utils/proxyWithHeader.js";

// dotenv.config();

// const app = express();

// const port = process.env.PORT || 3000;

// app.use(express.json());

// app.use(
//   cors({
//     origin: process.env.CLIENT_URL || "http://localhost:5173",
//     credentials: true,
//   })
// );

// app.use(cookieParser());
// app.use(morgan("dev"));

// // Auth microservice
// app.use(
//   "/api/auth",
//   proxy(process.env.AUTH_SERVICE_URL || "http://localhost:3001")
// );

// // Current user
// app.get("/api/me", protect, getCurrectUser);

// // Project microservice
// app.use(
//   "/api/project",
//   protect,
//   proxyWithHeader(
//     process.env.PROJECT_SERVICE_URL || "http://localhost:3002"
//   )
// );

// // file microservice
// app.use(
//   "/api/file",
//   protect,
//   proxyWithHeader(process.env.FILE_SERVICE_URL || "http://localhost:3003")
// );

// // AI microservice
// app.use(
//   "/api/ai",
//   protect,
//   proxyWithHeader(
//     process.env.AI_SERVICE_UR || "http://localhost:3004"
//   )
// );
// // AI microservice
// app.use(
//   "/api/terminal",
//   protect,
//   proxyWithHeader(
//     process.env.AI_SERVICE_UR || "http://localhost:3004"
//   )
// );


// // Gateway health check
// app.get("/", (req, res) => {
//   return res.status(200).json({
//     success: true,
//     message: "Gateway is up and running",
//   });
// });

// app.listen(port, () => {
//   console.log(`Gateway is running on port ${port}`);
// });
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import proxy from "express-http-proxy";

import protect from "./middleware/isLogin.js";
import { getCurrectUser } from "./controllers/userController.js";
import { proxyWithHeader } from "./utils/proxyWithHeader.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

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
  proxy(process.env.AUTH_SERVICE_URL || "http://localhost:3001")
);

// Current user
app.get("/api/me", protect, getCurrectUser);

// Project microservice
app.use(
  "/api/project",
  protect,
  proxyWithHeader(process.env.PROJECT_SERVICE_URL || "http://localhost:3002")
);

// File microservice
app.use(
  "/api/file",
  protect,
  proxyWithHeader(process.env.FILE_SERVICE_URL || "http://localhost:3003")
);

// AI microservice
app.use(
  "/api/ai",
  protect,
  proxyWithHeader(process.env.AI_SERVICE_URL || "http://localhost:3004")
);

// Terminal microservice
app.use(
  "/api/terminal",
  protect,
  proxyWithHeader(process.env.TERMINAL_SERVICE_URL || "http://localhost:3005")
);

// Gateway health check
app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Gateway is up and running",
  });
});

app.listen(port, () => {
  console.log(`Gateway is running on port ${port}`);
});