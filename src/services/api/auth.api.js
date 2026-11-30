import api from "@/lib/axios";

export async function registerAPI(data) {
  const response = await api.post("/auth/register", data);
  return response.data;
}

export async function loginAPI(data) {
  const response = await api.post("/auth/login", data, {
    withCredentials: true,
  });
  return response.data;
}

export async function logoutAPI() {
  const response = await api.post(
    "/auth/logout",
    {},
    { withCredentials: true }
  );
  return response.data;
}

export async function refreshAPI() {
  const response = await api.post(
    "/auth/refresh",
    {},
    { withCredentials: true }
  );
  return response.data;
}

export async function switchRoleAPI(role) {
  const response = await api.post(
    "/auth/switch-role",
    { role },
    { withCredentials: true }
  );
  return response.data;
}

export async function forgotPasswordAPI(data) {
  const response = await api.post("/auth/forgot-password", data);
  return response.data;
}

export async function resetPasswordAPI(data) {
  const response = await api.post("/auth/reset-password", data);
  return response.data;
}
