import axiosInstance from "../utils/axios";

export async function getClusters(orgId) {
  const response = await axiosInstance.get(`/clusters/${orgId}`);
  return response.data;
}

export async function createCluster(orgId, data) {
  const response = await axiosInstance.post(`/clusters/${orgId}`, data);
  return response.data;
}

export async function deleteCluster(id) {
  const response = await axiosInstance.delete(`/clusters/${id}`);
  return response.data;
}
