import React from "react";
import Layout from "../components/layout";

const SettingsPage: React.FC = () => {
  return (
    <Layout>
      <div className="p-6">
        <h1 className="text-2xl font-semibold mb-2">Company Settings</h1>
        <p className="text-gray-500">
          Manage your business information and preferences ⚙️
        </p>
      </div>
    </Layout>
  );
};

export default SettingsPage;
