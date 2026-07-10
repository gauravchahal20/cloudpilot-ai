import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { Toaster } from "react-hot-toast";

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          className: "bg-slate-900 border border-slate-800 text-slate-200 text-sm rounded-xl py-3 px-4",
          success: {
            iconTheme: {
              primary: "#6366f1",
              secondary: "#ffffff",
            },
          },
        }}
      />

      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Sidebar Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:pl-64 min-w-0">
        <Navbar toggleSidebar={toggleSidebar} />
        
        <main className="flex-1 p-6 md:p-8 overflow-y-auto bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
          <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
