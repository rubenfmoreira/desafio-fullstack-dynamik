import express from "express";
import cors from "cors";
import devRoutes from "./routes/dev.routes";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use(devRoutes);

// Test route
app.get("/", (req, res) => {
  return res.json({ message: "API running 🚀" });
});

export default app;
