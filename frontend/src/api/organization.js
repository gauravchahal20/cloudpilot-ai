import axiosInstance from "../utils/axios";

export async function getOrganizations() {
  const response = await axiosInstance.get("/organizations");
  return response.data;
}

export async function createOrganization(name) {
  const response = await axiosInstance.post("/organizations", { name });
  return response.data;
}

export async function deleteOrganization(id) {
  const response = await axiosInstance.delete(`/organizations/${id}`);
  return response.data;
}
