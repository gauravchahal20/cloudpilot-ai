import Card from "../ui/Card";
import { Server, Database, Activity, ShieldCheck } from "lucide-react";

export default function SystemStatus({ agentActive = false }) {
  const services = [
    {
      name: "FastAPI Backend",
      status: "Healthy",
      desc: "API gateway & routing layer online",
      icon: Server,
      color: "bg-emerald-500",
    },
    {
      name: "PostgreSQL Database",
      status: "Healthy",
      desc: "Resource & config records synced",
      icon: Database,
      color: "bg-emerald-500",
    },
    {
      name: "Monitoring Agent",
      status: agentActive ? "Healthy" : "Standby",
      desc: agentActive ? "Ingesting metrics every 30s" : "Waiting for metrics packets",
      icon: Activity,
      color: agentActive ? "bg-emerald-500" : "bg-amber-500",
    },
  ];

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-slate-900 pb-3.5">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">System Health</h3>
          <p className="text-xs text-slate-500 mt-1">Status of CloudPilot cloud services</p>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>ALL OPERATIONAL</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {services.map((srv) => {
          const Icon = srv.icon;
          return (
            <div key={srv.name} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-200">{srv.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{srv.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${srv.color}`} />
                <span className="text-xs font-semibold text-slate-300">{srv.status}</span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
