import express from "express";
import mongoose from "mongoose";
import cors from "cors";

/* ROUTES */
import eventRoutes from "./routes/eventRoutes.js";
import participantRoutes from "./routes/participantRoutes.js";
import certificateRoutes from "./routes/certificateRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose
  .connect("mongodb://127.0.0.1:27017/vk_certificates")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log("Mongo Error:", err);
  });

/* API Routes */
app.use("/api/events", eventRoutes);
app.use("/api/participants", participantRoutes);
app.use("/api/certificates", certificateRoutes);
app.use("/api/students", studentRoutes);

/* Test Route */
app.get("/", (req, res) => {
  res.send("VK-Certificate Backend Running");
});

/* Start Server */
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});