import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  UsersIcon,
  ReceiptRefundIcon,
  CreditCardIcon,
  ChartBarIcon,
  CogIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

const Sidebar = () => {
  const links = [
    { name: "Dashboard", icon: HomeIcon, path: "/" },
    { name: "Clients", icon: UsersIcon, path: "/clients" },
    { name: "Invoices", icon: ReceiptRefundIcon, path: "/invoices" },
    { name: "Expenses", icon: CreditCardIcon, path: "/expenses" },
    { name: "Payments", icon: ChartBarIcon, path: "/payments" },
    { name: "Email", icon: EnvelopeIcon, path: "/emails" },
    { name: "Settings", icon: CogIcon, path: "/settings" },
  ];

  return (
    <aside className="h-screen w-64 bg-gray-900 text-gray-100 flex flex-col">
      <div className="text-2xl font-bold p-4 border-b border-gray-800">
        Monetra
      </div>
      <nav className="flex-1 p-2 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-2 rounded-lg hover:bg-gray-800 transition ${
                isActive ? "bg-gray-800 text-white" : "text-gray-400"
              }`
            }
          >
            <link.icon className="h-5 w-5 mr-3" />
            {link.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
