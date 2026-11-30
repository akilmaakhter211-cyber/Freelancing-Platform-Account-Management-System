import api from "@/lib/axios";

export async function getMySettingsAPI() {
  const response = await api.get("/settings");
  const data = response.data?.data;
  if (!data?.account || !data?.notifications || !data?.profilePrivacy) {
    throw new Error("Settings API returned an invalid response.");
  }
  return data;
}

export async function updateNotificationPreferencesAPI(preferences) {
  const response = await api.patch("/settings/notifications", preferences);
  return response.data?.data;
}

export async function changePasswordAPI(data) {
  const response = await api.patch("/settings/password", data);
  return response.data?.data;
}
