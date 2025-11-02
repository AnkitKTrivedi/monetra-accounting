import client from "../config/email.js";

export const sendEmail = async ({ to, subject, htmlContent }) => {
  try {
    const sendSmtpEmail = {
      to: [{ email: to }],
      sender: { email: process.env.EMAIL_SENDER, name: "Accounting App" },
      subject,
      htmlContent,
    };
    await client.sendTransacEmail(sendSmtpEmail);
  } catch (err) {
    console.error("Email send error:", err);
  }
};

// Templates
export const sendInvoiceEmail = async (invoice, clientEmail) => {
  const html = `
    <h1>Invoice ${invoice.invoiceNumber} Created</h1>
    <p>Amount: $${invoice.amount}</p>
    <p>Due Date: ${invoice.dueDate}</p>
    <p>Status: ${invoice.status}</p>
    <a href="${invoice.pdfUrl}" target="_blank">View Invoice PDF</a>
  `;
  await sendEmail({
    to: clientEmail,
    subject: "New Invoice Created",
    htmlContent: html,
  });
};

export const sendPaymentConfirmationEmail = async (invoice, clientEmail) => {
  const html = `
    <h1>Payment Received for Invoice ${invoice.invoiceNumber}</h1>
    <p>Amount: $${invoice.paymentInfo.amount_received}</p>
    <p>Paid At: ${new Date(invoice.paymentInfo.paidAt).toLocaleString()}</p>
  `;
  await sendEmail({
    to: clientEmail,
    subject: "Payment Confirmation",
    htmlContent: html,
  });
};

export const sendOverdueReminderEmail = async (invoice, clientEmail) => {
  const html = `
    <h1>Invoice ${invoice.invoiceNumber} is Overdue</h1>
    <p>Amount Due: $${invoice.amount}</p>
    <p>Due Date: ${invoice.dueDate}</p>
    <a href="${invoice.pdfUrl}" target="_blank">View Invoice PDF</a>
  `;
  await sendEmail({
    to: clientEmail,
    subject: "Overdue Invoice Reminder",
    htmlContent: html,
  });
};
