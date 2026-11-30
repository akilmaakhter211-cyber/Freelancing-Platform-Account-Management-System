import api from "@/lib/axios";

export async function getServicesAPI(params = {}) {
  const query = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== "" && value !== null && value !== undefined
    )
  );
  const response = await api.get("/services", { params: query });
  return response.data;
}

export async function getMyServicesAPI() {
  const response = await api.get("/services/mine");
  return response.data;
}

export async function createServiceAPI(data) {
  const response = await api.post("/services", data);
  return response.data;
}

export async function updateServiceAPI({ id, data }) {
  const response = await api.patch(`/services/${id}`, data);
  return response.data;
}
