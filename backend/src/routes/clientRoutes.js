import express from "express";
import {
  createClient,
  getClients,
  getClientById,
  updateClient,
  deleteClient,
} from "../controllers/clientController.js";
import auth from "../middlewares/auth.js";
import authorizeRoles from "../middlewares/role.js";

const router = express.Router();

// All routes protected
router.use(auth);

// Routes
router.post("/", authorizeRoles("Admin", "Accountant"), createClient);
router.get("/", getClients);
router.get("/:id", getClientById);
router.put("/:id", authorizeRoles("Admin", "Accountant"), updateClient);
router.delete("/:id", authorizeRoles("Admin"), deleteClient);

export default router;
