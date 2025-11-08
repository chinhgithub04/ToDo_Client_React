import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  ListBulletIcon,
  CalendarDaysIcon,
  ClockIcon,
  FolderIcon,
  CheckCircleIcon,
  ArrowRightStartOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

const Sidebar = () => {
  const { auth, setAuth } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const queryClient = useQueryClient();

  const handleLogout = () => {
    setAuth(null);
    queryClient.clear();
    navigate("/login");
  };

  const menuItems = [
    {
      name: "My Todo",
      icon: ListBulletIcon,
      path: "/",
      current: true,
    },
    {
      name: "Today",
      icon: CalendarDaysIcon,
      path: "/today",
      current: false,
    },
    {
      name: "Upcoming",
      icon: ClockIcon,
      path: "/upcoming",
      current: false,
    },
    {
      name: "Categories",
      icon: FolderIcon,
      path: "/categories",
      current: false,
    },
    {
      name: "Completed",
      icon: CheckCircleIcon,
      path: "/completed",
      current: false,
    },
  ];

  const handleNavigation = (path: string) => {
    if (path === "/") {
      navigate(path);
    }
    setIsMobileMenuOpen(false);
  };

  const getUserInitials = () => {
    if (auth?.email) {
      return auth.email
        .split("@")[0]
        .substring(0, 2)
        .toUpperCase();
    }
    return "U";
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* User Profile Section */}
      <div className="flex items-center gap-3 p-6 border-b border-gray-200">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-medium">
          {getUserInitials()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-500 truncate">{auth?.email}</p>
        </div>
      </div>


      {/* Navigation Menu */}
      <nav className="flex-1 px-4 pb-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => handleNavigation(item.path)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                item.current
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  item.current ? "text-blue-600" : "text-gray-400"
                }`}
              />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
        >
          <ArrowRightStartOnRectangleIcon className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile menu button */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between bg-white px-4 py-3 shadow-sm border-b border-gray-200">
          <h1 className="text-lg font-semibold text-gray-900">Todo App</h1>
          <button
            type="button"
            className="text-gray-600 hover:text-gray-900"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Desktop sidebar */}
        <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
          <div className="flex flex-col grow bg-white border-r border-gray-200 overflow-y-auto">
            <div className="flex items-center h-16 px-6 border-b border-gray-200">
              <h1 className="text-xl font-bold text-gray-900">Todo App</h1>
            </div>
            <SidebarContent />
          </div>
        </div>

        {/* Mobile sidebar */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="fixed inset-0 bg-gray-600/30 bg-opacity-75"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <div className="fixed inset-y-0 left-0 w-64 bg-white">
              <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
                <h1 className="text-xl font-bold text-gray-900">Todo App</h1>
                <button
                  type="button"
                  className="text-gray-600 hover:text-gray-900"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
              <SidebarContent />
            </div>
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 lg:pl-64">
          <main className="min-h-screen">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;