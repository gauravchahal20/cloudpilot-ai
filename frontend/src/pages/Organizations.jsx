import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import axiosInstance from "../utils/axios";
import { toast } from "react-hot-toast";
import Loader from "../components/common/Loader";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Card from "../components/ui/Card";
import { Building2, Plus, Trash2, Shield, Radio, Check } from "lucide-react";

export default function Organizations() {
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newOrgName, setNewOrgName] = useState("");
  const [activeOrgId, setActiveOrgId] = useState(localStorage.getItem("active_org_id"));

  const fetchOrgs = async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const response = await axiosInstance.get("/organizations");
      setOrgs(response.data);
      
      // Sync active organization selection if necessary
      const currentActiveId = localStorage.getItem("active_org_id");
      if (response.data.length > 0) {
        const stillExists = response.data.some(o => o.id.toString() === currentActiveId);
        if (!stillExists) {
          const defaultOrg = response.data[0];
          localStorage.setItem("active_org_id", defaultOrg.id);
          setActiveOrgId(defaultOrg.id.toString());
          window.dispatchEvent(new CustomEvent("orgChanged", { detail: defaultOrg }));
        } else {
          setActiveOrgId(currentActiveId);
        }
      } else {
        localStorage.removeItem("active_org_id");
        setActiveOrgId(null);
        window.dispatchEvent(new CustomEvent("orgChanged", { detail: null }));
      }
    } catch (err) {
      toast.error("Failed to load organizations");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrgs(true);
  }, []);

  const handleCreateOrg = async (e) => {
    e.preventDefault();
    if (!newOrgName.trim()) {
      toast.error("Organization name cannot be empty");
      return;
    }
    setCreating(true);
    try {
      const response = await axiosInstance.post("/organizations", {
        name: newOrgName.trim(),
      });
      toast.success(`Organization "${response.data.name}" created!`);
      setNewOrgName("");
      
      // Auto select the newly created org if it's the first one
      if (orgs.length === 0) {
        localStorage.setItem("active_org_id", response.data.id);
        setActiveOrgId(response.data.id.toString());
        window.dispatchEvent(new CustomEvent("orgChanged", { detail: response.data }));
      }
      
      fetchOrgs(false);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to create organization");
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteOrg = async (orgId, orgName) => {
    if (!window.confirm(`Are you sure you want to delete organization "${orgName}"? All its clusters will be cascade deleted.`)) {
      return;
    }
    try {
      await axiosInstance.delete(`/organizations/${orgId}`);
      toast.success(`Organization "${orgName}" deleted`);
      
      // If we deleted the active org, clear active org settings
      if (activeOrgId === orgId.toString()) {
        localStorage.removeItem("active_org_id");
        setActiveOrgId(null);
      }
      
      fetchOrgs(false);
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to delete organization");
      console.error(err);
    }
  };

  const selectActiveOrg = (org) => {
    localStorage.setItem("active_org_id", org.id);
    setActiveOrgId(org.id.toString());
    window.dispatchEvent(new CustomEvent("orgChanged", { detail: org }));
    toast.success(`Active workspace changed to ${org.name}`);
  };

  return (
    <MainLayout>
      {/* Title Header */}
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
          <Building2 className="w-5 h-5 text-indigo-400" />
          <span>Organizations Management</span>
        </h2>
        <p className="text-xs text-slate-500">
          Create, select, or remove organization contexts to isolate cluster workloads.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Create Form */}
        <Card className="flex flex-col gap-5 lg:col-span-1">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">New Organization</h3>
            <p className="text-xs text-slate-500 mt-1">Register a new enterprise tenant context</p>
          </div>

          <form onSubmit={handleCreateOrg} className="space-y-4">
            <Input
              label="Organization Name"
              type="text"
              placeholder="e.g. Acme Corp"
              value={newOrgName}
              onChange={(e) => setNewOrgName(e.target.value)}
              disabled={creating}
            />
            <Button
              type="submit"
              className="w-full"
              loading={creating}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              <span>Create Organization</span>
            </Button>
          </form>
        </Card>

        {/* Right Column: List Organizations */}
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
            <Loader text="Retrieving organizations list..." />
          ) : orgs.length === 0 ? (
            <Card className="flex flex-col items-center justify-center p-12 text-center">
              <Building2 className="w-12 h-12 text-slate-700 mb-3" />
              <h3 className="text-sm font-bold text-slate-300">No organizations found</h3>
              <p className="text-xs text-slate-500 max-w-sm mt-1">
                Organizations separate clusters, cost logs, and access. Create one to get started.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {orgs.map((org) => {
                const isActive = activeOrgId === org.id.toString();
                return (
                  <Card
                    key={org.id}
                    hoverEffect
                    className={`flex flex-col justify-between gap-4 border transition-all ${
                      isActive ? "border-indigo-500/40 bg-indigo-950/5" : "border-slate-800/80"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className={`p-2 rounded-lg ${isActive ? "bg-indigo-500/10 text-indigo-400" : "bg-slate-900 text-slate-400"}`}>
                          <Building2 className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-200">{org.name}</h4>
                          <span className="text-[10px] text-slate-500 font-medium">Tenant ID #{org.id}</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => handleDeleteOrg(org.id, org.name)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-950/20 border border-transparent hover:border-red-900/10 transition-all cursor-pointer"
                        title="Delete organization"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-900 pt-3">
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                        <Shield className="w-3.5 h-3.5 text-indigo-500/60" />
                        <span>Owner ID #{org.owner_id}</span>
                      </div>

                      {isActive ? (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
                          <Check className="w-3 h-3" />
                          <span>ACTIVE WORKSPACE</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => selectActiveOrg(org)}
                          className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-slate-200 bg-slate-900 border border-slate-800 hover:border-slate-700 px-2 py-0.5 rounded-full cursor-pointer transition-all"
                        >
                          <Radio className="w-3 h-3 text-slate-500" />
                          <span>SWITCH WORKSPACE</span>
                        </button>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
