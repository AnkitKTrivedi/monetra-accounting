import Layout from "../components/layout";

const ClientsPage: React.FC = () => (
  <Layout>
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-2xl font-semibold">Clients</h2>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        + New Client
      </button>
    </div>

    <div className="bg-white rounded shadow-sm overflow-hidden">
      <table className="min-w-full">
        <thead className="bg-gray-100 text-gray-600 text-sm">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Phone</th>
            <th className="p-3 text-left">Invoices</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-t hover:bg-gray-50">
            <td className="p-3">Acme Corp</td>
            <td className="p-3">acme@example.com</td>
            <td className="p-3">+1 555-1234</td>
            <td className="p-3">5</td>
            <td className="p-3">
              <button className="text-blue-600 mr-2">Edit</button>
              <button className="text-red-600">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </Layout>
);

export default ClientsPage;
