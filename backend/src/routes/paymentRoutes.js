import express from "express";
import {
  createPaymentIntent,
  stripeWebhook,
} from "../controllers/paymentController.js";
import auth from "../middlewares/auth.js";
import authorizeRoles from "../middlewares/role.js";

const router = express.Router();

router.use(auth);

router.post(
  "/create-payment-intent",
  authorizeRoles("Admin", "Accountant"),
  createPaymentIntent
);

// Stripe webhook endpoint (no auth, Stripe calls this)
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  stripeWebhook
);

export default router;
