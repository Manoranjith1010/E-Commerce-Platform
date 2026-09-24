import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import authRouter from "./routes/auth.js";
import commerceRouter from "./routes/commerce.js";

dotenv.config();

const app = express();
const port = Number.parseInt(process.env.PORT ?? "3001", 10);
const corsOrigin = process.env.CORS_ORIGIN ?? "http://localhost:3000";

app.use(helmet());
app.use(cors({ origin: corsOrigin, credentials: true }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRouter);
app.use("/api", commerceRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});