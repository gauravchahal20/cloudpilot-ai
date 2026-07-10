import { getOrganizations } from "./organization";
import { getClusters } from "./cluster";
import { getMetrics } from "./metric";

export async function getDashboardSummary(activeOrgId) {
  const [orgs, metrics] = await Promise.all([
    getOrganizations(),
    getMetrics(),
  ]);

  let clusters = [];
  if (activeOrgId) {
    try {
      clusters = await getClusters(activeOrgId);
    } catch (e) {
      console.error("Error loading clusters in dashboard summary:", e);
    }
  } else if (orgs.length > 0) {
    try {
      clusters = await getClusters(orgs[0].id);
    } catch (e) {
      console.error("Error loading clusters in dashboard summary:", e);
    }
  }

  return {
    organizations: orgs,
    clusters,
    metrics,
  };
}
