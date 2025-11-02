import React from "react";
import Layout from "../components/layout";

const EmailPage: React.FC = () => {
  return (
    <Layout>
      <div className="p-6">
        <h1 className="text-2xl font-semibold mb-2">Email Notifications</h1>
        <p className="text-gray-500">
          Brevo / Sendinblue integration will go here 📧
        </p>
      </div>
    </Layout>
  );
};

export default EmailPage;
