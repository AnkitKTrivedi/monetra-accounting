import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex">
    <Sidebar />
    <main className="flex-1 bg-gray-50 min-h-screen">
      <Navbar />
      <div className="p-6">{children}</div>
    </main>
  </div>
);

export default Layout;
