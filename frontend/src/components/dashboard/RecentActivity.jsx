import Card from "../ui/Card";
import { PlusCircle, Cpu, Network, Building2, CheckCircle2 } from "lucide-react";

export default function RecentActivity({ clusters = [], organizations = [], metrics = [] }) {
  // Generate dynamic activities based on actual loaded backend state
  const getActivities = () => {
    const list = [];

    // 1. Connection active log
    if (metrics.length > 0) {
      list.push({
        id: "conn-act",
        title: "Metrics agent connected",
        detail: `Receiving telemetry packets. Current CPU: ${metrics[metrics.length - 1]?.cpu}%`,
        icon: Cpu,
        time: "Active now",
        color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      });
    }

    // 2. Clusters registered logs
    clusters.forEach((c) => {
      list.push({
        id: `cluster-${c.id}`,
        title: `Cluster registered: ${c.name}`,
        detail: `Active on ${c.provider.toUpperCase()} (${c.region}) • K8s v${c.kubernetes_version}`,
        icon: Network,
        time: "Synced",
        color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      });
    });

    // 3. Organizations loaded logs
    organizations.forEach((o) => {
      list.push({
        id: `org-${o.id}`,
        title: `Organization initialized: ${o.name}`,
        detail: `Workspace is linked under owner account ID #${o.owner_id}`,
        icon: Building2,
        time: "Loaded",
        color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      });
    });

    // 4. Default baseline event if empty
    if (list.length === 0) {
      list.push({
        id: "baseline",
        title: "Waiting for resources",
        detail: "Create an organization and connect a cluster to begin monitoring.",
        icon: CheckCircle2,
        time: "Idle",
        color: "text-slate-400 bg-slate-800/80 border-slate-700",
      });
    }

    return list.slice(0, 5); // Max 5 items
  };

  const activities = getActivities();

  return (
    <Card className="flex flex-col gap-5">
      <div>
        <h3 className="text-sm font-semibold text-slate-100">Recent Activity</h3>
        <p className="text-xs text-slate-500 mt-1">Live audit trail of cluster operations</p>
      </div>

      <div className="flex flex-col gap-4">
        {activities.map((act) => {
          const Icon = act.icon;
          return (
            <div key={act.id} className="flex gap-4 items-start text-xs border-b border-slate-900 pb-3 last:border-b-0 last:pb-0">
              <div className={`p-2 rounded-lg border ${act.color} flex-shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center gap-2">
                  <p className="font-semibold text-slate-200 truncate">{act.title}</p>
                  <span className="text-[10px] text-slate-500 font-medium whitespace-nowrap">{act.time}</span>
                </div>
                <p className="text-slate-400 mt-1 leading-relaxed">{act.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
