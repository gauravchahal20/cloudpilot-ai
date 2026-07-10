import axiosInstance from "../utils/axios";

export async function getMetrics() {
  const response = await axiosInstance.get("/metrics");
  return response.data;
}

export async function createMetric(data) {
  const response = await axiosInstance.post("/metrics", data);
  return response.data;
}
