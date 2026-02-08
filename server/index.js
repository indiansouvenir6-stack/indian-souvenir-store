import "dotenv/config";
import cors from "cors";
import express from "express";

import authRoutes from "./routes/authRoutes.js";
import checkoutRoutes from "./routes/checkoutRoutes.js";
import productsRoutes from "./routes/productsRoutes.js";

const app = express();

const port = Number(process.env.PORT || 8080);
const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    name: "Indian Souvenir API",
    status: "ok",
    routes: [
      "GET /api/products",
      "POST /api/auth/register",
      "POST /api/auth/login",
      "POST /api/checkout/session"
    ]
  });
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/products", productsRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/checkout", checkoutRoutes);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});