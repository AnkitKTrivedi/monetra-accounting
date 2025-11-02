import React from "react";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/logo1.png";

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  return (
    <header className="flex justify-between items-center px-6 py-3 bg-white shadow-sm">
      <div className="flex items-center space-x-2">
        <img
          src={logo}
          alt="Monetra"
          className="h-10 w-10 object-contain"
          loading="lazy"
        />
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
          Monetra
        </h1>
      </div>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">{user?.name}</span>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
