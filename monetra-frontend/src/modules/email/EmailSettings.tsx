import Layout from "../../components/layout";

const EmailSettings = () => (
  <Layout>
    <h2 className="text-2xl font-semibold mb-4">Email Notifications</h2>
    <form className="bg-white p-6 rounded-lg shadow-sm space-y-4 w-1/2">
      <label className="block">
        <span className="text-gray-600 text-sm">Sender Email</span>
        <input
          type="email"
          className="w-full border p-2 rounded mt-1"
          placeholder="you@company.com"
        />
      </label>

      <label className="block">
        <span className="text-gray-600 text-sm">Reminder Frequency</span>
        <select className="w-full border p-2 rounded mt-1">
          <option>Daily</option>
          <option>Weekly</option>
          <option>Monthly</option>
        </select>
      </label>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
        Save Settings
      </button>
    </form>
  </Layout>
);

export default EmailSettings;
