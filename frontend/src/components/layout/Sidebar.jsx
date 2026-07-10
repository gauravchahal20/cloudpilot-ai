import { NavLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  LayoutDashboard,
  Building2,
  Network,
  Activity,
  Settings as SettingsIcon,
  LogOut,
  Terminal,
  Cloud
} from "lucide-react";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const { logout, user } = useAuth();

  const navItems = [
    { name: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
    { name: "Organizations", to: "/organizations", icon: Building2 },
    { name: "Clusters", to: "/clusters", icon: Network },
    { name: "Monitoring", to: "/monitoring", icon: Activity },
    { name: "Settings", to: "/settings", icon: SettingsIcon },
  ];

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-slate-950/85 backdrop-blur-lg border-r border-slate-900 flex flex-col transition-transform duration-300 md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Brand Header */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-900">
        <div className="p-1.5 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-indigo-400">
          <Cloud className="w-5 h-5 animate-pulse" />
        </div>
        <span className="font-bold text-base bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tracking-wide">
          CloudPilot AI
        </span>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.to}
              onClick={() => {
                if (window.innerWidth < 768) toggleSidebar();
              }}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-medium transition-all group ${
                  isActive
                    ? "bg-indigo-600/15 border border-indigo-500/20 text-indigo-400"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent"
                }`
              }
            >
              <Icon className="w-4.5 h-4.5 transition-transform group-hover:scale-105" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Card & Logout */}
      <div className="p-4 border-t border-slate-900 flex flex-col gap-3">
        {user && (
          <div className="flex items-center gap-3 px-2 py-1.5">
            <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-indigo-400 text-xs uppercase">
              {user.username?.substring(0, 2) || "US"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-200 truncate leading-none">
                {user.username}
              </p>
              <p className="text-[10px] text-slate-500 truncate mt-1">
                {user.email}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium text-red-400/80 hover:text-red-400 hover:bg-red-950/20 border border-transparent hover:border-red-900/20 transition-all cursor-pointer w-full text-left"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
