import { useState, useEffect, useCallback } from "react";
import axiosInstance from "../utils/axios";
import { toast } from "react-hot-toast";

export default function useDashboard() {
  const [organizations, setOrganizations] = useState([]);
  const [clusters, setClusters] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [activeOrg, setActiveOrg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper to fetch organizations
  const fetchOrganizations = useCallback(async () => {
    try {
      const res = await axiosInstance.get("/organizations");
      setOrganizations(res.data);
      
      // Determine active organization
      const savedOrgId = localStorage.getItem("active_org_id");
      if (res.data.length > 0) {
        const currentActive = res.data.find(o => o.id.toString() === savedOrgId) || res.data[0];
        setActiveOrg(currentActive);
        localStorage.setItem("active_org_id", currentActive.id);
        return currentActive;
      } else {
        setActiveOrg(null);
        localStorage.removeItem("active_org_id");
        return null;
      }
    } catch (err) {
      console.error("Failed to fetch organizations:", err);
      setError("Failed to load organizations");
      return null;
    }
  }, []);

  // Helper to fetch clusters for an organization
  const fetchClusters = useCallback(async (orgId) => {
    if (!orgId) {
      setClusters([]);
      return;
    }
    try {
      const res = await axiosInstance.get(`/clusters/${orgId}`);
      setClusters(res.data);
    } catch (err) {
      console.error(`Failed to fetch clusters for org ${orgId}:`, err);
      // Don't show toast error on initial load unless critical
    }
  }, []);

  // Helper to fetch metrics
  const fetchMetrics = useCallback(async () => {
    try {
      const res = await axiosInstance.get("/metrics");
      
      // Sort and slice to get the last 20 metrics chronologically (oldest to newest)
      // Format timestamps for chart usability e.g. "HH:MM:SS" or "MM:SS"
      const formatted = res.data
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
    } catch (err) {
      console.error("Failed to fetch metrics:", err);
    }
  }, []);

  // Combined fetch trigger
  const fetchAllData = useCallback(async (showLoading = false) => {
    if (showLoading) setLoading(true);
    setError(null);
    
    const currentOrg = await fetchOrganizations();
    await Promise.all([
      fetchClusters(currentOrg?.id),
      fetchMetrics()
    ]);
    
    setLoading(false);
  }, [fetchOrganizations, fetchClusters, fetchMetrics]);

  // Initial mount load
  useEffect(() => {
    fetchAllData(true);
  }, [fetchAllData]);

  // Polling for live metrics every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchMetrics();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchMetrics]);

  // Listen to organization switch events (sent from Navbar)
  useEffect(() => {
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
  }, [fetchClusters]);

  return {
    organizations,
    clusters,
    metrics,
    activeOrg,
    loading,
    error,
    refreshAll: () => fetchAllData(false),
    refreshMetrics: fetchMetrics,
    refreshClusters: () => fetchClusters(activeOrg?.id),
  };
}
