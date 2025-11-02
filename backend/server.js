import express from "express";
import dotenv from "dotenv";
import authRoutes from "./src/routes/authRoutes.js";
import clientRoutes from "./src/routes/clientRoutes.js";
import invoiceRoutes from "./src/routes/invoiceRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";
import expenseRoutes from "./src/routes/expenseRoutes.js";
import paymentRoutes from "./src/routes/paymentRoutes.js";
import connectDB from "./src/config/db.js";
import cors from "cors";
import cron from "node-cron";
import { sendOverdueReminders } from "./src/utils/overdueReminder.js";
import { generateServerToken } from "./src/config/serverToken.js";
import auth from "./src/middlewares/auth.js";
import authorizeRoles from "./src/middlewares/role.js";

dotenv.config();

// Run every day at 9 AM
cron.schedule("0 9 * * *", async () => {
  console.log("Running overdue reminders task...");

  // Generate internal JWT token
  const serverToken = generateServerToken();

  // Pass token to your utility if needed
  await sendOverdueReminders(serverToken);
});

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes); // login/register doesn't need auth
app.use("/api/clients", auth, clientRoutes);
app.use("/api/invoices", auth, invoiceRoutes);
app.use("/api/dashboard", auth, dashboardRoutes);
app.use(
  "/api/expenses",
  auth,
  authorizeRoles("Admin", "Accountant"),
  expenseRoutes
);
app.use("/api/payments", auth, paymentRoutes);

app.get("/", (req, res) => res.send("Accounting API running"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
