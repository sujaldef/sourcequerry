import express from "express";
import cors from "cors";
import { env } from "./config/env";
import authRoutes from "./routes/authRoutes";

const app = express();
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.use("/api/auth", authRoutes);

app.listen(env.port, () => {
  console.log(`🚀 API running on http://localhost:${env.port}`);
});
