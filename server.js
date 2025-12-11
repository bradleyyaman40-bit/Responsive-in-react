import express from "express";
import dotenv from "dotenv";
import cardRoutes from "./src/routes/cardRoutes.js";
import errorHandler from "./src/middleware/errorHandler.js";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/api/cards", cardRoutes);

// Global Error Handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(Server running at http://localhost:${PORT})
);