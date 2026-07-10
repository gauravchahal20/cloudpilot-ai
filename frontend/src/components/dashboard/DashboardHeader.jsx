import { useAuth } from "../../contexts/AuthContext";
import { RefreshCw, LayoutDashboard } from "lucide-react";

export default function DashboardHeader({ activeOrg, onRefresh, refreshing = false }) {
  const { user } = useAuth();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
          <LayoutDashboard className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100 tracking-tight">
            Welcome back, {user?.username || "Operator"}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {activeOrg
              ? `Monitoring active workspace for ${activeOrg.name}`
              : "Create or select an organization from the menu to start"}
          </p>
        </div>
      </div>

      <button
        onClick={onRefresh}
        disabled={refreshing}
        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 disabled:opacity-50 transition-all cursor-pointer self-start sm:self-auto"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
        <span>{refreshing ? "Syncing..." : "Sync State"}</span>
      </button>
    </div>
  );
}
