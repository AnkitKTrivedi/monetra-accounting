import Invoice from "../models/Invoice.js";
import { sendOverdueReminderEmail } from "../services/emailService.js";
import Client from "../models/Client.js";

export const sendOverdueReminders = async (token) => {
  // Optionally verify token inside this utility
  // e.g., using JWT verify if you want extra security

  const today = new Date();
  const overdueInvoices = await Invoice.find({
    dueDate: { $lt: today },
    status: { $ne: "Paid" },
  }).populate("client");

  for (const invoice of overdueInvoices) {
    if (invoice.client?.email) {
      await sendOverdueReminderEmail(invoice, invoice.client.email);
    }
  }

  console.log(`Overdue reminders sent: ${overdueInvoices.length}`);
};
