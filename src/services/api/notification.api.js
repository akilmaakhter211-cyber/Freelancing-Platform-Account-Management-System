import api from "@/lib/axios";

export async function getNotificationsAPI(params = {}) {
  const response = await api.get("/notifications", { params });
  return response.data?.data;
}

export async function markNotificationReadAPI(notificationId) {
  const response = await api.patch(
    `/notifications/${notificationId}/read`
  );
  return response.data?.data;
}

export async function markAllNotificationsReadAPI() {
  const response = await api.post("/notifications/read-all");
  return response.data?.data;
}
