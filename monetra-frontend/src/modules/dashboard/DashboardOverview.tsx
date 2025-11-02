import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import Layout from "../../components/layout";
ChartJS.register(ArcElement, Tooltip, Legend);

const DashboardOverview = () => {
  const data = {
    labels: ["Paid", "Unpaid", "Overdue"],
    datasets: [
      {
        data: [60, 25, 15],
        backgroundColor: ["#16a34a", "#facc15", "#ef4444"],
      },
    ],
  };

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-600 text-sm">Total Clients</h3>
          <p className="text-2xl font-bold text-gray-800 mt-1">32</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-600 text-sm">Pending Invoices</h3>
          <p className="text-2xl font-bold text-yellow-600 mt-1">12</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-600 text-sm">Total Revenue</h3>
          <p className="text-2xl font-bold text-green-600 mt-1">$54,300</p>
        </div>
      </div>

      <div className="mt-8 w-1/3">
        <Doughnut data={data} />
      </div>
    </Layout>
  );
};

export default DashboardOverview;
