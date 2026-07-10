import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import useDashboard from "../hooks/useDashboard";
import Loader from "../components/common/Loader";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsCard from "../components/dashboard/StatsCard";
import MetricChart from "../components/dashboard/MetricChart";
import RecentActivity from "../components/dashboard/RecentActivity";
import SystemStatus from "../components/dashboard/SystemStatus";
import QuickAction from "../components/dashboard/QuickAction";
import { Cpu, Activity, HardDrive, Building2, Network, AlertTriangle } from "lucide-react";
import Button from "../components/common/Button";

export default function Dashboard() {
  const {
    organizations,
    clusters,
    metrics,
    activeOrg,
    loading,
    error,
    refreshAll,
  } = useDashboard();
  
  const [syncing, setSyncing] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    await refreshAll();
    setSyncing(false);
  };

  // Helper to calculate averages from timeseries metrics
  const getAverage = (key) => {
    if (!metrics || metrics.length === 0) return "0.0%";
    const sum = metrics.reduce((acc, m) => acc + (m[key] || 0), 0);
    return `${(sum / metrics.length).toFixed(1)}%`;
  };

  // Helper to calculate trends compared to previous packet
  const getTrend = (key) => {
    if (!metrics || metrics.length < 2) return { value: null, type: "neutral" };
    const current = metrics[metrics.length - 1][key] || 0;
    const previous = metrics[metrics.length - 2][key] || 0;
    const diff = current - previous;
    if (diff > 0.5) return { value: `+${diff.toFixed(1)}%`, type: "up" };
    if (diff < -0.5) return { value: `${diff.toFixed(1)}%`, type: "down" };
    return { value: "stable", type: "neutral" };
  };

  if (loading) {
    return <Loader fullScreen text="Booting metrics analyzer..." />;
  }

  if (error && organizations.length === 0) {
    return (
      <MainLayout>
        <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-900/40 rounded-2xl border border-slate-800/80">
          <AlertTriangle className="w-12 h-12 text-amber-500 mb-4" />
          <h2 className="text-lg font-bold text-slate-200">Metrics Ingestion Error</h2>
          <p className="text-sm text-slate-500 max-w-md mt-2">
            Failed to connect to CloudPilot AI data broker. Please verify that the backend FastAPI server and agent are online.
          </p>
          <Button onClick={handleSync} className="mt-6">
            Retry Connection
          </Button>
        </div>
      </MainLayout>
    );
  }

  const cpuTrend = getTrend("cpu");
  const memTrend = getTrend("memory");
  const diskTrend = getTrend("disk");

  return (
    <MainLayout>
      {/* Welcome & Sync controls */}
      <DashboardHeader
        activeOrg={activeOrg}
        onRefresh={handleSync}
        refreshing={syncing}
      />

      {/* Aggregate Statistics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        <StatsCard
          title="CPU Usage (Avg)"
          value={getAverage("cpu")}
          icon={Cpu}
          trend={cpuTrend.value}
          trendType={cpuTrend.type}
          description="Average cluster CPU utilization"
        />
        <StatsCard
          title="Memory Usage (Avg)"
          value={getAverage("memory")}
          icon={Activity}
          trend={memTrend.value}
          trendType={memTrend.type}
          description="Average RAM consumption"
        />
        <StatsCard
          title="Disk Usage (Avg)"
          value={getAverage("disk")}
          icon={HardDrive}
          trend={diskTrend.value}
          trendType={diskTrend.type}
          description="Average filesystem storage"
        />
        <StatsCard
          title="Organizations"
          value={organizations.length}
          icon={Building2}
          description="Connected business accounts"
        />
        <StatsCard
          title="Active Clusters"
          value={clusters.length}
          icon={Network}
          description={activeOrg ? `Connected under ${activeOrg.name}` : "Select organization to view"}
        />
      </div>

      {/* Shortcuts */}
      <QuickAction />

      {/* Two-Column Telemetry Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Visual Graphs (span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <MetricChart data={metrics} />
        </div>

        {/* Right Column: Health Status & Activity logs */}
        <div className="flex flex-col gap-6">
          <SystemStatus agentActive={metrics.length > 0} />
          <RecentActivity
            clusters={clusters}
            organizations={organizations}
            metrics={metrics}
          />
        </div>
      </div>
    </MainLayout>
  );
}
