import { useState, useRef, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Menu, ChevronDown, Building2, Plus, LogOut, Bell } from "lucide-react";
import axiosInstance from "../../utils/axios";

export default function Navbar({ toggleSidebar }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [orgs, setOrgs] = useState([]);
  const [activeOrg, setActiveOrg] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Determine page title based on path
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.startsWith("/dashboard")) return "Dashboard";
    if (path.startsWith("/organizations")) return "Organizations";
    if (path.startsWith("/clusters")) return "Clusters";
    if (path.startsWith("/monitoring")) return "Metrics Monitoring";
    if (path.startsWith("/settings")) return "Settings";
    return "CloudPilot AI";
  };

  // Fetch organizations to show in selector
  const fetchOrgs = async () => {
    try {
      const response = await axiosInstance.get("/organizations");
      setOrgs(response.data);
      if (response.data.length > 0) {
        // Retrieve selected org from localStorage or default to first
        const savedOrgId = localStorage.getItem("active_org_id");
        const savedOrg = response.data.find(o => o.id.toString() === savedOrgId);
        const selected = savedOrg || response.data[0];
        setActiveOrg(selected);
        localStorage.setItem("active_org_id", selected.id);
        
        // Dispatch custom event to notify other components of org change
        window.dispatchEvent(new CustomEvent("orgChanged", { detail: selected }));
      } else {
        setActiveOrg(null);
        localStorage.removeItem("active_org_id");
        window.dispatchEvent(new CustomEvent("orgChanged", { detail: null }));
      }
    } catch (err) {
      console.error("Error fetching organizations in navbar:", err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchOrgs();
    }
  }, [user, location.pathname]); // Re-fetch on path changes to keep synchronised

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOrgSelect = (org) => {
    setActiveOrg(org);
    localStorage.setItem("active_org_id", org.id);
    setDropdownOpen(false);
    // Notify other components (Dashboard, Clusters etc.) that organization changed
    window.dispatchEvent(new CustomEvent("orgChanged", { detail: org }));
  };

  return (
    <header className="h-16 border-b border-slate-900 bg-slate-950/40 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6">
      {/* Mobile Toggle & Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900 md:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-2.5">
          <span className="text-slate-600 font-semibold hidden md:inline">/</span>
          <h1 className="text-sm font-semibold text-slate-100 tracking-wide">
            {getPageTitle()}
          </h1>
        </div>
      </div>

      {/* Org Selector & Notification Panel */}
      <div className="flex items-center gap-4">
        {/* Organization Switcher Dropdown */}
        {user && (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 hover:border-slate-700 transition-all cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-indigo-400" />
              <span className="max-w-[120px] truncate">
                {activeOrg ? activeOrg.name : "Select Org"}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-800 bg-slate-950/95 backdrop-blur-md shadow-2xl py-1.5 z-50">
                <div className="px-3 py-1.5 border-b border-slate-900">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                    Switch Organization
                  </span>
                </div>
                
                <div className="max-h-48 overflow-y-auto py-1">
                  {orgs.length === 0 ? (
                    <div className="px-3 py-2 text-xs text-slate-500 italic">
                      No organizations found.
                    </div>
                  ) : (
                    orgs.map((org) => (
                      <button
                        key={org.id}
                        onClick={() => handleOrgSelect(org)}
                        className={`w-full flex items-center justify-between px-3.5 py-2 text-xs text-left transition-all ${
                          activeOrg?.id === org.id
                            ? "bg-indigo-600/10 text-indigo-400 font-semibold"
                            : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
                        }`}
                      >
                        <span>{org.name}</span>
                        {activeOrg?.id === org.id && (
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                        )}
                      </button>
                    ))
                  )}
                </div>

                <div className="border-t border-slate-900 mt-1.5 pt-1.5 px-1.5">
                  <Link
                    to="/organizations"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:bg-indigo-950/20 transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Manage Orgs</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Notification Icon */}
        <button className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 transition-all cursor-pointer relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
        </button>
      </div>
    </header>
  );
}
