import Layout from "../components/layout";

const ExpensesPage: React.FC = () => (
  <Layout>
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-2xl font-semibold">Expenses</h2>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        + New Expense
      </button>
    </div>

    <div className="bg-white rounded shadow-sm p-4">
      <ul className="space-y-3">
        <li className="flex justify-between border p-3 rounded">
          <div>
            <div className="font-semibold">Flight to Mumbai</div>
            <div className="text-sm text-gray-500">Travel • 2025-09-10</div>
          </div>
          <div className="font-semibold">$540</div>
        </li>
      </ul>
    </div>
  </Layout>
);

export default ExpensesPage;
