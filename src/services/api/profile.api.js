import api from "@/lib/axios";

export async function getMyProfileAPI() {
  const response = await api.get("/profiles/me");
  return response.data;
}

export async function updateMyProfileAPI(data) {
  const response = await api.patch("/profiles/me", data);
  return response.data;
}

export async function getPublicProfileAPI(userId) {
  const response = await api.get(`/users/${encodeURIComponent(userId)}`);
  return response.data;
}
