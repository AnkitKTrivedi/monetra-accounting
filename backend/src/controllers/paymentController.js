import stripe from "../config/stripe.js";
import Invoice from "../models/Invoice.js";
import { sendPaymentConfirmationEmail } from "../services/emailService.js";
import Client from "../models/Client.js";

// Create Stripe Payment Intent
export const createPaymentIntent = async (req, res) => {
  try {
    const { invoiceId } = req.body;

    const invoice = await Invoice.findById(invoiceId);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(invoice.amount * 100), // Stripe uses cents
      currency: "usd",
      metadata: { invoiceId: invoice._id.toString() },
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Stripe webhook to confirm payment
export const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.rawBody, // use raw body middleware
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.log("Webhook signature verification failed.", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object;
    const invoiceId = paymentIntent.metadata.invoiceId;

    const invoice = await Invoice.findById(invoiceId);
    if (invoice) {
      invoice.status = "Paid";
      invoice.paymentInfo = {
        id: paymentIntent.id,
        amount_received: paymentIntent.amount_received / 100,
        currency: paymentIntent.currency,
        paidAt: new Date(paymentIntent.created * 1000),
      };
      await invoice.save();

      // Send email to client
      if (invoice.client?.email) {
        await sendPaymentConfirmationEmail(invoice, invoice.client.email);
      }
    }
  }

  res.json({ received: true });
};
