import { useState } from "react";
import Card from "../ui/Card";
import CpuChart from "../charts/CpuChart";
import MemoryChart from "../charts/MemoryChart";
import DiskChart from "../charts/DiskChart";
import { Activity, Cpu, HardDrive } from "lucide-react";

export default function MetricChart({ data = [] }) {
  const [activeTab, setActiveTab] = useState("cpu");

  const tabs = [
    { id: "cpu", label: "CPU Usage", icon: Cpu, component: CpuChart, color: "text-indigo-400 border-indigo-500/20" },
    { id: "memory", label: "Memory Usage", icon: Activity, component: MemoryChart, color: "text-emerald-400 border-emerald-500/20" },
    { id: "disk", label: "Disk Usage", icon: HardDrive, component: DiskChart, color: "text-amber-400 border-amber-500/20" },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab);
  const ActiveComponent = currentTab.component;

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-900 pb-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">Metrics History</h3>
          <p className="text-xs text-slate-500 mt-1">Real-time infrastructure cost and usage metrics</p>
        </div>
        
        {/* Toggle Selector */}
        <div className="flex bg-slate-950/80 p-1 rounded-lg border border-slate-900 self-start sm:self-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-slate-100 shadow-md border border-slate-800"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="w-full">
        {data.length === 0 ? (
          <div className="h-72 flex items-center justify-center text-xs text-slate-500 italic">
            No metrics data available yet. Please run the agent.
          </div>
        ) : (
          <ActiveComponent data={data} />
        )}
      </div>
    </Card>
  );
}
