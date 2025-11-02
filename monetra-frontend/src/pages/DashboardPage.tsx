import Layout from "../components/layout";

const DashboardPage: React.FC = () => {
  return (
    <Layout>
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-600 text-sm">Total Clients</h3>
          <p className="text-2xl font-bold">128</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-600 text-sm">Pending Invoices</h3>
          <p className="text-2xl font-bold text-yellow-600">12</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-600 text-sm">Total Revenue</h3>
          <p className="text-2xl font-bold text-green-600">$54,300</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold mb-2">Recent Invoices</h3>
          <table className="w-full text-left">
            <thead className="text-sm text-gray-500">
              <tr>
                <th className="py-2">#</th>
                <th>Client</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="py-2">INV-101</td>
                <td>Acme Corp</td>
                <td>$1,200</td>
                <td className="text-green-600">Paid</td>
              </tr>
              <tr className="border-t">
                <td className="py-2">INV-102</td>
                <td>Beta LLC</td>
                <td>$3,400</td>
                <td className="text-yellow-600">Sent</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-semibold mb-2">Expenses (This Month)</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex justify-between">
              <span>Office Supplies</span>
              <span>$120</span>
            </li>
            <li className="flex justify-between">
              <span>Travel</span>
              <span>$540</span>
            </li>
            <li className="flex justify-between">
              <span>Utilities</span>
              <span>$200</span>
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default DashboardPage;
