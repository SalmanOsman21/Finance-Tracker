
import "dotenv/config";

import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";

import authRoutes from "./routes/authRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import { seedCategories } from "./utils/seedCategories.js";
import { limiter } from "./middlewares/rateLimiter.js";

import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorMiddleware.js";

import swaggerSpec from "./docs/swagger.js";

const app = express();

// Middlewares
app.use(helmet());
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(morgan("dev"));
app.use(limiter);

// Swagger Documentation
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API Routes
app.use("/auth", authRoutes);
app.use("/transactions", transactionRoutes);
app.use("/categories", categoryRoutes);
app.use("/upload", uploadRoutes);
app.use("/admin", adminRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Personal Finance Tracker API is running",
  });
});

// 404 Middleware
app.use(notFound);

// Global Error Handler
app.use(errorHandler);

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");

    await seedCategories();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Application Startup Failed:", error.message);
    process.exit(1);
  }
};

startServer();
