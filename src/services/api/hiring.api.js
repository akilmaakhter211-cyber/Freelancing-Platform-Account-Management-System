import api from "@/lib/axios";

export async function getHiringRequestsAPI() {
  const response = await api.get("/hiring-requests");
  return response.data;
}

export async function createHiringRequestAPI(data) {
  const response = await api.post("/hiring-requests", data);
  return response.data;
}

export async function updateHiringRequestAPI({ id, status }) {
  const response = await api.patch(`/hiring-requests/${id}`, { status });
  return response.data;
}
