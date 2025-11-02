import express from "express";
import { getDashboardSummary } from "../controllers/dashboardController.js";
import auth from "../middlewares/auth.js";
import authorizeRoles from "../middlewares/role.js";

const router = express.Router();

router.use(auth);

// Only Admin or Accountant can access
router.get("/", authorizeRoles("Admin", "Accountant"), getDashboardSummary);

export default router;
