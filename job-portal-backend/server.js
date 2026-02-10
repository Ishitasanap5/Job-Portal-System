// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

// Import Routes
import authRoutes from "./routes/auth.js";
import jobRoutes from "./routes/jobs.js";
import applyRoutes from "./routes/apply.js";
import adminRoutes from "./routes/admin.js";

// Import Middleware
import { errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

const app = express();

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100,
  message: "Too many requests from this IP, try again later."
});
app.use(limiter);

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/auth", authRoutes);
app.use("/jobs", jobRoutes);
app.use("/apply", applyRoutes);
app.use("/admin", adminRoutes);

// Error Handler
app.use(errorHandler);

// Connect DB & Start Server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => console.error("DB connection error:", err));
