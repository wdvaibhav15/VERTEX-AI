import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3004;

app.use(express.json());

// Database connection
connectDB();




app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Ai service is running",
  });
});

app.listen(port, () => {
  console.log(`Ai service is running on port ${port}`);
});