import Layout from "../components/layout";

const InvoicesPage: React.FC = () => (
  <Layout>
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-2xl font-semibold">Invoices</h2>
      <div className="flex items-center gap-3">
        <select className="border rounded px-3 py-1">
          <option>All Status</option>
          <option>Paid</option>
          <option>Sent</option>
          <option>Draft</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          + New Invoice
        </button>
      </div>
    </div>

    <div className="bg-white rounded shadow-sm overflow-hidden">
      <table className="min-w-full">
        <thead className="bg-gray-100 text-gray-600 text-sm">
          <tr>
            <th className="p-3 text-left">#</th>
            <th className="p-3 text-left">Client</th>
            <th className="p-3 text-left">Amount</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Due</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t hover:bg-gray-50">
            <td className="p-3">INV-101</td>
            <td className="p-3">Acme Corp</td>
            <td className="p-3">$1,200</td>
            <td className="p-3">
              <span className="text-green-600">Paid</span>
            </td>
            <td className="p-3">2025-10-15</td>
            <td className="p-3">
              <button className="text-blue-600 mr-2">View</button>
              <button className="text-green-600 mr-2">Pay</button>
              <button className="text-red-600">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </Layout>
);

export default InvoicesPage;
