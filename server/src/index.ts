import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { json } from "express";

import { apiRouter } from "./routes.js";
import { stripeWebhookRouter } from "./stripeWebhook.js";

dotenv.config();

const PORT = Number(process.env.PORT ?? 8080);
const CORS_ORIGIN = process.env.CORS_ORIGIN ?? "http://localhost:5173";

const app = express();

// Stripe webhooks need raw body; mount BEFORE json middleware for that route
app.use("/api/webhooks/stripe", stripeWebhookRouter);

// Normal JSON routes
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(json({ limit: "1mb" }));

// Root route
app.get("/", (_req, res) => {
  res.json({ 
    message: "Indian Souvenir Store API", 
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      products: "/api/products",
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        me: "GET /api/auth/me"
      }
    }
  });
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api", apiRouter);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
