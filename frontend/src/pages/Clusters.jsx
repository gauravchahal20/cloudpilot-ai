import { useState, useEffect, useCallback } from "react";
import MainLayout from "../layouts/MainLayout";
import axiosInstance from "../utils/axios";
import { toast } from "react-hot-toast";
import Loader from "../components/common/Loader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Card from "../components/ui/Card";
import { Network, Plus, Trash2, Cloud, Globe, Cpu, AlertTriangle } from "lucide-react";

export default function Clusters() {
  const [clusters, setClusters] = useState([]);
  const [activeOrg, setActiveOrg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  // Form Fields
  const [name, setName] = useState("");
  const [provider, setProvider] = useState("aws");
  const [region, setRegion] = useState("us-east-1");
  const [version, setVersion] = useState("1.29");

  // Fetch active org details
  const getActiveOrgDetails = useCallback(async () => {
    try {
      const activeOrgId = localStorage.getItem("active_org_id");
      if (!activeOrgId) {
        setActiveOrg(null);
        setClusters([]);
        setLoading(false);
        return;
      }
      
      const response = await axiosInstance.get("/organizations");
      const current = response.data.find(o => o.id.toString() === activeOrgId);
      if (current) {
        setActiveOrg(current);
        fetchClusters(current.id);
      } else {
        setActiveOrg(null);
        setClusters([]);
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  }, []);

  const fetchClusters = async (orgId) => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/clusters/${orgId}`);
      setClusters(response.data);
    } catch (err) {
      toast.error("Failed to load clusters for this organization");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getActiveOrgDetails();

    // Listen to org switches from Navbar
    const handleOrgChange = (e) => {
      const newOrg = e.detail;
      setActiveOrg(newOrg);
      if (newOrg) {
        fetchClusters(newOrg.id);
      } else {
        setClusters([]);
      }
    };
    window.addEventListener("orgChanged", handleOrgChange);
    return () => window.removeEventListener("orgChanged", handleOrgChange);
  }, [getActiveOrgDetails]);

  const handleRegisterCluster = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Cluster name cannot be empty");
      return;
    }
    if (!activeOrg) {
      toast.error("Please select or create an organization first");
      return;
    }
    setCreating(true);
    try {
      await axiosInstance.post(`/clusters/${activeOrg.id}`, {
        name: name.trim(),
        provider: provider.toLowerCase(),
        region: region.trim(),
        kubernetes_version: version.trim(),
      });
      toast.success(`Cluster "${name}" registered successfully!`);
      setName("");
      fetchClusters(activeOrg.id);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to register cluster");
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteCluster = async (clusterId, clusterName) => {
    if (!window.confirm(`Are you sure you want to delete cluster "${clusterName}"?`)) {
      return;
    }
    try {
      await axiosInstance.delete(`/clusters/${clusterId}`);
      toast.success(`Cluster "${clusterName}" deleted`);
      fetchClusters(activeOrg.id);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to delete cluster");
      console.error(err);
    }
  };

  // Get provider style class
  const getProviderStyle = (prov) => {
    const maps = {
      aws: { name: "AWS", color: "text-orange-400 bg-orange-500/10 border-orange-500/20" },
      gcp: { name: "GCP", color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
      azure: { name: "Azure", color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
      kubernetes: { name: "On-Prem", color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20" },
    };
    return maps[prov.toLowerCase()] || { name: prov.toUpperCase(), color: "text-slate-400 bg-slate-800 border-slate-700" };
  };

  return (
    <MainLayout>
      {/* Title Header */}
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
          <Network className="w-5 h-5 text-indigo-400" />
          <span>Clusters Orchestration</span>
        </h2>
        <p className="text-xs text-slate-500">
          Register new cloud provider endpoints and manage active Kubernetes deployments.
        </p>
      </div>

      {!activeOrg ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center">
          <AlertTriangle className="w-12 h-12 text-amber-500 mb-3" />
          <h3 className="text-sm font-bold text-slate-300">No active organization selected</h3>
          <p className="text-xs text-slate-500 max-w-sm mt-1 mb-6">
            You must create or select an active organization context in the top dropdown switcher before managing clusters.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column: Register Form */}
          <Card className="flex flex-col gap-5 lg:col-span-1">
            <div>
              <h3 className="text-sm font-semibold text-slate-100">Register Cluster</h3>
              <p className="text-xs text-slate-500 mt-1">Connect new control plane context</p>
            </div>

            <form onSubmit={handleRegisterCluster} className="space-y-4">
              <Input
                label="Cluster Name"
                type="text"
                placeholder="e.g. staging-us-east"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={creating}
              />

              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Cloud Provider
                </label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value)}
                  className="px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all focus:border-indigo-500"
                  disabled={creating}
                >
                  <option value="aws">Amazon Web Services (AWS)</option>
                  <option value="gcp">Google Cloud Platform (GCP)</option>
                  <option value="azure">Microsoft Azure (Azure)</option>
                  <option value="kubernetes">On-Premises Kubernetes</option>
                </select>
              </div>

              <Input
                label="Deployment Region"
                type="text"
                placeholder="e.g. us-east-1"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                disabled={creating}
              />

              <Input
                label="Kubernetes Version"
                type="text"
                placeholder="e.g. 1.29"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                disabled={creating}
              />

              <Button
                type="submit"
                className="w-full"
                loading={creating}
              >
                <Plus className="w-4 h-4 mr-1.5" />
                <span>Register Cluster</span>
              </Button>
            </form>
          </Card>

          {/* Right Column: List Clusters */}
          <div className="lg:col-span-2 space-y-4">
            {loading ? (
              <Loader text={`Retrieving clusters under ${activeOrg.name}...`} />
            ) : clusters.length === 0 ? (
              <Card className="flex flex-col items-center justify-center p-12 text-center">
                <Network className="w-12 h-12 text-slate-700 mb-3" />
                <h3 className="text-sm font-bold text-slate-300">No clusters registered</h3>
                <p className="text-xs text-slate-500 max-w-sm mt-1">
                  There are no clusters connected to {activeOrg.name} yet. Register a cluster in the form to start telemetry streams.
                </p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {clusters.map((cluster) => {
                  const badge = getProviderStyle(cluster.provider);
                  return (
                    <Card
                      key={cluster.id}
                      hoverEffect
                      className="flex flex-col justify-between gap-4 border border-slate-800/80"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-lg bg-slate-900 text-indigo-400">
                            <Network className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-200">{cluster.name}</h4>
                            <span className="text-[10px] text-slate-500 font-medium">Cluster ID #{cluster.id}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeleteCluster(cluster.id, cluster.name)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-950/20 border border-transparent hover:border-red-900/10 transition-all cursor-pointer"
                          title="Delete cluster"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Cluster Details */}
                      <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 border-t border-slate-900 pt-3">
                        <div className="flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-slate-600" />
                          <span className="truncate">{cluster.region}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-slate-600" />
                          <span>k8s v{cluster.kubernetes_version}</span>
                        </div>
                      </div>

                      {/* Provider Badge */}
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] text-slate-600 font-semibold">Active context</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 border rounded-full ${badge.color}`}>
                          {badge.name}
                        </span>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </MainLayout>
  );
}
