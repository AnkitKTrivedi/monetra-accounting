import Invoice from "../models/Invoice.js";

// Dashboard Summary
export const getDashboardSummary = async (req, res) => {
  try {
    // Total invoices
    const totalInvoices = await Invoice.countDocuments();

    // Total paid / unpaid / overdue
    const statusCounts = await Invoice.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
          totalAmount: { $sum: "$amount" },
        },
      },
    ]);

    // Total revenue (sum of Paid invoices)
    const totalRevenuePaid = await Invoice.aggregate([
      { $match: { status: "Paid" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    // Monthly invoice trend for current year
    const startOfYear = new Date(new Date().getFullYear(), 0, 1);
    const monthlyTrend = await Invoice.aggregate([
      { $match: { issuedDate: { $gte: startOfYear } } },
      {
        $group: {
          _id: { $month: "$issuedDate" },
          totalAmount: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      totalInvoices,
      statusCounts,
      totalRevenuePaid: totalRevenuePaid[0]?.total || 0,
      monthlyTrend,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//sample Response
// {
//   "totalInvoices": 25,
//   "statusCounts": [
//     { "_id": "Draft", "count": 5, "totalAmount": 2000 },
//     { "_id": "Sent", "count": 10, "totalAmount": 5000 },
//     { "_id": "Paid", "count": 8, "totalAmount": 8000 },
//     { "_id": "Overdue", "count": 2, "totalAmount": 1000 }
//   ],
//   "totalRevenuePaid": 8000,
//   "monthlyTrend": [
//     { "_id": 1, "totalAmount": 1000, "count": 2 },
//     { "_id": 2, "totalAmount": 3000, "count": 5 },
//     { "_id": 3, "totalAmount": 4000, "count": 3 }
//   ]
// }
