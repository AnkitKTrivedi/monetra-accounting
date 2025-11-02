import Invoice from "../models/Invoice.js";
import PDFDocument from "pdfkit";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

// Create Invoice
export const createInvoice = async (req, res) => {
  try {
    const { invoiceNumber, client, vendor, amount, dueDate } = req.body;

    // Generate PDF dynamically
    const doc = new PDFDocument();
    let buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", async () => {
      const pdfBuffer = Buffer.concat(buffers);

      // Upload to Cloudinary
      const result = await cloudinary.uploader.upload_stream(
        { resource_type: "raw", folder: "accounting_app" },
        async (error, result) => {
          if (error) return res.status(500).json({ message: error.message });

          const invoice = new Invoice({
            invoiceNumber,
            client,
            vendor,
            amount,
            dueDate,
            pdfUrl: result.secure_url,
            receiptUrl: req.files?.receipt?.[0]?.path || null,
            createdBy: req.user.id,
          });

          await invoice.save();
          res.status(201).json(invoice);
        }
      );

      streamifier.createReadStream(pdfBuffer).pipe(result);
    });

    // Add PDF content
    doc.fontSize(25).text("Invoice", { align: "center" });
    doc.moveDown();
    doc.fontSize(14).text(`Invoice Number: ${invoiceNumber}`);
    doc.text(`Client: ${client}`);
    if (vendor) doc.text(`Vendor: ${vendor}`);
    doc.text(`Amount: $${amount}`);
    doc.text(`Due Date: ${dueDate}`);
    doc.end();
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all invoices
export const getInvoices = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      client,
      vendor,
      startDate,
      endDate,
    } = req.query;

    const filter = {};

    if (status) filter.status = status;
    if (client) filter.client = client;
    if (vendor) filter.vendor = vendor;
    if (startDate || endDate) {
      filter.issuedDate = {};
      if (startDate) filter.issuedDate.$gte = new Date(startDate);
      if (endDate) filter.issuedDate.$lte = new Date(endDate);
    }

    const invoices = await Invoice.find(filter)
      .populate("client vendor")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Invoice.countDocuments(filter);

    res.json({
      page: parseInt(page),
      totalPages: Math.ceil(total / limit),
      totalInvoices: total,
      invoices,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get single invoice
export const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate(
      "client vendor"
    );
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    res.json(invoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update invoice
export const updateInvoice = async (req, res) => {
  try {
    const updatedInvoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (!updatedInvoice)
      return res.status(404).json({ message: "Invoice not found" });
    res.json(updatedInvoice);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete invoice
export const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndDelete(req.params.id);
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
