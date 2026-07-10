import Card from "../ui/Card";
import { Link } from "react-router-dom";
import { Plus, LayoutGrid, Activity, Settings } from "lucide-react";

export default function QuickAction() {
  const actions = [
    {
      label: "Register Cluster",
      to: "/clusters",
      icon: Plus,
      color: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20",
    },
    {
      label: "View Organizations",
      to: "/organizations",
      icon: LayoutGrid,
      color: "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700",
    },
    {
      label: "Real-time Metrics",
      to: "/monitoring",
      icon: Activity,
      color: "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700",
    },
  ];

  return (
    <Card className="flex flex-col gap-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-100">Quick Actions</h3>
        <p className="text-xs text-slate-500 mt-1">Shortcuts to manage infrastructure</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <Link
              key={act.label}
              to={act.to}
              className={`flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl text-xs font-semibold shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer ${act.color}`}
            >
              <Icon className="w-4 h-4" />
              <span>{act.label}</span>
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
