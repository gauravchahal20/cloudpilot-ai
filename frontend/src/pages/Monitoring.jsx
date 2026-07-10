import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import axiosInstance from "../utils/axios";
import { toast } from "react-hot-toast";
import Loader from "../components/common/Loader";
import Card from "../components/ui/Card";
import CpuChart from "../components/charts/CpuChart";
import MemoryChart from "../components/charts/MemoryChart";
import DiskChart from "../components/charts/DiskChart";
import MetricCard from "../components/cards/MetricCard";
import { Activity, RefreshCw, Clock, ArrowUpRight } from "lucide-react";

export default function Monitoring() {
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [countdown, setCountdown] = useState(30);

  const fetchMetrics = async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const response = await axiosInstance.get("/metrics");
      // Format timestamps for chart use
      const formatted = response.data
        .slice(0, 20)
        .reverse()
        .map((m) => {
          const date = new Date(m.created_at);
          const timestamp = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          });
          return {
            ...m,
            cpu: m.cpu_percent,
            memory: m.memory_percent,
            disk: m.disk_percent,
            timestamp,
          };
        });
      setMetrics(formatted);
      setCountdown(30); // Reset timer
    } catch (err) {
      console.error(err);
      toast.error("Failed to load real-time telemetry");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMetrics(true);
  }, []);

  // Polling loop with countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setRefreshing(true);
          fetchMetrics(false);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleManualSync = () => {
    setRefreshing(true);
    fetchMetrics(false);
    toast.success("Telemetry telemetry re-synchronized");
  };

  // Get current last metric point
  const currentCpu = metrics.length > 0 ? `${metrics[metrics.length - 1].cpu}%` : "0.0%";
  const currentMem = metrics.length > 0 ? `${metrics[metrics.length - 1].memory}%` : "0.0%";
  const currentDisk = metrics.length > 0 ? `${metrics[metrics.length - 1].disk}%` : "0.0%";

  return (
    <MainLayout>
      {/* Title & Polling Control */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-400" />
            <span>Telemetry Monitoring</span>
          </h2>
          <p className="text-xs text-slate-500">
            Real-time infrastructure system diagnostics and cost analytics.
          </p>
        </div>

        {/* Polling Timer and Sync Button */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
            <span>Next refresh in: <strong className="text-slate-200">{countdown}s</strong></span>
          </div>

          <button
            onClick={handleManualSync}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span>Sync</span>
          </button>
        </div>
      </div>

      {loading ? (
        <Loader text="Hooking telemetry channels..." />
      ) : metrics.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-16 text-center">
          <Activity className="w-12 h-12 text-slate-700 mb-3 animate-pulse" />
          <h3 className="text-sm font-bold text-slate-300">No active telemetry stream detected</h3>
          <p className="text-xs text-slate-500 max-w-sm mt-1">
            The telemetry agent has not pushed any metric packets. Verify that the monitoring-agent container is running and posting to `/metrics`.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* CPU Metric Card */}
          <div className="md:col-span-3">
            <MetricCard title="CPU utilization history" value={`Current: ${currentCpu}`}>
              <CpuChart data={metrics} />
            </MetricCard>
          </div>

          {/* Memory Metric Card */}
          <div className="md:col-span-3">
            <MetricCard title="Memory utilization history" value={`Current: ${currentMem}`}>
              <MemoryChart data={metrics} />
            </MetricCard>
          </div>

          {/* Disk Metric Card */}
          <div className="md:col-span-3">
            <MetricCard title="Disk utilization history" value={`Current: ${currentDisk}`}>
              <DiskChart data={metrics} />
            </MetricCard>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
