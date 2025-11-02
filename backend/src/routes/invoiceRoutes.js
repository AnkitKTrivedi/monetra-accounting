import express from "express";
import {
  createInvoice,
  getInvoices,
  getInvoiceById,
  updateInvoice,
  deleteInvoice,
} from "../controllers/invoiceController.js";
import auth from "../middlewares/auth.js";
import authorizeRoles from "../middlewares/role.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.use(auth);

// Create invoice with file uploads
router.post(
  "/",
  authorizeRoles("Admin", "Accountant"),
  upload.fields([
    { name: "pdf", maxCount: 1 },
    { name: "receipt", maxCount: 1 },
  ]),
  createInvoice
);

router.get("/", getInvoices);
router.get("/:id", getInvoiceById);
router.put("/:id", authorizeRoles("Admin", "Accountant"), updateInvoice);
router.delete("/:id", authorizeRoles("Admin"), deleteInvoice);

export default router;
