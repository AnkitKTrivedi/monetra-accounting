import express from "express";
import {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense,
} from "../controllers/expenseController.js";
import auth from "../middlewares/auth.js";
import authorizeRoles from "../middlewares/role.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.use(auth);

// Create expense with receipt upload
router.post(
  "/",
  authorizeRoles("Admin", "Accountant"),
  upload.single("receipt"),
  createExpense
);

router.get("/", getExpenses);
router.get("/:id", getExpenseById);
router.put("/:id", authorizeRoles("Admin", "Accountant"), updateExpense);
router.delete("/:id", authorizeRoles("Admin"), deleteExpense);

export default router;
