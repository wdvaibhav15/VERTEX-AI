import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import router from "./routes/ai.routes.js";



const app = express();
const port = process.env.PORT || 8004;

app.use(express.json());

// Database connection
connectDB();

app.use("/", router)


app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Ai service is running",
  });
});

app.listen(port, () => {
  console.log(`Ai service is running on port ${port}`);
});