import React from "react";
import DropdownProfile from "../atoms/dropdownProfile";
import { useLocation } from "react-router-dom";

function Header({ sidebarOpen, setSidebarOpen, variant = "default" }) {
  const location = useLocation();

  // Ambil nama halaman dari path
  const getPageTitle = () => {
    const path = location.pathname.replace("/", "").replace(/-/g, " ");
    if (!path) return "Dashboard";
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <div></div>
        <div className="flex items-center gap-3">
          <div
            className="w-px h-6"
            style={{ background: "rgba(167, 139, 250, 0.25)" }}
          />

          {/* Profile */}
          <DropdownProfile align="right" />
        </div>
      </div>
    </header>
  );
}

export default Header;
