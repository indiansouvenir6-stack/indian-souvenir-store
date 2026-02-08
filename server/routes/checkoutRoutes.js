import { Router } from "express";

import { createCheckoutSession } from "../controllers/checkoutController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/session", requireAuth, createCheckoutSession);

export default router;