import Layout from "../../components/layout";

const InvoiceList = () => (
  <Layout>
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-2xl font-semibold">Invoices</h2>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
        + New Invoice
      </button>
    </div>

    <table className="min-w-full bg-white rounded-lg shadow-sm">
      <thead>
        <tr className="text-left text-gray-600 border-b">
          <th className="p-3">#</th>
          <th className="p-3">Client</th>
          <th className="p-3">Amount</th>
          <th className="p-3">Status</th>
          <th className="p-3">Due Date</th>
        </tr>
      </thead>
      <tbody>
        <tr className="hover:bg-gray-50">
          <td className="p-3">INV-001</td>
          <td className="p-3">Acme Corp</td>
          <td className="p-3">$1200</td>
          <td className="p-3 text-green-600 font-medium">Paid</td>
          <td className="p-3">2025-10-15</td>
        </tr>
      </tbody>
    </table>
  </Layout>
);

export default InvoiceList;
